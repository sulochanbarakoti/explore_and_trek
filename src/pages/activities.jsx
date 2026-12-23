import { FiArrowUpRight, FiCompass } from "react-icons/fi";
import { Link } from "react-router-dom";
import { Trip } from "../../data";

const Activities = () => (
  <main className="pb-16">
    <section className="bg-[#eaece4] py-14 sm:py-20">
      <div className="section-wrap">
        <p className="eyebrow">Make room for wonder</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
          Find the adventure that feels like you.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
          Slow cultural discoveries, days on the trail, and the wild beauty in
          between. Start with a feeling; we’ll help with the details.
        </p>
      </div>
    </section>

    <section className="section-wrap pt-10 sm:pt-14">
      <div className="mb-7 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Choose your pace</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Journeys worth getting out of bed for
          </h2>
        </div>
        <FiCompass size={30} className="hidden text-primary sm:block" />
      </div>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {Trip.map((trip) => (
          <article
            key={trip.tripId}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <Link
              to={`/post/${trip.tripId}`}
              className="image-zoom relative block h-56 overflow-hidden bg-slate-200"
            >
              <img
                src={trip.image}
                alt={trip.tripName}
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-primary">
                {trip.days} {trip.days === 1 ? "day" : "days"}
              </span>
            </Link>
            <div className="p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">
                {trip.tripDetails.ArrivalCity} · {trip.tripDetails.BestSeason}
              </p>
              <h3 className="mt-2 text-xl font-bold text-slate-900">
                {trip.tripName}
              </h3>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                {trip.overview[0]}
              </p>
              <Link
                to={`/post/${trip.tripId}`}
                className="mt-5 inline-flex items-center gap-2 font-bold text-primary hover:text-[#0d3029]"
              >
                Discover this trip <FiArrowUpRight />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  </main>
);

export default Activities;
