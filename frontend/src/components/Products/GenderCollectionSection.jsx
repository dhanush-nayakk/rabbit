import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { HiArrowUpRight } from "react-icons/hi2";
import SectionHeader from "../Common/SectionHeader";
import { Skeleton } from "../Common/Skeleton";

// "Shop by category": the gender + category combinations the filters support.
// The hero and header already cover Men / Women on their own, so this section
// adds the one browse path the home page didn't have: type of clothing.
const categories = [
  { title: "Women's tops", gender: "Women", category: "Top Wear" },
  { title: "Women's bottoms", gender: "Women", category: "Bottom Wear" },
  { title: "Men's tops", gender: "Men", category: "Top Wear" },
  { title: "Men's bottoms", gender: "Men", category: "Bottom Wear" },
];

const query = (c) => `gender=${c.gender}&category=${encodeURIComponent(c.category)}`;

const GenderCollectionSection = () => {
  // One top-rated product photo per category, used as the tile image
  const [images, setImages] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const base = import.meta.env.VITE_BACKEND_URL;
    Promise.allSettled(
      categories.map((c) =>
        axios.get(`${base}/api/products?${query(c)}&sortBy=popularity&limit=1`)
      )
    ).then((results) => {
      const next = {};
      results.forEach((r, i) => {
        const img = r.status === "fulfilled" ? r.value.data?.[0]?.images?.[0] : null;
        if (img?.url) next[categories[i].title] = img;
      });
      setImages(next);
      setLoading(false);
    });
  }, []);

  return (
    <section className="container mx-auto px-4 py-16 md:px-6 md:py-20" aria-labelledby="shop-by-category">
      <SectionHeader id="shop-by-category" title="Shop by category" />
      <ul className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
        {categories.map((c) => {
          const img = images[c.title];
          return (
            <li key={c.title}>
              <Link
                to={`/collections/all?${query(c)}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-mist"
              >
                {loading ? (
                  <Skeleton className="absolute inset-0" />
                ) : (
                  img && (
                    <img
                      src={img.url}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full animate-fade-in object-cover object-[center_20%] transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  )
                )}
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t to-transparent ${
                    img ? "from-harbor/70" : "from-transparent"
                  }`}
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 md:p-5">
                  <h3
                    className={`font-wide text-lg font-bold leading-tight md:text-xl ${
                      img ? "text-white" : "text-harbor"
                    }`}
                  >
                    {c.title}
                  </h3>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-harbor transition-transform duration-300 group-hover:rotate-45">
                    <HiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default GenderCollectionSection;
