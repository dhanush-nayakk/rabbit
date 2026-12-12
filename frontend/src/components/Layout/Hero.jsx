import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { HiArrowLeft, HiArrowRight } from "react-icons/hi2";
import { formatPrice } from "../../utils/format";
import { Skeleton } from "../Common/Skeleton";
import womensCollection from "/src/assets/womens-collection.webp";

// "Showcase" hero: a giant glass-blue wordmark with one featured product framed
// in front of it. The frame cycles through top-rated products; the wordmark's
// sheen sweeps each time the product changes.
const AUTOPLAY_MS = 3500;

const fallbackSlide = {
  _id: "women",
  name: "Women's collection",
  to: "/collections/all?gender=Women",
  img: womensCollection,
  alt: "Woman in a summer outfit",
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const Hero = () => {
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef(null);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/products?sortBy=popularity&limit=6`
        );
        const list = Array.isArray(data) ? data.slice(1, 6) : []; // #1 is shown in "Best seller"
        setSlides(
          list
            .filter((p) => p.images?.[0]?.url)
            .map((p) => ({
              _id: p._id,
              name: p.name,
              price: p.price,
              to: `/product/${p._id}`,
              img: p.images[0].url,
              alt: p.images[0].altText || p.name,
            }))
        );
      } catch (err) {
        console.error("Error fetching hero products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const items = slides.length ? slides : [fallbackSlide];
  const active = index % items.length;
  const current = items[active];

  const go = useCallback(
    (dir) => setIndex((i) => (i + dir + items.length) % items.length),
    [items.length]
  );

  // Autoplay: pauses on hover/focus, when the tab is hidden, and for reduced motion
  useEffect(() => {
    if (loading || items.length < 2 || paused || prefersReducedMotion()) return;
    const t = setInterval(() => {
      if (document.visibilityState === "visible") go(1);
    }, AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [loading, items.length, paused, go]);

  const arrow =
    "absolute top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/30 text-harbor backdrop-blur-md transition-colors hover:bg-white md:flex";

  return (
    <section>
      <div
        ref={stageRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(e) => {
          if (!stageRef.current?.contains(e.relatedTarget)) setPaused(false);
        }}
        aria-roledescription="carousel"
        aria-label="Featured products"
        className="relative isolate flex min-h-[calc(100svh-101px)] flex-col overflow-hidden bg-[radial-gradient(120%_90%_at_50%_35%,#F1F8FD_0%,#C4DDF0_38%,#8DB4D8_75%,#6E9CC6_100%)] md:min-h-[calc(100svh-109px)]"
      >
        {/* Soft light blooms */}
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-1/4 -z-10 h-[28rem] w-[28rem] rounded-full bg-white/60 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-[32rem] w-[32rem] rounded-full bg-[#5D93C7]/40 blur-3xl" />

        {/* Top row: the real headline and the two main paths */}
        <div className="container relative z-20 mx-auto flex flex-col gap-5 px-4 pt-7 md:flex-row md:items-start md:justify-between md:px-6 md:pt-10">
          <div className="animate-rise">
            <h1 className="font-display text-3xl leading-none text-harbor md:text-4xl">Vacation ready.</h1>
            <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-harbor/75">
              Linen shirts, easy shorts and light layers for long days outside.
            </p>
          </div>
          <div className="flex animate-rise gap-2 [animation-delay:120ms]">
            <Link to="/collections/all?gender=Women" className="btn-primary px-6 py-3">
              Shop women
            </Link>
            <Link
              to="/collections/all?gender=Men"
              className="btn border border-white/70 bg-white/40 px-6 py-3 text-harbor backdrop-blur-md hover:bg-white"
            >
              Shop men
            </Link>
          </div>
        </div>

        {/* Stage: wordmark behind, product frame in front */}
        <div className="relative flex min-h-[20rem] flex-1 items-center justify-center">
          <p
            key={`mark-${active}`}
            aria-hidden="true"
            className="hero-wordmark font-display pointer-events-none select-none whitespace-nowrap text-[24vw] leading-none tracking-[-0.04em] md:text-[min(25vw,38svh)]"
          >
            Rabbit
          </p>

          <div className="absolute left-1/2 top-1/2 z-10 w-[min(42vw,30svh)] -translate-x-1/2 -translate-y-[60%] md:w-[min(26vw,32svh)]">
            {loading ? (
              <Skeleton className="aspect-[4/5] w-full rounded-[1.75rem] bg-white/50" />
            ) : (
              <Link
                to={current.to}
                aria-label={current.name}
                className="group relative block aspect-[4/5] overflow-hidden rounded-[1.75rem] border-[5px] border-white/80 bg-white shadow-[0_40px_80px_-30px_rgba(18,48,74,0.65)]"
              >
                {items.map((s, i) => (
                  <img
                    key={s._id}
                    src={s.img}
                    alt=""
                    fetchpriority={i === 0 ? "high" : undefined}
                    className={`absolute inset-0 h-full w-full object-cover object-[center_25%] transition-[opacity,transform] duration-700 ease-out ${
                      i === active ? "scale-100 opacity-100" : "scale-[1.08] opacity-0"
                    }`}
                  />
                ))}
              </Link>
            )}
            {/* Pill hangs just below the frame, so the two can never overlap */}
            <div className="absolute left-1/2 top-full mt-5 flex w-max max-w-[86vw] -translate-x-1/2 justify-center" aria-live="polite">
              {loading ? (
                <Skeleton className="h-12 w-64 rounded-full bg-white/50" />
              ) : (
                <Link
                  key={current._id}
                  to={current.to}
                  className="flex max-w-full animate-fade-in items-center gap-4 rounded-full border border-white/70 bg-white/45 py-1.5 pl-5 pr-1.5 text-harbor backdrop-blur-md transition-colors hover:bg-white"
                >
                  <span className="truncate text-[15px] font-semibold">{current.name}</span>
                  <span className="tabular shrink-0 rounded-full bg-harbor px-4 py-2 text-sm font-bold text-white">
                    {current.price !== undefined ? formatPrice(current.price) : "Shop"}
                  </span>
                </Link>
              )}
            </div>
          </div>

          {items.length > 1 && (
            <>
              <button onClick={() => go(-1)} className={`${arrow} left-6 lg:left-12`} aria-label="Previous product">
                <HiArrowLeft className="h-5 w-5" />
              </button>
              <button onClick={() => go(1)} className={`${arrow} right-6 lg:right-12`} aria-label="Next product">
                <HiArrowRight className="h-5 w-5" />
              </button>
            </>
          )}

        </div>

        {/* Thumbnails: show what's in the rotation and jump to any of them */}
        <div className="container relative z-20 mx-auto flex min-h-[1.5rem] justify-center gap-2 px-4 pb-6 md:justify-start md:px-6 md:pb-8">
          {items.length > 1 &&
            items.map((s, i) => (
              <button
                key={s._id}
                onClick={() => setIndex(i)}
                aria-label={`Show ${s.name}`}
                aria-current={i === active ? "true" : undefined}
                className={`h-14 w-11 overflow-hidden rounded-xl border-2 transition-all duration-300 ${
                  i === active ? "border-harbor opacity-100" : "border-white/60 opacity-60 hover:opacity-100"
                }`}
              >
                <img src={s.img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
