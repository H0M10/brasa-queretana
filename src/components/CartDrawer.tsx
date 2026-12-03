import { useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import {
  buildCartWhatsAppMessage,
  buildWhatsAppUrl,
  DISPLAY_PHONE,
  formatMXN,
} from '../lib/whatsapp';

const DELIVERY_CHIPS = ['Esta semana', 'Posada', '24 de Diciembre', '31 de Diciembre'];
const PAYMENT_OPTIONS = ['Transferencia SPEI', 'Efectivo contra entrega', 'Tarjeta'];

export function CartDrawer() {
  const {
    items,
    totalItems,
    estimatedTotal,
    hasVariableKg,
    isDrawerOpen,
    closeDrawer,
    updateQty,
    removeItem,
    clearCart,
  } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('24 de Diciembre');
  const [paymentMethod, setPaymentMethod] = useState('Transferencia SPEI');
  const [notes, setNotes] = useState('');

  if (!isDrawerOpen) return null;

  const waMessage = buildCartWhatsAppMessage(items, {
    customerName,
    neighborhood,
    deliveryDate,
    paymentMethod,
    notes,
  });
  const waHref = buildWhatsAppUrl(waMessage);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Tu pedido de cortes"
    >
      <div className="absolute inset-0" onClick={closeDrawer} />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F6EFE4] text-[#1C1613] shadow-2xl">
        {/* Cabecera */}
        <div className="flex items-center justify-between border-b border-[#1C1613]/15 bg-[#14100E] px-5 py-4 text-[#F7F1E7]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#C6933E]" aria-hidden="true" />
            <div>
              <h2 className="font-display text-[22px] font-semibold leading-none">
                Tu Pedido
              </h2>
              <p className="mt-1 font-condensed text-[11px] uppercase tracking-[0.2em] text-[#C2B6A6]">
                {totalItems === 0
                  ? 'Sin artículos todavía'
                  : `${totalItems} ${totalItems === 1 ? 'artículo' : 'artículos'} seleccionados`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Cerrar pedido"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#F7F1E7] transition-colors hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Contenido scrollable */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#1C1613]/15 bg-[#EDE3D3]">
                <ShoppingBag className="h-6 w-6 text-[#A8281C]" />
              </div>
              <p className="mt-4 font-display text-[24px] font-semibold text-[#1C1613]">
                Aún no agregas cortes
              </p>
              <p className="mt-2 max-w-xs text-[14px] leading-relaxed text-[#5C4F46]">
                Explora los paquetes navideños o selecciona cortes por kilo y gramaje para enviarnos tu pedido directo por WhatsApp.
              </p>
              <button
                type="button"
                onClick={closeDrawer}
                className="mt-6 rounded-full bg-[#1C1613] px-6 py-2.5 text-[14px] font-semibold text-[#F7F1E7] transition-colors hover:bg-[#A8281C]"
              >
                Seguir viendo cortes
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Lista de items */}
              <ul className="divide-y divide-[#1C1613]/12 border-y border-[#1C1613]/12">
                {items.map((item) => (
                  <li
                    key={`${item.id}-${item.extraChoice ?? ''}`}
                    className="flex items-start justify-between gap-3 py-3.5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-[19px] font-semibold leading-tight text-[#1C1613]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-[13px] text-[#5C4F46]">
                        {item.variantLabel}
                        {item.isPerKg ? ' · estimado/kg' : ''}
                      </p>
                      {item.extraChoice && (
                        <p className="mt-1 text-[12px] font-medium text-[#1E3F31]">
                          + Extra: {item.extraChoice}
                        </p>
                      )}
                      <p className="mt-1.5 font-condensed text-[16px] font-semibold text-[#A8281C]">
                        {formatMXN(item.unitPrice * item.quantity)}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <div className="inline-flex items-center rounded-full border border-[#1C1613]/20 bg-[#EDE3D3]">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          aria-label={`Quitar uno de ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center text-[#1C1613] hover:text-[#A8281C]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-6 text-center text-[13px] font-bold text-[#1C1613]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          aria-label={`Agregar uno más de ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center text-[#1C1613] hover:text-[#A8281C]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#5C4F46] hover:text-[#A8281C]"
                      >
                        <Trash2 className="h-3 w-3" />
                        Quitar
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#5C4F46] underline underline-offset-4 hover:text-[#A8281C]"
                >
                  Vaciar pedido
                </button>
              </div>

              {/* Datos de entrega */}
              <div className="space-y-4 rounded-xl border border-[#1C1613]/12 bg-[#EDE3D3]/70 p-4">
                <p className="font-condensed text-[12px] font-bold uppercase tracking-[0.2em] text-[#1E3F31]">
                  Datos para coordinar tu entrega
                </p>

                <div>
                  <label className="block text-[12px] font-semibold text-[#1C1613]">
                    Tu nombre
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ej. Carlos Mendoza"
                    className="mt-1 h-10 w-full rounded-lg border border-[#1C1613]/20 bg-[#F6EFE4] px-3 text-[14px] text-[#1C1613] placeholder:text-[#5C4F46]/60 focus:border-[#A8281C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-semibold text-[#1C1613]">
                    Colonia o zona en Querétaro
                  </label>
                  <input
                    type="text"
                    value={neighborhood}
                    onChange={(e) => setNeighborhood(e.target.value)}
                    placeholder="Ej. Juriquilla, Zibatá, Álamos, El Pueblito..."
                    className="mt-1 h-10 w-full rounded-lg border border-[#1C1613]/20 bg-[#F6EFE4] px-3 text-[14px] text-[#1C1613] placeholder:text-[#5C4F46]/60 focus:border-[#A8281C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-semibold text-[#1C1613]">
                    ¿Para cuándo lo necesitas?
                  </label>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {DELIVERY_CHIPS.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => setDeliveryDate(chip)}
                        className={`rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
                          deliveryDate === chip
                            ? 'bg-[#1C1613] text-[#F7F1E7]'
                            : 'border border-[#1C1613]/20 bg-[#F6EFE4] text-[#1C1613] hover:border-[#A8281C]'
                        }`}
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] font-semibold text-[#1C1613]">
                    Forma de pago preferida
                  </label>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {PAYMENT_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setPaymentMethod(opt)}
                        className={`rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
                          paymentMethod === opt
                            ? 'bg-[#1E3F31] text-[#F7F1E7]'
                            : 'border border-[#1C1613]/20 bg-[#F6EFE4] text-[#1C1613] hover:border-[#1E3F31]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] font-semibold text-[#1C1613]">
                    Notas adicionales (opcional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ej. Sabor de chorizo (verde/argentino), horario preferido..."
                    className="mt-1 w-full rounded-lg border border-[#1C1613]/20 bg-[#F6EFE4] p-2.5 text-[13.5px] text-[#1C1613] placeholder:text-[#5C4F46]/60 focus:border-[#A8281C] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Pie fijo con total y botón WhatsApp */}
        {items.length > 0 && (
          <div className="border-t border-[#1C1613]/15 bg-[#EDE3D3] px-5 py-4">
            <div className="flex items-baseline justify-between">
              <span className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#5C4F46]">
                Total estimado
              </span>
              <span className="font-display text-[30px] font-bold leading-none text-[#1C1613]">
                {formatMXN(estimatedTotal)}
              </span>
            </div>
            {hasVariableKg && (
              <p className="mt-1 text-[11.5px] text-[#5C4F46]">
                *Incluye piezas por kilo: confirmamos el peso exacto en tu mensaje.
              </p>
            )}
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex h-13 w-full items-center justify-center gap-2 rounded-full bg-[#1F9D55] px-5 text-[15px] font-bold text-white shadow-md transition-colors hover:bg-[#198245]"
            >
              Enviar pedido por WhatsApp ({DISPLAY_PHONE})
            </a>
          </div>
        )}
      </aside>
    </div>
  );
}
