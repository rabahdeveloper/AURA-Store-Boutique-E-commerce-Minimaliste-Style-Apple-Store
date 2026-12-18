import { FINISHES, formatPrice } from "../data/data";
import { ProductSVG } from "../data/svgIllustration";

export function ProductCard({ product, onSelect }) {
  return (
    <article
      onClick={() => onSelect(product)}
      className="group cursor-pointer rounded-3xl bg-[#F5F5F7] p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:bg-[#EFEFF2]"
    >
      <div>
        <div className="flex items-center justify-between min-h-5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0071E3]">
            {product.badge || product.category}
          </span>
          <div className="flex items-center gap-1.5">
            {product.finishes.map((fid) => (
              <span
                key={fid}
                className="w-2.5 h-2.5 rounded-full border border-black/10"
                style={{ backgroundColor: FINISHES[fid].hex }}
                title={FINISHES[fid].name}
              />
            ))}
          </div>
        </div>
        <h3 className="mt-2 text-xl font-bold tracking-tight text-[#1D1D1F]">
          {product.name}
        </h3>
        <p className="mt-1 text-[13px] text-[#86868B] line-clamp-2">
          {product.description}
        </p>
      </div>

      <div className="my-6 h-48 flex items-center justify-center">
        <div className="w-44 h-44 flex items-center justify-center transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-105">
          <ProductSVG type={product.svgType} finishId={product.finishes[0]} />
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-black/5">
        <span className="text-[15px] font-semibold text-[#1D1D1F]">
          À partir de {formatPrice(product.basePrice)}
        </span>
        <span className="px-4 py-1.5 rounded-full bg-[#0071E3] group-hover:bg-[#0077ED] text-white text-[12px] font-medium transition-colors">
          Configurer
        </span>
      </div>
    </article>
  );
}
