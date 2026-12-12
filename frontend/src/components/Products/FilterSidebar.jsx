import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const categories = ["Top Wear", "Bottom Wear"];
const genders = ["Men", "Women"];
const colors = ["Red", "Blue", "Black", "Green", "Yellow", "Gray", "White", "Pink", "Beige", "Navy"];
const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
const materials = ["Cotton", "Wool", "Denim", "Polyester", "Silk", "Linen", "Viscose", "Fleece"];
const brands = ["Urban Threads", "Modern Fit", "Street Style", "Beach Breeze", "Fashionista", "ChicStyle"];

const MAX_PRICE = 100;

const readFilters = (searchParams) => {
  const params = Object.fromEntries([...searchParams]);
  return {
    category: params.category || "",
    gender: params.gender || "",
    color: params.color || "",
    size: params.size ? params.size.split(",") : [],
    material: params.material ? params.material.split(",") : [],
    brand: params.brand ? params.brand.split(",") : [],
    minPrice: params.minPrice || 0,
    maxPrice: params.maxPrice || MAX_PRICE,
  };
};

const Group = ({ title, children }) => (
  <fieldset className="border-b border-line py-6 first:pt-0">
    <legend className="float-left mb-4 w-full text-[15px] font-semibold">{title}</legend>
    <div className="clear-left">{children}</div>
  </fieldset>
);

const chip = (active) =>
  `inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border px-3 text-sm font-medium transition-colors peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-sun ${
    active ? "border-harbor bg-harbor text-white" : "border-line hover:border-harbor"
  }`;

const FilterSidebar = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState(() => readFilters(searchParams));
  const [maxPrice, setMaxPrice] = useState(filters.maxPrice);

  useEffect(() => {
    const next = readFilters(searchParams);
    setFilters(next);
    setMaxPrice(next.maxPrice);
  }, [searchParams]);

  const updateURLParams = (newFilters) => {
    const params = new URLSearchParams();
    // Keep sort order and search term when filters change
    ["sortBy", "search"].forEach((k) => searchParams.get(k) && params.set(k, searchParams.get(k)));
    Object.keys(newFilters).forEach((key) => {
      const value = newFilters[key];
      if (Array.isArray(value) && value.length > 0) params.set(key, value.join(","));
      else if (!Array.isArray(value) && value && !(key === "minPrice" && Number(value) === 0))
        params.set(key, value);
    });
    if (Number(newFilters.maxPrice) === MAX_PRICE) params.delete("maxPrice");
    setSearchParams(params);
  };

  const setSingle = (name, value) => {
    // Clicking the active option again clears it
    const newFilters = { ...filters, [name]: filters[name] === value ? "" : value };
    setFilters(newFilters);
    updateURLParams(newFilters);
  };

  const toggleMulti = (name, value) => {
    const list = filters[name];
    const newFilters = {
      ...filters,
      [name]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value],
    };
    setFilters(newFilters);
    updateURLParams(newFilters);
  };

  const commitPrice = () => {
    const newFilters = { ...filters, minPrice: 0, maxPrice };
    setFilters(newFilters);
    updateURLParams(newFilters);
  };

  const hasFilters =
    filters.category || filters.gender || filters.color || filters.size.length ||
    filters.material.length || filters.brand.length || Number(filters.maxPrice) !== MAX_PRICE;

  const clearAll = () => {
    const params = new URLSearchParams();
    ["sortBy", "search"].forEach((k) => searchParams.get(k) && params.set(k, searchParams.get(k)));
    setSearchParams(params);
  };

  const checkboxList = (name, options) => (
    <ul className="space-y-2.5">
      {options.map((option) => (
        <li key={option}>
          <label className="flex cursor-pointer items-center gap-3 text-[15px]">
            <input
              type="checkbox"
              name={name}
              value={option}
              checked={filters[name].includes(option)}
              onChange={() => toggleMulti(name, option)}
              className="h-[18px] w-[18px] rounded"
            />
            {option}
          </label>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="px-5 py-6 lg:px-0 lg:py-0">
      <div className="mb-6 flex h-6 items-center justify-between">
        <p className="hidden text-[15px] font-semibold lg:block">Filters</p>
        {hasFilters && (
          <button onClick={clearAll} className="link-underline text-sm text-slate hover:text-harbor">
            Clear all
          </button>
        )}
      </div>

      <Group title="Category">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <label key={c}>
              <input
                type="radio"
                name="category"
                className="peer sr-only"
                checked={filters.category === c}
                onClick={() => setSingle("category", c)}
                onChange={() => {}}
              />
              <span className={chip(filters.category === c)}>{c}</span>
            </label>
          ))}
        </div>
      </Group>

      <Group title="Gender">
        <div className="flex flex-wrap gap-2">
          {genders.map((g) => (
            <label key={g}>
              <input
                type="radio"
                name="gender"
                className="peer sr-only"
                checked={filters.gender === g}
                onClick={() => setSingle("gender", g)}
                onChange={() => {}}
              />
              <span className={`${chip(filters.gender === g)} min-w-[4.5rem]`}>{g}</span>
            </label>
          ))}
        </div>
      </Group>

      <Group title={filters.color ? `Color: ${filters.color}` : "Color"}>
        <div className="flex flex-wrap gap-2.5">
          {colors.map((color) => {
            const active = filters.color === color;
            return (
              <button
                key={color}
                type="button"
                onClick={() => setSingle("color", color)}
                aria-label={color}
                aria-pressed={active}
                title={color}
                className={`h-8 w-8 rounded-full p-[2px] ring-offset-2 transition ${
                  active ? "ring-2 ring-harbor" : "ring-1 ring-line hover:ring-harbor/50"
                }`}
              >
                <span
                  className="block h-full w-full rounded-full border border-black/5"
                  style={{ backgroundColor: color.toLowerCase() }}
                />
              </button>
            );
          })}
        </div>
      </Group>

      <Group title="Size">
        <div className="grid grid-cols-3 gap-2">
          {sizes.map((size) => (
            <label key={size}>
              <input
                type="checkbox"
                name="size"
                className="peer sr-only"
                checked={filters.size.includes(size)}
                onChange={() => toggleMulti("size", size)}
              />
              <span className={`${chip(filters.size.includes(size))} w-full`}>{size}</span>
            </label>
          ))}
        </div>
      </Group>

      <Group title="Material">{checkboxList("material", materials)}</Group>

      <Group title="Brand">{checkboxList("brand", brands)}</Group>

      <fieldset className="py-6">
        <legend className="float-left mb-4 w-full text-[15px] font-semibold">
          <label htmlFor="price-range">Max price</label>
        </legend>
        <div className="clear-left">
          <input
            id="price-range"
            type="range"
            min={0}
            max={MAX_PRICE}
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            onMouseUp={commitPrice}
            onTouchEnd={commitPrice}
            onKeyUp={commitPrice}
            className="w-full cursor-pointer"
          />
          <div className="tabular mt-2 flex justify-between text-sm text-slate">
            <span>$0</span>
            <span className="font-semibold text-harbor">${maxPrice}</span>
          </div>
        </div>
      </fieldset>
    </div>
  );
};

export default FilterSidebar;
