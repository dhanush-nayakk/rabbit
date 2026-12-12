import { IoCloseOutline } from "react-icons/io5";
import { HiOutlineShoppingBag } from "react-icons/hi";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import CartContent from "../Cart/CartContent";
import { formatPrice } from "../../utils/format";

const CartDrawer = ({ drawerOpen, toggleCartDrawer }) => {
  const navigate = useNavigate();
  const { user, guestId } = useSelector((state) => state.auth);
  const { cart } = useSelector((state) => state.cart);
  const userId = user ? user._id : null;

  const items = cart?.products || [];
  const itemCount = items.reduce((n, p) => n + p.quantity, 0);
  const subtotal = items.reduce((sum, p) => sum + p.price * p.quantity, 0);

  const handleCheckout = () => {
    toggleCartDrawer();
    navigate(user ? "/checkout" : "/login?redirect=checkout");
  };

  return (
    <>
      <div
        onClick={toggleCartDrawer}
        aria-hidden="true"
        className={`fixed inset-0 z-50 bg-harbor/40 transition-opacity duration-300 ${
          drawerOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your cart"
        inert={!drawerOpen}
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white transition-transform duration-300 ease-out ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-5 md:h-[72px]">
          <h2 className="font-wide text-lg font-bold">
            Your cart{" "}
            {itemCount > 0 && <span className="tabular font-medium text-slate">({itemCount})</span>}
          </h2>
          <button
            onClick={toggleCartDrawer}
            className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-mist"
            aria-label="Close cart"
          >
            <IoCloseOutline className="h-6 w-6" />
          </button>
        </div>

        {items.length > 0 ? (
          <>
            <div className="flex-1 overflow-y-auto px-5">
              <CartContent cart={cart} userId={userId} guestId={guestId} />
            </div>
            <div className="border-t border-line bg-white px-5 pb-5 pt-5">
              <h3 className="text-[15px] font-semibold">Summary</h3>
              {/* Mirrors the checkout page: shipping is free and the total is the subtotal */}
              <dl className="mt-3 space-y-2 rounded-2xl border border-line p-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate">Items</dt>
                  <dd className="tabular">{itemCount}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate">Subtotal</dt>
                  <dd className="tabular">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate">Shipping</dt>
                  <dd>Free</dd>
                </div>
                <div className="flex items-baseline justify-between border-t border-line pt-3">
                  <dt className="font-semibold">Total</dt>
                  <dd className="tabular text-lg font-bold">{formatPrice(subtotal)}</dd>
                </div>
              </dl>
              <button
                onClick={handleCheckout}
                className="btn-primary mt-4 w-full justify-between px-6 py-4"
              >
                <span>Check out</span>
                <span className="tabular">{formatPrice(subtotal)}</span>
              </button>
              <button
                onClick={toggleCartDrawer}
                className="mt-2 w-full py-2 text-sm text-slate underline-offset-4 hover:text-harbor hover:underline"
              >
                Continue shopping
              </button>
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-mist">
              <HiOutlineShoppingBag className="h-7 w-7" aria-hidden="true" />
            </span>
            <p className="font-wide mt-5 text-lg font-bold">Your cart is empty</p>
            <p className="mt-1 text-sm text-slate">Add a few pieces and they'll show up here.</p>
            <Link to="/collections/all" onClick={toggleCartDrawer} className="btn-primary mt-6">
              Browse the shop
            </Link>
          </div>
        )}
      </aside>
    </>
  );
};

export default CartDrawer;
