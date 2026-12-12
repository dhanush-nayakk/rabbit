import ProductCard from "./ProductCard";
import { ProductGridSkeleton } from "../Common/Skeleton";

const gridClass = "grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4";

const ProductGrid = ({
  products = [],
  loading,
  error,
  skeletonCount = 8,
  emptyState,
  columns = gridClass,
}) => {
  if (loading) {
    return <ProductGridSkeleton count={skeletonCount} columns={columns} />;
  }

  if (error) {
    return (
      <div className="rounded-2xl bg-umbrella-50 px-6 py-8 text-harbor">
        <p className="font-semibold">Products couldn't be loaded.</p>
        <p className="mt-1 text-sm text-slate">
          Check your connection and refresh the page. ({error})
        </p>
      </div>
    );
  }

  if (!products.length) {
    return (
      emptyState || (
        <div className="rounded-2xl bg-mist px-6 py-12 text-center">
          <p className="font-semibold">No products here yet.</p>
          <p className="mt-1 text-sm text-slate">Try another category or check back soon.</p>
        </div>
      )
    );
  }

  return (
    <div className={`${columns} animate-fade-in`}>
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
