import { X } from "lucide-react";
import { FINISHES, formatPrice, WARRANTIES } from "../data/data";
import { ProductSVG } from "../data/svgIllustration";
import { useState } from "react";

export function Configurator({ product, onClose, onAddToCart }) {
  const [editionId, setEditionId] = useState(product.editions[0].id);
  const [finishId, setFinishId] = useState(product.finishes[0]);
  const [warrantyId, setWarrantyId] = useState("none");

  const selectedEdition = product.editions.find((e) => e.id === editionId);
  const selectedWarranty = WARRANTIES.find((w) => w.id === warrantyId);
  const totalPrice =
    product.basePrice +
    (selectedEdition?.priceAdd || 0) +
    (selectedWarranty?.priceAdd || 0);

  const handleAdd = () => {
    onAddToCart({
      key: `${product.id}_${editionId}_${finishId}_${warrantyId}`,
      productId: product.id,
      name: product.name,
      svgType: product.svgType,
      edition: selectedEdition.label,
      finishId,
      finishName: FINISHES[finishId].name,
      warranty: warrantyId === "auracare" ? "AuraCare+ (2 ans)" : null,
      unitPrice: totalPrice,
      qty: 1,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
      />
      <div className="relative w-full h-full sm:h-auto sm:max-h-[90vh] sm:max-w-5xl bg-white sm:rounded-3xl shadow-2xl overflow-y-auto z-10">
        <button
          onClick={onClose}
          aria-label="Fermer"
          className="sticky sm:absolute top-4 right-4 z-20 ml-auto mr-4 mt-4 sm:m-0 w-9 h-9 rounded-full bg-[#F5F5F7] hover:bg-[#D2D2D7]/60 flex items-center justify-center text-[#1D1D1F] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[540px]">
          {/* Colonne gauche sticky */}
          <div className="lg:col-span-6 bg-[#F5F5F7] p-8 sm:p-12 flex flex-col items-center justify-center lg:sticky lg:top-0">
            <div className="w-56 h-56 sm:w-72 sm:h-72 flex items-center justify-center">
              <ProductSVG type={product.svgType} finishId={finishId} />
            </div>
            <p className="mt-6 text-[13px] font-medium text-[#86868B] tracking-tight">
              Finition :{" "}
              <span className="text-[#1D1D1F]">{FINISHES[finishId].name}</span>
            </p>
          </div>

          {/* Colonne droite options numérotées */}
          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0071E3] mb-1">
                {product.badge || product.category}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F]">
                {product.name}
              </h2>
              <p className="text-[14px] text-[#86868B] mt-1.5 leading-relaxed">
                {product.description}
              </p>

              {/* 1. Modèle */}
              <div className="mt-8">
                <h3 className="text-[14px] font-semibold text-[#1D1D1F] mb-3">
                  1. Modèle.{" "}
                  <span className="font-normal text-[#86868B]">
                    Choisissez votre édition.
                  </span>
                </h3>
                <div className="grid grid-cols-1 gap-2.5">
                  {product.editions.map((ed) => {
                    const active = ed.id === editionId;
                    return (
                      <button
                        key={ed.id}
                        onClick={() => setEditionId(ed.id)}
                        className={`w-full text-left p-4 rounded-2xl border flex items-center justify-between transition-all ${
                          active
                            ? "border-[#0071E3] ring-1 ring-[#0071E3] bg-[#FBFBFD]"
                            : "border-[#D2D2D7]/80 hover:border-[#1D1D1F]/40"
                        }`}
                      >
                        <div>
                          <p className="text-[14px] font-semibold text-[#1D1D1F]">
                            {ed.label}
                          </p>
                          <p className="text-[12px] text-[#86868B] mt-0.5">
                            {ed.sub}
                          </p>
                        </div>
                        <span className="text-[13px] font-medium text-[#1D1D1F]">
                          {ed.priceAdd === 0
                            ? "Inclus"
                            : `+ ${formatPrice(ed.priceAdd)}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Finition */}
              <div className="mt-8">
                <h3 className="text-[14px] font-semibold text-[#1D1D1F] mb-3">
                  2. Finition.{" "}
                  <span className="font-normal text-[#86868B]">
                    Sélectionnez votre couleur.
                  </span>
                </h3>
                <div className="flex items-center gap-4 flex-wrap">
                  {product.finishes.map((fid) => {
                    const f = FINISHES[fid];
                    const active = fid === finishId;
                    return (
                      <button
                        key={fid}
                        onClick={() => setFinishId(fid)}
                        className="flex flex-col items-center gap-2 group"
                        title={f.name}
                      >
                        <span
                          className={`w-9 h-9 rounded-full border border-black/15 transition-all ${
                            active
                              ? "ring-2 ring-[#0071E3] ring-offset-2 scale-105"
                              : "hover:scale-105"
                          }`}
                          style={{ backgroundColor: f.hex }}
                        />
                        <span
                          className={`text-[11px] ${
                            active
                              ? "font-semibold text-[#1D1D1F]"
                              : "text-[#86868B]"
                          }`}
                        >
                          {f.name.split(" ")[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Protection AuraCare+ */}
              <div className="mt-8">
                <h3 className="text-[14px] font-semibold text-[#1D1D1F] mb-3">
                  3. Capacité / Garantie.{" "}
                  <span className="font-normal text-[#86868B]">
                    Tranquillité totale.
                  </span>
                </h3>
                <div className="grid grid-cols-1 gap-2.5">
                  {WARRANTIES.map((w) => {
                    const active = w.id === warrantyId;
                    return (
                      <button
                        key={w.id}
                        onClick={() => setWarrantyId(w.id)}
                        className={`w-full text-left p-4 rounded-2xl border flex items-center justify-between transition-all ${
                          active
                            ? "border-[#0071E3] ring-1 ring-[#0071E3] bg-[#FBFBFD]"
                            : "border-[#D2D2D7]/80 hover:border-[#1D1D1F]/40"
                        }`}
                      >
                        <div>
                          <p className="text-[14px] font-semibold text-[#1D1D1F]">
                            {w.label}
                          </p>
                          <p className="text-[12px] text-[#86868B] mt-0.5">
                            {w.sub}
                          </p>
                        </div>
                        <span className="text-[13px] font-medium text-[#1D1D1F]">
                          {w.priceAdd === 0
                            ? "Inclus"
                            : `+ ${formatPrice(w.priceAdd)}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#D2D2D7]/60">
              <div className="flex items-baseline justify-between mb-4">
                <div>
                  <p className="text-[12px] text-[#86868B]">Total TTC</p>
                  <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F]">
                    {formatPrice(totalPrice)}
                  </p>
                </div>
                <p className="text-[12px] text-emerald-600 font-medium">
                  ● En stock — Livraison gratuite
                </p>
              </div>
              <button
                onClick={handleAdd}
                className="w-full py-3.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[15px] font-medium transition-all shadow-sm active:scale-[0.98]"
              >
                Ajouter au panier
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
