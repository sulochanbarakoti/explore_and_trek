import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowUpRight, FiSearch } from "react-icons/fi";
import { Trip } from "../../data";

const ActivitySearch = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [tripName, setTripName] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (tripName) params.set("trip", tripName);
    const query = params.toString();
    navigate(`/destination${query ? `?${query}` : ""}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="section-wrap relative z-10 -mt-8 grid gap-3 rounded-2xl border border-white/80 bg-white p-4 shadow-[0_22px_65px_rgba(15,45,37,0.16)] sm:grid-cols-[1fr_1fr_auto] sm:items-end sm:p-5"
    >
      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
        Where would you like to go?
        <span className="mt-2 flex h-12 items-center gap-3 rounded-xl border border-slate-200 px-3 text-slate-500 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
          <FiSearch size={18} aria-hidden="true" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            type="search"
            placeholder="Search a place or experience"
            className="w-full border-0 bg-transparent text-sm font-medium normal-case tracking-normal text-slate-900 outline-none placeholder:text-slate-400"
          />
        </span>
      </label>
      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
        Choose a journey
        <select
          value={tripName}
          onChange={(event) => setTripName(event.target.value)}
          className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium normal-case tracking-normal text-slate-800 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
        >
          <option value="">All journeys</option>
          {Trip.map((trip) => (
            <option value={trip.tripName} key={trip.tripId}>
              {trip.tripName}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 font-bold text-white transition hover:bg-[#0d3029]"
      >
        Find a trip <FiArrowUpRight size={17} />
      </button>
    </form>
  );
};

export default ActivitySearch;
