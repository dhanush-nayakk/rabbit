import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { HiOutlineUser, HiOutlineShoppingBag } from "react-icons/hi";
import { HiBars2 } from "react-icons/hi2";
import { IoCloseOutline } from "react-icons/io5";
import SearchBar from "./SearchBar";
import CartDrawer from "../Layout/CartDrawer";

const navLinks = [
  { label: "Men", to: "/collections/all?gender=Men" },
  { label: "Women", to: "/collections/all?gender=Women" },
  { label: "Top wear", to: "/collections/all?category=Top Wear" },
  { label: "Bottom wear", to: "/collections/all?category=Bottom Wear" },
];

// The header reacts to scrolling: it gains a shadow once the page moves,
// hides while scrolling down to give products the full screen, and comes
// straight back on any scroll up.
const useHeaderScroll = (locked) => {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    let frame = null;
    const update = () => {
      frame = null;
      const y = window.scrollY;
      setScrolled(y > 40);
      const delta = y - lastY.current;
      if (Math.abs(delta) < 6) return;
      setHidden(delta > 0 && y > 320);
      lastY.current = y;
    };
    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  return { scrolled, hidden: hidden && !locked };
};

const Navbar = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { cart } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const location = useLocation();

  const { scrolled, hidden } = useHeaderScroll(cartOpen || menuOpen || searchOpen);

  const cartItemCount =
    cart?.products?.reduce((total, product) => total + product.quantity, 0) || 0;

  const currentUrl = decodeURIComponent(location.pathname + location.search);
  const isActive = (to) => currentUrl === to;

  // Close the mobile menu whenever the route changes
  useEffect(() => setMenuOpen(false), [location]);

  // Lock page scroll while a drawer is open
  useEffect(() => {
    document.body.style.overflow = cartOpen || menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen, menuOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setCartOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const iconButton =
    "relative inline-flex h-10 w-10 items-center justify-center rounded-full text-harbor transition-colors hover:bg-mist";

  const headerClass = [
    "sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur-md transition-[transform,box-shadow] duration-300 ease-out motion-reduce:transition-none",
    scrolled ? "shadow-[0_8px_24px_-16px_rgba(18,48,74,0.35)]" : "",
    hidden ? "-translate-y-full" : "translate-y-0",
  ].join(" ");

  return (
    <>
      <header className={headerClass}>
        <nav className="container relative mx-auto flex h-16 items-center justify-between gap-4 px-4 md:h-[72px] md:px-6">
          {/* Logo left, links centered, actions right (desktop) */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setMenuOpen(true)}
              className={`${iconButton} -ml-2 lg:hidden`}
              aria-label="Open menu"
            >
              <HiBars2 className="h-6 w-6" />
            </button>
            <Link
              to="/"
              className="font-display text-2xl leading-none tracking-tight lg:text-[1.75rem]"
            >
              Rabbit
            </Link>
            <ul className="hidden items-center gap-8 lg:absolute lg:left-1/2 lg:top-1/2 lg:flex lg:-translate-x-1/2 lg:-translate-y-1/2">
              {navLinks.map(({ label, to }) => {
                const active = isActive(to);
                const tone = `${active ? "text-harbor" : "text-slate"} hover:text-harbor after:bg-harbor`;
                return (
                  <li key={label}>
                    <Link
                      to={to}
                      aria-current={active ? "page" : undefined}
                      className={`relative py-2 text-[15px] font-medium transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-left after:transition-transform after:duration-200 hover:after:scale-x-100 ${tone} ${
                        active ? "after:scale-x-100" : "after:scale-x-0"
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex items-center gap-1">
            {user?.role === "admin" && (
              <Link
                to="/admin"
                className="mr-2 hidden rounded-full border border-harbor/20 px-3 py-1 text-sm font-medium text-harbor transition-colors hover:border-harbor sm:block"
              >
                Admin
              </Link>
            )}
            <SearchBar buttonClass={iconButton} onOpenChange={setSearchOpen} />
            <Link
              to={user ? "/profile" : "/login"}
              className={iconButton}
              aria-label={user ? "Your account" : "Log in"}
            >
              <HiOutlineUser className="h-[22px] w-[22px]" />
            </Link>
            <button
              onClick={() => setCartOpen(true)}
              className={`${iconButton} -mr-2`}
              aria-label={`Open cart, ${cartItemCount} ${cartItemCount === 1 ? "item" : "items"}`}
            >
              <HiOutlineShoppingBag className="h-[22px] w-[22px]" />
              {cartItemCount > 0 && (
                <span className="tabular absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-umbrella px-1 text-[11px] font-semibold leading-none text-white">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Drawers render on <body>: the header's blur and transform would
          otherwise trap these fixed panels inside the header bar. */}
      {createPortal(
        <>
          <CartDrawer drawerOpen={cartOpen} toggleCartDrawer={() => setCartOpen((o) => !o)} />

          <div
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
            className={`fixed inset-0 z-50 bg-harbor/40 transition-opacity duration-300 lg:hidden ${
              menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          />
          <aside
            aria-label="Menu"
            inert={!menuOpen}
            className={`fixed inset-y-0 left-0 z-50 flex w-[85%] max-w-sm flex-col bg-white transition-transform duration-300 ease-out lg:hidden ${
              menuOpen ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <div className="flex h-16 items-center justify-between border-b border-line px-4">
              <span className="font-display text-2xl">Rabbit</span>
              <button
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-mist"
                aria-label="Close menu"
              >
                <IoCloseOutline className="h-6 w-6" />
              </button>
            </div>
            <ul className="flex-1 px-4 py-6">
              {navLinks.map(({ label, to }) => (
                <li key={label}>
                  <Link to={to} className="font-wide block border-b border-line py-4 text-2xl font-semibold">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="border-t border-line p-4">
              <Link to={user ? "/profile" : "/login"} className="btn-outline w-full">
                {user ? "Your account" : "Log in"}
              </Link>
            </div>
          </aside>
        </>,
        document.body
      )}
    </>
  );
};

export default Navbar;
