import { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  MapPin,
  Plus,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Users,
} from 'lucide-react';
import { PackageCard } from '../components/PackageCard';
import { useCart } from '../context/CartContext';
import {
  CATALOG_PRODUCTS,
  HOLIDAY_PACKAGES,
  QUERETARO_COLONIAS,
  SEASONAL_CUTS,
} from '../data/catalog';
import { assetUrl, buildWhatsAppUrl, DISPLAY_PHONE, formatMXN } from '../lib/whatsapp';

export function PackagesPage() {
  const [guests, setGuests] = useState(14);
  const [selectedColonia, setSelectedColonia] = useState(QUERETARO_COLONIAS[0]);
  const [addedAddonId, setAddedAddonId] = useState<string | null>(null);
  const { addItem, openDrawer } = useCart();

  const recommendation = useMemo(() => {
    const kgNeeded = (guests * 0.36).toFixed(1);

    if (guests <= 8) {
      return {
        kgNeeded,
        pkg: HOLIDAY_PACKAGES[0],
        extraHint: 'Te queda perfecto con 1 bolsa de carbón de mezquite ($125).',
      };
    }
    if (guests <= 15) {
      return {
        kgNeeded,
        pkg: HOLIDAY_PACKAGES[1],
        extraHint: 'El más rendidor ($120/persona): incluye Porterhouse de 1 kg.',
      };
    }
    if (guests <= 21) {
      return {
        kgNeeded,
        pkg: HOLIDAY_PACKAGES[2],
        extraHint: 'Incluye tabla de madera de regalo y 20 cortes individuales.',
      };
    }
    return {
      kgNeeded,
      pkg: HOLIDAY_PACKAGES[2],
      extraHint:
        'Para más de 22 invitados combina Gran Cena + 1 kg de Arrachera de res ($265).',
    };
  }, [guests]);

  const quickAddons = useMemo(() => {
    const ids = ['carbon-mezquite', 'chicharron-ramos', 'tuetano', 'salchiribs'];
    return CATALOG_PRODUCTS.filter((p) => ids.includes(p.id));
  }, []);

  return (
    <div className="bg-[#F4F1EC] text-[#1A1715]">
      {/* HERO COMPACTO DE PROMOCIONES */}
      <section className="bg-[#1A1715] py-10 text-white sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#8F1D1D] px-3 py-1 text-[11.5px] font-extrabold uppercase tracking-wider text-white">
                <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
                Promos de Navidad y Fin de Año 2026 · Querétaro
              </span>
              <h1 className="mt-3 font-display text-[clamp(2.1rem,4.5vw,3.5rem)] font-bold uppercase leading-[1.02]">
                Paquetes Navideños en Promoción
              </h1>
              <p className="mt-2.5 text-[15.5px] text-white/80">
                Desde <strong className="text-white">$120 por persona</strong> · Ahorra hasta{' '}
                <strong className="text-[#B8863B]">$241 + tabla de regalo</strong>. Todos los paquetes incluyen complemento extra gratis.
              </p>
            </div>

            <div className="flex flex-col gap-2 rounded-[2px] border border-white/15 bg-[#241F1C] p-4 text-[13px]">
              <p className="inline-flex items-center gap-2 font-bold text-[#EEF5F0]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#B8863B]" />
                Empacado al alto vacío y congelado
              </p>
              <p className="inline-flex items-center gap-2 text-white/75">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B8863B]" />
                Aparta para Posadas, 24 y 31 de Diciembre
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LOS 3 PAQUETES LADO A LADO */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {HOLIDAY_PACKAGES.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </section>

      {/* CALCULADORA + VERIFICADOR DE ENTREGA EN QUERÉTARO */}
      <section className="border-y border-[#DDD6CC] bg-white py-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {/* Calculadora de Invitados */}
          <div className="rounded-[2px] border border-[#DDD6CC] bg-[#F4F1EC] p-5 sm:p-6">
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-extrabold uppercase tracking-wider text-[#8F1D1D]">
              <Sparkles className="h-3.5 w-3.5" />
              Calculadora de invitados (~360 g / persona)
            </span>

            <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <label
                htmlFor="guest-slider"
                className="inline-flex items-center gap-2 font-display text-[28px] font-bold uppercase text-[#1A1715]"
              >
                <Users className="h-5 w-5 text-[#8F1D1D]" />
                {guests} personas
              </label>
              <span className="inline-block w-fit rounded-[2px] border border-[#DDD6CC] bg-white px-2.5 py-1 text-[12.5px] font-bold text-[#1A1715]">
                ~{recommendation.kgNeeded} kg ideales
              </span>
            </div>

            <div className="mt-4 rounded-[2px] border border-[#DDD6CC] bg-white px-3 py-3">
              <input
                id="guest-slider"
                type="range"
                min={4}
                max={30}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-[2px] bg-[#DDD6CC] accent-[#8F1D1D]"
              />
            </div>

            <div className="mt-5 rounded-[2px] border border-[#DDD6CC] bg-white p-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#1B4332]">
                    Te recomendamos:
                  </p>
                  <h2 className="font-display text-[24px] font-bold uppercase text-[#1A1715]">
                    {recommendation.pkg.name}
                  </h2>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-[12px] text-[#59524C] line-through">
                    {formatMXN(recommendation.pkg.compareAtPrice)}
                  </span>
                  <p className="font-display text-[28px] font-bold leading-none text-[#8F1D1D]">
                    {formatMXN(recommendation.pkg.price)}
                  </p>
                </div>
              </div>
              <p className="mt-1.5 text-[13px] text-[#59524C]">
                {recommendation.extraHint}
              </p>

              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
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
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-[2px] bg-[#8F1D1D] px-4 text-[13px] font-bold text-white transition-colors hover:bg-[#721515]"
                >
                  <Plus className="h-4 w-4" />
                  Agregar paquete sugerido
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hola Brasa Queretana, seremos ${guests} personas en ${selectedColonia} y quiero pedir el ${recommendation.pkg.name} (${formatMXN(
                      recommendation.pkg.price
                    )}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center rounded-[2px] bg-[#157347] px-4 text-[13px] font-bold text-white transition-colors hover:bg-[#115C39]"
                >
                  Pedir esta promo
                </a>
              </div>
            </div>
          </div>

          {/* Verificador rápido de entrega en Querétaro */}
          <div className="flex flex-col justify-between rounded-[2px] border border-[#DDD6CC] bg-[#F4F1EC] p-5 sm:p-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-extrabold uppercase tracking-wider text-[#1B4332]">
                <MapPin className="h-3.5 w-3.5" />
                Cobertura en Santiago de Querétaro
              </span>
              <h2 className="mt-2 font-display text-[26px] font-bold uppercase leading-tight text-[#1A1715]">
                ¿Entregamos en tu colonia?
              </h2>
              <p className="mt-1 text-[13.5px] text-[#59524C]">
                Selecciona tu zona para confirmar disponibilidad y cotizar envío rápido:
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {QUERETARO_COLONIAS.map((col) => (
                  <button
                    key={col}
                    type="button"
                    onClick={() => setSelectedColonia(col)}
                    className={`rounded-[2px] px-3 py-1.5 text-[12.5px] font-bold transition-colors ${
                      selectedColonia === col
                        ? 'bg-[#1A1715] text-white'
                        : 'border border-[#DDD6CC] bg-white text-[#1A1715] hover:border-[#8F1D1D]'
                    }`}
                  >
                    {col}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-[2px] border border-[#1B4332]/30 bg-[#EEF5F0] p-4">
              <p className="inline-flex items-center gap-2 text-[14px] font-bold text-[#1B4332]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                ¡Sí entregamos en {selectedColonia}!
              </p>
              <p className="mt-1 text-[13px] text-[#1B4332]/85">
                Entrega el mismo día o programada para posadas, 24 y 31 de diciembre. Mándanos tu ubicación exacta para confirmar costo de envío.
              </p>
              <a
                href={buildWhatsAppUrl(
                  `Hola Brasa Queretana, quiero cotizar envío a ${selectedColonia}, Querétaro.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex h-10 w-full items-center justify-center rounded-[2px] bg-[#157347] px-4 text-[13px] font-bold text-white transition-colors hover:bg-[#115C39] sm:w-auto"
              >
                Confirmar envío a {selectedColonia} ({DISPLAY_PHONE})
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PIEZAS DE TEMPORADA + COMPLEMENTOS RÁPIDOS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Piezas de temporada */}
          <div className="overflow-hidden rounded-[2px] border border-[#DDD6CC] bg-white">
            <img
              src={assetUrl('images/promo-temporada.jpg')}
              alt="Pierna de cerdo, caña de filete y brisket navideño"
              loading="lazy"
              className="aspect-[16/9] w-full object-cover"
            />
            <div className="p-5 sm:p-6">
              <span className="inline-block rounded-[2px] bg-[#8F1D1D] px-2.5 py-0.5 text-[11px] font-extrabold uppercase text-white">
                Promo Fin de Año · Por Kilo
              </span>
              <h3 className="mt-2 font-display text-[26px] font-bold uppercase text-[#1A1715]">
                Piezas Completas Navideñas
              </h3>

              <div className="mt-4 divide-y divide-[#DDD6CC]">
                {SEASONAL_CUTS.map((cut) => (
                  <div
                    key={cut.id}
                    className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="font-bold text-[#1A1715]">{cut.name}</p>
                      <p className="text-[12.5px] text-[#59524C]">{cut.weightRange}</p>
                    </div>
                    <div className="flex items-center justify-between gap-3 sm:justify-end">
                      <div className="text-left sm:text-right">
                        <span className="mr-1.5 text-[12px] text-[#59524C] line-through">
                          {formatMXN(cut.compareAtPrice)}
                        </span>
                        <span className="font-display text-[23px] font-bold text-[#8F1D1D]">
                          {formatMXN(cut.pricePerKg)}/kg
                        </span>
                      </div>
                      <a
                        href={buildWhatsAppUrl(
                          `Hola Brasa Queretana, quiero pedir la promo de *${cut.name}* a ${formatMXN(
                            cut.pricePerKg
                          )}/kg.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 shrink-0 items-center rounded-[2px] bg-[#157347] px-3 text-[12px] font-bold text-white transition-colors hover:bg-[#115C39]"
                      >
                        Pedir promo
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Complementos rápidos */}
          <div className="rounded-[2px] border border-[#DDD6CC] bg-white p-5 sm:p-6">
            <span className="inline-block rounded-[2px] bg-[#1A1715] px-2.5 py-0.5 text-[11px] font-extrabold uppercase text-white">
              Completa tu carnita asada
            </span>
            <h3 className="mt-2 font-display text-[26px] font-bold uppercase text-[#1A1715]">
              Extras Listos para Sumar en 1 Clic
            </h3>
            <p className="mt-1 text-[13.5px] text-[#59524C]">
              Agrégalos al carrito sin pagar envío adicional junto con tu paquete.
            </p>

            <div className="mt-4 divide-y divide-[#DDD6CC]">
              {quickAddons.map((prod) => {
                const v = prod.variants[prod.variants.length - 1];
                const isAdded = addedAddonId === prod.id;
                return (
                  <div
                    key={prod.id}
                    className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={assetUrl(prod.image)}
                        alt={prod.name}
                        loading="lazy"
                        className="h-14 w-16 shrink-0 rounded-[2px] border border-[#DDD6CC] object-cover"
                      />
                      <div>
                        <p className="font-bold text-[#1A1715]">{prod.name}</p>
                        <p className="text-[12.5px] text-[#59524C]">{v.label}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 sm:justify-end">
                      <div className="text-left sm:text-right">
                        {v.compareAtPrice && (
                          <span className="mr-1.5 text-[12px] text-[#59524C] line-through">
                            {formatMXN(v.compareAtPrice)}
                          </span>
                        )}
                        <span className="font-display text-[23px] font-bold text-[#8F1D1D]">
                          {formatMXN(v.price)}
                        </span>
                      </div>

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
                        className={`inline-flex h-9 shrink-0 items-center gap-1 rounded-[2px] px-3.5 text-[12.5px] font-bold text-white transition-colors ${
                          isAdded
                            ? 'bg-[#1B4332]'
                            : 'bg-[#8F1D1D] hover:bg-[#721515]'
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
