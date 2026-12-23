import { FiArrowUpRight, FiMail } from "react-icons/fi";
import { GiHiking } from "react-icons/gi";

const Footer = () => (
  <footer className="bg-[#0d3029] text-white">
    <div className="section-wrap grid gap-10 py-12 sm:py-16 md:grid-cols-[1.4fr_1fr_1fr]">
      <div>
        <a href="/" className="inline-flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-[#e5c273]">
            <GiHiking size={25} />
          </span>
          <span>
            <span className="block text-sm font-extrabold uppercase tracking-[0.18em]">
              Explore & Trek
            </span>
            <span className="mt-1 block text-xs text-white/60">
              Nepal, beyond the ordinary
            </span>
          </span>
        </a>
        <p className="mt-5 max-w-sm text-sm leading-6 text-white/65">
          Local paths, open hearts, and room for the unexpected. Let’s make your
          next journey matter.
        </p>
      </div>

      <div>
        <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#e5c273]">
          Explore
        </h2>
        <div className="mt-4 grid gap-3 text-sm text-white/75">
          <a href="/" className="hover:text-white">Home</a>
          <a href="/destination" className="hover:text-white">Journeys</a>
          <a href="/activities" className="hover:text-white">Experiences</a>
          <a href="/dashboard" className="hover:text-white">Dashboard</a>
        </div>
      </div>

      <div>
        <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#e5c273]">
          Start planning
        </h2>
        <p className="mt-4 text-sm leading-6 text-white/65">
          Tell us what you’re dreaming of and we’ll help you find a way there.
        </p>
        <a
          href="mailto:exploreandtrekinnepal@gmail.com"
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#e5c273]"
        >
          <FiMail />
          exploreandtrekinnepal@gmail.com
        </a>
        <a
          href="/contact"
          className="mt-5 flex w-fit items-center gap-2 rounded-full bg-[#e2bb68] px-4 py-2.5 text-sm font-bold text-[#17362e] transition hover:bg-white"
        >
          Plan a trip <FiArrowUpRight />
        </a>
      </div>
    </div>
    <div className="border-t border-white/10">
      <div className="section-wrap flex flex-col gap-2 py-4 text-xs text-white/45 sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} Explore & Trek in Nepal</span>
        <span>Made for curious travelers.</span>
      </div>
    </div>
  </footer>
);

export default Footer;
