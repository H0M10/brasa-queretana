import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, ShoppingBag, Snowflake, Tag, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useCart } from '../context/CartContext';
import { buildWhatsAppUrl, DISPLAY_PHONE } from '../lib/whatsapp';

interface NavbarProps {
  snowEnabled: boolean;
  onToggleSnow: () => void;
}

const NAV_ITEMS = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/paquetes', label: 'Paquetes en Promo', end: false },
  { to: '/catalogo', label: 'Catálogo', end: false },
  { to: '/envios-y-dudas', label: 'Envíos y Dudas', end: false },
];

export function Navbar({ snowEnabled, onToggleSnow }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, openDrawer } = useCart();

  const directWa = buildWhatsAppUrl(
    'Hola Brasa Queretana, quiero aprovechar las promos navideñas y cotizar mi pedido en Querétaro.'
  );

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5E0D8] bg-white shadow-xs">
      {/* Cinta superior promocional */}
      <div className="bg-[#C41E1E] px-4 py-1.5 text-center text-white">
        <p className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[12px] font-semibold tracking-wide">
          <Tag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>PROMOS DE NAVIDAD 2026</span>
          <span className="opacity-70">·</span>
          <span>Hasta 15% de ahorro en cortes y paquetes</span>
          <span className="hidden opacity-70 sm:inline">·</span>
          <span className="hidden sm:inline">
            Entregas en Querétaro · WhatsApp {DISPLAY_PHONE}
          </span>
        </p>
      </div>

      {/* Barra blanca principal */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C41E1E]"
        >
          <BrandLogo variant="dark" />
        </Link>

        {/* Links Desktop */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-1 text-[14.5px] font-semibold transition-colors ${
                  isActive
                    ? 'text-[#C41E1E]'
                    : 'text-[#181412]/80 hover:text-[#C41E1E]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#C41E1E] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Acciones derecha */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSnow}
            title={snowEnabled ? 'Pausar nieve navideña' : 'Activar nieve navideña'}
            aria-label={snowEnabled ? 'Pausar nieve navideña' : 'Activar nieve navideña'}
            className={`hidden h-9 items-center gap-1.5 rounded-full border px-3 text-[12px] font-semibold transition-colors sm:inline-flex ${
              snowEnabled
                ? 'border-[#14532D]/30 bg-[#ECFDF5] text-[#14532D]'
                : 'border-[#E5E0D8] bg-[#F7F5F2] text-[#57514C]'
            }`}
          >
            <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Nieve</span>
          </button>

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Abrir pedido (${totalItems} productos)`}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[#E5E0D8] bg-[#F7F5F2] px-3.5 text-[13.5px] font-bold text-[#181412] transition-colors hover:border-[#C41E1E]"
          >
            <ShoppingBag className="h-4 w-4 text-[#C41E1E]" aria-hidden="true" />
            <span className="hidden sm:inline">Pedido</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C41E1E] px-1.5 text-[11px] font-bold text-white">
              {totalItems}
            </span>
          </button>

          <a
            href={directWa}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-10 items-center gap-1.5 rounded-full bg-[#16A34A] px-4 text-[13.5px] font-bold text-white transition-colors hover:bg-[#15803D] md:inline-flex"
          >
            <span>WhatsApp · {DISPLAY_PHONE}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E0D8] text-[#181412] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      {mobileOpen && (
        <div className="border-t border-[#E5E0D8] bg-white px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Menú móvil">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2.5 text-[15px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#FEF2F2] text-[#C41E1E]'
                      : 'text-[#181412] hover:bg-[#F7F5F2]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-3 flex flex-col gap-2 border-t border-[#E5E0D8] pt-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onToggleSnow}
                className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full border border-[#E5E0D8] bg-[#F7F5F2] text-[13px] font-semibold text-[#181412]"
              >
                <Snowflake className="h-4 w-4 text-[#14532D]" />
                {snowEnabled ? 'Nieve activa' : 'Activar nieve'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openDrawer();
                }}
                className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#181412] text-[13px] font-bold text-white"
              >
                <ShoppingBag className="h-4 w-4" />
                Pedido ({totalItems})
              </button>
            </div>
            <a
              href={directWa}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-full items-center justify-center rounded-full bg-[#16A34A] text-[14px] font-bold text-white"
            >
              Pedir por WhatsApp · {DISPLAY_PHONE}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
