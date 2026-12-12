import { useDispatch } from "react-redux";
import { HiMinus, HiPlus } from "react-icons/hi2";
import { updateCartItemQuantity, removeFromCart } from "../../redux/slices/cartSlice";
import { formatPrice } from "../../utils/format";

const CartContent = ({ cart, userId, guestId }) => {
  const dispatch = useDispatch();

  const handleQuantityChange = (productId, delta, quantity, size, color) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1) {
      dispatch(
        updateCartItemQuantity({ productId, quantity: newQuantity, guestId, userId, size, color })
      );
    }
  };

  const handleRemoveFromCart = (productId, size, color) => {
    dispatch(removeFromCart({ productId, guestId, userId, size, color }));
  };

  return (
    <ul className="divide-y divide-line">
      {cart.products.map((product) => (
        <li
          key={`${product.productId}-${product.size}-${product.color}`}
          className="flex gap-4 py-5"
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-28 w-[5.5rem] shrink-0 rounded-xl bg-mist object-cover"
          />
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-[15px] font-medium leading-snug">{product.name}</h3>
              <p className="tabular shrink-0 text-[15px] font-semibold">
                {formatPrice(product.price * product.quantity)}
              </p>
            </div>
            <p className="mt-1 text-sm text-slate">
              {product.color} / {product.size}
            </p>
            <div className="mt-auto flex items-center justify-between pt-3">
              <div className="flex items-center rounded-full border border-line">
                <button
                  onClick={() =>
                    handleQuantityChange(product.productId, -1, product.quantity, product.size, product.color)
                  }
                  disabled={product.quantity <= 1}
                  className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-mist disabled:opacity-30"
                  aria-label={`Decrease quantity of ${product.name}`}
                >
                  <HiMinus className="h-4 w-4" />
                </button>
                <span className="tabular w-8 text-center text-sm font-semibold" aria-live="polite">
                  {product.quantity}
                </span>
                <button
                  onClick={() =>
                    handleQuantityChange(product.productId, 1, product.quantity, product.size, product.color)
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-mist"
                  aria-label={`Increase quantity of ${product.name}`}
                >
                  <HiPlus className="h-4 w-4" />
                </button>
              </div>
              <button
                onClick={() => handleRemoveFromCart(product.productId, product.size, product.color)}
                className="text-sm text-slate underline underline-offset-4 transition-colors hover:text-umbrella"
              >
                Remove
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default CartContent;
