export const WHATSAPP_NUMBER = '524428306799';
export const DISPLAY_PHONE = '442 830 6799';
export const BRAND_NAME = 'Brasa Queretana';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function assetUrl(relativePath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = relativePath.startsWith('/') ? relativePath.slice(1) : relativePath;
  return `${cleanBase}${cleanPath}`;
}

export function formatMXN(amount: number): string {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export interface CartItemPayload {
  id: string;
  name: string;
  variantLabel: string;
  unitPrice: number;
  isPerKg?: boolean;
  quantity: number;
  extraChoice?: string;
}

export interface OrderCustomerDetails {
  customerName?: string;
  neighborhood?: string;
  deliveryDate?: string;
  paymentMethod?: string;
  notes?: string;
}

export function buildCartWhatsAppMessage(
  items: CartItemPayload[],
  details: OrderCustomerDetails
): string {
  const lines: string[] = [
    `Hola *${BRAND_NAME}*, quiero hacer el siguiente pedido:`,
    '',
  ];

  let estimatedTotal = 0;
  let hasVariableKg = false;

  items.forEach((item, index) => {
    const lineTotal = item.unitPrice * item.quantity;
    estimatedTotal += lineTotal;
    if (item.isPerKg) {
      hasVariableKg = true;
    }
    const priceSuffix = item.isPerKg ? ' (estimado por kg)' : '';
    const extraText = item.extraChoice ? ` · Extra: ${item.extraChoice}` : '';
    lines.push(
      `${index + 1}. *${item.quantity}x ${item.name}* (${item.variantLabel})${extraText} — ${formatMXN(lineTotal)}${priceSuffix}`
    );
  });

  lines.push('');
  lines.push(
    `*Total estimado:* ${formatMXN(estimatedTotal)} MXN${
      hasVariableKg ? ' _(sujeto a peso exacto de piezas por kilo)_' : ''
    }`
  );

  if (details.customerName?.trim()) {
    lines.push(`*Nombre:* ${details.customerName.trim()}`);
  }
  if (details.neighborhood?.trim()) {
    lines.push(`*Colonia / Zona en Querétaro:* ${details.neighborhood.trim()}`);
  }
  if (details.deliveryDate?.trim()) {
    lines.push(`*Fecha deseada:* ${details.deliveryDate.trim()}`);
  }
  if (details.paymentMethod?.trim()) {
    lines.push(`*Método de pago:* ${details.paymentMethod.trim()}`);
  }
  if (details.notes?.trim()) {
    lines.push(`*Notas:* ${details.notes.trim()}`);
  }

  lines.push('');
  lines.push('¿Me confirman disponibilidad y costo de envío?');

  return lines.join('\n');
}
