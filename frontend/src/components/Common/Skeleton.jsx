// Loading placeholders that mirror the real layouts, so content
// drops into place without the page jumping around.

export const Skeleton = ({ className = "" }) => (
  <div aria-hidden="true" className={`skeleton rounded-md ${className}`} />
);

export const ProductCardSkeleton = ({ className = "" }) => (
  <div aria-hidden="true" className={className}>
    <Skeleton className="aspect-[4/5] w-full rounded-2xl" />
    <Skeleton className="mt-4 h-4 w-3/4" />
    <Skeleton className="mt-2 h-4 w-1/4" />
  </div>
);

export const ProductGridSkeleton = ({ count = 8, columns }) => (
  <div
    role="status"
    aria-live="polite"
    className={columns || "grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4"}
  >
    <span className="sr-only">Loading products</span>
    {Array.from({ length: count }).map((_, i) => (
      <ProductCardSkeleton key={i} />
    ))}
  </div>
);

export const ProductDetailsSkeleton = () => (
  <div role="status" aria-live="polite" className="grid gap-10 lg:grid-cols-12">
    <span className="sr-only">Loading product</span>
    <div className="flex gap-4 lg:col-span-7">
      <div className="hidden w-20 flex-col gap-3 md:flex">
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="aspect-[4/5] w-20 rounded-xl" />
        ))}
      </div>
      <Skeleton className="aspect-[4/5] flex-1 rounded-3xl" />
    </div>
    <div className="lg:col-span-5">
      <Skeleton className="h-4 w-28" />
      <Skeleton className="mt-4 h-10 w-4/5" />
      <Skeleton className="mt-4 h-7 w-24" />
      <Skeleton className="mt-8 h-4 w-full" />
      <Skeleton className="mt-2 h-4 w-11/12" />
      <Skeleton className="mt-2 h-4 w-2/3" />
      <Skeleton className="mt-10 h-4 w-16" />
      <div className="mt-3 flex gap-3">
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-10 w-10 rounded-full" />
        ))}
      </div>
      <Skeleton className="mt-8 h-4 w-12" />
      <div className="mt-3 flex gap-2">
        {[0, 1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-11 w-14 rounded-xl" />
        ))}
      </div>
      <Skeleton className="mt-10 h-14 w-full rounded-full" />
    </div>
  </div>
);

export const TableRowsSkeleton = ({ rows = 4, cols = 5 }) =>
  Array.from({ length: rows }).map((_, r) => (
    <tr key={r} aria-hidden="true" className="border-b border-line">
      {Array.from({ length: cols }).map((_, c) => (
        <td key={c} className="px-4 py-4">
          <Skeleton className={c === 0 ? "h-12 w-12 rounded-lg" : "h-4 w-full max-w-[8rem]"} />
        </td>
      ))}
    </tr>
  ));

export default Skeleton;
