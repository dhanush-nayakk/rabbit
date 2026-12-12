import axios from "axios";
import { useCallback, useEffect, useRef, useState } from "react";
import { HiArrowLeft, HiArrowRight } from "react-icons/hi2";
import ProductCard from "./ProductCard";
import { ProductCardSkeleton } from "../Common/Skeleton";
import SectionHeader from "../Common/SectionHeader";

const slideClass = "w-[72%] shrink-0 snap-start sm:w-[44%] lg:w-[calc((100%-4.5rem)/4)]";

const NewArrival = () => {
  const scrollRef = useRef(null);
  const [newArrivals, setNewArrivals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    const fetchNewArrivals = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/products/new-arrivals`
        );
        setNewArrivals(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error("Error fetching new arrivals:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchNewArrivals();
  }, []);

  const updateScrollButtons = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollButtons();
    el.addEventListener("scroll", updateScrollButtons, { passive: true });
    window.addEventListener("resize", updateScrollButtons);
    return () => {
      el.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, [newArrivals, loading, updateScrollButtons]);

  const scroll = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: (direction === "left" ? -1 : 1) * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const arrowClass =
    "inline-flex h-11 w-11 items-center justify-center rounded-full border border-harbor/20 text-harbor transition-colors hover:border-harbor hover:bg-harbor hover:text-white disabled:pointer-events-none disabled:opacity-30";

  return (
    <section className="container mx-auto px-4 py-16 md:px-6 md:py-20" aria-labelledby="new-arrivals">
      <SectionHeader
        id="new-arrivals"
        title="New arrivals"
        description="The latest pieces added to the shop this season."
        action={
          !error && (
            <div className="flex gap-2">
              <button onClick={() => scroll("left")} disabled={!canScrollLeft} className={arrowClass} aria-label="Scroll left">
                <HiArrowLeft className="h-5 w-5" />
              </button>
              <button onClick={() => scroll("right")} disabled={!canScrollRight} className={arrowClass} aria-label="Scroll right">
                <HiArrowRight className="h-5 w-5" />
              </button>
            </div>
          )
        }
      />

      {error ? (
        <p className="rounded-2xl bg-umbrella-50 px-6 py-8">
          New arrivals couldn't be loaded. Refresh the page to try again.
        </p>
      ) : (
        <div
          ref={scrollRef}
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 md:-mx-6 md:scroll-px-6 md:gap-6 md:px-6"
          aria-busy={loading}
        >
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} className={slideClass} />)
            : newArrivals.map((product) => (
                <ProductCard key={product._id} product={product} className={slideClass} />
              ))}
        </div>
      )}
    </section>
  );
};

export default NewArrival;
