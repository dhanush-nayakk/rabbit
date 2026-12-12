import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { HiAdjustmentsHorizontal } from "react-icons/hi2";
import { IoCloseOutline } from "react-icons/io5";
import FilterSidebar from "../components/Products/FilterSidebar";
import SortOption from "../components/Products/SortOption";
import ProductGrid from "../components/Products/ProductGrid";
import { Skeleton } from "../components/Common/Skeleton";
import { fetchProductsByFilters } from "../redux/slices/productsSlice";

const pageTitle = (params) => {
  if (params.search) return `Results for “${params.search}”`;
  const gender = params.gender ? `${params.gender}'s` : "";
  const category = params.category ? params.category.toLowerCase() : "";
  if (gender && category) return `${gender} ${category}`;
  if (gender) return `${gender} clothing`;
  if (category) return category.charAt(0).toUpperCase() + category.slice(1);
  return "All clothing";
};

const CollectionPage = () => {
  const { collection } = useParams();
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const queryParams = Object.fromEntries([...searchParams]);
  const activeFilterCount = Object.keys(queryParams).filter(
    (k) => !["sortBy", "search"].includes(k)
  ).length;

  useEffect(() => {
    dispatch(fetchProductsByFilters({ collection, ...Object.fromEntries([...searchParams]) }));
  }, [dispatch, collection, searchParams]);

  useEffect(() => {
    document.body.style.overflow = isSidebarOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isSidebarOpen]);

  return (
    <div className="container mx-auto px-4 pb-20 pt-8 md:px-6 md:pt-12">
      <div className="mb-8 border-b border-line pb-8 md:mb-10">
        <h1 className="font-display text-4xl leading-none md:text-6xl">{pageTitle(queryParams)}</h1>
        <div className="mt-3 h-6 text-slate" aria-live="polite">
          {loading ? (
            <Skeleton className="h-5 w-24" />
          ) : (
            !error && (
              <span className="tabular">
                {products.length} {products.length === 1 ? "product" : "products"}
              </span>
            )
          )}
        </div>
      </div>

      <div className="lg:grid lg:grid-cols-[15rem_1fr] lg:gap-12">
        {/* Mobile backdrop */}
        <div
          onClick={() => setIsSidebarOpen(false)}
          aria-hidden="true"
          className={`fixed inset-0 z-50 bg-harbor/40 transition-opacity duration-300 lg:hidden ${
            isSidebarOpen ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        />
        <aside
          aria-label="Filters"
          className={`fixed inset-y-0 left-0 z-50 w-[85%] max-w-xs overflow-y-auto bg-white transition-transform duration-300 ease-out lg:static lg:z-auto lg:w-auto lg:max-w-none lg:translate-x-0 lg:overflow-visible ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-16 items-center justify-between border-b border-line px-5 lg:hidden">
            <h2 className="font-wide text-lg font-bold">Filters</h2>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-mist"
              aria-label="Close filters"
            >
              <IoCloseOutline className="h-6 w-6" />
            </button>
          </div>
          <div className="lg:sticky lg:top-24">
            <FilterSidebar />
          </div>
        </aside>

        <section aria-label="Products">
          <div className="mb-6 flex items-center justify-between gap-3">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="btn-outline py-2.5 lg:hidden"
            >
              <HiAdjustmentsHorizontal className="h-5 w-5" />
              Filters
              {activeFilterCount > 0 && (
                <span className="tabular flex h-5 min-w-5 items-center justify-center rounded-full bg-harbor px-1.5 text-xs text-white">
                  {activeFilterCount}
                </span>
              )}
            </button>
            <div className="ml-auto">
              <SortOption />
            </div>
          </div>

          <ProductGrid
            products={products}
            loading={loading}
            error={error}
            skeletonCount={9}
            columns="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6"
            emptyState={
              <div className="rounded-3xl bg-mist px-6 py-16 text-center">
                <p className="font-wide text-xl font-bold">No products match these filters</p>
                <p className="mx-auto mt-2 max-w-sm text-slate">
                  Remove a filter or two, or start again from the full range.
                </p>
                <Link to="/collections/all" className="btn-primary mt-6">
                  Clear all filters
                </Link>
              </div>
            }
          />
        </section>
      </div>
    </div>
  );
};

export default CollectionPage;
