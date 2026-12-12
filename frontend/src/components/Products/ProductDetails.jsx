import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { HiMinus, HiPlus } from "react-icons/hi2";
import ProductGrid from "./ProductGrid";
import { formatPrice } from "../../utils/format";
import SectionHeader from "../Common/SectionHeader";
import { ProductDetailsSkeleton } from "../Common/Skeleton";
import { addToCart } from "../../redux/slices/cartSlice";
import { fetchProductDetails, fetchSimilarProducts } from "../../redux/slices/productsSlice";

// Light swatches need an outline to be visible on white
const LIGHT_COLORS = ["white", "beige", "yellow", "cream", "ivory"];

const ProductDetails = ({ productId, embedded = false }) => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const {
    selectedProduct,
    detailsLoading,
    detailsError,
    similarProducts,
    similarLoading,
    similarError,
  } = useSelector((state) => state.products);
  const { user, guestId } = useSelector((state) => state.auth);

  const [mainImage, setMainImage] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  const productFetchId = productId || id;

  useEffect(() => {
    if (productFetchId) {
      dispatch(fetchProductDetails(productFetchId));
      if (!embedded) dispatch(fetchSimilarProducts({ id: productFetchId }));
      setSelectedSize("");
      setSelectedColor("");
      setQuantity(1);
      if (!embedded) window.scrollTo({ top: 0 });
    }
  }, [dispatch, productFetchId, embedded]);

  useEffect(() => {
    if (selectedProduct?.images?.length > 0) {
      setMainImage(selectedProduct.images[0].url);
    }
  }, [selectedProduct]);

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      toast.error("Choose a color and size first.", { duration: 2000 });
      return;
    }
    setIsAdding(true);
    dispatch(
      addToCart({
        productId: productFetchId,
        quantity,
        size: selectedSize,
        color: selectedColor,
        guestId,
        userId: user?._id,
      })
    )
      .then(() => toast.success("Added to cart.", { duration: 1500 }))
      .finally(() => setIsAdding(false));
  };

  // Show the skeleton until the product for *this* id has arrived,
  // so a previously viewed product never flashes on screen.
  const isStale = selectedProduct && selectedProduct._id !== productFetchId;
  const Wrapper = "div";
  const wrapperClass = embedded ? "" : "container mx-auto px-4 py-8 md:px-6 md:py-12";

  if (detailsLoading || isStale || (!selectedProduct && !detailsError)) {
    return (
      <Wrapper className={wrapperClass}>
        <ProductDetailsSkeleton />
      </Wrapper>
    );
  }

  if (detailsError) {
    return (
      <Wrapper className={wrapperClass}>
        <div className="rounded-2xl bg-umbrella-50 px-6 py-10">
          <p className="font-semibold">This product couldn't be loaded.</p>
          <p className="mt-1 text-sm text-slate">It may have been removed. ({detailsError})</p>
          <Link to="/collections/all" className="btn-primary mt-6">
            Browse the shop
          </Link>
        </div>
      </Wrapper>
    );
  }

  const product = selectedProduct;
  const images = product.images || [];
  const soldOut = product.countInStock === 0;
  const lowStock = !soldOut && product.countInStock > 0 && product.countInStock <= 5;

  const details = [
    ["Brand", product.brand],
    ["Material", product.material],
    ["Category", product.category],
    ["Collection", product.collections],
    ["SKU", product.sku],
  ].filter(([, v]) => v);

  return (
    <Wrapper className={wrapperClass}>
      {!embedded && (
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link to="/" className="hover:text-harbor">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to={`/collections/all?gender=${product.gender}`} className="hover:text-harbor">
                {product.gender}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-harbor">{product.name}</li>
          </ol>
        </nav>
      )}

      <div className="grid animate-fade-in gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Gallery */}
        <div className="flex flex-col-reverse gap-4 md:flex-row lg:col-span-7">
          {images.length > 1 && (
            <div className="no-scrollbar flex gap-3 overflow-x-auto md:w-20 md:flex-col">
              {images.map((image, index) => (
                <button
                  key={image.url + index}
                  onClick={() => setMainImage(image.url)}
                  aria-label={`Show image ${index + 1}`}
                  aria-pressed={mainImage === image.url}
                  className={`aspect-[4/5] w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-colors ${
                    mainImage === image.url ? "border-harbor" : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={image.url} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
          <div className="relative aspect-[4/5] flex-1 overflow-hidden rounded-3xl bg-mist">
            {mainImage && (
              <img
                key={mainImage}
                src={mainImage}
                alt={images.find((i) => i.url === mainImage)?.altText || product.name}
                className="h-full w-full animate-fade-in object-cover"
              />
            )}
          </div>
        </div>

        {/* Info */}
        <div className="lg:col-span-5 lg:pt-2">
          {product.brand && <p className="text-[15px] font-medium text-slate">{product.brand}</p>}
          <h1 className="font-display mt-2 text-3xl leading-[1.05] md:text-[2.6rem]">
            {product.name}
          </h1>
          <p className="tabular mt-4 text-2xl font-semibold">{formatPrice(product.price)}</p>
          {product.description && (
            <p className="mt-6 max-w-prose leading-relaxed text-slate">{product.description}</p>
          )}

          <fieldset className="mt-8">
            <legend className="text-[15px] font-semibold">
              Color{selectedColor && <span className="font-normal text-slate">: {selectedColor}</span>}
            </legend>
            <div className="mt-3 flex flex-wrap gap-3">
              {product.colors?.map((color) => {
                const selected = selectedColor === color;
                return (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    aria-label={color}
                    aria-pressed={selected}
                    title={color}
                    className={`h-10 w-10 rounded-full p-[3px] ring-offset-2 transition ${
                      selected ? "ring-2 ring-harbor" : "ring-1 ring-line hover:ring-harbor/50"
                    }`}
                  >
                    <span
                      className={`block h-full w-full rounded-full ${
                        LIGHT_COLORS.includes(color.toLowerCase()) ? "border border-line" : ""
                      }`}
                      style={{ backgroundColor: color.toLowerCase() }}
                    />
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="mt-7">
            <legend className="text-[15px] font-semibold">
              Size{selectedSize && <span className="font-normal text-slate">: {selectedSize}</span>}
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes?.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={selectedSize === size}
                  className={`h-11 min-w-[3.5rem] rounded-xl border px-4 text-sm font-semibold transition-colors ${
                    selectedSize === size
                      ? "border-harbor bg-harbor text-white"
                      : "border-line hover:border-harbor"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-8 flex gap-3">
            <div className="flex items-center rounded-full border border-line" role="group" aria-label="Quantity">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                className="flex h-14 w-12 items-center justify-center rounded-l-full hover:bg-mist disabled:opacity-30"
                aria-label="Decrease quantity"
              >
                <HiMinus className="h-4 w-4" />
              </button>
              <span className="tabular w-8 text-center font-semibold" aria-live="polite">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="flex h-14 w-12 items-center justify-center rounded-r-full hover:bg-mist"
                aria-label="Increase quantity"
              >
                <HiPlus className="h-4 w-4" />
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={isAdding || soldOut}
              className="btn-primary flex-1 py-4 text-base"
            >
              {soldOut ? "Sold out" : isAdding ? "Adding…" : "Add to cart"}
            </button>
          </div>
          {lowStock && (
            <p className="mt-3 text-sm font-medium text-umbrella">
              Only {product.countInStock} left in stock.
            </p>
          )}

          {details.length > 0 && (
            <dl className="mt-10 divide-y divide-line border-y border-line text-[15px]">
              {details.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 py-3">
                  <dt className="text-slate">{label}</dt>
                  <dd className="text-right font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          )}

          {embedded && (
            <Link to={`/product/${product._id}`} className="link-underline mt-6 inline-block text-[15px] font-semibold">
              See full product details
            </Link>
          )}
        </div>
      </div>

      {!embedded && (
        <section className="mt-20 md:mt-28" aria-labelledby="similar">
          <SectionHeader id="similar" title="You may also like" />
          <ProductGrid
            products={similarProducts}
            loading={similarLoading}
            error={similarError}
            skeletonCount={4}
            emptyState={<p className="text-slate">No similar products yet.</p>}
          />
        </section>
      )}
    </Wrapper>
  );
};

export default ProductDetails;
