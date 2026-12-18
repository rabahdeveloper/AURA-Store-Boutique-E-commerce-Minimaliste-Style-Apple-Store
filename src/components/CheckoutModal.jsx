import { Check, X } from "lucide-react";
import { formatPrice } from "../data/data";
import { useState } from "react";

export function CheckoutModal({ isOpen, total, onClose, onConfirmOrder }) {
  const [orderNumber, setOrderNumber] = useState(null);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const num = "AU-" + Math.floor(100000 + Math.random() * 900000);
    setOrderNumber(num);
    onConfirmOrder();
  };

  const handleClose = () => {
    setOrderNumber(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-black/45 backdrop-blur-sm"
      />
      <div className="relative z-10 w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto">
        {!orderNumber ? (
          <div className="p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-[#1D1D1F]">
                  Paiement sécurisé
                </h2>
                <p className="text-[12px] text-[#86868B]">
                  Simulation interactive — aucune carte réelle débitée
                </p>
              </div>
              <button
                onClick={handleClose}
                className="w-8 h-8 rounded-full bg-[#F5F5F7] flex items-center justify-center text-[#1D1D1F]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[12px] font-medium text-[#1D1D1F] mb-1">
                  Nom complet
                </label>
                <input
                  type="text"
                  required
                  defaultValue="Alex Martin"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D2D2D7]/80 text-[14px] focus:outline-none focus:border-[#0071E3]"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#1D1D1F] mb-1">
                  Adresse de livraison
                </label>
                <input
                  type="text"
                  required
                  defaultValue="14 Rue de la Paix, 75002 Paris"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D2D2D7]/80 text-[14px] focus:outline-none focus:border-[#0071E3]"
                />
              </div>
              <div className="pt-2 border-t border-[#D2D2D7]/50">
                <label className="block text-[12px] font-medium text-[#1D1D1F] mb-1">
                  Numéro de carte (Test Stripe)
                </label>
                <input
                  type="text"
                  required
                  defaultValue="4242 4242 4242 4242"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D2D2D7]/80 text-[14px] font-mono focus:outline-none focus:border-[#0071E3]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-medium text-[#1D1D1F] mb-1">
                    Expiration
                  </label>
                  <input
                    type="text"
                    required
                    defaultValue="12/28"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D2D2D7]/80 text-[14px] font-mono focus:outline-none focus:border-[#0071E3]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#1D1D1F] mb-1">
                    CVC
                  </label>
                  <input
                    type="text"
                    required
                    defaultValue="424"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D2D2D7]/80 text-[14px] font-mono focus:outline-none focus:border-[#0071E3]"
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between text-[15px] font-semibold text-[#1D1D1F]">
                <span>Montant à régler</span>
                <span>{formatPrice(total)}</span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[15px] font-medium transition-all active:scale-[0.98]"
              >
                Confirmer la commande
              </button>
            </form>
          </div>
        ) : (
          <div className="p-8 sm:p-10 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center mb-5">
              <Check className="w-8 h-8" strokeWidth={2.5} />
            </div>
            <h3 className="text-2xl font-bold tracking-tight text-[#1D1D1F]">
              Merci pour votre commande.
            </h3>
            <p className="text-[14px] text-[#86868B] mt-2 leading-relaxed">
              Votre colis est en cours de préparation dans nos ateliers. Un
              e-mail de confirmation vient de vous être envoyé.
            </p>
            <div className="mt-6 p-4 rounded-2xl bg-[#F5F5F7] inline-block">
              <p className="text-[11px] uppercase tracking-wider text-[#86868B] font-semibold">
                Numéro de suivi
              </p>
              <p className="text-lg font-mono font-bold text-[#1D1D1F] mt-0.5">
                {orderNumber}
              </p>
            </div>
            <div className="mt-8">
              <button
                onClick={handleClose}
                className="px-8 py-3 rounded-full bg-[#1D1D1F] hover:bg-black text-white text-[14px] font-medium transition-colors"
              >
                Continuer vos achats
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
