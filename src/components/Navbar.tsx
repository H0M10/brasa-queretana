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
    <>
      {/* Cinta superior promocional fuera del header sticky */}
      <div className="border-b border-[#DDD6CC]/20 bg-[#1A1715] px-4 py-1.5 text-center text-white">
        <p className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[12px] font-semibold tracking-wide">
          <Tag className="h-3.5 w-3.5 shrink-0 text-[#B8863B]" aria-hidden="true" />
          <span>PROMOS DE NAVIDAD 2026</span>
          <span className="text-[#DDD6CC]/60">·</span>
          <span>Hasta 15% de ahorro en cortes y paquetes</span>
          <span className="hidden text-[#DDD6CC]/60 sm:inline">·</span>
          <span className="hidden sm:inline">
            Entregas en Querétaro · WhatsApp {DISPLAY_PHONE}
          </span>
        </p>
      </div>

      {/* Header sticky siempre de exactamente 64px (h-16) */}
      <header className="sticky top-0 z-30 border-b border-[#DDD6CC] bg-white shadow-xs">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F1D1D]"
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
                  `relative shrink-0 whitespace-nowrap py-1 text-[14.5px] font-semibold transition-colors ${
                    isActive
                      ? 'text-[#8F1D1D]'
                      : 'text-[#1A1715]/80 hover:text-[#8F1D1D]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-[#8F1D1D] transition-transform duration-200 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Acciones derecha */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onToggleSnow}
              title={snowEnabled ? 'Pausar nieve navideña' : 'Activar nieve navideña'}
              aria-label={snowEnabled ? 'Pausar nieve navideña' : 'Activar nieve navideña'}
              className={`hidden h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[2px] border px-3 text-[12px] font-semibold transition-colors sm:inline-flex ${
                snowEnabled
                  ? 'border-[#1B4332]/30 bg-[#EEF5F0] text-[#1B4332]'
                  : 'border-[#DDD6CC] bg-[#F4F1EC] text-[#59524C]'
              }`}
            >
              <Snowflake className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Nieve</span>
            </button>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Abrir pedido (${totalItems} productos)`}
              className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-[2px] border border-[#DDD6CC] bg-[#F4F1EC] px-3.5 text-[13.5px] font-bold text-[#1A1715] transition-colors hover:border-[#8F1D1D]"
            >
              <ShoppingBag className="h-4 w-4 shrink-0 text-[#8F1D1D]" aria-hidden="true" />
              <span className="hidden sm:inline">Pedido</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-[2px] bg-[#8F1D1D] px-1.5 text-[11px] font-bold text-white">
                {totalItems}
              </span>
            </button>

            <a
              href={directWa}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[2px] bg-[#157347] px-4 text-[13.5px] font-bold text-white transition-colors hover:bg-[#115C39] md:inline-flex"
            >
              <span className="xl:hidden">WhatsApp</span>
              <span className="hidden xl:inline">WhatsApp · {DISPLAY_PHONE}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-[#DDD6CC] text-[#1A1715] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Menú móvil */}
        {mobileOpen && (
          <div className="border-t border-[#DDD6CC] bg-white px-4 pb-5 pt-3 lg:hidden">
            <nav className="flex flex-col gap-1" aria-label="Menú móvil">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-[2px] px-3.5 py-2.5 text-[15px] font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#FBF3F3] text-[#8F1D1D]'
                        : 'text-[#1A1715] hover:bg-[#F4F1EC]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-3 flex flex-col gap-2 border-t border-[#DDD6CC] pt-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={onToggleSnow}
                  className="flex h-10 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-[2px] border border-[#DDD6CC] bg-[#F4F1EC] text-[13px] font-semibold text-[#1A1715]"
                >
                  <Snowflake className="h-4 w-4 text-[#1B4332]" />
                  {snowEnabled ? 'Nieve activa' : 'Activar nieve'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openDrawer();
                  }}
                  className="flex h-10 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-[2px] bg-[#1A1715] text-[13px] font-bold text-white"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Pedido ({totalItems})
                </button>
              </div>
              <a
                href={directWa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-full items-center justify-center whitespace-nowrap rounded-[2px] bg-[#157347] text-[14px] font-bold text-white transition-colors hover:bg-[#115C39]"
              >
                Pedir por WhatsApp · {DISPLAY_PHONE}
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
