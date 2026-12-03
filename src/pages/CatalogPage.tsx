import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Flame, Info, Search, Snowflake, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import {
  CATALOG_PRODUCTS,
  CATEGORIES,
  type CategoryId,
  SEASONAL_CUTS,
} from '../data/catalog';
import { buildWhatsAppUrl, formatMXN } from '../lib/whatsapp';

export function CatalogPage() {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get('cat') as CategoryId | null;

  const [activeCategory, setActiveCategory] = useState<'all' | CategoryId>(
    initialCat && CATEGORIES.some((c) => c.id === initialCat) ? initialCat : 'all'
  );
  const [onlyPromos, setOnlyPromos] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (initialCat && CATEGORIES.some((c) => c.id === initialCat)) {
      setActiveCategory(initialCat);
    }
  }, [initialCat]);

  const categoryMap = useMemo(
    () => new Map(CATEGORIES.map((c) => [c.id, c])),
    []
  );

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return CATALOG_PRODUCTS.filter((p) => {
      const matchesCat = activeCategory === 'all' || p.category === activeCategory;
      if (!matchesCat) return false;
      if (onlyPromos && !p.promoBadge) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.variants.some((v) => v.label.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, onlyPromos, searchTerm]);

  const activeMeta =
    activeCategory === 'all' ? null : categoryMap.get(activeCategory) ?? null;

  return (
    <div className="bg-[#F7F5F2] text-[#181412]">
      {/* Cabecera */}
      <section className="bg-[#181412] py-10 text-white sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-md bg-[#C41E1E] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white">
            Catálogo Digital · Precios MXN
          </span>
          <h1 className="mt-2 font-display text-[clamp(2.1rem,4.5vw,3.5rem)] font-bold uppercase leading-[1.02]">
            Todos Nuestros Cortes y Promociones
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] text-[#D6CFC7]">
            Elige el gramaje en cada tarjeta, aprovecha las rebajas de temporada y pide directo por WhatsApp o agrégalo a tu pedido.
          </p>

          <div className="mt-6 max-w-xl">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D6CFC7]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar corte (ej. rib eye, arrachera, picaña, chorizo, carbón...)"
                className="h-11 w-full rounded-full border border-white/15 bg-[#231D1A] pl-11 pr-10 text-[14px] text-white placeholder:text-[#D6CFC7]/65 focus:border-[#C41E1E] focus:outline-none"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#D6CFC7] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Filtros pegajosos */}
      <div className="sticky top-[93px] z-20 border-b border-[#E5E0D8] bg-white/95 shadow-xs backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3 no-scrollbar sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setOnlyPromos((v) => !v)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-extrabold transition-colors ${
              onlyPromos
                ? 'bg-[#C41E1E] text-white'
                : 'border border-[#C41E1E]/40 bg-[#FEF2F2] text-[#C41E1E]'
            }`}
          >
            <Flame className="h-3.5 w-3.5" />
            Solo en Promo
          </button>

          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12.5px] font-bold transition-colors ${
              activeCategory === 'all'
                ? 'bg-[#181412] text-white'
                : 'border border-[#E5E0D8] bg-[#F7F5F2] text-[#181412] hover:border-[#C41E1E]'
            }`}
          >
            Todos ({CATALOG_PRODUCTS.length})
          </button>

          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12.5px] font-bold transition-colors ${
                activeCategory === cat.id
                  ? 'bg-[#181412] text-white'
                  : 'border border-[#E5E0D8] bg-[#F7F5F2] text-[#181412] hover:border-[#C41E1E]'
              }`}
            >
              {cat.shortLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Cuadrícula */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-[26px] font-bold uppercase text-[#181412]">
              {activeMeta ? activeMeta.label : onlyPromos ? 'Cortes en Rebaja' : 'Catálogo Completo'}
            </h2>
            {activeMeta && (
              <p className="text-[14px] text-[#57514C]">{activeMeta.description}</p>
            )}
          </div>
          <p className="text-[12.5px] font-bold uppercase tracking-wider text-[#57514C]">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'corte' : 'cortes'}
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-[#E5E0D8] bg-white p-10 text-center">
            <p className="font-display text-[24px] font-bold uppercase text-[#181412]">
              Sin resultados con esos filtros
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setActiveCategory('all');
                setOnlyPromos(false);
              }}
              className="mt-4 rounded-xl bg-[#C41E1E] px-5 py-2.5 text-[13.5px] font-bold text-white"
            >
              Mostrar todos los cortes
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryLabel={categoryMap.get(product.category)?.shortLabel}
              />
            ))}
          </div>
        )}

        {/* Temporada Navideña */}
        <div className="mt-12 rounded-2xl bg-[#181412] p-6 text-white sm:p-8">
          <span className="inline-flex items-center gap-1.5 text-[11.5px] font-extrabold uppercase tracking-wider text-[#FBBF24]">
            <Snowflake className="h-3.5 w-3.5" />
            Piezas Navideñas por Kilo
          </span>
          <h3 className="mt-1 font-display text-[26px] font-bold uppercase">
            Promo de Fin de Año
          </h3>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {SEASONAL_CUTS.map((cut) => (
              <div
                key={cut.id}
                className="flex flex-col justify-between rounded-xl border border-white/12 bg-[#231D1A] p-4"
              >
                <div>
                  <span className="inline-block rounded bg-[#C41E1E] px-2 py-0.5 text-[10.5px] font-extrabold text-white">
                    {cut.promoBadge}
                  </span>
                  <h4 className="mt-2 font-display text-[21px] font-bold uppercase text-white">
                    {cut.name}
                  </h4>
                  <p className="mt-1 text-[12.5px] text-[#D6CFC7]">{cut.weightRange}</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <div>
                    <span className="mr-1.5 text-[12px] text-[#D6CFC7] line-through">
                      {formatMXN(cut.compareAtPrice)}
                    </span>
                    <span className="font-display text-[24px] font-bold text-[#FBBF24]">
                      {formatMXN(cut.pricePerKg)}/kg
                    </span>
                  </div>
                  <a
                    href={buildWhatsAppUrl(
                      `Hola Brasa Queretana, quiero pedir la promo de *${cut.name}* (${formatMXN(
                        cut.pricePerKg
                      )}/kg).`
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

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#E5E0D8] bg-white p-4 text-[13.5px] text-[#57514C]">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#C41E1E]" aria-hidden="true" />
          <p>
            <strong className="text-[#181412]">Nota sobre gramajes:</strong> Los gramajes son aproximados y en piezas por kilo te confirmamos el peso exacto por WhatsApp antes de confirmar tu envío. Todo se entrega al alto vacío y congelado.
          </p>
        </div>
      </section>
    </div>
  );
}
