import { useState } from 'react';
import { Check, Plus, Star } from 'lucide-react';
import type { CatalogProduct } from '../data/catalog';
import { useCart } from '../context/CartContext';
import { assetUrl, buildWhatsAppUrl, formatMXN } from '../lib/whatsapp';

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
    `Hola Brasa Queretana, quiero pedir la promo de *${product.name}* (${active.label} - ${formatMXN(
      active.price
    )}${active.isPerKg ? '/kg' : ''}).`
  );

  const savings =
    active.compareAtPrice && active.compareAtPrice > active.price
      ? active.compareAtPrice - active.price
      : 0;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white shadow-xs transition-shadow hover:shadow-md">
      {/* Fotografía comercial */}
      <div className="relative overflow-hidden bg-[#181412]">
        <img
          src={assetUrl(product.image)}
          alt={product.name}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.promoBadge && (
            <span className="rounded-md bg-[#C41E1E] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white shadow">
              {product.promoBadge}
            </span>
          )}
          {product.badge && (
            <span className="rounded-md bg-[#181412]/85 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white backdrop-blur-xs">
              {product.badge}
            </span>
          )}
        </div>
      </div>

      {/* Información */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          {categoryLabel && (
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#57514C]">
              {categoryLabel}
            </p>
          )}
          <h3 className="mt-0.5 font-display text-[23px] font-bold uppercase leading-tight text-[#181412]">
            {product.name}
          </h3>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#57514C]">
            {product.tagline}
          </p>

          {/* Pastillas de gramaje */}
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {product.variants.map((variant, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[12px] font-bold transition-colors ${
                    isSelected
                      ? 'bg-[#181412] text-white'
                      : 'border border-[#E5E0D8] bg-[#F7F5F2] text-[#181412] hover:border-[#C41E1E]'
                  }`}
                >
                  {variant.isStar && (
                    <Star
                      className={`h-3 w-3 ${
                        isSelected
                          ? 'fill-[#FBBF24] text-[#FBBF24]'
                          : 'fill-[#D97706] text-[#D97706]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <span>{variant.label}</span>
                </button>
              );
            })}
          </div>

          {(active.approxWeightNote || active.servingsNote) && (
            <p className="mt-2 text-[12px] font-semibold text-[#14532D]">
              {active.approxWeightNote || active.servingsNote}
            </p>
          )}
        </div>

        {/* Precio + Acciones */}
        <div className="mt-4 border-t border-[#E5E0D8] pt-3.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              {active.compareAtPrice && (
                <span className="mr-2 text-[13px] font-medium text-[#57514C] line-through">
                  {formatMXN(active.compareAtPrice)}
                </span>
              )}
              <span className="font-display text-[31px] font-bold leading-none text-[#C41E1E]">
                {formatMXN(active.price)}
              </span>
              {active.isPerKg && (
                <span className="ml-1 text-[12px] font-bold uppercase text-[#57514C]">
                  / kg
                </span>
              )}
            </div>

            {savings > 0 && (
              <span className="rounded-md bg-[#DCFCE7] px-2 py-0.5 text-[11.5px] font-extrabold text-[#14532D]">
                Ahorras {formatMXN(savings)}
              </span>
            )}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleAdd}
              className={`flex h-10 items-center justify-center gap-1.5 rounded-xl text-[13px] font-bold text-white transition-colors ${
                added ? 'bg-[#14532D]' : 'bg-[#C41E1E] hover:bg-[#9E1616]'
              }`}
            >
              {added ? (
                <>
                  <Check className="h-4 w-4" />
                  Agregado
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  Agregar
                </>
              )}
            </button>

            <a
              href={quickWa}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 items-center justify-center rounded-xl bg-[#16A34A] px-2 text-[13px] font-bold text-white transition-colors hover:bg-[#15803D]"
            >
              Pedir promo
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
