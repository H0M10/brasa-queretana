import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Flame, MapPin, Plus, ShieldCheck, Snowflake, Truck } from 'lucide-react';
import { ChristmasGarland } from '../components/ChristmasGarland';
import { PackageCard } from '../components/PackageCard';
import { ProductCard } from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import {
  CATALOG_PRODUCTS,
  CATEGORIES,
  HOLIDAY_PACKAGES,
  QUERETARO_ZONES,
  SEASONAL_CUTS,
  TESTIMONIALS,
} from '../data/catalog';
import { assetUrl, buildWhatsAppUrl, DISPLAY_PHONE, formatMXN } from '../lib/whatsapp';

export function HomePage() {
  const { addItem } = useCart();
  const [addedSeasonId, setAddedSeasonId] = useState<string | null>(null);

  const featuredProducts = CATALOG_PRODUCTS.filter((p) => p.featuredOnHome);
  const categoryMap = new Map(CATEGORIES.map((c) => [c.id, c.label]));

  const heroWa = buildWhatsAppUrl(
    'Hola Brasa Queretana, quiero información sobre los paquetes navideños y cortes disponibles en Querétaro.'
  );

  const seasonalWa = buildWhatsAppUrl(
    'Hola Brasa Queretana, quiero cotizar piezas de Temporada Navideña (Pierna de cerdo $199/kg, Caña de filete $539/kg o Brisket $245/kg).'
  );

  const handleAddSeasonal = (cutId: string, name: string, pricePerKg: number) => {
    addItem({
      id: cutId,
      name,
      variantLabel: 'Pieza por kg (estimado 1 kg base)',
      unitPrice: pricePerKg,
      isPerKg: true,
    });
    setAddedSeasonId(cutId);
    setTimeout(() => setAddedSeasonId(null), 1500);
  };

  return (
    <div>
      {/* HERO EDITORIAL NAVIDEÑO */}
      <section className="grain-surface relative overflow-hidden bg-[#14100E] pb-16 pt-6 sm:pt-10 lg:pb-24">
        {/* Partículas sutiles de brasa en CSS */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <span
            className="animate-ember absolute bottom-12 left-[14%] h-1.5 w-1.5 rounded-full bg-[#C6933E]/60"
            style={{ animationDelay: '0s' }}
          />
          <span
            className="animate-ember absolute bottom-16 left-[42%] h-1 w-1 rounded-full bg-[#A8281C]/70"
            style={{ animationDelay: '1.8s' }}
          />
          <span
            className="animate-ember absolute bottom-10 right-[22%] h-1.5 w-1.5 rounded-full bg-[#C6933E]/50"
            style={{ animationDelay: '3.2s' }}
          />
        </div>

        <div className="mx-auto max-w-[120rem] px-5 sm:px-8 lg:px-12">
          <div className="relative overflow-hidden border border-[#C6933E]/25 bg-[#1D1714]">
            <img
              src={assetUrl('images/hero-navidad.jpg')}
              alt="Brisket navideño y rib eye sellados sobre tabla de nogal con ramas de pino"
              className="aspect-[16/9] max-h-[540px] w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14100E] via-[#14100E]/35 to-transparent" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#14100E]/75 via-transparent to-transparent" />

            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 sm:bottom-8 sm:left-8 sm:right-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#C6933E]/40 bg-[#14100E]/85 px-4 py-1.5 font-condensed text-[12px] font-semibold uppercase tracking-[0.22em] text-[#C6933E] backdrop-blur-xs">
                <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
                Navidad y Fin de Año 2026 · Querétaro
              </span>
              <span className="hidden rounded-full border border-white/15 bg-[#14100E]/80 px-3.5 py-1 text-[12px] font-medium text-[#F7F1E7]/90 sm:inline-flex">
                Empacado al alto vacío · Calidad Select
              </span>
            </div>
          </div>

          {/* Titular y CTAs */}
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.25fr_0.95fr] lg:items-end">
            <div>
              <h1 className="font-display text-[clamp(2.65rem,6.5vw,5.75rem)] font-semibold leading-[0.98] tracking-[-0.025em] text-[#F7F1E7]">
                La Navidad se enciende{' '}
                <span className="italic text-[#C6933E]">a las brasas</span>.
              </h1>
            </div>

            <div className="border-t border-white/15 pt-5 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
              <p className="text-[16px] leading-relaxed text-[#C2B6A6]">
                Cortes norteños selectos, arracheras y paquetes pensados para posadas, Nochebuena y Año Nuevo. Pide por kilo o paquete directo a tu puerta en Santiago de Querétaro.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/paquetes"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#A8281C] px-7 text-[14.5px] font-semibold text-[#F7F1E7] transition-colors hover:bg-[#8B1E14]"
                >
                  Ver paquetes navideños
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/catalogo"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-[#C6933E]/45 px-7 text-[14.5px] font-semibold text-[#F7F1E7] transition-colors hover:border-[#C6933E] hover:bg-[#1D1714]"
                >
                  Explorar catálogo
                </Link>
                <a
                  href={heroWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center px-3 text-[14px] font-semibold text-[#C6933E] underline decoration-[#A8281C] decoration-2 underline-offset-4 hover:text-[#F7F1E7]"
                >
                  WhatsApp {DISPLAY_PHONE}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ChristmasGarland />

      {/* PROMO DE TEMPORADA NAVIDEÑA POR KILO */}
      <section className="grain-surface border-t border-white/10 bg-[#111D18] py-16 sm:py-24">
        <div className="mx-auto max-w-[120rem] px-5 sm:px-8 lg:px-12">
          <article className="grid items-center gap-8 border border-[#C6933E]/30 bg-[#172720] p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-12">
            <div className="lg:order-2">
              <div className="overflow-hidden border border-white/10 bg-[#14100E]">
                <img
                  src={assetUrl('images/promo-temporada.jpg')}
                  alt="Pierna de cerdo, caña de filete y brisket de temporada navideña"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A8281C] px-3.5 py-1 font-condensed text-[11px] font-bold uppercase tracking-[0.2em] text-[#F7F1E7]">
                <Snowflake className="h-3.5 w-3.5 text-[#C6933E]" aria-hidden="true" />
                Temporada Navideña 2026
              </span>
              <h2 className="mt-4 font-display text-[clamp(2.1rem,4vw,3.2rem)] font-semibold leading-[1.03] text-[#F7F1E7]">
                Piezas Especiales de Fin de Año
              </h2>
              <p className="mt-2.5 text-[15.5px] text-[#C2B6A6]">
                Cortes completos por kilo para hornear, ahumar o lucirte en la cena del 24 y 31.
              </p>

              <div className="mt-6 divide-y divide-white/12 border-y border-white/12">
                {SEASONAL_CUTS.map((cut) => {
                  const isAdded = addedSeasonId === cut.id;
                  return (
                    <div
                      key={cut.id}
                      className="flex flex-wrap items-center justify-between gap-4 py-4"
                    >
                      <div className="min-w-[180px] flex-1">
                        <p className="text-[16.5px] font-semibold text-[#F7F1E7]">
                          {cut.name}
                        </p>
                        <p className="mt-0.5 text-[13px] text-[#C2B6A6]">
                          {cut.weightRange} · {cut.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-display text-[24px] font-bold text-[#C6933E]">
                          {formatMXN(cut.pricePerKg)}{' '}
                          <span className="font-condensed text-[13px] font-semibold uppercase text-[#C2B6A6]">
                            / kg
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleAddSeasonal(cut.id, cut.name, cut.pricePerKg)
                          }
                          aria-label={`Agregar ${cut.name} al pedido`}
                          className={`inline-flex h-9 items-center gap-1 rounded-full px-3.5 text-[12.5px] font-semibold transition-colors ${
                            isAdded
                              ? 'bg-[#1E3F31] text-[#F7F1E7] ring-1 ring-[#C6933E]'
                              : 'border border-[#C6933E]/45 text-[#F7F1E7] hover:bg-[#C6933E] hover:text-[#14100E]'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              Listo
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" />
                              Agregar
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mt-4 text-[13px] leading-relaxed text-[#C2B6A6]">
                Las piezas completas varían entre 3 y 10 kg según el corte. Te confirmamos el peso exacto y el total final por WhatsApp antes de enviar.
              </p>

              <a
                href={seasonalWa}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#A8281C] px-6 text-[15px] font-semibold text-[#F7F1E7] transition-colors hover:bg-[#8B1E14] sm:w-auto"
              >
                Cotizar pieza por WhatsApp
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* PAQUETES NAVIDEÑOS */}
      <section className="grain-surface border-t border-white/10 bg-[#111D18] pb-20 pt-4 sm:pb-28">
        <div className="mx-auto max-w-[120rem] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-condensed text-[12px] font-semibold uppercase tracking-[0.26em] text-[#C6933E]">
                01 · Paquetes Navideños 2026
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold leading-[1.03] text-[#F7F1E7]">
                Arma la reunión sin calcular de más
              </h2>
            </div>
            <Link
              to="/paquetes"
              className="inline-flex items-center gap-2 font-condensed text-[14px] font-semibold uppercase tracking-[0.18em] text-[#C6933E] hover:text-[#F7F1E7]"
            >
              Abrir calculadora de invitados
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 flex flex-col gap-12 lg:gap-16">
            {HOLIDAY_PACKAGES.map((pkg, idx) => (
              <PackageCard key={pkg.id} pkg={pkg} reversed={idx % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      {/* FAVORITOS DEL CATÁLOGO (PAPEL CREMA EDITORIAL) */}
      <section className="bg-[#F6EFE4] py-16 text-[#1C1613] sm:py-24">
        <div className="mx-auto max-w-[120rem] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#1C1613]/15 pb-8">
            <div className="max-w-2xl">
              <p className="font-condensed text-[12px] font-bold uppercase tracking-[0.26em] text-[#A8281C]">
                02 · Selección de Carnicería
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.1rem,4.2vw,3.5rem)] font-semibold leading-[1.03] text-[#1C1613]">
                Cortes estrella del catálogo
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-[#5C4F46]">
                Elige el gramaje que necesitas y agrégalo directo a tu pedido. Más de 20 cortes individuales, embutidos y complementos disponibles.
              </p>
            </div>

            <Link
              to="/catalogo"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#1C1613] px-7 text-[14.5px] font-semibold text-[#F7F1E7] transition-colors hover:bg-[#A8281C]"
            >
              Ver catálogo completo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryLabel={categoryMap.get(product.category)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CÓMO PEDIR + IMAGEN PARRILLA */}
      <section className="bg-[#EDE3D3] py-16 text-[#1C1613] sm:py-24">
        <div className="mx-auto max-w-[120rem] px-5 sm:px-8 lg:px-12">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div>
              <p className="font-condensed text-[12px] font-bold uppercase tracking-[0.26em] text-[#A8281C]">
                03 · Así de sencillo
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold leading-[1.03] text-[#1C1613]">
                De nuestra hielera a tu asador en Querétaro
              </h2>

              <div className="mt-8 grid gap-6 sm:grid-cols-3 lg:grid-cols-1">
                {[
                  {
                    step: '01',
                    title: 'Elige tus cortes o paquete',
                    text: 'Arma tu lista en la página con gramajes exactos y complementos para tu reunión.',
                  },
                  {
                    step: '02',
                    title: 'Envía tu pedido por WhatsApp',
                    text: 'Con un clic se abre WhatsApp al 442 830 6799 con todo tu pedido ya redactado.',
                  },
                  {
                    step: '03',
                    title: 'Recibe al alto vacío en Querétaro',
                    text: 'Confirmamos horario, colonia y peso exacto de piezas por kilo para entregar en tu puerta.',
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="flex items-start gap-4 border-t border-[#1C1613]/15 pt-5"
                  >
                    <span className="font-display text-[2.4rem] font-bold leading-none text-[#A8281C]">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-[17px] font-bold text-[#1C1613]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[14.5px] leading-relaxed text-[#5C4F46]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden border border-[#1C1613]/15 bg-[#14100E] p-2 shadow-lg">
              <img
                src={assetUrl('images/parrilla-fuego.jpg')}
                alt="Cortes selectos y embutidos dorándose a las brasas"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="grid grid-cols-2 gap-3 bg-[#14100E] p-4 text-[#F7F1E7]">
                <div className="flex items-center gap-2.5 text-[13px]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#C6933E]" />
                  <span>Alto vacío y cadena de frío</span>
                </div>
                <div className="flex items-center gap-2.5 text-[13px]">
                  <Flame className="h-4 w-4 shrink-0 text-[#A8281C]" />
                  <span>Calidad Select de Monterrey</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COBERTURA QUERÉTARO + RESEÑAS */}
      <section className="grain-surface bg-[#14100E] py-16 text-[#F7F1E7] sm:py-24">
        <div className="mx-auto max-w-[120rem] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 border-b border-white/12 pb-14 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="font-condensed text-[12px] font-semibold uppercase tracking-[0.26em] text-[#C6933E]">
                04 · Cobertura Local
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.8vw,3.1rem)] font-semibold leading-[1.05]">
                Envíos a domicilio en Querétaro y zona metropolitana
              </h2>
              <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-[#C2B6A6]">
                Coordinamos entregas diarias y programación navideña. Mándanos tu ubicación por WhatsApp para cotizar tu envío al instante o acordar recolección previa cita.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/envios-y-dudas"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-[#C6933E]/45 px-6 text-[14px] font-semibold text-[#F7F1E7] hover:bg-[#C6933E] hover:text-[#14100E]"
                >
                  <Truck className="h-4 w-4" />
                  Ver horarios, pagos y dudas
                </Link>
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-3 lg:grid-cols-1">
              {QUERETARO_ZONES.map((z) => (
                <div
                  key={z.zone}
                  className="rounded-xl border border-white/12 bg-[#1D1714] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="inline-flex items-center gap-2 font-display text-[20px] font-semibold text-[#F7F1E7]">
                      <MapPin className="h-4 w-4 text-[#A8281C]" aria-hidden="true" />
                      {z.zone}
                    </h3>
                    <span className="font-condensed text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C6933E]">
                      {z.eta}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13.5px] text-[#C2B6A6]">{z.areas}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonios */}
          <div className="pt-14">
            <p className="font-condensed text-[12px] font-semibold uppercase tracking-[0.26em] text-[#C6933E]">
              05 · Mesas Queretanas
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.8vw,3.1rem)] font-semibold leading-[1.05]">
              Lo que cuentan en nuestras carnes asadas
            </h2>

            <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/12">
              {TESTIMONIALS.map((t, idx) => (
                <figure
                  key={t.id}
                  className={
                    idx === 0
                      ? 'md:pr-8'
                      : idx === 1
                        ? 'md:px-8'
                        : 'md:pl-8'
                  }
                >
                  <blockquote className="font-display text-[clamp(1.35rem,1.9vw,1.65rem)] font-medium leading-snug text-[#F7F1E7]">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-4 font-condensed text-[12px] font-semibold uppercase tracking-[0.2em] text-[#C6933E]">
                    {t.author}
                    <span className="mt-0.5 block font-body text-[13px] font-normal normal-case tracking-normal text-[#C2B6A6]">
                      {t.context}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
