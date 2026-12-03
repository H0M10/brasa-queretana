import { useMemo, useState } from 'react';
import { Check, Plus, Snowflake, Sparkles, Users } from 'lucide-react';
import { PackageCard } from '../components/PackageCard';
import { useCart } from '../context/CartContext';
import { CATALOG_PRODUCTS, HOLIDAY_PACKAGES, SEASONAL_CUTS } from '../data/catalog';
import { buildWhatsAppUrl, formatMXN } from '../lib/whatsapp';

export function PackagesPage() {
  const [guests, setGuests] = useState(12);
  const [addedAddonId, setAddedAddonId] = useState<string | null>(null);
  const { addItem, openDrawer } = useCart();

  const recommendation = useMemo(() => {
    const kgNeeded = (guests * 0.36).toFixed(1);

    if (guests <= 8) {
      return {
        kgNeeded,
        pkg: HOLIDAY_PACKAGES[0],
        extraHint: 'Ideal si agregas 1 paquete de chorizo o chistorra para botana.',
      };
    }
    if (guests <= 15) {
      return {
        kgNeeded,
        pkg: HOLIDAY_PACKAGES[1],
        extraHint: 'Te recomendamos sumar carbón de mezquite (3 kg) y tuétanos.',
      };
    }
    if (guests <= 21) {
      return {
        kgNeeded,
        pkg: HOLIDAY_PACKAGES[2],
        extraHint: 'Incluye tabla de madera de regalo y 7.4 kg de cortes selectos.',
      };
    }
    return {
      kgNeeded,
      pkg: HOLIDAY_PACKAGES[2],
      extraHint:
        'Para más de 22 invitados te sugerimos combinar Gran Cena + 1 kg de Arrachera de res o Paquete Nochebuena.',
    };
  }, [guests]);

  const quickAddons = useMemo(() => {
    const ids = ['carbon-mezquite', 'chicharron-ramos', 'tuetano', 'salchiribs'];
    return CATALOG_PRODUCTS.filter((p) => ids.includes(p.id));
  }, []);

  return (
    <div className="bg-[#111D18] text-[#F7F1E7]">
      {/* Cabecera */}
      <section className="grain-surface border-b border-white/10 bg-[#14100E] py-12 sm:py-16">
        <div className="mx-auto max-w-[120rem] px-5 sm:px-8 lg:px-12">
          <span className="inline-flex items-center gap-1.5 font-condensed text-[12px] font-semibold uppercase tracking-[0.24em] text-[#C6933E]">
            <Snowflake className="h-3.5 w-3.5" />
            Navidad y Fin de Año 2026 · Querétaro
          </span>
          <h1 className="mt-2 font-display text-[clamp(2.3rem,5vw,4.1rem)] font-semibold leading-[1.02]">
            Paquetes Navideños &amp; Calculadora
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-[#C2B6A6]">
            Calcula cuánta carne necesitas según tus invitados y aparta tu paquete para posadas, 24 o 31 de diciembre.
          </p>

          {/* Calculadora de Invitados */}
          <div className="mt-8 grid gap-6 rounded-2xl border border-[#C6933E]/35 bg-[#172720] p-6 sm:p-8 lg:grid-cols-[1fr_1.15fr] lg:items-center">
            <div>
              <p className="font-condensed text-[12px] font-semibold uppercase tracking-[0.22em] text-[#C6933E]">
                Calculadora Rápida (~360 g por persona)
              </p>
              <div className="mt-3 flex items-baseline justify-between gap-4">
                <label
                  htmlFor="guest-slider"
                  className="inline-flex items-center gap-2 font-display text-[26px] font-semibold text-[#F7F1E7]"
                >
                  <Users className="h-5 w-5 text-[#C6933E]" />
                  {guests} invitados
                </label>
                <span className="font-condensed text-[15px] font-semibold uppercase tracking-[0.14em] text-[#C2B6A6]">
                  ~{recommendation.kgNeeded} kg sugeridos
                </span>
              </div>

              <input
                id="guest-slider"
                type="range"
                min={4}
                max={30}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#14100E] accent-[#C6933E]"
              />
              <div className="mt-2 flex justify-between text-[12px] text-[#C2B6A6]">
                <span>4 personas</span>
                <span>15 personas</span>
                <span>30 personas</span>
              </div>
            </div>

            <div className="rounded-xl border border-white/12 bg-[#14100E]/85 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-condensed text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#C6933E]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Recomendación para tu reunión
                </span>
                <span className="font-display text-[26px] font-bold text-[#F7F1E7]">
                  {formatMXN(recommendation.pkg.price)}
                </span>
              </div>

              <h2 className="mt-1 font-display text-[28px] font-semibold text-[#F7F1E7]">
                {recommendation.pkg.name}
              </h2>
              <p className="mt-1 text-[13.5px] text-[#C2B6A6]">
                {recommendation.pkg.guestsLabel} · {recommendation.pkg.totalMeatLabel}
              </p>
              <p className="mt-2 text-[13px] text-[#C6933E]">
                {recommendation.extraHint}
              </p>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    addItem({
                      id: recommendation.pkg.id,
                      name: recommendation.pkg.name,
                      variantLabel: `${recommendation.pkg.guestsLabel} · ${recommendation.pkg.totalMeatLabel}`,
                      unitPrice: recommendation.pkg.price,
                      extraChoice: recommendation.pkg.extraChoices[0],
                    });
                    openDrawer();
                  }}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-[#A8281C] px-5 text-[13.5px] font-semibold text-[#F7F1E7] hover:bg-[#8B1E14]"
                >
                  <Plus className="h-4 w-4" />
                  Agregar paquete recomendado
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hola Brasa Queretana, seremos unas ${guests} personas y me interesa el ${recommendation.pkg.name} (${formatMXN(
                      recommendation.pkg.price
                    )}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center rounded-full border border-[#C6933E]/45 px-5 text-[13.5px] font-semibold text-[#F7F1E7] hover:bg-[#C6933E] hover:text-[#14100E]"
                >
                  Consultar por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Los 3 Paquetes */}
      <section className="mx-auto max-w-[120rem] px-5 py-14 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-12">
          {HOLIDAY_PACKAGES.map((pkg, idx) => (
            <PackageCard key={pkg.id} pkg={pkg} reversed={idx % 2 === 1} />
          ))}
        </div>

        {/* Piezas de temporada y complementos rápidos */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#C6933E]/25 bg-[#172720] p-6">
            <p className="font-condensed text-[12px] font-semibold uppercase tracking-[0.22em] text-[#C6933E]">
              Cortes completos por kilo
            </p>
            <h3 className="mt-1 font-display text-[28px] font-semibold">
              Promo de Fin de Año
            </h3>
            <div className="mt-4 divide-y divide-white/10">
              {SEASONAL_CUTS.map((cut) => (
                <div
                  key={cut.id}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <div>
                    <p className="font-semibold text-[#F7F1E7]">{cut.name}</p>
                    <p className="text-[12.5px] text-[#C2B6A6]">{cut.weightRange}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-[22px] font-bold text-[#C6933E]">
                      {formatMXN(cut.pricePerKg)}/kg
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        addItem({
                          id: cut.id,
                          name: cut.name,
                          variantLabel: 'Pieza por kg (estimado 1 kg base)',
                          unitPrice: cut.pricePerKg,
                          isPerKg: true,
                        });
                        setAddedAddonId(cut.id);
                        setTimeout(() => setAddedAddonId(null), 1300);
                      }}
                      className="rounded-full border border-[#C6933E]/45 px-3 py-1 text-[12px] font-semibold hover:bg-[#C6933E] hover:text-[#14100E]"
                    >
                      {addedAddonId === cut.id ? 'Agregado' : '+ Agregar'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/12 bg-[#1D1714] p-6">
            <p className="font-condensed text-[12px] font-semibold uppercase tracking-[0.22em] text-[#C6933E]">
              No olvides sumar a tu paquete
            </p>
            <h3 className="mt-1 font-display text-[28px] font-semibold">
              Complementos parrilleros
            </h3>
            <div className="mt-4 divide-y divide-white/10">
              {quickAddons.map((prod) => {
                const v = prod.variants[prod.variants.length - 1];
                const isAdded = addedAddonId === prod.id;
                return (
                  <div
                    key={prod.id}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <div>
                      <p className="font-semibold text-[#F7F1E7]">{prod.name}</p>
                      <p className="text-[12.5px] text-[#C2B6A6]">{v.label}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-display text-[22px] font-bold text-[#F7F1E7]">
                        {formatMXN(v.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          addItem({
                            id: `${prod.id}-${v.id}`,
                            name: prod.name,
                            variantLabel: v.label,
                            unitPrice: v.price,
                          });
                          setAddedAddonId(prod.id);
                          setTimeout(() => setAddedAddonId(null), 1300);
                        }}
                        className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1 text-[12px] font-semibold transition-colors ${
                          isAdded
                            ? 'bg-[#1E3F31] text-[#F7F1E7] ring-1 ring-[#C6933E]'
                            : 'bg-[#A8281C] text-[#F7F1E7] hover:bg-[#8B1E14]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Listo
                          </>
                        ) : (
                          '+ Sumar'
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
