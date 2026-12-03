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
    <article className="flex flex-col overflow-hidden rounded-[2px] border border-[#DDD6CC] bg-white shadow-xs transition-shadow hover:shadow-md">
      {/* Fotografía comercial con máximo 1 insignia */}
      <div className="relative overflow-hidden bg-[#1A1715]">
        <img
          src={assetUrl(product.image)}
          alt={product.name}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
        />
        {product.promoBadge ? (
          <span className="absolute left-3 top-3 rounded-[2px] bg-[#8F1D1D] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white shadow">
            {product.promoBadge}
          </span>
        ) : product.badge ? (
          <span className="absolute left-3 top-3 rounded-[2px] bg-[#1A1715] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow">
            {product.badge}
          </span>
        ) : null}
      </div>

      {/* Información */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          {categoryLabel && (
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#59524C]">
              {categoryLabel}
            </p>
          )}
          <h3 className="mt-0.5 font-display text-[23px] font-bold uppercase leading-tight text-[#1A1715]">
            {product.name}
          </h3>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#59524C]">
            {product.tagline}
          </p>

          {/* Selectores cuadrados de gramaje */}
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {product.variants.map((variant, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`inline-flex items-center gap-1 rounded-[2px] border px-3 py-1 text-[12px] font-bold transition-colors ${
                    isSelected
                      ? 'border-[#1A1715] bg-[#1A1715] text-white'
                      : 'border-[#DDD6CC] bg-[#F4F1EC] text-[#1A1715] hover:border-[#8F1D1D]'
                  }`}
                >
                  {variant.isStar && (
                    <Star
                      className="h-3 w-3 fill-[#B8863B] text-[#B8863B]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{variant.label}</span>
                </button>
              );
            })}
          </div>

          {(active.approxWeightNote || active.servingsNote) && (
            <p className="mt-2 text-[12px] font-semibold text-[#1B4332]">
              {active.approxWeightNote || active.servingsNote}
            </p>
          )}
        </div>

        {/* Precio + Acciones */}
        <div className="mt-4 border-t border-[#DDD6CC] pt-3.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              {active.compareAtPrice && (
                <span className="mr-2 text-[13px] font-medium text-[#59524C] line-through">
                  {formatMXN(active.compareAtPrice)}
                </span>
              )}
              <span className="font-display text-[31px] font-bold leading-none text-[#8F1D1D]">
                {formatMXN(active.price)}
              </span>
              {active.isPerKg && (
                <span className="ml-1 text-[12px] font-bold uppercase text-[#59524C]">
                  / kg
                </span>
              )}
            </div>

            {savings > 0 && (
              <span className="rounded-[2px] bg-[#EEF5F0] px-2 py-0.5 text-[11.5px] font-extrabold text-[#1B4332]">
                Ahorras {formatMXN(savings)}
              </span>
            )}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <a
              href={quickWa}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 items-center justify-center rounded-[2px] bg-[#157347] px-2 text-[13px] font-bold text-white transition-colors hover:bg-[#115C39]"
            >
              Pedir promo
            </a>

            <button
              type="button"
              onClick={handleAdd}
              className={`flex h-10 items-center justify-center gap-1.5 rounded-[2px] border-[1.5px] text-[13px] font-bold transition-colors ${
                added
                  ? 'border-[#1B4332] bg-[#1B4332] text-white'
                  : 'border-[#1A1715] bg-white text-[#1A1715] hover:bg-[#1A1715] hover:text-white'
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
          </div>
        </div>
      </div>
    </article>
  );
}
