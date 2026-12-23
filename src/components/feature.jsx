import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCheck } from "react-icons/fi";
import images from "../assets/images";

const promises = [
  "Local guides who know every turn",
  "Small groups, thoughtful itineraries",
  "Time to travel at your own pace",
];

const Feature = () => (
  <section className="overflow-hidden bg-[#eaece4] py-16 sm:py-20">
    <div className="section-wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <div className="max-w-xl">
        <p className="eyebrow">Travel that stays with you</p>
        <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
          Not just a place to see. A place to feel.
        </h2>
        <p className="mt-5 text-lg leading-8 text-slate-600">
          We bring together the people, paths, and little moments that make a
          Nepal journey yours. Come curious; leave with a story.
        </p>
        <ul className="mt-7 space-y-3">
          {promises.map((promise) => (
            <li
              key={promise}
              className="flex items-center gap-3 font-semibold text-slate-700"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-primary">
                <FiCheck size={14} />
              </span>
              {promise}
            </li>
          ))}
        </ul>
        <Link
          to="/contact"
          className="mt-9 inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 font-bold text-white transition hover:bg-[#0d3029]"
        >
          Let’s plan your trip <FiArrowUpRight size={18} />
        </Link>
      </div>
      <div className="grid h-[420px] grid-cols-2 gap-4 sm:h-[510px]">
        <img
          src={images.kathmandu}
          alt="Historic temples in Kathmandu"
          className="h-full w-full rounded-2xl object-cover"
        />
        <div className="grid gap-4">
          <img
            src={images.labuche}
            alt="Snow-covered peaks in the Himalaya"
            className="h-full min-h-0 w-full rounded-2xl object-cover"
          />
          <img
            src={images.chitwan}
            alt="Green landscape in Chitwan"
            className="h-full min-h-0 w-full rounded-2xl object-cover"
          />
        </div>
      </div>
    </div>
  </section>
);

export default Feature;
