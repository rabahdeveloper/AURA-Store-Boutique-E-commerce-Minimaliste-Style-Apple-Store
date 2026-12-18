import { ChevronRight } from "lucide-react";
import { ProductSVG } from "../data/svgIllustration";

export function Hero({ onBuy }) {
  return (
    <section className="relative bg-[#F5F5F7] overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <p className="inline-block text-[12px] font-semibold tracking-wider uppercase text-[#0071E3] mb-3">
          Nouvelle Édition
        </p>
        <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-tight text-[#1D1D1F] leading-[1.06]">
          Aura Studio Max.
        </h1>
        <p className="mt-4 text-lg sm:text-2xl font-normal text-[#86868B] max-w-2xl mx-auto tracking-tight">
          Le son pur. Redessiné dans le silence absolu.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onBuy}
            className="px-6 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[15px] font-medium transition-all shadow-sm hover:shadow-md active:scale-95"
          >
            Acheter
          </button>
          <a
            href="#silence-section"
            className="px-6 py-2.5 rounded-full border border-[#0071E3] text-[#0071E3] hover:bg-[#0071E3]/5 text-[15px] font-medium transition-all flex items-center gap-1"
          >
            Découvrir
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        <div className="mt-12 sm:mt-16 flex justify-center">
          <div className="w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center">
            <ProductSVG type="headphones" finishId="titanium" />
          </div>
        </div>
        <p className="mt-4 text-[13px] text-[#86868B]">
          À partir de 549 € • Livraison gratuite
        </p>
      </div>
    </section>
  );
}
