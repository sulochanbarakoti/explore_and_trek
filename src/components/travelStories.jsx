import { FiArrowUpRight, FiClock, FiMapPin } from "react-icons/fi";
import { Link } from "react-router-dom";
import { Trip } from "../../data";

const TravelStories = () => (
  <section className="section-wrap py-14 sm:py-20">
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="eyebrow">Made for the moments in between</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          A few ways to find your Nepal
        </h2>
        <p className="mt-3 max-w-2xl text-slate-600">
          Thoughtful routes, local knowledge, and plenty of space to make each
          trip your own.
        </p>
      </div>
      <Link
        to="/destination"
        className="inline-flex items-center gap-2 font-bold text-primary hover:text-[#0d3029]"
      >
        All journeys <FiArrowUpRight />
      </Link>
    </div>
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {Trip.map((trip) => (
        <Link
          to={`/post/${trip.tripId}`}
          key={trip.tripId}
          className="image-zoom group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="relative h-60 overflow-hidden bg-slate-200">
            <img
              src={trip.image}
              alt={trip.tripName}
              className="h-full w-full object-cover"
            />
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-primary">
              <FiMapPin size={13} />
              {trip.tripDetails.ArrivalCity}
            </span>
          </div>
          <div className="p-5">
            <h3 className="text-xl font-bold text-slate-900">{trip.tripName}</h3>
            <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
              {trip.overview[0]}
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-slate-500">
              <span className="inline-flex items-center gap-2">
                <FiClock className="text-primary" />
                {trip.days} {trip.days === 1 ? "day" : "days"}
              </span>
              <span className="inline-flex items-center gap-1 text-primary">
                Explore <FiArrowUpRight />
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  </section>
);

export default TravelStories;
