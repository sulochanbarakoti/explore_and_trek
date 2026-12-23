import { useState } from "react";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { GiHiking } from "react-icons/gi";

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const links = [
    ["Home", "/"],
    ["Destinations", "/destination"],
    ["Experiences", "/activities"],
    ["Contact", "/contact"],
  ];

  return (
    <header className="relative z-30 bg-white shadow-[0_4px_24px_rgba(15,45,37,0.07)]">
      <nav
        className="section-wrap flex min-h-[76px] items-center justify-between gap-6"
        aria-label="Main navigation"
      >
        <a href="/" className="flex items-center gap-3" aria-label="Explore and Trek home">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary text-white">
            <GiHiking size={25} />
          </span>
          <span className="leading-tight">
            <span className="block text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-primary">
              Explore & Trek
            </span>
            <span className="mt-1 block text-sm font-semibold text-slate-600">
              Nepal, beyond the ordinary
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm font-semibold text-slate-600 transition hover:text-primary"
            >
              {label}
            </a>
          ))}
          <a
            href="/dashboard"
            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-primary hover:text-primary"
          >
            Dashboard
          </a>
          <a
            href="/contact"
            className="rounded-full bg-primary px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#0d3029]"
          >
            Plan your trip
          </a>
        </div>

        <button
          type="button"
          aria-label={openMenu ? "Close menu" : "Open menu"}
          aria-expanded={openMenu}
          onClick={() => setOpenMenu((open) => !open)}
          className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-primary lg:hidden"
        >
          {openMenu ? <HiX size={23} /> : <HiOutlineMenuAlt3 size={23} />}
        </button>
      </nav>
      {openMenu && (
        <div className="absolute inset-x-0 top-full border-t border-slate-100 bg-white px-5 pb-5 pt-2 shadow-xl lg:hidden">
          <div className="mx-auto flex max-w-6xl flex-col">
            {[...links, ["Dashboard", "/dashboard"]].map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpenMenu(false)}
                className="border-b border-slate-100 py-3 font-semibold text-slate-700"
              >
                {label}
              </a>
            ))}
            <a
              href="/contact"
              onClick={() => setOpenMenu(false)}
              className="mt-4 rounded-full bg-primary px-5 py-3 text-center font-bold text-white"
            >
              Plan your trip
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
