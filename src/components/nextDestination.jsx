import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import images from "../assets/images";

const destinations = [
  {
    title: "Into the Himalaya",
    subtitle: "High trails & mountain mornings",
    image: images.trekingHimalayan,
  },
  {
    title: "Above the clouds",
    subtitle: "Find your own quiet",
    image: images.trekingCloud,
  },
  {
    title: "Wild Chitwan",
    subtitle: "Jungle paths & wildlife",
    image: images.elephantSafari,
  },
];

const NextDestination = () => (
  <section className="section-wrap py-12 sm:py-16">
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="eyebrow">A country of many worlds</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Where will the trail take you?
        </h2>
      </div>
      <Link
        to="/destination"
        className="inline-flex items-center gap-2 font-bold text-primary hover:text-[#0d3029]"
      >
        View all journeys <FiArrowUpRight />
      </Link>
    </div>
    <div className="grid gap-5 md:grid-cols-3">
      {destinations.map((destination, index) => (
        <Link
          to="/destination"
          key={destination.title}
          className="image-zoom group relative min-h-[330px] overflow-hidden rounded-2xl bg-slate-900 shadow-sm"
        >
          <img
            src={destination.image}
            alt={destination.title}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09231f]/85 via-[#09231f]/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#efd18b]">
              0{index + 1} / Nepal
            </span>
            <h3 className="mt-2 text-2xl font-bold">{destination.title}</h3>
            <div className="mt-1 flex items-center justify-between gap-3 text-sm text-white/80">
              <span>{destination.subtitle}</span>
              <FiArrowUpRight
                size={21}
                className="shrink-0 transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </div>
          </div>
        </Link>
      ))}
    </div>
  </section>
);

export default NextDestination;
