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
    <div className="bg-[#F7F5F2] text-[#181412]">
      {/* HERO COMPACTO DE PROMOCIONES */}
      <section className="bg-[#181412] py-10 text-white sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C41E1E] px-3.5 py-1 text-[11.5px] font-extrabold uppercase tracking-wider text-white">
                <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
                Promos de Navidad y Fin de Año 2026 · Querétaro
              </span>
              <h1 className="mt-3 font-display text-[clamp(2.1rem,4.5vw,3.5rem)] font-bold uppercase leading-[1.02]">
                Paquetes Navideños en Promoción
              </h1>
              <p className="mt-2.5 text-[15.5px] text-[#D6CFC7]">
                Desde <strong className="text-[#86EFAC]">$120 por persona</strong> · Ahorra hasta{' '}
                <strong className="text-[#FBBF24]">$241 + tabla de regalo</strong>. Todos los paquetes incluyen complemento extra gratis.
              </p>
            </div>

            <div className="flex flex-col gap-2 rounded-2xl border border-white/15 bg-[#231D1A] p-4 text-[13px]">
              <p className="inline-flex items-center gap-2 font-bold text-[#86EFAC]">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                Empacado al alto vacío y congelado
              </p>
              <p className="inline-flex items-center gap-2 text-[#D6CFC7]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FBBF24]" />
                Aparta para Posadas, 24 y 31 de Diciembre
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LOS 3 PAQUETES LADO A LADO (ARRIBA DE TODO PARA CONVERSIÓN INMEDIATA) */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {HOLIDAY_PACKAGES.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </section>

      {/* CALCULADORA + VERIFICADOR DE ENTREGA EN QUERÉTARO */}
      <section className="border-y border-[#E5E0D8] bg-white py-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {/* Calculadora de Invitados */}
          <div className="rounded-2xl border border-[#E5E0D8] bg-[#F7F5F2] p-6">
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-extrabold uppercase tracking-wider text-[#C41E1E]">
              <Sparkles className="h-3.5 w-3.5" />
              Calculadora de invitados (~360 g / persona)
            </span>

            <div className="mt-3 flex items-baseline justify-between gap-4">
              <label
                htmlFor="guest-slider"
                className="inline-flex items-center gap-2 font-display text-[28px] font-bold uppercase text-[#181412]"
              >
                <Users className="h-5 w-5 text-[#C41E1E]" />
                {guests} personas
              </label>
              <span className="rounded-md bg-white px-2.5 py-1 text-[12.5px] font-bold text-[#181412]">
                ~{recommendation.kgNeeded} kg ideales
              </span>
            </div>

            <input
              id="guest-slider"
              type="range"
              min={4}
              max={30}
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#E5E0D8] accent-[#C41E1E]"
            />

            <div className="mt-5 rounded-xl border border-[#E5E0D8] bg-white p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#14532D]">
                    Te recomendamos:
                  </p>
                  <h2 className="font-display text-[24px] font-bold uppercase text-[#181412]">
                    {recommendation.pkg.name}
                  </h2>
                </div>
                <div className="text-right">
                  <span className="text-[12px] text-[#57514C] line-through">
                    {formatMXN(recommendation.pkg.compareAtPrice)}
                  </span>
                  <p className="font-display text-[28px] font-bold leading-none text-[#C41E1E]">
                    {formatMXN(recommendation.pkg.price)}
                  </p>
                </div>
              </div>
              <p className="mt-1.5 text-[13px] text-[#57514C]">
                {recommendation.extraHint}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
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
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#C41E1E] px-4 text-[13px] font-bold text-white hover:bg-[#9E1616]"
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
                  className="inline-flex h-10 items-center rounded-xl bg-[#16A34A] px-4 text-[13px] font-bold text-white hover:bg-[#15803D]"
                >
                  Pedir esta promo
                </a>
              </div>
            </div>
          </div>

          {/* Verificador rápido de entrega en Querétaro */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E5E0D8] bg-[#F7F5F2] p-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-extrabold uppercase tracking-wider text-[#14532D]">
                <MapPin className="h-3.5 w-3.5" />
                Cobertura en Santiago de Querétaro
              </span>
              <h2 className="mt-2 font-display text-[26px] font-bold uppercase leading-tight text-[#181412]">
                ¿Entregamos en tu colonia?
              </h2>
              <p className="mt-1 text-[13.5px] text-[#57514C]">
                Selecciona tu zona para confirmar disponibilidad y cotizar envío rápido:
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {QUERETARO_COLONIAS.map((col) => (
                  <button
                    key={col}
                    type="button"
                    onClick={() => setSelectedColonia(col)}
                    className={`rounded-full px-3 py-1.5 text-[12.5px] font-bold transition-colors ${
                      selectedColonia === col
                        ? 'bg-[#181412] text-white'
                        : 'border border-[#E5E0D8] bg-white text-[#181412] hover:border-[#C41E1E]'
                    }`}
                  >
                    {col}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-[#14532D]/25 bg-[#ECFDF5] p-4">
              <p className="inline-flex items-center gap-2 text-[14px] font-bold text-[#14532D]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                ¡Sí entregamos en {selectedColonia}!
              </p>
              <p className="mt-1 text-[13px] text-[#14532D]/85">
                Entrega el mismo día o programada para posadas, 24 y 31 de diciembre. Mándanos tu ubicación exacta para confirmar costo de envío.
              </p>
              <a
                href={buildWhatsAppUrl(
                  `Hola Brasa Queretana, quiero cotizar envío a ${selectedColonia}, Querétaro.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex h-10 items-center rounded-xl bg-[#16A34A] px-4 text-[13px] font-bold text-white hover:bg-[#15803D]"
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
          <div className="overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white shadow-xs">
            <img
              src={assetUrl('images/promo-temporada.jpg')}
              alt="Pierna de cerdo, caña de filete y brisket navideño"
              loading="lazy"
              className="aspect-[16/9] w-full object-cover"
            />
            <div className="p-6">
              <span className="inline-block rounded-md bg-[#C41E1E] px-2.5 py-0.5 text-[11px] font-extrabold uppercase text-white">
                Promo Fin de Año · Por Kilo
              </span>
              <h3 className="mt-2 font-display text-[26px] font-bold uppercase text-[#181412]">
                Piezas Completas Navideñas
              </h3>

              <div className="mt-4 divide-y divide-[#E5E0D8]">
                {SEASONAL_CUTS.map((cut) => (
                  <div
                    key={cut.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                  >
                    <div>
                      <p className="font-bold text-[#181412]">{cut.name}</p>
                      <p className="text-[12.5px] text-[#57514C]">{cut.weightRange}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <span className="mr-1.5 text-[12px] text-[#57514C] line-through">
                          {formatMXN(cut.compareAtPrice)}
                        </span>
                        <span className="font-display text-[23px] font-bold text-[#C41E1E]">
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
                        className="rounded-xl bg-[#16A34A] px-3 py-2 text-[12px] font-bold text-white hover:bg-[#15803D]"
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
          <div className="rounded-2xl border border-[#E5E0D8] bg-white p-6 shadow-xs">
            <span className="inline-block rounded-md bg-[#181412] px-2.5 py-0.5 text-[11px] font-extrabold uppercase text-white">
              Completa tu carnita asada
            </span>
            <h3 className="mt-2 font-display text-[26px] font-bold uppercase text-[#181412]">
              Extras Listos para Sumar en 1 Clic
            </h3>
            <p className="mt-1 text-[13.5px] text-[#57514C]">
              Agrégalos al carrito sin pagar envío adicional junto con tu paquete.
            </p>

            <div className="mt-4 divide-y divide-[#E5E0D8]">
              {quickAddons.map((prod) => {
                const v = prod.variants[prod.variants.length - 1];
                const isAdded = addedAddonId === prod.id;
                return (
                  <div
                    key={prod.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-4"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={assetUrl(prod.image)}
                        alt={prod.name}
                        loading="lazy"
                        className="h-14 w-16 shrink-0 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-bold text-[#181412]">{prod.name}</p>
                        <p className="text-[12.5px] text-[#57514C]">{v.label}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        {v.compareAtPrice && (
                          <span className="mr-1.5 text-[12px] text-[#57514C] line-through">
                            {formatMXN(v.compareAtPrice)}
                          </span>
                        )}
                        <span className="font-display text-[23px] font-bold text-[#C41E1E]">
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
                        className={`inline-flex h-9 items-center gap-1 rounded-xl px-3.5 text-[12.5px] font-bold text-white transition-colors ${
                          isAdded ? 'bg-[#14532D]' : 'bg-[#C41E1E] hover:bg-[#9E1616]'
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
