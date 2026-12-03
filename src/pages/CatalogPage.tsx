import { useMemo, useState } from 'react';
import { Check, Info, Plus, Search, Snowflake, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import {
  CATALOG_PRODUCTS,
  CATEGORIES,
  type CategoryId,
  SEASONAL_CUTS,
} from '../data/catalog';
import { formatMXN } from '../lib/whatsapp';

export function CatalogPage() {
  const [activeCategory, setActiveCategory] = useState<'all' | CategoryId>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [addedSeasonId, setAddedSeasonId] = useState<string | null>(null);
  const { addItem } = useCart();

  const categoryMap = useMemo(
    () => new Map(CATEGORIES.map((c) => [c.id, c])),
    []
  );

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return CATALOG_PRODUCTS.filter((p) => {
      const matchesCat = activeCategory === 'all' || p.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.variants.some((v) => v.label.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchTerm]);

  const activeMeta =
    activeCategory === 'all' ? null : categoryMap.get(activeCategory) ?? null;

  return (
    <div className="bg-[#F6EFE4] text-[#1C1613]">
      {/* Cabecera editorial */}
      <section className="border-b border-[#1C1613]/15 bg-[#14100E] py-12 text-[#F7F1E7] sm:py-16">
        <div className="mx-auto max-w-[120rem] px-5 sm:px-8 lg:px-12">
          <p className="font-condensed text-[12px] font-semibold uppercase tracking-[0.26em] text-[#C6933E]">
            Catálogo Digital · Precios MXN
          </p>
          <h1 className="mt-2 font-display text-[clamp(2.3rem,5vw,4.1rem)] font-semibold leading-[1.02]">
            Todos nuestros cortes y complementos
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-[#C2B6A6]">
            Selecciona el gramaje en cada tarjeta y agrégalo a tu pedido. Empacado al alto vacío y congelado para entrega en Querétaro.
          </p>

          {/* Buscador */}
          <div className="mt-7 max-w-xl">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C2B6A6]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar corte (ej. rib eye, arrachera, picaña, chorizo, carbón...)"
                className="h-12 w-full rounded-full border border-white/15 bg-[#1D1714] pl-11 pr-10 text-[14.5px] text-[#F7F1E7] placeholder:text-[#C2B6A6]/60 focus:border-[#C6933E] focus:outline-none"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#C2B6A6] hover:text-[#F7F1E7]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Filtros pegajosos horizontales */}
      <div className="sticky top-[102px] z-30 border-b border-[#1C1613]/14 bg-[#EDE3D3]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[120rem] items-center gap-2 overflow-x-auto px-5 py-3 no-scrollbar sm:px-8 lg:px-12">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
              activeCategory === 'all'
                ? 'bg-[#1C1613] text-[#F7F1E7]'
                : 'border border-[#1C1613]/15 bg-[#F6EFE4] text-[#1C1613] hover:border-[#A8281C]'
            }`}
          >
            Todos ({CATALOG_PRODUCTS.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                activeCategory === cat.id
                  ? 'bg-[#A8281C] text-[#F7F1E7]'
                  : 'border border-[#1C1613]/15 bg-[#F6EFE4] text-[#1C1613] hover:border-[#A8281C]'
              }`}
            >
              {cat.shortLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Lista de productos */}
      <section className="mx-auto max-w-[120rem] px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-[28px] font-semibold text-[#1C1613]">
              {activeMeta ? activeMeta.label : 'Catálogo completo'}
            </h2>
            {activeMeta && (
              <p className="mt-1 text-[14.5px] text-[#5C4F46]">
                {activeMeta.description}
              </p>
            )}
          </div>
          <p className="font-condensed text-[13px] font-semibold uppercase tracking-[0.18em] text-[#5C4F46]">
            Mostrando {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'corte' : 'cortes'}
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-[#1C1613]/15 bg-[#EDE3D3]/60 p-10 text-center">
            <p className="font-display text-[26px] font-semibold text-[#1C1613]">
              No encontramos cortes con “{searchTerm}”
            </p>
            <p className="mt-2 text-[14.5px] text-[#5C4F46]">
              Prueba limpiando el filtro o buscando otro corte como rib eye, arrachera, picaña o chorizo.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setActiveCategory('all');
              }}
              className="mt-5 rounded-full bg-[#1C1613] px-6 py-2.5 text-[14px] font-semibold text-[#F7F1E7]"
            >
              Ver todos los cortes
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryLabel={categoryMap.get(product.category)?.shortLabel}
              />
            ))}
          </div>
        )}

        {/* Cortes de Temporada por Kilo */}
        <div className="mt-14 rounded-2xl border border-[#C6933E]/35 bg-[#111D18] p-6 text-[#F7F1E7] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 font-condensed text-[12px] font-semibold uppercase tracking-[0.22em] text-[#C6933E]">
                <Snowflake className="h-3.5 w-3.5" />
                Especiales Navideños por Kilo
              </span>
              <h3 className="mt-1 font-display text-[28px] font-semibold">
                Piezas enteras para cena de Navidad y Año Nuevo
              </h3>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {SEASONAL_CUTS.map((cut) => {
              const isAdded = addedSeasonId === cut.id;
              return (
                <div
                  key={cut.id}
                  className="flex flex-col justify-between rounded-xl border border-white/12 bg-[#172720] p-5"
                >
                  <div>
                    <h4 className="font-display text-[23px] font-semibold text-[#F7F1E7]">
                      {cut.name}
                    </h4>
                    <p className="mt-1 text-[13px] font-medium text-[#C6933E]">
                      {cut.weightRange}
                    </p>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#C2B6A6]">
                      {cut.description}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                    <span className="font-display text-[26px] font-bold text-[#F7F1E7]">
                      {formatMXN(cut.pricePerKg)}
                      <span className="ml-1 font-condensed text-[13px] uppercase text-[#C2B6A6]">
                        / kg
                      </span>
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
                        setAddedSeasonId(cut.id);
                        setTimeout(() => setAddedSeasonId(null), 1400);
                      }}
                      className={`inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[12.5px] font-semibold transition-colors ${
                        isAdded
                          ? 'bg-[#C6933E] text-[#14100E]'
                          : 'bg-[#A8281C] text-[#F7F1E7] hover:bg-[#8B1E14]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Agregado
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
        </div>

        {/* Nota de gramajes */}
        <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#A8281C]/30 bg-[#EDE3D3] p-4 text-[13.5px] text-[#1C1613]">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#A8281C]" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Nota sobre gramajes:</strong> Todos los gramajes mostrados en cortes individuales son aproximados y en piezas por kilo (cortes gruesos y temporada) el peso exacto se confirma contigo por WhatsApp antes de confirmar tu entrega. Todos los cortes llegan empacados al alto vacío y congelados.
          </p>
        </div>
      </section>
    </div>
  );
}
