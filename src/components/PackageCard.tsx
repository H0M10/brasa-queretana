import { useState } from 'react';
import { Check, Plus, Sparkles, Users } from 'lucide-react';
import type { HolidayPackage } from '../data/catalog';
import { useCart } from '../context/CartContext';
import { assetUrl, buildWhatsAppUrl, formatMXN } from '../lib/whatsapp';

interface PackageCardProps {
  pkg: HolidayPackage;
  reversed?: boolean;
}

export function PackageCard({ pkg, reversed = false }: PackageCardProps) {
  const [selectedExtra, setSelectedExtra] = useState(pkg.extraChoices[0]);
  const [justAdded, setJustAdded] = useState(false);
  const { addItem, openDrawer } = useCart();

  const handleAdd = () => {
    addItem({
      id: pkg.id,
      name: pkg.name,
      variantLabel: `${pkg.guestsLabel} · ${pkg.totalMeatLabel}`,
      unitPrice: pkg.price,
      extraChoice: selectedExtra,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  const directWa = buildWhatsAppUrl(
    `Hola Brasa Queretana, quiero pedir el *${pkg.name}* (${pkg.guestsLabel}, ${pkg.totalMeatLabel}, ${formatMXN(
      pkg.price
    )}) con extra: ${selectedExtra}. ¿Me confirman fecha de entrega en Querétaro?`
  );

  return (
    <article
      className={`grid items-center gap-8 border border-[#C6933E]/25 bg-[#172720] p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10 ${
        pkg.isPopular ? 'ring-1 ring-[#C6933E]/55' : ''
      }`}
    >
      {/* Fotografía */}
      <div className={reversed ? 'lg:order-2' : ''}>
        <div className="relative overflow-hidden border border-white/10 bg-[#14100E]">
          <img
            src={assetUrl(pkg.image)}
            alt={pkg.imageAlt}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
          />
          {pkg.isPopular && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#A8281C] px-3.5 py-1 font-condensed text-[11px] font-bold uppercase tracking-[0.18em] text-[#F7F1E7] shadow">
              <Sparkles className="h-3.5 w-3.5 text-[#C6933E]" aria-hidden="true" />
              Más pedido en Navidad
            </span>
          )}
        </div>
      </div>

      {/* Comanda de carnicería */}
      <div>
        <p className="font-condensed text-[12px] font-semibold uppercase tracking-[0.26em] text-[#C6933E]">
          {pkg.code}
        </p>
        <h3 className="mt-2 font-display text-[clamp(2rem,3.6vw,2.9rem)] font-semibold leading-[1.05] text-[#F7F1E7]">
          {pkg.name}
        </h3>
        <p className="mt-2 inline-flex items-center gap-2 text-[15px] font-medium text-[#C2B6A6]">
          <Users className="h-4 w-4 text-[#C6933E]" aria-hidden="true" />
          {pkg.guestsLabel}
        </p>

        {/* Tabla tabular */}
        <div className="mt-6">
          <div className="grid grid-cols-[44px_1fr_auto] gap-3 border-b border-[#C6933E]/35 pb-2 font-condensed text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#C2B6A6]">
            <span>Cant.</span>
            <span>Corte incluido</span>
            <span className="text-right">Peso</span>
          </div>
          {pkg.items.map((line, i) => (
            <div
              key={i}
              className="grid grid-cols-[44px_1fr_auto] items-center gap-3 border-b border-white/10 py-2.5 text-[14.5px]"
            >
              <span className="font-condensed font-semibold text-[#C6933E]">
                {line.qty}
              </span>
              <span className="font-medium text-[#F7F1E7]">{line.name}</span>
              <span className="text-right text-[13.5px] text-[#C2B6A6]">
                {line.weight}
              </span>
            </div>
          ))}
        </div>

        {/* Selector de extra incluido */}
        <div className="mt-5">
          <p className="font-condensed text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#C6933E]">
            + Elige tu complemento incluido:
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {pkg.extraChoices.map((choice) => (
              <button
                key={choice}
                type="button"
                onClick={() => setSelectedExtra(choice)}
                className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                  selectedExtra === choice
                    ? 'bg-[#C6933E] font-semibold text-[#14100E]'
                    : 'border border-white/15 bg-[#111D18] text-[#F7F1E7]/85 hover:border-[#C6933E]/60'
                }`}
              >
                {choice}
              </button>
            ))}
          </div>
        </div>

        {/* Total y Precio */}
        <div className="mt-6 flex items-end justify-between gap-4 border-t border-[#C6933E]/35 pt-4">
          <p className="text-[14.5px] font-semibold text-[#F7F1E7]">
            {pkg.totalMeatLabel}
          </p>
          <div className="text-right">
            <p className="font-condensed text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C2B6A6]">
              Paquete completo
            </p>
            <p className="font-display text-[clamp(2.1rem,3.4vw,2.75rem)] font-bold leading-none text-[#F7F1E7]">
              {formatMXN(pkg.price)}
            </p>
          </div>
        </div>

        {/* Botones */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#A8281C] px-5 text-[14.5px] font-semibold text-[#F7F1E7] transition-colors hover:bg-[#8B1E14]"
          >
            {justAdded ? (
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
          <button
            type="button"
            onClick={() => {
              if (justAdded) {
                openDrawer();
              } else {
                window.open(directWa, '_blank', 'noopener,noreferrer');
              }
            }}
            className="inline-flex h-12 items-center justify-center rounded-full border border-[#C6933E]/50 bg-transparent px-5 text-[14.5px] font-semibold text-[#F7F1E7] transition-colors hover:bg-[#C6933E] hover:text-[#14100E]"
          >
            {justAdded ? 'Abrir mi pedido' : 'Pedir directo por WhatsApp'}
          </button>
        </div>
      </div>
    </article>
  );
}
