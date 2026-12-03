import { Link } from 'react-router-dom';
import { Clock, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { buildWhatsAppUrl, DISPLAY_PHONE } from '../lib/whatsapp';

export function Footer() {
  const waUrl = buildWhatsAppUrl(
    'Hola Brasa Queretana, quiero cotizar un pedido con envío en Querétaro.'
  );

  return (
    <footer className="border-t border-white/10 bg-[#14100E] py-14 text-[#F7F1E7]">
      <div className="mx-auto grid max-w-[120rem] gap-10 px-5 sm:px-8 md:grid-cols-3 lg:px-12">
        <div>
          <Link to="/">
            <BrandLogo variant="light" />
          </Link>
          <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-[#C2B6A6]">
            Cortes selectos de origen norteño empacados al alto vacío. Arracheras, rib eye, picaña, cortes gruesos y paquetes navideños con entrega en Querétaro.
          </p>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 font-condensed text-[15px] font-semibold uppercase tracking-[0.14em] text-[#C6933E] transition-colors hover:text-[#F7F1E7]"
          >
            WhatsApp directo · {DISPLAY_PHONE}
          </a>
        </div>

        <div>
          <p className="font-condensed text-[12px] font-semibold uppercase tracking-[0.24em] text-[#C2B6A6]/70">
            Secciones
          </p>
          <ul className="mt-4 flex flex-col gap-2.5 text-[14.5px] text-[#F7F1E7]/80">
            <li>
              <Link to="/" className="transition-colors hover:text-[#C6933E]">
                Inicio y Temporada Navideña
              </Link>
            </li>
            <li>
              <Link to="/paquetes" className="transition-colors hover:text-[#C6933E]">
                Paquetes Navideños y Calculadora
              </Link>
            </li>
            <li>
              <Link to="/catalogo" className="transition-colors hover:text-[#C6933E]">
                Catálogo Completo de Cortes
              </Link>
            </li>
            <li>
              <Link to="/envios-y-dudas" className="transition-colors hover:text-[#C6933E]">
                Envíos en Querétaro y Dudas
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-condensed text-[12px] font-semibold uppercase tracking-[0.24em] text-[#C2B6A6]/70">
            Atención en Querétaro
          </p>
          <ul className="mt-4 flex flex-col gap-3 text-[14px] text-[#F7F1E7]/80">
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C6933E]" aria-hidden="true" />
              <a href="tel:+524428306799" className="hover:text-[#C6933E]">
                {DISPLAY_PHONE}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6933E]" aria-hidden="true" />
              <span>
                Entregas a domicilio en Santiago de Querétaro, Corregidora, Juriquilla, Zibatá y El Refugio.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C6933E]" aria-hidden="true" />
              <span>Lun a sáb · 10:00 a 18:00 · Dom · 10:00 a 16:00</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-[120rem] flex-col gap-2 border-t border-white/10 px-5 pt-6 text-[12px] text-[#C2B6A6]/70 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <p>© 2026 Brasa Queretana · Cortes Selectos &amp; Asador.</p>
        <p>Empaque al alto vacío · Pedidos por WhatsApp al {DISPLAY_PHONE}</p>
      </div>
    </footer>
  );
}
