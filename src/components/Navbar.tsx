import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, ShoppingBag, Snowflake, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useCart } from '../context/CartContext';
import { buildWhatsAppUrl, DISPLAY_PHONE } from '../lib/whatsapp';

const NAV_ITEMS = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/paquetes', label: 'Paquetes Navideños', end: false },
  { to: '/catalogo', label: 'Catálogo', end: false },
  { to: '/envios-y-dudas', label: 'Envíos y Dudas', end: false },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, openDrawer } = useCart();

  const directWa = buildWhatsAppUrl(
    'Hola Brasa Queretana, quiero información de sus cortes y paquetes navideños en Querétaro.'
  );

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#14100E]/95 backdrop-blur-md">
      {/* Cinta superior navideña */}
      <div className="border-b border-[#C6933E]/25 bg-[#111D18] px-4 py-1.5 text-center">
        <p className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 font-condensed text-[12px] font-semibold uppercase tracking-[0.2em] text-[#F7F1E7]/90">
          <Snowflake className="h-3.5 w-3.5 text-[#C6933E]" aria-hidden="true" />
          <span>Temporada Navideña 2026</span>
          <span className="text-[#C6933E]">·</span>
          <span className="text-[#C2B6A6]">
            Aparta tus cortes para posadas, 24 y 31 de diciembre en Querétaro
          </span>
        </p>
      </div>

      {/* Barra principal */}
      <div className="mx-auto flex h-[72px] max-w-[120rem] items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6933E]"
        >
          <BrandLogo variant="light" />
        </Link>

        {/* Navegación Desktop */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-1 text-[14px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#C6933E]'
                    : 'text-[#F7F1E7]/80 hover:text-[#F7F1E7]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#A8281C] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Acciones derecha */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Abrir pedido (${totalItems} productos)`}
            className="relative inline-flex h-10 items-center gap-2 rounded-full border border-[#C6933E]/40 bg-[#1D1714] px-3.5 text-[13px] font-semibold text-[#F7F1E7] transition-colors hover:border-[#C6933E] hover:bg-[#271F1B]"
          >
            <ShoppingBag className="h-4 w-4 text-[#C6933E]" aria-hidden="true" />
            <span className="hidden sm:inline">Tu Pedido</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#A8281C] px-1.5 text-[11px] font-bold text-[#F7F1E7]">
              {totalItems}
            </span>
          </button>

          <a
            href={directWa}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-10 items-center gap-2 rounded-full bg-[#A8281C] px-4 text-[13px] font-semibold text-[#F7F1E7] transition-colors hover:bg-[#8B1E14] sm:inline-flex"
          >
            <span>WhatsApp · {DISPLAY_PHONE}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F7F1E7] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#14100E] px-5 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Menú móvil">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-3 text-[16px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#1D1714] text-[#C6933E]'
                      : 'text-[#F7F1E7]/85 hover:bg-[#1D1714]/60'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openDrawer();
              }}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#C6933E]/40 bg-[#1D1714] text-[15px] font-semibold text-[#F7F1E7]"
            >
              <ShoppingBag className="h-4 w-4 text-[#C6933E]" />
              Ver mi pedido ({totalItems})
            </button>
            <a
              href={directWa}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#A8281C] text-[15px] font-semibold text-[#F7F1E7]"
            >
              Pedir por WhatsApp · {DISPLAY_PHONE}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
