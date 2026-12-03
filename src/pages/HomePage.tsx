import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Flame,
  Plus,
  ShieldCheck,
  Snowflake,
  Star,
  Truck,
  Wallet,
} from 'lucide-react';
import { PackageCard } from '../components/PackageCard';
import { ProductCard } from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import {
  CATALOG_PRODUCTS,
  CATEGORIES,
  HOLIDAY_PACKAGES,
  SEASONAL_CUTS,
  TESTIMONIALS,
} from '../data/catalog';
import { assetUrl, buildWhatsAppUrl, DISPLAY_PHONE, formatMXN } from '../lib/whatsapp';

export function HomePage() {
  const { addItem, openDrawer } = useCart();

  const promoHooks = CATALOG_PRODUCTS.filter((p) => p.isPromoHook).slice(0, 6);
  const categoryMap = new Map(CATEGORIES.map((c) => [c.id, c.shortLabel]));
  const featuredPkg = HOLIDAY_PACKAGES[1]; // Posada Parrillera

  const heroWa = buildWhatsAppUrl(
    'Hola Brasa Queretana, quiero aprovechar las promos navideñas en Querétaro.'
  );

  return (
    <div className="bg-white text-[#1A1715]">
      {/* HERO COMERCIAL */}
      <section className="bg-[#1A1715] py-8 text-white sm:py-12">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#8F1D1D] px-3 py-1 text-[11.5px] font-extrabold uppercase tracking-wider text-white">
              <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
              Promociones de Navidad 2026 · Querétaro
            </span>

            <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,4rem)] font-bold uppercase leading-[0.98] tracking-tight text-white">
              Carne Selecta de Monterrey{' '}
              <span className="text-[#B8863B]">en Promo Navideña</span>
            </h1>

            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-white/80">
              Paquetes armados desde <strong className="text-white">$1,199</strong> (desde{' '}
              <strong className="text-[#B8863B]">$120 por persona</strong>) y cortes con hasta{' '}
              <strong className="text-white">15% de ahorro</strong>. Empacados al alto vacío directo a tu domicilio en Querétaro.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to="/paquetes"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[2px] bg-[#8F1D1D] px-6 text-[14.5px] font-bold text-white transition-colors hover:bg-[#721515]"
              >
                Ver Paquetes en Promo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={heroWa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-[2px] bg-[#157347] px-6 text-[14.5px] font-bold text-white transition-colors hover:bg-[#115C39]"
              >
                Pedir por WhatsApp · {DISPLAY_PHONE}
              </a>
            </div>
          </div>

          {/* Tarjeta visual destacada del hero */}
          <div className="relative overflow-hidden rounded-[2px] border border-white/15 bg-[#241F1C]">
            <img
              src={assetUrl('images/hero-navidad.jpg')}
              alt="Brisket navideño y rib eye sellados sobre tabla de madera"
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="border-t border-white/10 bg-[#241F1C] p-4 sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1 rounded-[2px] bg-[#1B4332] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#EEF5F0]">
                    <Flame className="h-3 w-3 text-[#B8863B]" />
                    Promo Estrella · {featuredPkg.savingsLabel}
                  </span>
                  <h2 className="mt-2 font-display text-[22px] font-bold uppercase leading-none text-white">
                    {featuredPkg.name} · {featuredPkg.totalMeatLabel}
                  </h2>
                  <p className="mt-1 text-[13px] text-white/75">
                    {featuredPkg.guestsLabel} · Desde ${featuredPkg.pricePerPerson}/persona
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <span className="block text-[12px] text-white/65 line-through">
                    {formatMXN(featuredPkg.compareAtPrice)}
                  </span>
                  <span className="font-display text-[32px] font-bold leading-none text-[#B8863B]">
                    {formatMXN(featuredPkg.price)}
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    addItem({
                      id: featuredPkg.id,
                      name: featuredPkg.name,
                      variantLabel: `${featuredPkg.guestsLabel} · ${featuredPkg.totalMeatLabel}`,
                      unitPrice: featuredPkg.price,
                      extraChoice: featuredPkg.extraChoices[0],
                    });
                    openDrawer();
                  }}
                  className="flex h-10 items-center justify-center gap-1.5 rounded-[2px] border border-white/25 bg-[#1A1715] px-3 text-[13px] font-bold text-white transition-colors hover:border-[#B8863B] hover:bg-[#2C2623]"
                >
                  <Plus className="h-4 w-4" />
                  Agregar promo
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hola Brasa Queretana, quiero pedir la promo *${featuredPkg.name}* (${formatMXN(
                      featuredPkg.price
                    )}) para Querétaro.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 items-center justify-center rounded-[2px] bg-[#157347] px-3 text-[13px] font-bold text-white transition-colors hover:bg-[#115C39]"
                >
                  Pedir esta promo
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BARRA DE CONFIANZA */}
      <section className="border-b border-[#DDD6CC] bg-white py-5">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            {
              icon: ShieldCheck,
              title: 'Alto Vacío Congelado',
              sub: 'Jugos intactos y cadena de frío',
            },
            {
              icon: Truck,
              title: 'Entrega en Querétaro',
              sub: 'Juriquilla, Zibatá, Centro y más',
            },
            {
              icon: Wallet,
              title: 'Pago Seguro',
              sub: 'Transferencia SPEI o efectivo al recibir',
            },
            {
              icon: Flame,
              title: 'Calidad Select Norteña',
              sub: 'Suavidad y marmoleo garantizados',
            },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-[#DDD6CC] bg-[#FBF3F3] text-[#8F1D1D]">
                <item.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[13.5px] font-bold leading-tight text-[#1A1715]">
                  {item.title}
                </p>
                <p className="text-[12px] text-[#59524C]">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECCIÓN 1: CORTES EN REBAJA PARA ENGANCHAR */}
      <section className="bg-[#F4F1EC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-block rounded-[2px] bg-[#8F1D1D] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
                Precios de Temporada
              </span>
              <h2 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-bold uppercase leading-tight text-[#1A1715]">
                Cortes con Descuento para tu Asador
              </h2>
              <p className="mt-1 text-[15px] text-[#59524C]">
                Compara gramajes, aprovecha las rebajas de diciembre y pide directo con un clic.
              </p>
            </div>

            <Link
              to="/catalogo"
              className="inline-flex h-11 items-center gap-2 rounded-[2px] bg-[#1A1715] px-5 text-[13.5px] font-bold text-white transition-colors hover:bg-[#8F1D1D]"
            >
              Ver los 31 cortes del catálogo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {promoHooks.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryLabel={categoryMap.get(product.category)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECCIÓN 2: LOS 3 PAQUETES NAVIDEÑOS EN COMPARATIVA */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-block rounded-[2px] bg-[#1B4332] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
                Ahorra comprando en paquete
              </span>
              <h2 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-bold uppercase leading-tight text-[#1A1715]">
                Paquetes Navideños y Fin de Año
              </h2>
              <p className="mt-1 text-[15px] text-[#59524C]">
                Todos incluyen complemento de regalo (chorizo, salchiribs o chistorra).
              </p>
            </div>

            <Link
              to="/paquetes"
              className="inline-flex h-11 items-center gap-2 rounded-[2px] border border-[#8F1D1D] bg-white px-5 text-[13.5px] font-bold text-[#8F1D1D] transition-colors hover:bg-[#FBF3F3]"
            >
              Calculadora de invitados
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {HOLIDAY_PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* SECCIÓN 3: PIEZAS ENTERAS DE FIN DE AÑO */}
      <section className="bg-[#1A1715] py-12 text-white sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <div className="overflow-hidden rounded-[2px] border border-white/15 bg-[#241F1C]">
            <img
              src={assetUrl('images/promo-temporada.jpg')}
              alt="Pierna de cerdo, caña de filete y brisket navideño"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div>
            <span className="inline-block rounded-[2px] bg-[#8F1D1D] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
              Promo de Fin de Año · Piezas por Kilo
            </span>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-bold uppercase leading-tight">
              Piezas Completas para Cena del 24 y 31
            </h2>
            <p className="mt-2 text-[14.5px] text-white/75">
              Aparta tu pieza entera hoy. Te confirmamos el peso exacto en báscula antes de enviar.
            </p>

            <div className="mt-5 space-y-3">
              {SEASONAL_CUTS.map((cut) => (
                <div
                  key={cut.id}
                  className="flex flex-col gap-3 rounded-[2px] border border-white/15 bg-[#241F1C] p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-[21px] font-bold uppercase text-white">
                        {cut.name}
                      </h3>
                      <span className="rounded-[2px] bg-[#1B4332] px-2 py-0.5 text-[10.5px] font-extrabold text-[#EEF5F0]">
                        {cut.promoBadge}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12.5px] text-white/75">
                      {cut.weightRange} · {cut.servingsNote}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-3 sm:justify-end sm:border-t-0 sm:pt-0">
                    <div className="text-left sm:text-right">
                      <span className="block text-[11.5px] text-white/60 line-through">
                        {formatMXN(cut.compareAtPrice)}/kg
                      </span>
                      <span className="font-display text-[25px] font-bold leading-none text-[#B8863B]">
                        {formatMXN(cut.pricePerKg)}/kg
                      </span>
                    </div>

                    <a
                      href={buildWhatsAppUrl(
                        `Hola Brasa Queretana, quiero pedir la promo de temporada: *${cut.name}* a ${formatMXN(
                          cut.pricePerKg
                        )}/kg (${cut.weightRange}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 shrink-0 items-center rounded-[2px] bg-[#157347] px-3.5 text-[12.5px] font-bold text-white transition-colors hover:bg-[#115C39]"
                    >
                      Pedir promo
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 4: CATEGORÍAS + RESEÑAS 5 ESTRELLAS */}
      <section className="bg-[#F4F1EC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-[clamp(1.8rem,3.4vw,2.5rem)] font-bold uppercase text-[#1A1715]">
            Explora por Categoría
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/catalogo?cat=${cat.id}`}
                className="group overflow-hidden rounded-[2px] border border-[#DDD6CC] bg-white transition-all hover:-translate-y-0.5 hover:border-[#8F1D1D]"
              >
                <img
                  src={assetUrl(cat.image)}
                  alt={cat.label}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="border-t border-[#DDD6CC] p-3">
                  <p className="font-display text-[16px] font-bold uppercase leading-tight text-[#1A1715] group-hover:text-[#8F1D1D]">
                    {cat.shortLabel}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Reseñas */}
          <div className="mt-14">
            <h2 className="font-display text-[clamp(1.8rem,3.4vw,2.5rem)] font-bold uppercase text-[#1A1715]">
              Clientes en Querétaro que ya prendieron el asador
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <figure
                  key={t.id}
                  className="flex flex-col justify-between rounded-[2px] border border-[#DDD6CC] bg-white p-6"
                >
                  <div>
                    <div className="flex items-center gap-0.5 text-[#B8863B]" aria-label="5 estrellas">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <blockquote className="mt-3 text-[14.5px] leading-relaxed text-[#1A1715]">
                      “{t.quote}”
                    </blockquote>
                  </div>
                  <figcaption className="mt-4 border-t border-[#DDD6CC] pt-3 text-[12.5px]">
                    <span className="font-bold text-[#1A1715]">{t.author}</span>
                    <span className="mx-1.5 text-[#59524C]">·</span>
                    <span className="text-[#59524C]">{t.context}</span>
                    <span className="mt-1 block font-bold text-[#1B4332]">
                      Compró: {t.orderTag}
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
