import { useEffect, useState } from "react";
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiCalendar,
  FiClock,
  FiMapPin,
} from "react-icons/fi";
import { Link, useParams } from "react-router-dom";
import { Trip } from "../../data";

const tripTabs = [
  { id: "itinerary", label: "The itinerary" },
  { id: "costExcluded", label: "A few things to note" },
];

function formatLabel(key) {
  const label = key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (letter) => letter.toUpperCase())
    .replace("Accomodation", "Accommodation");
  return `${label}:`;
}

const PostDetails = () => {
  const { id } = useParams();
  const post = Trip.find((trip) => trip.tripId === Number(id));
  const [activeTab, setActiveTab] = useState("itinerary");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    return (
      <main className="section-wrap py-20 text-center">
        <p className="eyebrow">The trail took a turn</p>
        <h1 className="mt-3 text-4xl font-bold text-slate-900">Trip not found</h1>
        <p className="mt-3 text-slate-600">
          This journey may have moved. Browse the trips we currently offer.
        </p>
        <Link
          to="/destination"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-bold text-white hover:bg-[#0d3029]"
        >
          <FiArrowLeft /> Browse journeys
        </Link>
      </main>
    );
  }

  return (
    <main className="pb-16">
      <section className="relative h-[440px] overflow-hidden bg-[#102f29] sm:h-[540px]">
        <img
          src={post.image}
          alt={post.tripName}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09231f]/85 via-[#09231f]/45 to-[#09231f]/5" />
        <div className="section-wrap relative z-10 flex h-full flex-col justify-end pb-10 text-white sm:pb-14">
          <Link
            to="/destination"
            className="mb-auto mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-black/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm hover:bg-black/40"
          >
            <FiArrowLeft /> All journeys
          </Link>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#efd18b]">
            Nepal · {post.tripDetails.ArrivalCity}
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            {post.tripName}
          </h1>
          <div className="mt-5 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur-sm">
              <FiClock /> {post.days} {post.days === 1 ? "day" : "days"}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur-sm">
              <FiCalendar /> {post.tripDetails.BestSeason}
            </span>
          </div>
        </div>
      </section>

      <div className="section-wrap grid gap-10 pt-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14 lg:pt-14">
        <div>
          <section>
            <p className="eyebrow">The feeling of the journey</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">Your trip, at a glance</h2>
            <div className="mt-5 space-y-4">
              {post.overview.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-8 text-slate-600"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </section>

          <section className="mt-12">
            <div className="flex flex-wrap gap-2 border-b border-slate-200">
              {tripTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`border-b-2 px-4 py-3 text-sm font-bold transition ${
                    activeTab === tab.id
                      ? "border-primary text-primary"
                      : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="pt-6" role="tabpanel">
              {activeTab === "itinerary" ? (
                <ol className="space-y-3">
                  {post.itinerary.map((item, index) => (
                    <li
                      key={`${index}-${item}`}
                      className="flex gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#eaf0e9] text-sm font-bold text-primary">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="pt-1 text-sm leading-6 text-slate-700">
                        {item}
                      </span>
                    </li>
                  ))}
                </ol>
              ) : (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
                  <h3 className="text-xl font-bold text-slate-900">
                    What to plan for
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    These items are not included in the trip package. Ask us
                    about anything you’d like clarified before booking.
                  </p>
                  <ul className="mt-5 space-y-3">
                    {post.costExcluded.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-sm leading-6 text-slate-700"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d6ad58]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        </div>

        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_16px_45px_rgba(15,45,37,0.08)] lg:sticky lg:top-6">
          <p className="eyebrow">Make it yours</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">
            Start planning
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Get a trip quote shaped around your dates, group, and pace.
          </p>
          <Link
            to={`/contact?trip=${encodeURIComponent(post.tripName)}`}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 font-bold text-white transition hover:bg-[#0d3029]"
          >
            Ask about this trip <FiArrowUpRight />
          </Link>
          <div className="mt-6 space-y-4 border-t border-slate-100 pt-5">
            {Object.entries(post.tripDetails).map(([key, value]) => (
              <div key={key} className="flex items-start justify-between gap-4">
                <span className="text-sm text-slate-500">{formatLabel(key)}</span>
                <span className="text-right text-sm font-semibold text-slate-800">
                  {value}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center gap-2 rounded-xl bg-[#f4f2e9] p-3 text-xs leading-5 text-slate-600">
            <FiMapPin className="shrink-0 text-primary" />
            Local knowledge, thoughtful planning, no one-size-fits-all trips.
          </div>
        </aside>
      </div>
    </main>
  );
};

export default PostDetails;
