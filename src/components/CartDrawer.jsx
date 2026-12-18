import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { formatPrice } from "../data/data";
import { ProductSVG } from "../data/svgIllustration";

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onCheckout,
}) {
  if (!isOpen) return null;

  const totalQty = items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/35 backdrop-blur-sm"
      />
      <aside className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col z-10">
        <div className="px-6 py-5 border-b border-[#D2D2D7]/50 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-[#1D1D1F]">
              Votre panier
            </h2>
            <p className="text-[12px] text-[#86868B]">
              {totalQty} article{totalQty > 1 ? "s" : ""}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Fermer le panier"
            className="w-8 h-8 rounded-full bg-[#F5F5F7] hover:bg-[#D2D2D7]/60 flex items-center justify-center text-[#1D1D1F] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <ShoppingBag
                className="w-12 h-12 text-[#D2D2D7] mb-4"
                strokeWidth={1.3}
              />
              <p className="text-[15px] font-medium text-[#1D1D1F]">
                Votre panier est vide.
              </p>
              <p className="text-[13px] text-[#86868B] mt-1">
                Découvrez nos créations audio et bureau.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className="flex gap-4 p-3 rounded-2xl bg-[#F5F5F7]/70 border border-[#D2D2D7]/40"
              >
                <div className="w-20 h-20 rounded-xl bg-white p-2 shrink-0 flex items-center justify-center">
                  <ProductSVG type={item.svgType} finishId={item.finishId} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-[14px] font-semibold text-[#1D1D1F] truncate">
                      {item.name}
                    </h4>
                    <button
                      onClick={() => onRemove(item.key)}
                      aria-label="Supprimer"
                      className="text-[#86868B] hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-[12px] text-[#86868B]">
                    {item.edition} • {item.finishName}
                  </p>
                  {item.warranty && (
                    <p className="text-[11px] text-[#0071E3] font-medium mt-0.5">
                      + {item.warranty}
                    </p>
                  )}
                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full bg-white border border-[#D2D2D7]/70">
                      <button
                        onClick={() => onUpdateQty(item.key, -1)}
                        className="w-7 h-7 flex items-center justify-center text-[#1D1D1F] hover:bg-[#F5F5F7] rounded-l-full"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-[12px] font-semibold">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => onUpdateQty(item.key, 1)}
                        className="w-7 h-7 flex items-center justify-center text-[#1D1D1F] hover:bg-[#F5F5F7] rounded-r-full"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-[14px] font-semibold text-[#1D1D1F]">
                      {formatPrice(item.unitPrice * item.qty)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="px-6 py-6 bg-[#F5F5F7] border-t border-[#D2D2D7]/50 space-y-4">
            <div className="space-y-1.5 text-[14px]">
              <div className="flex justify-between text-[#86868B]">
                <span>Sous-total</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#86868B]">
                <span>Livraison</span>
                <span className="text-emerald-600 font-medium">Gratuite</span>
              </div>
              <div className="flex justify-between text-[16px] font-bold text-[#1D1D1F] pt-2 border-t border-[#D2D2D7]/60">
                <span>Total</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
            </div>
            <button
              onClick={onCheckout}
              className="w-full py-3.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[15px] font-medium transition-all active:scale-[0.98]"
            >
              Passer la commande
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
