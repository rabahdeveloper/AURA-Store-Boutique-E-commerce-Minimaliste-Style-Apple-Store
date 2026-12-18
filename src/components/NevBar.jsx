import { Search, ShoppingBag } from "lucide-react";
import { CATEGORIES } from "../data/data";

const Navbar = ({
  cartCount,
  onOpenCart,
  onFilterNav,
  onSearchFocus,
  onReset,
}) => {
  return (
    <header className="sticky top-0 z-40 h-14 bg-white/80 backdrop-blur-md border-b border-[#D2D2D7]/40">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onReset();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2 group shrink-0"
        >
          <svg
            className="w-5 h-5 text-[#1D1D1F] transition-transform duration-300 group-hover:scale-110"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="3" fill="currentColor" />
          </svg>
          <span className="font-semibold text-[15px] tracking-tight text-[#1D1D1F]">
            AURA
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-[12px] font-medium text-[#1D1D1F]/80">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => onFilterNav(cat)}
              className="hover:text-[#1D1D1F] transition-colors"
            >
              {cat === "Tout" ? "Tout voir" : cat}
            </button>
          ))}
          <a
            href="#silence-section"
            className="hover:text-[#1D1D1F] transition-colors"
          >
            Technologie
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onSearchFocus}
            aria-label="Rechercher"
            className="p-2 text-[#1D1D1F]/80 hover:text-[#1D1D1F] transition-colors rounded-full hover:bg-black/5"
          >
            <Search className="w-4.25 h-4.25" strokeWidth={1.8} />
          </button>

          <button
            onClick={onOpenCart}
            aria-label="Ouvrir le panier"
            className="relative p-2 text-[#1D1D1F]/80 hover:text-[#1D1D1F] transition-colors rounded-full hover:bg-black/5 flex items-center gap-1.5"
          >
            <ShoppingBag className="w-4.5 h-4.5" strokeWidth={1.8} />
            {cartCount > 0 && (
              <span className="min-w-4.5 h-4.5 px-1 rounded-full bg-[#1D1D1F] text-white text-[10px] font-semibold flex items-center justify-center leading-none">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
