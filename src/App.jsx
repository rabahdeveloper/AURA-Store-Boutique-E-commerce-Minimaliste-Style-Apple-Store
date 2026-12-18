import { useEffect, useMemo, useState } from "react";
import { CATEGORIES, PRODUCTS } from "./data/data";
import { Check, Package, RotateCcw, Search, ShieldCheck } from "lucide-react";
import { CheckoutModal } from "./components/CheckoutModal";
import { CartDrawer } from "./components/CartDrawer";
import { Configurator } from "./components/Configurator";
import { ProductCard } from "./components/ProductCard";
import { Hero } from "./components/Hero";
import Navbar from "./components/NevBar";

function App() {
  const [activeCategory, setActiveCategory] = useState("Tout");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("aura_cart_react");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("aura_cart_react", JSON.stringify(cart));
  }, [cart]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchCat =
        activeCategory === "Tout" || p.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);
  const cartTotal = useMemo(
    () => cart.reduce((s, i) => s + i.unitPrice * i.qty, 0),
    [cart],
  );
  const handleAddToCart = (newItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.key === newItem.key);
      if (existing) {
        return prev.map((i) =>
          i.key === newItem.key ? { ...i, qty: i.qty + 1 } : i,
        );
      }
      return [...prev, newItem];
    });
    setSelectedProduct(null);
    showToast(`${newItem.name} ajouté au panier`);
    setTimeout(() => setIsCartOpen(true), 250);
  };

  const handleUpdateQty = (key, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0),
    );
  };

  const handleRemoveItem = (key) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  };

  const handleFilterNav = (cat) => {
    setActiveCategory(cat);
    document
      .getElementById("catalogue")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSearchFocus = () => {
    document
      .getElementById("catalogue")
      ?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("aura-search")?.focus(), 400);
  };

  const handleResetFilters = () => {
    setActiveCategory("Tout");
    setSearchQuery("");
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-white text-[#1D1D1F] font-sans antialiased selection:bg-[#0071E3] selection:text-white"
    >
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onFilterNav={handleFilterNav}
        onSearchFocus={handleSearchFocus}
        onReset={handleResetFilters}
      />

      <main>
        <Hero onBuy={() => setSelectedProduct(PRODUCTS[0])} />

        {/* Catalogue filtrable */}
        <section id="catalogue" className="py-16 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F]">
                  La collection.
                </h2>
                <p className="mt-1.5 text-[15px] sm:text-[17px] text-[#86868B]">
                  L'essentiel de votre espace audio et bureau.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#86868B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="aura-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher..."
                    className="w-full sm:w-48 lg:w-56 pl-9 pr-4 py-2 rounded-full bg-[#F5F5F7] text-[13px] text-[#1D1D1F] placeholder-[#86868B] border border-transparent focus:border-[#0071E3]/40 focus:bg-white focus:outline-none transition-all"
                  />
                </div>

                <div className="flex items-center gap-1 p-1 rounded-full bg-[#F5F5F7] overflow-x-auto">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap transition-all ${
                        activeCategory === cat
                          ? "bg-white text-[#1D1D1F] shadow-sm"
                          : "text-[#86868B] hover:text-[#1D1D1F]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={setSelectedProduct}
                  />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center">
                <p className="text-lg font-medium text-[#1D1D1F]">
                  Aucun produit trouvé.
                </p>
                <p className="text-sm text-[#86868B] mt-1">
                  Essayez un autre mot-clé ou réinitialisez les filtres.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="mt-4 px-5 py-2 rounded-full bg-[#F5F5F7] hover:bg-[#D2D2D7]/50 text-sm font-medium text-[#1D1D1F] transition-colors"
                >
                  Afficher toute la collection
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Section Technologie */}
        <section
          id="silence-section"
          className="bg-[#1D1D1F] text-white py-20 sm:py-32"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-widest text-[#0071E3] mb-4">
                  Ingénierie acoustique
                </p>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
                  Conçu pour le silence.
                </h2>
                <p className="mt-6 text-lg text-[#A1A1A6] leading-relaxed">
                  Notre puce acoustique H3 analyse votre environnement 48 000
                  fois par seconde. Les bruits extérieurs s'effacent
                  instantanément pour ne laisser place qu'aux nuances les plus
                  subtiles de votre musique.
                </p>
                <div className="mt-10 grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
                  <div>
                    <p className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                      45 dB
                    </p>
                    <p className="text-sm text-[#A1A1A6] mt-1">
                      Réduction active adaptative
                    </p>
                  </div>
                  <div>
                    <p className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                      38 h
                    </p>
                    <p className="text-sm text-[#A1A1A6] mt-1">
                      D'autonomie avec ANC
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedProduct(PRODUCTS[0])}
                  className="mt-10 px-6 py-3 rounded-full bg-white text-[#1D1D1F] hover:bg-[#F5F5F7] text-[15px] font-medium transition-all active:scale-95"
                >
                  Configurer Aura Studio Max
                </button>
              </div>

              <div className="relative rounded-3xl bg-white/[0.04] border border-white/10 p-10 sm:p-16 flex items-center justify-center overflow-hidden">
                <svg
                  viewBox="0 0 360 220"
                  className="w-full h-auto"
                  fill="none"
                >
                  <defs>
                    <linearGradient
                      id="waveGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#0071E3" stopOpacity="0.1" />
                      <stop offset="50%" stopColor="#0071E3" stopOpacity="1" />
                      <stop
                        offset="100%"
                        stopColor="#64D2FF"
                        stopOpacity="0.1"
                      />
                    </linearGradient>
                  </defs>
                  <path
                    d="M10 110 Q 55 30, 100 110 T 190 110 T 280 110 T 350 110"
                    stroke="url(#waveGrad)"
                    strokeWidth="2"
                  />
                  <path
                    d="M10 110 Q 55 60, 100 110 T 190 110 T 280 110 T 350 110"
                    stroke="#FFFFFF"
                    strokeOpacity="0.25"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M10 110 Q 55 190, 100 110 T 190 110 T 280 110 T 350 110"
                    stroke="#FFFFFF"
                    strokeOpacity="0.12"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="120"
                    y1="110"
                    x2="240"
                    y2="110"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="180"
                    cy="110"
                    r="36"
                    stroke="#0071E3"
                    strokeOpacity="0.3"
                    strokeWidth="1"
                  />
                  <circle
                    cx="180"
                    cy="110"
                    r="64"
                    stroke="#FFFFFF"
                    strokeOpacity="0.08"
                    strokeWidth="1"
                  />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Bandeau engagements */}
        <section className="bg-[#F5F5F7] border-b border-[#D2D2D7]/50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <Package
                className="w-7 h-7 text-[#1D1D1F] mb-3"
                strokeWidth={1.5}
              />
              <h3 className="text-[14px] font-semibold text-[#1D1D1F]">
                Livraison gratuite
              </h3>
              <p className="text-[13px] text-[#86868B] mt-1">
                Expédition rapide en 24/48h sur toute la boutique.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <ShieldCheck
                className="w-7 h-7 text-[#1D1D1F] mb-3"
                strokeWidth={1.5}
              />
              <h3 className="text-[14px] font-semibold text-[#1D1D1F]">
                Garantie AuraCare+
              </h3>
              <p className="text-[13px] text-[#86868B] mt-1">
                Protection complète jusqu'à 2 ans et remplacement express.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <RotateCcw
                className="w-7 h-7 text-[#1D1D1F] mb-3"
                strokeWidth={1.5}
              />
              <h3 className="text-[14px] font-semibold text-[#1D1D1F]">
                Retours sous 30 jours
              </h3>
              <p className="text-[13px] text-[#86868B] mt-1">
                Changez d'avis sans frais, simple et transparent.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#F5F5F7] text-[#6E6E73] text-[12px] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>
              © 2026 AURA Inc. — Projet de démonstration portfolio (React +
              Tailwind CSS).
            </p>
            <div className="flex items-center gap-6">
              <span>Confidentialité</span>
              <span>Conditions de vente</span>
              <span>France (EUR €)</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Modales & Drawers */}
      {selectedProduct && (
        <Configurator
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        total={cartTotal}
        onClose={() => setIsCheckoutOpen(false)}
        onConfirmOrder={() => setCart([])}
      />

      {/* Toast notification */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] px-5 py-3 rounded-full bg-[#1D1D1F] text-white text-[13px] font-medium shadow-xl flex items-center gap-2.5">
          <Check className="w-4 h-4 text-emerald-400" strokeWidth={2.5} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
