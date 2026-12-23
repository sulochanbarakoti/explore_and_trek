import { useState } from "react";
import { MdEmail } from "react-icons/md";
import { BiSolidPhoneCall } from "react-icons/bi";
import { ImLocation2 } from "react-icons/im";
import { useSearchParams } from "react-router-dom";
import images from "../assets/images";
import { Trip } from "../../data";
import { createBooking } from "../services/bookings";
import { isFirebaseConfigured } from "../firebase";

const Contact = () => {
  const [searchParams] = useSearchParams();
  const initialTrip = searchParams.get("trip") || "";
  const [form, setForm] = useState({
    name: "",
    email: "",
    tripName: initialTrip,
    travelers: "1",
    preferredDate: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setConfirmation("");
    setError("");
    try {
      await createBooking({ ...form, travelers: Number(form.travelers) });
      setConfirmation(
        isFirebaseConfigured
          ? "Thanks! Your request has been sent. We’ll be in touch soon."
          : "Demo request saved in this browser. Connect Firebase to receive real bookings.",
      );
      setForm({
        name: "",
        email: "",
        tripName: "",
        travelers: "1",
        preferredDate: "",
        message: "",
      });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100";

  return (
    <main className="bg-slate-50 px-4 py-10 sm:px-6">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl bg-white shadow-sm md:grid-cols-5">
        <section className="p-6 sm:p-9 md:col-span-3">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-800">
            Start planning
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Travel with us
          </h1>
          <p className="mb-7 mt-2 text-slate-600">
            Tell us what you have in mind and our team will help plan your Nepal
            adventure.
          </p>

          {confirmation && (
            <p role="status" className="mb-5 rounded-lg bg-emerald-50 p-4 text-emerald-900">
              {confirmation}
            </p>
          )}
          {error && (
            <p role="alert" className="mb-5 rounded-lg bg-red-50 p-4 text-red-800">
              We couldn’t submit your request: {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-slate-700">
              Full name
              <input
                name="name"
                value={form.name}
                onChange={updateField}
                autoComplete="name"
                required
                className={inputClass}
              />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Email address
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={updateField}
                autoComplete="email"
                required
                className={inputClass}
              />
            </label>
            <label className="text-sm font-medium text-slate-700 sm:col-span-2">
              Trip you’re interested in
              <select
                name="tripName"
                value={form.tripName}
                onChange={updateField}
                required
                className={inputClass}
              >
                <option value="" disabled>
                  Select a trip
                </option>
                {Trip.map((trip) => (
                  <option key={trip.tripId} value={trip.tripName}>
                    {trip.tripName}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm font-medium text-slate-700">
              Number of travelers
              <input
                name="travelers"
                type="number"
                min="1"
                max="30"
                value={form.travelers}
                onChange={updateField}
                required
                className={inputClass}
              />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Preferred start date
              <input
                name="preferredDate"
                type="date"
                min={new Date().toISOString().slice(0, 10)}
                value={form.preferredDate}
                onChange={updateField}
                className={inputClass}
              />
            </label>
            <label className="text-sm font-medium text-slate-700 sm:col-span-2">
              Message or questions
              <textarea
                name="message"
                rows={4}
                value={form.message}
                onChange={updateField}
                placeholder="Share any questions or details that will help us plan."
                className={inputClass}
              />
            </label>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-emerald-800 px-5 py-3 font-semibold text-white transition hover:bg-emerald-900 disabled:cursor-wait disabled:opacity-60 sm:col-span-2"
            >
              {submitting ? "Sending request…" : "Send trip request"}
            </button>
          </form>
        </section>

        <aside className="flex flex-col justify-center bg-emerald-950 p-7 text-white sm:p-9 md:col-span-2">
          <img
            src={images.logo}
            alt="Explore and Trek"
            className="mb-7 w-52 rounded bg-white p-2"
          />
          <h2 className="text-2xl font-bold">We’re here to help</h2>
          <p className="mt-2 leading-7 text-emerald-100">
            Local knowledge, thoughtful planning, and a real person to answer
            your questions.
          </p>
          <div className="mt-7 space-y-4 text-sm">
            <a
              href="mailto:exploreandtrekinnepal@gmail.com"
              className="flex items-center gap-3 hover:underline"
            >
              <MdEmail size={20} />
              exploreandtrekinnepal@gmail.com
            </a>
            <div className="flex items-center gap-3">
              <BiSolidPhoneCall size={20} />
              <span>Contact us by email for a call back</span>
            </div>
            <div className="flex items-center gap-3">
              <ImLocation2 size={20} />
              Nepal
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default Contact;
