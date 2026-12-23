import { FiArrowUpRight, FiClock, FiMapPin } from "react-icons/fi";
import { Link, useSearchParams } from "react-router-dom";
import { Trip } from "../../data";

const Destination = () => {
  const [searchParams] = useSearchParams();
  const search = (searchParams.get("search") || "").trim().toLowerCase();
  const selectedTrip = searchParams.get("trip") || "";
  const matchingTrips = Trip.filter((trip) => {
    const matchesTrip = !selectedTrip || trip.tripName === selectedTrip;
    const searchable = [
      trip.tripName,
      trip.tripDetails.ArrivalCity,
      ...trip.overview,
    ]
      .join(" ")
      .toLowerCase();
    return matchesTrip && (!search || searchable.includes(search));
  });

  return (
    <main className="min-h-[65vh] pb-16">
      <section className="bg-[#eaece4] py-14 sm:py-20">
        <div className="section-wrap">
          <p className="eyebrow">Find your kind of adventure</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            Journeys shaped by the land.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            From timeless cities to the edge of the Himalaya, discover a trip
            that meets you where you are.
          </p>
          <p className="mt-7 text-sm font-semibold text-primary">
            {matchingTrips.length} {matchingTrips.length === 1 ? "journey" : "journeys"} to explore
          </p>
        </div>
      </section>

      <section className="section-wrap pt-10">
        {matchingTrips.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {matchingTrips.map((trip) => (
              <Link
                to={`/post/${trip.tripId}`}
                key={trip.tripId}
                className="image-zoom group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden bg-slate-200">
                  <img
                    src={trip.image}
                    alt={trip.tripName}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-primary shadow-sm">
                    {trip.days} {trip.days === 1 ? "day" : "days"}
                  </span>
                  <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#102f29]/85 px-3 py-1.5 text-xs font-semibold text-white">
                    <FiMapPin size={13} />
                    {trip.tripDetails.ArrivalCity}
                  </span>
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="text-xl font-bold leading-snug text-slate-900">
                      {trip.tripName}
                    </h2>
                    <FiArrowUpRight
                      size={22}
                      className="mt-1 shrink-0 text-primary transition group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                    {trip.overview[0]}
                  </p>
                  <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-sm font-semibold text-slate-500">
                    <FiClock size={16} className="text-primary" />
                    {trip.days} days
                    <span className="mx-1 h-1 w-1 rounded-full bg-slate-300" />
                    {trip.tripDetails.BestSeason}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <h2 className="text-2xl font-bold text-slate-900">
              No journeys found
            </h2>
            <p className="mt-2 text-slate-600">
              Try another place or clear your search to see every trip.
            </p>
            <Link
              to="/destination"
              className="mt-6 inline-flex rounded-full bg-primary px-5 py-3 font-bold text-white hover:bg-[#0d3029]"
            >
              Browse all journeys
            </Link>
          </div>
        )}
      </section>
    </main>
  );
};

export default Destination;
