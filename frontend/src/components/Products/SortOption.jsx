import { useSearchParams } from "react-router-dom";
import { HiChevronDown } from "react-icons/hi2";

const SortOption = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const handleSortChange = (e) => {
    const next = new URLSearchParams(searchParams);
    if (e.target.value) next.set("sortBy", e.target.value);
    else next.delete("sortBy");
    setSearchParams(next);
  };

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="sort" className="hidden text-sm text-slate sm:block">
        Sort by
      </label>
      <div className="relative">
        <select
          id="sort"
          onChange={handleSortChange}
          value={searchParams.get("sortBy") || ""}
          className="appearance-none rounded-full border border-line bg-white py-2.5 pl-4 pr-10 text-[15px] font-medium transition-colors hover:border-harbor focus:border-harbor focus:outline-none"
        >
          <option value="">Featured</option>
          <option value="priceAsc">Price: low to high</option>
          <option value="priceDesc">Price: high to low</option>
          <option value="popularity">Most popular</option>
        </select>
        <HiChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
        />
      </div>
    </div>
  );
};

export default SortOption;
