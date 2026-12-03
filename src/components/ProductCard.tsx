import { useState } from 'react';
import { Check, Plus, Star } from 'lucide-react';
import type { CatalogProduct } from '../data/catalog';
import { useCart } from '../context/CartContext';
import { buildWhatsAppUrl, formatMXN } from '../lib/whatsapp';

interface ProductCardProps {
  product: CatalogProduct;
  categoryLabel?: string;
}

export function ProductCard({ product, categoryLabel }: ProductCardProps) {
  const defaultIdx = Math.max(
    0,
    product.variants.findIndex((v) => v.isStar)
  );
  const [selectedIdx, setSelectedIdx] = useState(defaultIdx);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const active = product.variants[selectedIdx] ?? product.variants[0];

  const handleAdd = () => {
    addItem({
      id: `${product.id}-${active.id}`,
      name: product.name,
      variantLabel: active.label,
      unitPrice: active.price,
      isPerKg: active.isPerKg,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  const quickWa = buildWhatsAppUrl(
    `Hola Brasa Queretana, quiero pedir *${product.name}* (${active.label} - ${formatMXN(
      active.price
    )}${active.isPerKg ? '/kg' : ''}).`
  );

  return (
    <article className="flex flex-col justify-between rounded-xl border border-[#1C1613]/14 bg-[#EDE3D3]/65 p-5 transition-colors hover:border-[#A8281C]/45 hover:bg-[#EDE3D3]">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            {categoryLabel && (
              <p className="font-condensed text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A8281C]">
                {categoryLabel}
              </p>
            )}
            <h3 className="mt-1 font-display text-[24px] font-semibold leading-tight text-[#1C1613]">
              {product.name}
            </h3>
          </div>
          {product.badge && (
            <span className="shrink-0 rounded-full border border-[#1E3F31]/25 bg-[#1E3F31]/10 px-2.5 py-0.5 font-condensed text-[11px] font-bold uppercase tracking-[0.14em] text-[#1E3F31]">
              {product.badge}
            </span>
          )}
        </div>

        <p className="mt-2 text-[14px] leading-relaxed text-[#5C4F46]">
          {product.tagline}
        </p>

        {/* Pastillas de gramaje / presentación */}
        <div className="mt-4 flex flex-wrap gap-2">
          {product.variants.map((variant, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <button
                key={variant.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-semibold transition-colors ${
                  isSelected
                    ? 'bg-[#1C1613] text-[#F7F1E7]'
                    : 'border border-[#1C1613]/20 bg-[#F6EFE4] text-[#1C1613] hover:border-[#A8281C]'
                }`}
              >
                {variant.isStar && (
                  <Star
                    className={`h-3 w-3 ${
                      isSelected ? 'fill-[#C6933E] text-[#C6933E]' : 'fill-[#A8281C] text-[#A8281C]'
                    }`}
                    aria-hidden="true"
                  />
                )}
                <span>{variant.label}</span>
              </button>
            );
          })}
        </div>

        {active.approxWeightNote && (
          <p className="mt-2.5 text-[12px] font-medium text-[#1E3F31]">
            {active.approxWeightNote}
          </p>
        )}
      </div>

      {/* Precio + CTAs */}
      <div className="mt-5 border-t border-[#1C1613]/12 pt-4">
        <div className="flex items-baseline justify-between gap-2">
          <div>
            <span className="font-display text-[30px] font-bold leading-none text-[#1C1613]">
              {formatMXN(active.price)}
            </span>
            {active.isPerKg && (
              <span className="ml-1 font-condensed text-[14px] font-semibold uppercase tracking-wider text-[#5C4F46]">
                / kg
              </span>
            )}
          </div>
          <a
            href={quickWa}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[12.5px] font-semibold text-[#1E3F31] underline decoration-[#C6933E] underline-offset-4 hover:text-[#A8281C]"
          >
            Pedir directo
          </a>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-full text-[14px] font-semibold transition-colors ${
            added
              ? 'bg-[#1E3F31] text-[#F7F1E7]'
              : 'bg-[#A8281C] text-[#F7F1E7] hover:bg-[#8B1E14]'
          }`}
        >
          {added ? (
            <>
              <Check className="h-4 w-4" />
              Agregado al pedido
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" />
              Agregar al pedido
            </>
          )}
        </button>
      </div>
    </article>
  );
}
