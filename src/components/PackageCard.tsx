import { useState } from 'react';
import { Check, Flame, Plus, Scale, ShieldCheck, Users } from 'lucide-react';
import type { HolidayPackage } from '../data/catalog';
import { useCart } from '../context/CartContext';
import { assetUrl, buildWhatsAppUrl, formatMXN } from '../lib/whatsapp';

interface PackageCardProps {
  pkg: HolidayPackage;
}

export function PackageCard({ pkg }: PackageCardProps) {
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
    `Hola Brasa Queretana, quiero pedir la promo *${pkg.name}* (${pkg.guestsLabel}, ${pkg.totalMeatLabel}, ${formatMXN(
      pkg.price
    )}) con complemento: ${selectedExtra}. ¿Me confirman fecha de entrega en Querétaro?`
  );

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-[2px] border bg-white transition-shadow ${
        pkg.isPopular
          ? 'border-[#8F1D1D] ring-1 ring-[#8F1D1D]/20 shadow-sm'
          : 'border-[#DDD6CC] shadow-xs hover:shadow-md'
      }`}
    >
      {/* Banda superior */}
      <div
        className={`flex items-center justify-between gap-2 px-4 py-2.5 text-[11.5px] font-bold uppercase tracking-wider text-white ${
          pkg.isPopular ? 'bg-[#8F1D1D]' : 'bg-[#1A1715]'
        }`}
      >
        <span className="inline-flex items-center gap-1.5">
          {pkg.isPopular && <Flame className="h-3.5 w-3.5 shrink-0 text-[#B8863B]" aria-hidden="true" />}
          {pkg.badge}
        </span>
        <span className="shrink-0 rounded-[2px] bg-white/15 px-2 py-0.5 text-[10.5px] font-bold">
          {pkg.savingsLabel}
        </span>
      </div>

      {/* Fotografía limpia sin texto encima */}
      <div className="overflow-hidden bg-[#1A1715]">
        <img
          src={assetUrl(pkg.image)}
          alt={pkg.imageAlt}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
        />
      </div>

      {/* Barra técnica de 2 columnas debajo de la foto */}
      <div className="grid grid-cols-2 divide-x divide-[#DDD6CC] border-y border-[#DDD6CC] bg-[#F4F1EC]">
        <div className="flex items-center gap-2 px-4 py-2.5 text-[12px] font-bold text-[#1A1715]">
          <Users className="h-3.5 w-3.5 shrink-0 text-[#8F1D1D]" aria-hidden="true" />
          <span className="truncate">{pkg.guestsLabel}</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2.5 text-[12px] font-bold text-[#1A1715]">
          <Scale className="h-3.5 w-3.5 shrink-0 text-[#1B4332]" aria-hidden="true" />
          <span className="truncate">{pkg.totalMeatLabel}</span>
        </div>
      </div>

      {/* Cuerpo comercial */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="font-display text-[28px] font-bold uppercase leading-tight tracking-tight text-[#1A1715]">
            {pkg.name}
          </h3>
          <p className="mt-1 text-[13.5px] leading-snug text-[#59524C]">
            {pkg.highlightLine}
          </p>

          {/* Caja de precio ancla de 2 filas */}
          <div className="mt-4 rounded-[2px] border border-[#DDD6CC] bg-[#F4F1EC] p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[12.5px] font-medium text-[#59524C] line-through">
                Valor individual {formatMXN(pkg.compareAtPrice)}
              </span>
              <span className="rounded-[2px] bg-[#EEF5F0] px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-[#1B4332]">
                {pkg.savingsLabel}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-[38px] font-bold leading-none text-[#8F1D1D]">
                  {formatMXN(pkg.price)}
                </span>
                <span className="text-[12px] font-bold uppercase text-[#59524C]">
                  MXN
                </span>
              </div>

              <span className="inline-flex items-center rounded-[2px] border border-[#DDD6CC] bg-white px-2.5 py-1 text-[11.5px] font-bold text-[#1A1715]">
                Desde {formatMXN(pkg.pricePerPerson)} / persona
              </span>
            </div>
          </div>

          {/* Lista de cortes incluidos */}
          <div className="mt-4">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#59524C]">
              Qué incluye este paquete:
            </p>
            <ul className="mt-2 divide-y divide-[#DDD6CC] border-y border-[#DDD6CC]">
              {pkg.items.map((line, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between gap-2 py-2 text-[13.5px]"
                >
                  <span className="font-medium text-[#1A1715]">
                    <strong className="mr-1.5 font-bold text-[#8F1D1D]">
                      {line.qty}x
                    </strong>
                    {line.name}
                  </span>
                  <span className="shrink-0 font-semibold text-[#59524C]">
                    {line.weight}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Extra incluido */}
          <div className="mt-4">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#1B4332]">
              + Elige 1 complemento gratis incluido:
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {pkg.extraChoices.map((choice) => (
                <button
                  key={choice}
                  type="button"
                  onClick={() => setSelectedExtra(choice)}
                  className={`rounded-[2px] border px-3 py-1 text-[12px] font-semibold transition-colors ${
                    selectedExtra === choice
                      ? 'border-[#1A1715] bg-[#1A1715] text-white'
                      : 'border-[#DDD6CC] bg-[#F4F1EC] text-[#1A1715] hover:border-[#8F1D1D]'
                  }`}
                >
                  {choice}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* CTAs de alta conversión */}
        <div className="mt-5 space-y-2.5 border-t border-[#DDD6CC] pt-4">
          <a
            href={directWa}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-[2px] bg-[#157347] px-4 text-[14.5px] font-bold text-white shadow-xs transition-colors hover:bg-[#115C39]"
          >
            Pedir esta promo por WhatsApp
          </a>

          <button
            type="button"
            onClick={() => {
              if (justAdded) {
                openDrawer();
              } else {
                handleAdd();
              }
            }}
            className={`flex h-10 w-full items-center justify-center gap-1.5 rounded-[2px] border-[1.5px] text-[13.5px] font-bold transition-colors ${
              justAdded
                ? 'border-[#1B4332] bg-[#1B4332] text-white'
                : 'border-[#1A1715] bg-white text-[#1A1715] hover:bg-[#1A1715] hover:text-white'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" />
                Agregado · Ver mi pedido
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Agregar al pedido
              </>
            )}
          </button>

          <p className="flex items-center justify-center gap-1.5 pt-1 text-[11.5px] font-medium text-[#59524C]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#1B4332]" aria-hidden="true" />
            Empacado al alto vacío · Paga al recibir o SPEI
          </p>
        </div>
      </div>
    </article>
  );
}
