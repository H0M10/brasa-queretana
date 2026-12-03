import { Link } from 'react-router-dom';
import { Clock, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { buildWhatsAppUrl, DISPLAY_PHONE } from '../lib/whatsapp';

export function Footer() {
  const waUrl = buildWhatsAppUrl(
    'Hola Brasa Queretana, quiero aprovechar las promociones y cotizar envío en Querétaro.'
  );

  return (
    <footer className="border-t border-[#E5E0D8] bg-[#181412] py-14 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <Link to="/">
            <BrandLogo variant="light" />
          </Link>
          <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-[#D6CFC7]">
            Cortes selectos de Monterrey empacados al alto vacío. Paquetes navideños, arracheras, rib eye y picaña con entrega a domicilio en Querétaro.
          </p>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-4 py-2 text-[13px] font-bold text-white transition-colors hover:bg-[#15803D]"
          >
            WhatsApp · {DISPLAY_PHONE}
          </a>
        </div>

        <div>
          <p className="text-[11.5px] font-extrabold uppercase tracking-[0.2em] text-[#D6CFC7]/70">
            Navegación
          </p>
          <ul className="mt-4 flex flex-col gap-2.5 text-[14px] text-[#D6CFC7]">
            <li>
              <Link to="/" className="hover:text-white">
                Inicio y Ofertas Navideñas
              </Link>
            </li>
            <li>
              <Link to="/paquetes" className="hover:text-white">
                Paquetes en Promo y Calculadora
              </Link>
            </li>
            <li>
              <Link to="/catalogo" className="hover:text-white">
                Catálogo Completo de Cortes
              </Link>
            </li>
            <li>
              <Link to="/envios-y-dudas" className="hover:text-white">
                Envíos en Querétaro y Dudas
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[11.5px] font-extrabold uppercase tracking-[0.2em] text-[#D6CFC7]/70">
            Atención en Querétaro
          </p>
          <ul className="mt-4 flex flex-col gap-3 text-[14px] text-[#D6CFC7]">
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C41E1E]" aria-hidden="true" />
              <a href="tel:+524428306799" className="hover:text-white">
                {DISPLAY_PHONE}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C41E1E]" aria-hidden="true" />
              <span>
                Santiago de Querétaro, Juriquilla, Zibatá, El Refugio, Álamos y Corregidora.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C41E1E]" aria-hidden="true" />
              <span>Lun a sáb · 10:00 a 18:00 · Dom · 10:00 a 16:00</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-2 border-t border-white/10 px-4 pt-6 text-[12px] text-[#D6CFC7]/70 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>© 2026 Brasa Queretana · Cortes Selectos &amp; Asador.</p>
        <p>Empaque al alto vacío · Pedidos por WhatsApp al {DISPLAY_PHONE}</p>
      </div>
    </footer>
  );
}
