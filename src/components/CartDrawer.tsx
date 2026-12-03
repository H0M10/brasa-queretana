import { useState } from 'react';
import { Minus, Plus, ShoppingBag, Sparkles, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import {
  buildCartWhatsAppMessage,
  buildWhatsAppUrl,
  DISPLAY_PHONE,
  formatMXN,
} from '../lib/whatsapp';

const DELIVERY_CHIPS = ['Hoy / Esta semana', 'Posada', '24 de Diciembre', '31 de Diciembre'];
const PAYMENT_OPTIONS = ['Transferencia SPEI', 'Efectivo contra entrega', 'Tarjeta'];

const UPSELL_ADDONS = [
  {
    id: 'carbon-mezquite-carbon-3kg',
    name: 'Carbón de mezquite',
    variantLabel: 'Bolsa de 3 kg',
    unitPrice: 125,
  },
  {
    id: 'salchiribs-salchiribs-500',
    name: 'Salchiribs',
    variantLabel: 'Paq de 500 g',
    unitPrice: 125,
  },
  {
    id: 'chicharron-ramos-chicharron-500',
    name: 'Chicharrón estilo norteño (La Ramos)',
    variantLabel: 'Paq de 500 g',
    unitPrice: 325,
  },
];

export function CartDrawer() {
  const {
    items,
    totalItems,
    estimatedTotal,
    hasVariableKg,
    isDrawerOpen,
    closeDrawer,
    addItem,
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

  const missingUpsells = UPSELL_ADDONS.filter(
    (u) => !items.some((i) => i.id === u.id)
  );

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
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Tu pedido de cortes"
    >
      <div className="absolute inset-0" onClick={closeDrawer} />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white text-[#181412] shadow-2xl">
        {/* Cabecera */}
        <div className="flex items-center justify-between bg-[#181412] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#C41E1E]" aria-hidden="true" />
            <div>
              <h2 className="font-display text-[22px] font-bold uppercase leading-none">
                Tu Pedido
              </h2>
              <p className="mt-1 text-[11.5px] font-medium text-[#D6CFC7]">
                {totalItems === 0
                  ? 'Aún sin artículos'
                  : `${totalItems} ${totalItems === 1 ? 'artículo' : 'artículos'} en tu carrito`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Cerrar pedido"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Cuerpo */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F7F5F2] text-[#C41E1E]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="mt-4 font-display text-[24px] font-bold uppercase text-[#181412]">
                Tu carrito está vacío
              </p>
              <p className="mt-2 max-w-xs text-[14px] leading-relaxed text-[#57514C]">
                Agrega paquetes navideños o cortes en promoción para enviar tu pedido por WhatsApp en segundos.
              </p>
              <button
                type="button"
                onClick={closeDrawer}
                className="mt-6 rounded-full bg-[#C41E1E] px-6 py-2.5 text-[14px] font-bold text-white hover:bg-[#9E1616]"
              >
                Ver promociones
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Items */}
              <ul className="divide-y divide-[#E5E0D8] border-y border-[#E5E0D8]">
                {items.map((item) => (
                  <li
                    key={`${item.id}-${item.extraChoice ?? ''}`}
                    className="flex items-start justify-between gap-3 py-3.5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-[15px] leading-tight text-[#181412]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-[12.5px] text-[#57514C]">
                        {item.variantLabel}
                        {item.isPerKg ? ' · estimado/kg' : ''}
                      </p>
                      {item.extraChoice && (
                        <p className="mt-1 text-[12px] font-semibold text-[#14532D]">
                          + Extra gratis: {item.extraChoice}
                        </p>
                      )}
                      <p className="mt-1.5 font-display text-[19px] font-bold text-[#C41E1E]">
                        {formatMXN(item.unitPrice * item.quantity)}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <div className="inline-flex items-center rounded-full border border-[#E5E0D8] bg-[#F7F5F2]">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          aria-label={`Quitar uno de ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center text-[#181412] hover:text-[#C41E1E]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-6 text-center text-[13px] font-bold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          aria-label={`Agregar uno más de ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center text-[#181412] hover:text-[#C41E1E]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#57514C] hover:text-[#C41E1E]"
                      >
                        <Trash2 className="h-3 w-3" />
                        Quitar
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Upsell de 1 clic */}
              {missingUpsells.length > 0 && (
                <div className="rounded-xl border border-[#E5E0D8] bg-[#F7F5F2] p-3.5">
                  <p className="inline-flex items-center gap-1.5 text-[11.5px] font-extrabold uppercase tracking-wider text-[#C41E1E]">
                    <Sparkles className="h-3.5 w-3.5" />
                    ¿Te falta carbón o botana para el asador?
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {missingUpsells.map((u) => (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() =>
                          addItem({
                            id: u.id,
                            name: u.name,
                            variantLabel: u.variantLabel,
                            unitPrice: u.unitPrice,
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-full border border-[#E5E0D8] bg-white px-3 py-1.5 text-[12px] font-bold text-[#181412] transition-colors hover:border-[#C41E1E] hover:text-[#C41E1E]"
                      >
                        <Plus className="h-3 w-3 text-[#C41E1E]" />
                        {u.name} ({formatMXN(u.unitPrice)})
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-[12px] font-semibold text-[#57514C] underline underline-offset-4 hover:text-[#C41E1E]"
                >
                  Vaciar carrito
                </button>
              </div>

              {/* Datos de entrega */}
              <div className="space-y-3.5 rounded-xl border border-[#E5E0D8] bg-[#F7F5F2] p-4">
                <p className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#14532D]">
                  Datos para tu entrega en Querétaro
                </p>

                <div>
                  <label className="block text-[12px] font-bold text-[#181412]">
                    Tu nombre
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ej. Carlos Mendoza"
                    className="mt-1 h-10 w-full rounded-lg border border-[#E5E0D8] bg-white px-3 text-[13.5px] text-[#181412] focus:border-[#C41E1E] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-bold text-[#181412]">
                    Colonia en Querétaro
                  </label>
                  <input
                    type="text"
                    value={neighborhood}
                    onChange={(e) => setNeighborhood(e.target.value)}
                    placeholder="Ej. Juriquilla, Zibatá, Álamos, El Pueblito..."
                    className="mt-1 h-10 w-full rounded-lg border border-[#E5E0D8] bg-white px-3 text-[13.5px] text-[#181412] focus:border-[#C41E1E] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-bold text-[#181412]">
                    Fecha deseada
                  </label>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {DELIVERY_CHIPS.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => setDeliveryDate(chip)}
                        className={`rounded-full px-3 py-1 text-[12px] font-bold transition-colors ${
                          deliveryDate === chip
                            ? 'bg-[#181412] text-white'
                            : 'border border-[#E5E0D8] bg-white text-[#181412]'
                        }`}
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] font-bold text-[#181412]">
                    Forma de pago
                  </label>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {PAYMENT_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setPaymentMethod(opt)}
                        className={`rounded-full px-3 py-1 text-[12px] font-bold transition-colors ${
                          paymentMethod === opt
                            ? 'bg-[#14532D] text-white'
                            : 'border border-[#E5E0D8] bg-white text-[#181412]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] font-bold text-[#181412]">
                    Notas (opcional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Sabor de chorizo (verde, rojo, argentino) u horario..."
                    className="mt-1 w-full rounded-lg border border-[#E5E0D8] bg-white p-2.5 text-[13px] text-[#181412] focus:border-[#C41E1E] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Pie fijo */}
        {items.length > 0 && (
          <div className="border-t border-[#E5E0D8] bg-[#F7F5F2] px-5 py-4">
            <div className="flex items-baseline justify-between">
              <span className="text-[12.5px] font-bold uppercase tracking-wider text-[#57514C]">
                Total estimado
              </span>
              <span className="font-display text-[32px] font-bold leading-none text-[#181412]">
                {formatMXN(estimatedTotal)}
              </span>
            </div>
            {hasVariableKg && (
              <p className="mt-1 text-[11.5px] text-[#57514C]">
                *Incluye piezas por kilo: confirmamos peso exacto por WhatsApp.
              </p>
            )}
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex h-12 w-full items-center justify-center rounded-xl bg-[#16A34A] px-5 text-[15px] font-bold text-white shadow-md transition-colors hover:bg-[#15803D]"
            >
              Enviar pedido por WhatsApp ({DISPLAY_PHONE})
            </a>
          </div>
        )}
      </aside>
    </div>
  );
}
