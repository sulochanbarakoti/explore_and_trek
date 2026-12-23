import { useEffect, useMemo, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { FaMountain } from "react-icons/fa";
import { auth, isFirebaseConfigured } from "../firebase";
import { getBookings, updateBookingStatus } from "../services/bookings";

const statuses = ["New", "Confirmed", "Completed", "Cancelled"];
const filters = ["All", ...statuses];

function formatDate(value) {
  if (!value) return "Not provided";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Not provided"
    : date.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
}

function Dashboard() {
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(!isFirebaseConfigured);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(isFirebaseConfigured);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [savingId, setSavingId] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isFirebaseConfigured) {
      getBookings()
        .then(setBookings)
        .catch((loadError) => setError(loadError.message));
      return;
    }

    return onAuthStateChanged(
      auth,
      (currentUser) => {
        setUser(currentUser);
        setAuthReady(true);
      },
      (authError) => {
        setError(authError.message);
        setAuthReady(true);
      },
    );
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured || !authReady || !user) {
      if (authReady && isFirebaseConfigured && !user) {
        setBookings([]);
        setLoading(false);
      }
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError("");
    getBookings()
      .then((nextBookings) => {
        if (!cancelled) setBookings(nextBookings);
      })
      .catch((loadError) => {
        if (!cancelled) setError(loadError.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [authReady, user]);

  const visibleBookings = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return bookings.filter((booking) => {
      const matchesStatus =
        statusFilter === "All" || booking.status === statusFilter;
      const matchesSearch =
        !normalizedSearch ||
        [booking.name, booking.email, booking.tripName]
          .join(" ")
          .toLowerCase()
          .includes(normalizedSearch);
      return matchesStatus && matchesSearch;
    });
  }, [bookings, search, statusFilter]);

  async function handleLogin(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setPassword("");
    } catch (loginError) {
      setError(loginError.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(id, status) {
    setSavingId(id);
    setError("");
    try {
      await updateBookingStatus(id, status);
      setBookings((current) =>
        current.map((booking) =>
          booking.id === id ? { ...booking, status } : booking,
        ),
      );
    } catch (updateError) {
      setError(updateError.message);
    } finally {
      setSavingId("");
    }
  }

  async function handleSignOut() {
    setError("");
    try {
      await signOut(auth);
    } catch (signOutError) {
      setError(signOutError.message);
    }
  }

  if (isFirebaseConfigured && !authReady) {
    return (
      <main className="min-h-[65vh] bg-slate-50 px-4 py-16 text-center text-slate-600">
        Loading admin access…
      </main>
    );
  }

  if (isFirebaseConfigured && !user) {
    return (
      <main className="min-h-[70vh] bg-slate-50 px-4 py-14">
        <section className="mx-auto max-w-md rounded-2xl bg-white p-8 shadow-sm">
          <div className="mb-6 flex items-center gap-3 text-emerald-800">
            <FaMountain size={28} />
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest">
                Explore & Trek
              </p>
              <h1 className="text-2xl font-bold text-slate-900">
                Admin sign in
              </h1>
            </div>
          </div>
          <p className="mb-6 text-sm leading-6 text-slate-600">
            Sign in with the admin account created in Firebase Authentication.
          </p>
          <form onSubmit={handleLogin} className="space-y-4">
            <label className="block text-sm font-medium text-slate-700">
              Email
              <input
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Password
              <input
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5"
              />
            </label>
            {error && (
              <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}
            <button
              disabled={loading}
              className="w-full rounded-lg bg-emerald-800 px-4 py-3 font-semibold text-white hover:bg-emerald-900 disabled:opacity-60"
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </section>
      </main>
    );
  }

  const countByStatus = (status) =>
    bookings.filter((booking) => booking.status === status).length;

  return (
    <main className="min-h-[70vh] bg-slate-50 px-4 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-emerald-800">
              Explore & Trek
            </p>
            <h1 className="mt-1 text-3xl font-bold text-slate-900">
              Booking dashboard
            </h1>
            <p className="mt-2 text-slate-600">
              Review trip requests and keep every departure organized.
            </p>
          </div>
          {isFirebaseConfigured ? (
            <button
              onClick={handleSignOut}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Sign out
            </button>
          ) : (
            <span className="rounded-full bg-amber-100 px-3 py-1.5 text-sm font-semibold text-amber-900">
              Demo mode · saved in this browser
            </span>
          )}
        </header>

        {!isFirebaseConfigured && (
          <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
            Sample bookings are shown for preview. Dashboard changes and contact
            requests stay in this browser until Firebase is configured.
          </div>
        )}

        {error && (
          <div role="alert" className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            {error}
          </div>
        )}

        <section className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "All requests", value: bookings.length, accent: "slate" },
            { label: "New", value: countByStatus("New"), accent: "blue" },
            {
              label: "Confirmed",
              value: countByStatus("Confirmed"),
              accent: "emerald",
            },
            {
              label: "Completed",
              value: countByStatus("Completed"),
              accent: "violet",
            },
          ].map((stat) => (
            <article
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <p
                className={`mt-2 text-3xl font-bold ${
                  {
                    slate: "text-slate-800",
                    blue: "text-blue-800",
                    emerald: "text-emerald-800",
                    violet: "text-violet-800",
                  }[stat.accent]
                }`}
              >
                {stat.value}
              </p>
            </article>
          ))}
        </section>

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-lg font-bold text-slate-900">Trip requests</h2>
            <div className="flex flex-col gap-3 sm:flex-row">
              <label className="sr-only" htmlFor="booking-search">
                Search bookings
              </label>
              <input
                id="booking-search"
                type="search"
                placeholder="Search name, email, trip"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <label className="sr-only" htmlFor="booking-status-filter">
                Filter by status
              </label>
              <select
                id="booking-status-filter"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                {filters.map((filter) => (
                  <option key={filter}>{filter}</option>
                ))}
              </select>
            </div>
          </div>
          {loading ? (
            <p className="p-8 text-center text-slate-500">Loading bookings…</p>
          ) : visibleBookings.length === 0 ? (
            <p className="p-8 text-center text-slate-500">
              No bookings match those filters.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Traveler</th>
                    <th className="px-5 py-3">Trip</th>
                    <th className="px-5 py-3">Travel date</th>
                    <th className="px-5 py-3">Travelers</th>
                    <th className="px-5 py-3">Requested</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {visibleBookings.map((booking) => (
                    <tr key={booking.id} className="align-top hover:bg-slate-50">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-900">
                          {booking.name}
                        </p>
                        <a
                          href={`mailto:${booking.email}`}
                          className="mt-1 inline-block text-emerald-800 hover:underline"
                        >
                          {booking.email}
                        </a>
                        {booking.message && (
                          <p className="mt-2 max-w-xs text-xs leading-5 text-slate-500">
                            {booking.message}
                          </p>
                        )}
                      </td>
                      <td className="px-5 py-4 font-medium text-slate-800">
                        {booking.tripName}
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {formatDate(booking.preferredDate)}
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {booking.travelers}
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {formatDate(booking.createdAt)}
                      </td>
                      <td className="px-5 py-4">
                        <label className="sr-only" htmlFor={`status-${booking.id}`}>
                          Status for {booking.name}
                        </label>
                        <select
                          id={`status-${booking.id}`}
                          value={booking.status}
                          disabled={savingId === booking.id}
                          onChange={(event) =>
                            handleStatusChange(booking.id, event.target.value)
                          }
                          className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-medium text-slate-700 disabled:opacity-60"
                        >
                          {statuses.map((status) => (
                            <option key={status}>{status}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default Dashboard;
