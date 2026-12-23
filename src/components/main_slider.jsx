import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { Link } from "react-router-dom";
import images from "../assets/images";

const slides = [
  {
    image: images.trekingHimalayan,
    alt: "A trekker looking out across the Himalayan mountain range",
    eyebrow: "Find your own way",
    title: "The mountains are calling. Nepal is ready.",
    description:
      "Walk quiet trails, meet generous people, and see the Himalaya at your own pace.",
    action: "Explore our journeys",
    href: "/destination",
  },
  {
    image: images.trekingCloud,
    alt: "Mountain trail rising above a sea of clouds",
    eyebrow: "A little closer to the sky",
    title: "Big views. Small moments. Stories for life.",
    description:
      "From first-time hikes to remote high-altitude adventures, your next chapter starts here.",
    action: "Find your trek",
    href: "/destination",
  },
  {
    image: images.elephantSafari,
    alt: "An elephant walking through the green lowlands of Nepal",
    eyebrow: "Beyond the mountains",
    title: "Discover a wilder side of Nepal.",
    description:
      "Trade the trail for the jungle, ancient cities, and the unexpected in between.",
    action: "Plan an adventure",
    href: "/contact",
  },
];

const responsive = {
  desktop: { breakpoint: { max: 3000, min: 1024 }, items: 1 },
  tablet: { breakpoint: { max: 1024, min: 464 }, items: 1 },
  mobile: { breakpoint: { max: 464, min: 0 }, items: 1 },
};

const MainSlider = () => (
  <section aria-label="Featured Nepal adventures">
    <Carousel
      additionalTransfrom={0}
      arrows
      autoPlay
      autoPlaySpeed={6500}
      className="hero-carousel"
      draggable
      infinite
      keyBoardControl
      pauseOnHover
      responsive={responsive}
      showDots
      slidesToSlide={1}
      swipeable
      transitionDuration={700}
    >
      {slides.map((slide) => (
        <article className="hero-slide" key={slide.title}>
          <img src={slide.image} alt={slide.alt} />
          <div className="hero-copy">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#f4d68f] sm:text-sm">
              {slide.eyebrow}
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              {slide.title}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
              {slide.description}
            </p>
            <Link
              to={slide.href}
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#e2bb68] px-6 py-3.5 font-bold text-[#17362e] transition hover:bg-white"
            >
              {slide.action}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
      ))}
    </Carousel>
  </section>
);

export default MainSlider;
