import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import images from "../assets/images";

const blogsData = [
  {
    thumbnail: images.pokhara,
    category: "Slow travel",
    title: "A softer kind of morning in Pokhara",
    description:
      "Follow the shoreline, watch the mountains change color, and let the day unfold at its own pace.",
  },
  {
    thumbnail: images.chitwan,
    category: "Wild Nepal",
    title: "Into the green heart of Chitwan",
    description:
      "A closer look at the rivers, grasslands, and remarkable wildlife of Nepal’s southern lowlands.",
  },
  {
    thumbnail: images.helicopter,
    category: "Mountain notes",
    title: "The Himalaya, from a different perspective",
    description:
      "There is more than one way to find your way into the high mountains. Start with the view.",
  },
];

const BlogPosts = () => (
  <section className="bg-[#eeeee8] py-14 sm:py-20">
    <div className="section-wrap">
      <div className="mb-8 max-w-2xl">
        <p className="eyebrow">Notes from Nepal</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          A little inspiration for the road
        </h2>
        <p className="mt-3 leading-7 text-slate-600">
          Places, people, and ideas to carry with you while you plan.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {blogsData.map((post) => (
          <article
            key={post.title}
            className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <Link
              to="/destination"
              aria-label={`Browse journeys inspired by ${post.title}`}
              className="image-zoom block h-56 overflow-hidden bg-slate-200"
            >
              <img
                src={post.thumbnail}
                alt={post.title}
                className="h-full w-full object-cover"
              />
            </Link>
            <div className="p-5 sm:p-6">
              <span className="rounded-full bg-[#edf2eb] px-3 py-1.5 text-xs font-bold text-primary">
                {post.category}
              </span>
              <h3 className="mt-4 text-xl font-bold leading-snug text-slate-900">
                {post.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {post.description}
              </p>
              <Link
                to="/destination"
                className="mt-5 inline-flex items-center gap-2 font-bold text-primary hover:text-[#0d3029]"
              >
                Find your journey <FiArrowUpRight />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default BlogPosts;
