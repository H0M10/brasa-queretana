import { useState } from 'react';
import { Check, Flame, Plus, ShieldCheck, Users } from 'lucide-react';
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
      className={`flex flex-col overflow-hidden rounded-2xl border bg-white transition-shadow ${
        pkg.isPopular
          ? 'border-[#C41E1E] shadow-[0_12px_32px_rgba(196,30,30,0.12)] ring-2 ring-[#C41E1E]/20'
          : 'border-[#E5E0D8] shadow-xs hover:shadow-md'
      }`}
    >
      {/* Banda superior llamativa */}
      <div
        className={`flex items-center justify-between px-4 py-2 text-[11.5px] font-bold uppercase tracking-wider text-white ${
          pkg.isPopular ? 'bg-[#C41E1E]' : 'bg-[#181412]'
        }`}
      >
        <span className="inline-flex items-center gap-1.5">
          {pkg.isPopular && <Flame className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />}
          {pkg.badge}
        </span>
        <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10.5px]">
          {pkg.savingsLabel}
        </span>
      </div>

      {/* Fotografía */}
      <div className="relative overflow-hidden bg-[#181412]">
        <img
          src={assetUrl(pkg.image)}
          alt={pkg.imageAlt}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-4 pb-3 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-2 text-white">
            <span className="inline-flex items-center gap-1.5 text-[12.5px] font-bold">
              <Users className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
              {pkg.guestsLabel}
            </span>
            <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11.5px] font-bold backdrop-blur-xs">
              {pkg.totalMeatLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Cuerpo comercial */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="font-display text-[28px] font-bold uppercase leading-tight tracking-tight text-[#181412]">
            {pkg.name}
          </h3>
          <p className="mt-1 text-[13.5px] leading-snug text-[#57514C]">
            {pkg.highlightLine}
          </p>

          {/* Bloque Precio Ancla + Micro-costo por persona */}
          <div className="mt-4 rounded-xl border border-[#E5E0D8] bg-[#F7F5F2] p-3.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <span className="text-[13px] font-medium text-[#57514C] line-through">
                  Valor individual {formatMXN(pkg.compareAtPrice)}
                </span>
                <div className="mt-0.5 flex items-baseline gap-2">
                  <span className="font-display text-[38px] font-bold leading-none text-[#C41E1E]">
                    {formatMXN(pkg.price)}
                  </span>
                  <span className="text-[12px] font-bold uppercase text-[#57514C]">
                    MXN
                  </span>
                </div>
              </div>

              <span className="inline-flex items-center rounded-lg bg-[#DCFCE7] px-2.5 py-1 text-[12px] font-extrabold text-[#14532D]">
                Desde {formatMXN(pkg.pricePerPerson)} / persona
              </span>
            </div>
          </div>

          {/* Lista de cortes incluidos */}
          <div className="mt-4">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#57514C]">
              Qué incluye este paquete:
            </p>
            <ul className="mt-2 divide-y divide-[#E5E0D8] border-y border-[#E5E0D8]">
              {pkg.items.map((line, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between gap-2 py-2 text-[13.5px]"
                >
                  <span className="font-medium text-[#181412]">
                    <strong className="mr-1.5 font-bold text-[#C41E1E]">
                      {line.qty}x
                    </strong>
                    {line.name}
                  </span>
                  <span className="shrink-0 font-semibold text-[#57514C]">
                    {line.weight}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Extra incluido */}
          <div className="mt-4">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#14532D]">
              + Elige 1 complemento gratis incluido:
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {pkg.extraChoices.map((choice) => (
                <button
                  key={choice}
                  type="button"
                  onClick={() => setSelectedExtra(choice)}
                  className={`rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
                    selectedExtra === choice
                      ? 'bg-[#181412] text-white'
                      : 'border border-[#E5E0D8] bg-[#F7F5F2] text-[#181412] hover:border-[#C41E1E]'
                  }`}
                >
                  {choice}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* CTAs de alta conversión */}
        <div className="mt-5 space-y-2.5 border-t border-[#E5E0D8] pt-4">
          <a
            href={directWa}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 text-[14.5px] font-bold text-white shadow-xs transition-colors hover:bg-[#15803D]"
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
            className={`flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border text-[13.5px] font-bold transition-colors ${
              justAdded
                ? 'border-[#14532D] bg-[#ECFDF5] text-[#14532D]'
                : 'border-[#C41E1E] bg-white text-[#C41E1E] hover:bg-[#FEF2F2]'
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
                Agregar y combinar con más cortes
              </>
            )}
          </button>

          <p className="flex items-center justify-center gap-1.5 pt-1 text-[11.5px] font-medium text-[#57514C]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
            Empacado al alto vacío · Paga al recibir o SPEI
          </p>
        </div>
      </div>
    </article>
  );
}
