import { useEffect, useRef, useState } from "react";
import { IoIosSearch, IoIosClose } from "react-icons/io";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setFilters } from "../../redux/slices/productsSlice";

const SearchBar = ({ buttonClass, onOpenChange }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    onOpenChange?.(isOpen);
  }, [isOpen, onOpenChange]);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    const term = searchTerm.trim();
    if (!term) return;
    // The collection page fetches from the URL, so navigating is enough
    dispatch(setFilters({ search: term }));
    navigate(`/collections/all?search=${encodeURIComponent(term)}`);
    setIsOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={
          buttonClass ||
          "inline-flex h-10 w-10 items-center justify-center rounded-full text-harbor transition-colors hover:bg-mist"
        }
        aria-label="Search products"
        aria-expanded={isOpen}
      >
        <IoIosSearch className="h-6 w-6" />
      </button>

      {isOpen && (
        <div className="absolute inset-x-0 top-0 z-50 h-full animate-fade-in bg-white text-harbor">
          <form
            onSubmit={handleSearch}
            role="search"
            className="container mx-auto flex h-full items-center gap-3 px-4 md:px-6"
          >
            <IoIosSearch className="h-6 w-6 shrink-0 text-slate" aria-hidden="true" />
            <label htmlFor="site-search" className="sr-only">
              Search products
            </label>
            <input
              id="site-search"
              ref={inputRef}
              type="search"
              placeholder="Search shirts, shorts, linen…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="h-full flex-1 bg-transparent text-lg text-harbor placeholder:text-slate/70 focus:outline-none"
            />
            <button type="submit" className="btn-primary hidden py-2 sm:inline-flex">
              Search
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-mist"
              aria-label="Close search"
            >
              <IoIosClose className="h-7 w-7" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default SearchBar;
