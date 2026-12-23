import { FiMapPin, FiCalendar, FiCompass } from "react-icons/fi";

const steps = [
  {
    icon: FiMapPin,
    number: "01",
    title: "Choose your place",
    text: "Tell us what draws you in: high mountain trails, living culture, or wild lowlands.",
  },
  {
    icon: FiCalendar,
    number: "02",
    title: "Make it your own",
    text: "Share your dates and pace. We’ll help shape a trip that feels right for you.",
  },
  {
    icon: FiCompass,
    number: "03",
    title: "Go a little further",
    text: "Meet your local guide, take the first step, and let Nepal do the rest.",
  },
];

const Card = () => (
  <section className="section-wrap grid gap-4 pt-8 md:grid-cols-3">
    {steps.map(({ icon: Icon, number, title, text }) => (
      <article
        key={number}
        className="rounded-2xl border border-[#e7e6de] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg sm:p-7"
      >
        <div className="flex items-center justify-between">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#eaf0e9] text-primary">
            <Icon size={23} />
          </span>
          <span className="text-sm font-bold tracking-widest text-slate-300">
            {number}
          </span>
        </div>
        <h2 className="mt-5 text-xl font-bold text-slate-900">{title}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
      </article>
    ))}
  </section>
);

export default Card;
