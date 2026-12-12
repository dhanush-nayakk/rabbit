import { Link } from "react-router-dom";
import featured from "/src/assets/featured.webp";

// Fabrics named in the copy, linked to the matching material filter
const fabrics = [
  { label: "Cotton", to: "/collections/all?material=Cotton" },
  { label: "Linen", to: "/collections/all?material=Linen Blend" },
];

const FeaturedCollection = () => (
  <section className="container mx-auto px-4 pb-6 pt-16 md:px-6 md:pt-20">
    <div className="overflow-hidden rounded-[2rem] bg-sun md:rounded-[2.5rem]">
      <div className="grid items-end gap-10 px-6 pt-12 md:px-12 md:pt-16 lg:grid-cols-12 lg:gap-8 lg:px-16">
        <div className="pb-2 lg:col-span-7 lg:self-center lg:pb-16">
          <h2 className="font-display text-[2.75rem] leading-[0.92] text-harbor md:text-7xl">
            Made for your everyday life
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-harbor/80">
            Soft cotton, breathable linen and stretch fabrics that move with you, from the morning
            class to a late dinner out.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link to="/collections/all" className="btn-primary px-7 py-3.5">
              Shop everything
            </Link>
            <ul className="flex flex-wrap gap-2" aria-label="Shop by fabric">
              {fabrics.map((f) => (
                <li key={f.label}>
                  <Link
                    to={f.to}
                    className="inline-flex rounded-full border border-harbor/25 px-4 py-2 text-sm font-semibold text-harbor transition-colors hover:border-harbor hover:bg-harbor hover:text-sun"
                  >
                    {f.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Arched frame, like a cabana canopy, sitting on the panel's bottom edge */}
        <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
          <div className="aspect-[4/5] overflow-hidden rounded-t-[999px] border-[6px] border-b-0 border-harbor bg-harbor">
            <img
              src={featured}
              alt="A group of friends in comfortable everyday clothing at a yoga studio"
              loading="lazy"
              className="h-full w-full object-cover object-[50%_35%]"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default FeaturedCollection;
