export type CategoryId =
  | 'arracheras'
  | 'cortes-clasicos'
  | 'cortes-gruesos'
  | 'para-taco'
  | 'embutidos'
  | 'complementos';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortLabel: string;
  eyebrow: string;
  description: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  isStar?: boolean;
  isPerKg?: boolean;
  approxWeightNote?: string;
}

export interface CatalogProduct {
  id: string;
  category: CategoryId;
  name: string;
  tagline: string;
  detail?: string;
  badge?: string;
  featuredOnHome?: boolean;
  variants: ProductVariant[];
}

export interface SeasonalCut {
  id: string;
  name: string;
  pricePerKg: number;
  weightRange: string;
  description: string;
  imageNote: string;
}

export interface PackageLineItem {
  qty: number;
  name: string;
  weight: string;
}

export interface HolidayPackage {
  id: string;
  code: string;
  name: string;
  guestsLabel: string;
  minGuests: number;
  maxGuests: number;
  totalMeatLabel: string;
  price: number;
  image: string;
  imageAlt: string;
  isPopular?: boolean;
  items: PackageLineItem[];
  extraChoices: string[];
  notes?: string;
}

export interface FaqTopic {
  id: string;
  label: string;
  eyebrow: string;
  whatsappPrompt: string;
  paragraphs: string[];
  bullets?: { title: string; items: string[] }[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  context: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'arracheras',
    label: 'Las Arracheras',
    shortLabel: 'Arracheras',
    eyebrow: 'Especialidad de la casa',
    description: 'Suaves, marinadas al punto justo y listas para el asador.',
  },
  {
    id: 'cortes-clasicos',
    label: 'Cortes Clásicos',
    shortLabel: 'Clásicos',
    eyebrow: 'Calidad Select de Monterrey',
    description: 'Porciones individuales empacadas al alto vacío con gran suavidad y jugo.',
  },
  {
    id: 'cortes-gruesos',
    label: 'Cortes Gruesos (1.5" a 2.5")',
    shortLabel: 'Cortes Gruesos',
    eyebrow: 'Cocción lenta y sellado · Precio por kg',
    description: 'Piezas de grosor artesanal para quienes dominan la brasa.',
  },
  {
    id: 'para-taco',
    label: 'Para el Taco y la Parrilla',
    shortLabel: 'Para el Taco',
    eyebrow: 'Se llevan bien con la tortilla',
    description: 'Láminas delgadas, cortes jugosos y costillas para compartir al centro.',
  },
  {
    id: 'embutidos',
    label: 'Embutidos',
    shortLabel: 'Embutidos',
    eyebrow: 'Para abrir apetito en el asador',
    description: 'Salchiribs, chorizos artesanales, chistorra y salchicha norteña.',
  },
  {
    id: 'complementos',
    label: 'Hamburguesas y Complementos',
    shortLabel: 'Complementos',
    eyebrow: 'Lo que completa la carnita asada',
    description: 'Burgers de arrachera, tuétano, carbón de mezquite y chicharrón norteño.',
  },
];

export const SEASONAL_CUTS: SeasonalCut[] = [
  {
    id: 'season-pierna-cerdo',
    name: 'Pierna de cerdo',
    pricePerKg: 199,
    weightRange: 'Piezas de 3 a 10 kg aprox.',
    description: 'Ideal para hornear, mechar o glasear en cenas navideñas familiares.',
    imageNote: 'Precio por kilo · peso exacto confirmado antes de tu envío.',
  },
  {
    id: 'season-cana-filete',
    name: 'Caña de filete',
    pricePerKg: 539,
    weightRange: 'Piezas de 3 a 5 kg aprox.',
    description: 'El corte más suave de la res para horno, Wellington o medallones a la brasa.',
    imageNote: 'Precio por kilo · calidad Select empacada al alto vacío.',
  },
  {
    id: 'season-brisket',
    name: 'Brisket',
    pricePerKg: 245,
    weightRange: 'Piezas de 4 a 7 kg aprox.',
    description: 'Pecho de res con marmoleo ideal para ahumar a fuego lento en Fin de Año.',
    imageNote: 'Precio por kilo · cotización exacta por WhatsApp.',
  },
];

export const HOLIDAY_PACKAGES: HolidayPackage[] = [
  {
    id: 'pkg-nochebuena',
    code: 'Paquete 01',
    name: 'Paquete Nochebuena',
    guestsLabel: 'Para 7 a 8 personas',
    minGuests: 5,
    maxGuests: 9,
    totalMeatLabel: '3.5 kg de carne',
    price: 1199,
    image: 'images/pkg-nochebuena.jpg',
    imageAlt: 'Paquete Nochebuena con T-Bone, Rib Eye, New York, Diezmillo y Arrachera',
    items: [
      { qty: 1, name: 'T-Bone', weight: '350 g' },
      { qty: 1, name: 'Rib Eye', weight: '350 g' },
      { qty: 2, name: 'New York', weight: '250 g c/u' },
      { qty: 1, name: 'Diezmillo', weight: '800 g' },
      { qty: 1, name: 'Arrachera de res', weight: '500 g' },
    ],
    extraChoices: [
      '2 paquetes de chorizo (500 g c/u)',
      '500 g de salchiribs',
      '500 g de chistorra',
    ],
  },
  {
    id: 'pkg-posada',
    code: 'Paquete 02',
    name: 'Paquete Posada Parrillera',
    guestsLabel: 'Para 13 a 15 personas',
    minGuests: 10,
    maxGuests: 16,
    totalMeatLabel: '4.75 kg de carne',
    price: 1799,
    image: 'images/pkg-posada.jpg',
    imageAlt: 'Paquete Posada Parrillera con Arrachera restaurantera, Short Rib, Rib Eye y Porterhouse',
    isPopular: true,
    items: [
      { qty: 1, name: 'New York', weight: '250 g' },
      { qty: 1, name: 'Arrachera restaurantera de res', weight: '1.2 kg' },
      { qty: 2, name: 'Short Rib', weight: '400 g c/u' },
      { qty: 2, name: 'Rib Eye', weight: '250 g c/u' },
      { qty: 1, name: 'Porterhouse', weight: '1 kg' },
    ],
    extraChoices: [
      '2 paquetes de chorizo (500 g c/u)',
      '500 g de salchiribs',
      '500 g de chistorra',
    ],
  },
  {
    id: 'pkg-grancena',
    code: 'Paquete 03',
    name: 'Paquete Gran Cena Navideña',
    guestsLabel: 'Para 20 a 21 personas',
    minGuests: 17,
    maxGuests: 24,
    totalMeatLabel: '7.4 kg de carne + tabla de madera',
    price: 3499,
    image: 'images/pkg-grancena.jpg',
    imageAlt: 'Paquete Gran Cena Navideña con 16 cortes premium y tabla de picar de madera',
    items: [
      { qty: 4, name: 'T-Bone', weight: '350 g c/u' },
      { qty: 2, name: 'Short Rib', weight: '400 g c/u' },
      { qty: 3, name: 'New York', weight: '250 g c/u' },
      { qty: 3, name: 'New York', weight: '350 g c/u' },
      { qty: 4, name: 'Rib Eye', weight: '250 g c/u' },
      { qty: 4, name: 'Rib Eye', weight: '350 g c/u' },
      { qty: 1, name: 'Tabla de picar de madera (regalo)', weight: 'Incluida' },
    ],
    extraChoices: [
      '2 paquetes de chorizo (500 g c/u)',
      '500 g de salchiribs',
      '500 g de chistorra',
    ],
  },
];

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  // 1. LAS ARRACHERAS
  {
    id: 'arrachera-res',
    category: 'arracheras',
    name: 'Arrachera de res',
    tagline: 'La más solicitada, suave y jugosa al primer corte.',
    featuredOnHome: true,
    variants: [
      { id: 'arr-res-500', label: 'Paq de 500 g', price: 145 },
      { id: 'arr-res-1kg', label: 'Paq de 1 kg', price: 265 },
      { id: 'arr-res-1200', label: 'Fajas largas 1.2 kg', price: 299, isStar: true },
    ],
  },
  {
    id: 'arrachera-inside-premium',
    category: 'arracheras',
    name: 'Arrachera Inside Premium',
    tagline: 'Para quienes buscan el corte más fino de arrachera.',
    badge: 'Selección Premium',
    variants: [
      { id: 'arr-inside-1200', label: 'Paq de 1.2 kg', price: 489, isStar: true },
    ],
  },
  {
    id: 'arrachera-cerdo',
    category: 'arracheras',
    name: 'Arrachera de cerdo',
    tagline: 'La sorpresa que conquista la parrilla por sabor y suavidad.',
    variants: [{ id: 'arr-cerdo-1kg', label: 'Paq de 1 kg', price: 185 }],
  },

  // 2. CORTES CLÁSICOS
  {
    id: 'rib-eye',
    category: 'cortes-clasicos',
    name: 'Rib Eye',
    tagline: 'El clásico con marmoleo generoso que nunca falla.',
    featuredOnHome: true,
    variants: [
      { id: 'rib-250', label: 'Pieza de 250 g', price: 139 },
      { id: 'rib-350', label: 'Pieza de 350 g', price: 190, isStar: true },
    ],
  },
  {
    id: 'new-york',
    category: 'cortes-clasicos',
    name: 'New York',
    tagline: 'Corte firme, elegante y lleno de carácter en la brasa.',
    featuredOnHome: true,
    variants: [
      { id: 'ny-250', label: 'Pieza de 250 g', price: 119 },
      { id: 'ny-350', label: 'Pieza de 350 g', price: 165 },
    ],
  },
  {
    id: 't-bone',
    category: 'cortes-clasicos',
    name: 'T-Bone',
    tagline: 'Dos texturas en un mismo corte: New York y filete.',
    variants: [{ id: 'tbone-350', label: 'Pieza de 350 g', price: 149 }],
  },
  {
    id: 'aguja-nortena',
    category: 'cortes-clasicos',
    name: 'Aguja Norteña',
    tagline: 'Quien la prueba en el asador, no deja de pedirla.',
    variants: [{ id: 'aguja-350', label: 'Pieza de 350 g', price: 185 }],
  },
  {
    id: 'diezmillo',
    category: 'cortes-clasicos',
    name: 'Diezmillo',
    tagline: 'No necesita presentación: suave, rendidor y muy sabroso.',
    variants: [{ id: 'diezmillo-800', label: 'Pieza de 800 g', price: 315, isStar: true }],
  },
  {
    id: 'short-rib',
    category: 'cortes-clasicos',
    name: 'Short Rib',
    tagline: 'Marmoleo profundo para disfrutar a cada mordida.',
    variants: [{ id: 'shortrib-400', label: 'Pieza de 400 g', price: 195, isStar: true }],
  },
  {
    id: 'top-sirloin',
    category: 'cortes-clasicos',
    name: 'Top Sirloin',
    tagline: 'Clásico de clásicos, magro y jugoso a fuego medio.',
    variants: [{ id: 'sirloin-400', label: 'Pieza de 400 g', price: 185 }],
  },

  // 3. CORTES GRUESOS
  {
    id: 'cowboy-steak',
    category: 'cortes-gruesos',
    name: 'Cowboy Steak',
    tagline: 'Con hueso de costilla. Piezas de 1 a 1.6 kg aprox.',
    badge: '1.5" a 2.5"',
    featuredOnHome: true,
    variants: [
      {
        id: 'cowboy-kg',
        label: 'Precio por kg',
        price: 539,
        isStar: true,
        isPerKg: true,
        approxWeightNote: 'Piezas de 1 a 1.6 kg aprox.',
      },
    ],
  },
  {
    id: 'picanha',
    category: 'cortes-gruesos',
    name: 'Picaña',
    tagline: 'Pieza completa con su tapa de grasa. De 1 a 2 kg aprox.',
    featuredOnHome: true,
    variants: [
      {
        id: 'picanha-kg',
        label: 'Precio por kg',
        price: 519,
        isPerKg: true,
        approxWeightNote: 'Piezas de 1 a 2 kg aprox.',
      },
    ],
  },
  {
    id: 'rib-eye-roll',
    category: 'cortes-gruesos',
    name: 'Rib Eye Roll',
    tagline: 'Grosor de 1.5", piezas de ~600 g aprox. Pura suavidad.',
    badge: '1.5"',
    variants: [
      {
        id: 'ribroll-kg',
        label: 'Precio por kg',
        price: 769,
        isStar: true,
        isPerKg: true,
        approxWeightNote: 'Piezas de ~600 g aprox.',
      },
    ],
  },
  {
    id: 'porterhouse',
    category: 'cortes-gruesos',
    name: 'Porterhouse',
    tagline: 'Cortados en piezas cercanas a 1 kg con amplio filete.',
    variants: [
      {
        id: 'porter-kg',
        label: 'Precio por kg',
        price: 595,
        isStar: true,
        isPerKg: true,
        approxWeightNote: 'Piezas de ~1 kg aprox.',
      },
    ],
  },
  {
    id: 'costillar-rib-eye',
    category: 'cortes-gruesos',
    name: 'Costillar de Rib Eye',
    tagline: 'Para cocción lenta a la vuelta y vuelta. Piezas de ~2.5 kg aprox.',
    variants: [
      {
        id: 'costillar-kg',
        label: 'Precio por kg',
        price: 225,
        isPerKg: true,
        approxWeightNote: 'Piezas de ~2.5 kg aprox.',
      },
    ],
  },

  // 4. PARA EL TACO Y LA PARRILLA
  {
    id: 'picanha-cerdo-rebanada',
    category: 'para-taco',
    name: 'Picaña rebanada de cerdo',
    tagline: 'Corte tierno y sabroso ideal para taquear en minutos.',
    variants: [{ id: 'picanha-cerdo-1kg', label: 'Paq de 1 kg', price: 195, isStar: true }],
  },
  {
    id: 'tocineta',
    category: 'para-taco',
    name: 'Tocineta',
    tagline: 'Panceta marinada: grasita y carnita cortada en láminas.',
    variants: [
      { id: 'tocineta-500', label: 'Paq de 500 g', price: 119 },
      { id: 'tocineta-1kg', label: 'Paq de 1 kg', price: 219 },
    ],
  },
  {
    id: 'gaonera-rib-eye',
    category: 'para-taco',
    name: 'Gaonera de Rib Eye',
    tagline: 'Rib Eye en láminas muy delgadas de sabor inolvidable.',
    featuredOnHome: true,
    variants: [
      { id: 'gaonera-500', label: 'Paq de 500 g', price: 279 },
      { id: 'gaonera-1kg', label: 'Paq de 1 kg', price: 549, isStar: true },
    ],
  },
  {
    id: 'bistec-parrillero',
    category: 'para-taco',
    name: 'Bistec parrillero',
    tagline: 'Pierna de cerdo en corte grueso y marinado norteño.',
    variants: [{ id: 'bistec-1kg', label: 'Paq de 1 kg', price: 185 }],
  },
  {
    id: 'costilla-y-flecha',
    category: 'para-taco',
    name: 'Costilla y flecha',
    tagline: 'Grasita, carnita y huesitos dorados directo al comal o brasa.',
    variants: [{ id: 'costilla-flecha-1kg', label: 'Paq de 1 kg', price: 265 }],
  },
  {
    id: 'costillas-baby-back',
    category: 'para-taco',
    name: 'Costillas Baby Back',
    tagline: 'Tiernas y perfectas para salsa BBQ o rub seco en Navidad.',
    variants: [{ id: 'baby-back-1kg', label: 'Paq de 1 kg', price: 215, isStar: true }],
  },

  // 5. EMBUTIDOS
  {
    id: 'salchiribs',
    category: 'embutidos',
    name: 'Salchiribs',
    tagline: 'Embutido ahumado con hueso de costilla para sostenerlo.',
    variants: [
      { id: 'salchiribs-500', label: 'Paq de 500 g', price: 125 },
      { id: 'salchiribs-1kg', label: 'Paq de 1 kg', price: 219, isStar: true },
    ],
  },
  {
    id: 'chorizo',
    category: 'embutidos',
    name: 'Chorizo artesanal',
    tagline: 'Elige tu estilo: verde, rojo, argentino o brasileño.',
    variants: [{ id: 'chorizo-500', label: 'Paq de 500 g', price: 89 }],
  },
  {
    id: 'chistorra',
    category: 'embutidos',
    name: 'Chistorra',
    tagline: 'Dorada en plancha o parrilla para empezar la reunión.',
    variants: [
      { id: 'chistorra-500', label: 'Paq de 500 g', price: 140 },
      { id: 'chistorra-1kg', label: 'Paq de 1 kg', price: 245, isStar: true },
    ],
  },
  {
    id: 'salchicha-asar',
    category: 'embutidos',
    name: 'Salchicha para asar',
    tagline: 'La clásica salchicha roja norteña para asador.',
    variants: [{ id: 'salchicha-500', label: 'Paq de 500 g', price: 75 }],
  },

  // 6. HAMBURGUESAS Y COMPLEMENTOS
  {
    id: 'hamburguesa-arrachera',
    category: 'complementos',
    name: 'Hamburguesa de arrachera',
    tagline: 'Puntas de arrachera directo al molino · 150 g cada pieza.',
    variants: [{ id: 'burger-8pz', label: 'Paq de 8 piezas', price: 245, isStar: true }],
  },
  {
    id: 'carne-res-premium',
    category: 'complementos',
    name: 'Carne de res molida premium 80/20',
    tagline: 'Mix de sirloin y pulpas, balance perfecto de jugo y sabor.',
    variants: [{ id: 'molida-500', label: 'Paq de 500 g', price: 155 }],
  },
  {
    id: 'tocino',
    category: 'complementos',
    name: 'Tocino',
    tagline: 'Generoso y ahumado para hamburguesas, espárragos o papas.',
    variants: [
      { id: 'tocino-250', label: 'Paq de 250 g', price: 75 },
      { id: 'tocino-1kg', label: 'Paq de 1 kg', price: 255 },
    ],
  },
  {
    id: 'tuetano',
    category: 'complementos',
    name: 'Tuétano',
    tagline: 'Canoas listas para sazonar con sal en grano sobre la brasa.',
    variants: [{ id: 'tuetano-500', label: 'Par de 500 g', price: 95 }],
  },
  {
    id: 'carbon-mezquite',
    category: 'complementos',
    name: 'Carbón de mezquite',
    tagline: 'Encendido parejo, brasa duradera y aroma norteño auténtico.',
    variants: [{ id: 'carbon-3kg', label: 'Bolsa de 3 kg', price: 125 }],
  },
  {
    id: 'chicharron-ramos',
    category: 'complementos',
    name: 'Chicharrón estilo norteño (La Ramos)',
    tagline: 'Pork belly crujiente listo para botana con guacamole.',
    badge: 'Favorito Regio',
    variants: [{ id: 'chicharron-500', label: 'Paq de 500 g', price: 325, isStar: true }],
  },
];

export const QUERETARO_ZONES: { zone: string; areas: string; eta: string }[] = [
  {
    zone: 'Centro, Álamos y Zona Sur',
    areas: 'Centro Histórico, Álamos, Jardines de la Hacienda, Carretas, Milenio III, Cimatario',
    eta: 'Entrega el mismo día o programada',
  },
  {
    zone: 'Corregidora y Poniente',
    areas: 'El Pueblito, Tejeda, Candiles, Puerta Real, Pueblo Nuevo, Jurica',
    eta: 'Entrega el mismo día o programada',
  },
  {
    zone: 'Norte y Zona Moderna',
    areas: 'Juriquilla, Altozano, El Refugio, Zibatá, Zakia, Sonterra',
    eta: 'Programación diaria y fines de semana',
  },
];

export const FAQ_TOPICS: FaqTopic[] = [
  {
    id: 'productos',
    label: 'Nuestros cortes y empaque',
    eyebrow: 'Calidad Select de Monterrey',
    whatsappPrompt: 'Hola Brasa Queretana, quiero saber más sobre la calidad y el empaque de sus cortes.',
    paragraphs: [
      'Trabajamos cortes selectos de res y cerdo de origen norteño (Monterrey, Nuevo León), reconocidos por su suavidad, marmoleo y sabor en parrilla u horno.',
      'Cada pieza se entrega empacada al alto vacío y congelada para preservar intactos los jugos naturales y garantizar la cadena de frío hasta tu mesa en Querétaro.',
      'Todos los gramajes publicados son aproximados. En piezas gruesas y cortes de temporada por kilo te confirmamos el peso exacto de tu pieza por WhatsApp antes de confirmar el envío.',
    ],
    bullets: [
      {
        title: 'Guía rápida para descongelar antes de tu cena',
        items: [
          'En refrigerador (recomendado): pasa tus cortes al refrigerador 18 a 24 horas antes de asar, sin abrir la bolsa al vacío.',
          'En agua fría (rápido): sumerge la bolsa sellada en agua fría cambiando el agua cada 30 minutos (1.5 a 2 horas según grosor).',
          'Antes de tocar la parrilla: deja reposar la carne 20 minutos a temperatura ambiente y seca con toalla de papel para lograr un sellado dorado.',
        ],
      },
    ],
  },
  {
    id: 'envios',
    label: 'Envíos y horarios en Querétaro',
    eyebrow: 'Cobertura Metropolitana',
    whatsappPrompt: 'Hola Brasa Queretana, quiero cotizar envío a mi colonia en Querétaro.',
    paragraphs: [
      'Realizamos entregas a domicilio en Santiago de Querétaro, Corregidora, Juriquilla, Zibatá, El Refugio y zonas aledañas. El costo de envío se calcula según tu colonia.',
      'Puedes agendar con anticipación para posadas, 24 y 31 de diciembre, o solicitar entrega el mismo día sujeta a disponibilidad de ruta.',
      'También podemos coordinar un punto de recolección previa cita por WhatsApp al 442 830 6799 para que ahorres el costo de envío.',
    ],
    bullets: [
      {
        title: 'Horarios de atención y entregas',
        items: [
          'Lunes a sábado: 10:00 a.m. a 6:00 p.m.',
          'Domingo: 10:00 a.m. a 4:00 p.m.',
          'Pedidos navideños (24 y 31 de diciembre): te recomendamos apartar con 3 a 5 días de anticipación.',
        ],
      },
    ],
  },
  {
    id: 'pagos',
    label: 'Métodos de pago',
    eyebrow: 'Flexibilidad al pedir',
    whatsappPrompt: 'Hola Brasa Queretana, quiero confirmar métodos de pago disponibles.',
    paragraphs: [
      'Aceptamos transferencia bancaria (SPEI), pago en efectivo contra entrega y pago con tarjeta.',
      'Para pedidos a domicilio con transferencia o tarjeta, el pago se confirma previo al despacho de tu ruta. Si prefieres efectivo, pagas al recibir tus cortes.',
    ],
    bullets: [
      {
        title: 'Resumen de formas de pago',
        items: [
          'Transferencia SPEI (opción más rápida para apartar paquetes navideños).',
          'Efectivo contra entrega en tu domicilio.',
          'Tarjeta de débito o crédito (consulta disponibilidad de terminal o link de pago por WhatsApp).',
        ],
      },
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Pedimos el Paquete Gran Cena para el 24 en Juriquilla. Llegó todo al alto vacío, súper bien etiquetado y los Rib Eye quedaron mantequilla en el asador.',
    author: 'Mariana G.',
    context: 'Cena de Navidad · Juriquilla, Qro.',
  },
  {
    id: 't2',
    quote:
      'Por WhatsApp me confirmaron el peso exacto de una picaña y un brisket antes de mandar el repartidor a Álamos. Puntuales y excelente trato.',
    author: 'Luis Fernando R.',
    context: 'Pedido de Fin de Año · Álamos, Qro.',
  },
  {
    id: 't3',
    quote:
      'La arrachera en fajas largas y las salchiribs salvaron nuestra posada en Zibatá. Súper rendidor el paquete y precio justo para la calidad.',
    author: 'Familia Torres',
    context: 'Posada familiar · Zibatá, Qro.',
  },
];
