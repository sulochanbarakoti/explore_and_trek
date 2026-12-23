import {
  addDoc,
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "../firebase";

const demoStorageKey = "explore-and-trek-demo-bookings";

function getDemoSeed() {
  const today = new Date();
  const recentDate = (daysAgo) => {
    const date = new Date(today);
    date.setDate(date.getDate() - daysAgo);
    return date.toISOString();
  };

  return [
    {
      id: "demo-1",
      name: "Aarav Sharma",
      email: "aarav@example.com",
      tripName: "Everest Base Camp Trek",
      travelers: 2,
      preferredDate: "2027-04-12",
      message: "We are interested in a spring departure.",
      status: "New",
      createdAt: recentDate(0),
    },
    {
      id: "demo-2",
      name: "Maya Thompson",
      email: "maya@example.com",
      tripName: "Kathmandu and Pokhara Tour",
      travelers: 3,
      preferredDate: "2027-02-20",
      message: "Please share family-friendly accommodation options.",
      status: "Confirmed",
      createdAt: recentDate(2),
    },
    {
      id: "demo-3",
      name: "Luca Rossi",
      email: "luca@example.com",
      tripName: "Kanchenjunga Trek",
      travelers: 1,
      preferredDate: "2027-10-03",
      message: "I would like details about permits and equipment.",
      status: "Completed",
      createdAt: recentDate(5),
    },
  ];
}

function readDemoBookings() {
  const storedBookings = localStorage.getItem(demoStorageKey);
  if (storedBookings) {
    return JSON.parse(storedBookings);
  }

  const seed = getDemoSeed();
  localStorage.setItem(demoStorageKey, JSON.stringify(seed));
  return seed;
}

function writeDemoBookings(bookings) {
  localStorage.setItem(demoStorageKey, JSON.stringify(bookings));
}

function normalizeFirestoreBooking(documentSnapshot) {
  const booking = documentSnapshot.data();
  const createdAt = booking.createdAt?.toDate
    ? booking.createdAt.toDate().toISOString()
    : booking.createdAt;

  return { ...booking, id: documentSnapshot.id, createdAt };
}

export async function getBookings() {
  if (!isFirebaseConfigured) {
    return readDemoBookings();
  }

  const bookingsQuery = query(
    collection(db, "bookings"),
    orderBy("createdAt", "desc"),
  );
  const snapshot = await getDocs(bookingsQuery);
  return snapshot.docs.map(normalizeFirestoreBooking);
}

export async function createBooking(booking) {
  if (!isFirebaseConfigured) {
    const newBooking = {
      ...booking,
      id: `demo-${Date.now()}`,
      status: "New",
      createdAt: new Date().toISOString(),
    };
    writeDemoBookings([newBooking, ...readDemoBookings()]);
    return newBooking;
  }

  const bookingRef = await addDoc(collection(db, "bookings"), {
    ...booking,
    status: "New",
    createdAt: serverTimestamp(),
  });
  return { ...booking, id: bookingRef.id, status: "New" };
}

export async function updateBookingStatus(id, status) {
  if (!isFirebaseConfigured) {
    const bookings = readDemoBookings().map((booking) =>
      booking.id === id ? { ...booking, status } : booking,
    );
    writeDemoBookings(bookings);
    return;
  }

  await updateDoc(doc(db, "bookings", id), { status });
}
