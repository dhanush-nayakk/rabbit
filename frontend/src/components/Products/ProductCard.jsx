import { useState } from "react";
import { Link } from "react-router-dom";
import { formatPrice } from "../../utils/format";

const ProductCard = ({ product, className = "" }) => {
  const [loaded, setLoaded] = useState(false);
  const primary = product.images?.[0];
  const secondary = product.images?.[1];
  const soldOut = product.countInStock === 0;

  return (
    <Link
      to={`/product/${product._id}`}
      className={`group block rounded-2xl focus-visible:outline-offset-4 ${className}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-mist">
        {!loaded && <div className="skeleton absolute inset-0" aria-hidden="true" />}
        {primary && (
          <img
            src={primary.url}
            alt={primary.altText || product.name}
            loading="lazy"
            draggable="false"
            onLoad={() => setLoaded(true)}
            className={`h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.03] ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
        {secondary && (
          <img
            src={secondary.url}
            alt=""
            loading="lazy"
            draggable="false"
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}
        {soldOut && (
          <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-harbor">
            Sold out
          </span>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-[15px] font-medium leading-snug text-harbor">
            {product.name}
          </h3>
          {product.brand && (
            <p className="mt-0.5 truncate text-sm text-slate">{product.brand}</p>
          )}
        </div>
        <p className="tabular shrink-0 text-[15px] font-semibold text-harbor">
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
