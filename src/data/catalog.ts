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
  image: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  compareAtPrice?: number;
  servingsNote?: string;
  isStar?: boolean;
  isPerKg?: boolean;
  approxWeightNote?: string;
}

export interface CatalogProduct {
  id: string;
  category: CategoryId;
  name: string;
  tagline: string;
  image: string;
  badge?: string;
  promoBadge?: string;
  isPromoHook?: boolean;
  featuredOnHome?: boolean;
  variants: ProductVariant[];
}

export interface SeasonalCut {
  id: string;
  name: string;
  compareAtPrice: number;
  pricePerKg: number;
  promoBadge: string;
  servingsNote: string;
  weightRange: string;
  description: string;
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
  badge: string;
  guestsLabel: string;
  minGuests: number;
  maxGuests: number;
  totalMeatLabel: string;
  compareAtPrice: number;
  price: number;
  pricePerPerson: number;
  savingsLabel: string;
  highlightLine: string;
  image: string;
  imageAlt: string;
  isPopular?: boolean;
  items: PackageLineItem[];
  extraChoices: string[];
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
  orderTag: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'arracheras',
    label: 'Las Arracheras',
    shortLabel: 'Arracheras',
    eyebrow: 'Especialidad de la casa',
    description: 'Suaves, marinadas al punto justo y listas para tocar la parrilla.',
    image: 'images/cat-arrachera.jpg',
  },
  {
    id: 'cortes-clasicos',
    label: 'Cortes Clásicos',
    shortLabel: 'Clásicos',
    eyebrow: 'Calidad Select de Monterrey',
    description: 'Porciones individuales empacadas al alto vacío con gran suavidad y jugo.',
    image: 'images/pkg-nochebuena.jpg',
  },
  {
    id: 'cortes-gruesos',
    label: 'Cortes Gruesos (1.5" a 2.5")',
    shortLabel: 'Cortes Gruesos',
    eyebrow: 'Cocción lenta y sellado · Precio por kg',
    description: 'Piezas de grosor artesanal para quienes dominan el carbón.',
    image: 'images/pkg-grancena.jpg',
  },
  {
    id: 'para-taco',
    label: 'Para el Taco y la Parrilla',
    shortLabel: 'Para el Taco',
    eyebrow: 'Se llevan bien con la tortilla',
    description: 'Láminas delgadas, cortes jugosos y costillas para compartir al centro.',
    image: 'images/parrilla-fuego.jpg',
  },
  {
    id: 'embutidos',
    label: 'Embutidos',
    shortLabel: 'Embutidos',
    eyebrow: 'Para abrir apetito en el asador',
    description: 'Salchiribs, chorizos artesanales, chistorra y salchicha roja norteña.',
    image: 'images/pkg-posada.jpg',
  },
  {
    id: 'complementos',
    label: 'Hamburguesas y Complementos',
    shortLabel: 'Complementos',
    eyebrow: 'Lo que completa la carnita asada',
    description: 'Burgers de arrachera, tuétano, carbón de mezquite y chicharrón norteño.',
    image: 'images/promo-temporada.jpg',
  },
];

export const SEASONAL_CUTS: SeasonalCut[] = [
  {
    id: 'season-pierna-cerdo',
    name: 'Pierna de cerdo',
    compareAtPrice: 235,
    pricePerKg: 199,
    promoBadge: '-15% NAVIDAD',
    servingsNote: 'Rinde 8 a 25 personas según pieza',
    weightRange: 'Piezas de 3 a 10 kg aprox.',
    description: 'Jugosa y lista para hornear, mechar o glasear en tu cena navideña.',
  },
  {
    id: 'season-cana-filete',
    name: 'Caña de filete',
    compareAtPrice: 615,
    pricePerKg: 539,
    promoBadge: '-12% FIN DE AÑO',
    servingsNote: 'Corte ultra suave para horno o medallones',
    weightRange: 'Piezas de 3 a 5 kg aprox.',
    description: 'El corte más tierno de la res para Wellington, horno o parrilla.',
  },
  {
    id: 'season-brisket',
    name: 'Brisket',
    compareAtPrice: 285,
    pricePerKg: 245,
    promoBadge: '-14% PROMO',
    servingsNote: 'Rinde 12 a 18 personas ahumado',
    weightRange: 'Piezas de 4 a 7 kg aprox.',
    description: 'Pecho de res con marmoleo ideal para ahumado lento de Fin de Año.',
  },
];

export const HOLIDAY_PACKAGES: HolidayPackage[] = [
  {
    id: 'pkg-nochebuena',
    code: 'Paquete 01',
    name: 'Paquete Nochebuena',
    badge: 'Ideal en familia',
    guestsLabel: '7 a 8 personas',
    minGuests: 5,
    maxGuests: 9,
    totalMeatLabel: '3.5 kg de carne',
    compareAtPrice: 1295,
    price: 1199,
    pricePerPerson: 150,
    savingsLabel: 'Ahorras $96',
    highlightLine: 'Equilibrio perfecto entre T-Bone, Rib Eye, New York y Arrachera.',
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
    badge: 'MÁS VENDIDO',
    guestsLabel: '13 a 15 personas',
    minGuests: 10,
    maxGuests: 16,
    totalMeatLabel: '4.75 kg de carne',
    compareAtPrice: 1920,
    price: 1799,
    pricePerPerson: 120,
    savingsLabel: 'Ahorras $121',
    highlightLine: 'Incluye Porterhouse de 1 kg, Short Rib y Arrachera restaurantera.',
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
    badge: 'TABLA DE REGALO',
    guestsLabel: '20 a 21 personas',
    minGuests: 17,
    maxGuests: 24,
    totalMeatLabel: '7.4 kg de carne + tabla',
    compareAtPrice: 3740,
    price: 3499,
    pricePerPerson: 167,
    savingsLabel: 'Ahorras $241 + Tabla',
    highlightLine: '20 cortes individuales selectos + tabla de picar de madera sin costo.',
    image: 'images/pkg-grancena.jpg',
    imageAlt: 'Paquete Gran Cena Navideña con cortes premium y tabla de picar de madera',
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
  {
    id: 'arrachera-res',
    category: 'arracheras',
    name: 'Arrachera de res',
    tagline: 'Suave, jugosa y sazonada lista para sellar directo al carbón.',
    image: 'images/cat-arrachera.jpg',
    badge: 'Top Ventas',
    promoBadge: '-14% PROMO',
    isPromoHook: true,
    featuredOnHome: true,
    variants: [
      { id: 'arr-res-500', label: 'Paq 500 g', price: 145, servingsNote: 'Rinde 2 personas' },
      { id: 'arr-res-1kg', label: 'Paq 1 kg', price: 265, servingsNote: 'Rinde 3–4 personas' },
      {
        id: 'arr-res-1200',
        label: 'Fajas 1.2 kg',
        price: 299,
        compareAtPrice: 349,
        servingsNote: 'Rinde 4–5 personas',
        isStar: true,
      },
    ],
  },
  {
    id: 'arrachera-inside-premium',
    category: 'arracheras',
    name: 'Arrachera Inside Premium',
    tagline: 'Corte fino con marmoleo superior que se deshace en cada taco.',
    image: 'images/cat-arrachera.jpg',
    badge: 'Premium',
    promoBadge: '-13% OFERTA',
    variants: [
      {
        id: 'arr-inside-1200',
        label: 'Paq 1.2 kg',
        price: 489,
        compareAtPrice: 560,
        servingsNote: 'Rinde 4–5 personas',
        isStar: true,
      },
    ],
  },
  {
    id: 'arrachera-cerdo',
    category: 'arracheras',
    name: 'Arrachera de cerdo',
    tagline: 'Tierna, rendidora y con sabor sorprendente a la parrilla.',
    image: 'images/parrilla-fuego.jpg',
    variants: [
      { id: 'arr-cerdo-1kg', label: 'Paq 1 kg', price: 185, servingsNote: 'Rinde 3–4 personas' },
    ],
  },
  {
    id: 'rib-eye',
    category: 'cortes-clasicos',
    name: 'Rib Eye',
    tagline: 'Ojo de bife con marmoleo generoso y textura mantequillosa.',
    image: 'images/hero-navidad.jpg',
    badge: 'Favorito',
    promoBadge: '-15% OFERTA',
    isPromoHook: true,
    featuredOnHome: true,
    variants: [
      { id: 'rib-250', label: 'Pieza 250 g', price: 139, servingsNote: 'Porción individual' },
      {
        id: 'rib-350',
        label: 'Pieza 350 g',
        price: 190,
        compareAtPrice: 225,
        servingsNote: 'Corte 1" aprox.',
        isStar: true,
      },
    ],
  },
  {
    id: 'new-york',
    category: 'cortes-clasicos',
    name: 'New York',
    tagline: 'Corte firme de lomo con bordo dorado y sabor intenso a res.',
    image: 'images/pkg-nochebuena.jpg',
    promoBadge: '-15% OFERTA',
    isPromoHook: true,
    featuredOnHome: true,
    variants: [
      { id: 'ny-250', label: 'Pieza 250 g', price: 119, servingsNote: 'Porción individual' },
      {
        id: 'ny-350',
        label: 'Pieza 350 g',
        price: 165,
        compareAtPrice: 195,
        servingsNote: 'Corte 1" aprox.',
      },
    ],
  },
  {
    id: 't-bone',
    category: 'cortes-clasicos',
    name: 'T-Bone',
    tagline: 'Dos texturas en un corte: New York de un lado y filete del otro.',
    image: 'images/pkg-posada.jpg',
    variants: [{ id: 'tbone-350', label: 'Pieza 350 g', price: 149, servingsNote: 'Con hueso en T' }],
  },
  {
    id: 'aguja-nortena',
    category: 'cortes-clasicos',
    name: 'Aguja Norteña',
    tagline: 'Clásico regio con hueso pequeño que conserva todo el jugo.',
    image: 'images/parrilla-fuego.jpg',
    variants: [{ id: 'aguja-350', label: 'Pieza 350 g', price: 185, servingsNote: 'Estilo Monterrey' }],
  },
  {
    id: 'diezmillo',
    category: 'cortes-clasicos',
    name: 'Diezmillo',
    tagline: 'Suave, versátil y súper rendidor para tacos o en pieza.',
    image: 'images/parrilla-fuego.jpg',
    variants: [
      { id: 'diezmillo-800', label: 'Pieza 800 g', price: 315, servingsNote: 'Rinde 3 personas', isStar: true },
    ],
  },
  {
    id: 'short-rib',
    category: 'cortes-clasicos',
    name: 'Short Rib',
    tagline: 'Costilla cargada con veteado profundo para brasa o braseado.',
    image: 'images/hero-navidad.jpg',
    variants: [
      { id: 'shortrib-400', label: 'Pieza 400 g', price: 195, servingsNote: 'Alto marmoleo', isStar: true },
    ],
  },
  {
    id: 'top-sirloin',
    category: 'cortes-clasicos',
    name: 'Top Sirloin',
    tagline: 'Corte magro y jugoso, ideal para quienes prefieren poca grasa.',
    image: 'images/pkg-nochebuena.jpg',
    variants: [{ id: 'sirloin-400', label: 'Pieza 400 g', price: 185, servingsNote: 'Corte magro' }],
  },
  {
    id: 'cowboy-steak',
    category: 'cortes-gruesos',
    name: 'Cowboy Steak',
    tagline: 'Rib Eye grueso con hueso de costilla · piezas de 1 a 1.6 kg aprox.',
    image: 'images/pkg-grancena.jpg',
    badge: '1.5" a 2.5"',
    promoBadge: '-13% PROMO',
    isPromoHook: true,
    featuredOnHome: true,
    variants: [
      {
        id: 'cowboy-kg',
        label: 'Precio por kg',
        price: 539,
        compareAtPrice: 620,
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
    tagline: 'Pieza completa con tapa de grasa crujiente · de 1 a 2 kg aprox.',
    image: 'images/promo-temporada.jpg',
    badge: 'Para compartir',
    promoBadge: '-13% PROMO',
    isPromoHook: true,
    featuredOnHome: true,
    variants: [
      {
        id: 'picanha-kg',
        label: 'Precio por kg',
        price: 519,
        compareAtPrice: 595,
        isPerKg: true,
        approxWeightNote: 'Piezas de 1 a 2 kg aprox.',
      },
    ],
  },
  {
    id: 'rib-eye-roll',
    category: 'cortes-gruesos',
    name: 'Rib Eye Roll',
    tagline: 'Grosor de 1.5", piezas de ~600 g aprox. Pura suavidad sin hueso.',
    image: 'images/hero-navidad.jpg',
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
    tagline: 'Piezas cercanas a 1 kg con generosa porción de filete tierno.',
    image: 'images/pkg-posada.jpg',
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
    tagline: 'Ideal para cocción lenta en asador · piezas de ~2.5 kg aprox.',
    image: 'images/pkg-grancena.jpg',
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
  {
    id: 'picanha-cerdo-rebanada',
    category: 'para-taco',
    name: 'Picaña rebanada de cerdo',
    tagline: 'Láminas suaves listas para taquear en minutos.',
    image: 'images/cat-arrachera.jpg',
    variants: [
      { id: 'picanha-cerdo-1kg', label: 'Paq 1 kg', price: 195, servingsNote: 'Rinde 4 personas', isStar: true },
    ],
  },
  {
    id: 'tocineta',
    category: 'para-taco',
    name: 'Tocineta',
    tagline: 'Panceta marinada cortada en láminas con balance perfecto.',
    image: 'images/parrilla-fuego.jpg',
    variants: [
      { id: 'tocineta-500', label: 'Paq 500 g', price: 119 },
      { id: 'tocineta-1kg', label: 'Paq 1 kg', price: 219 },
    ],
  },
  {
    id: 'gaonera-rib-eye',
    category: 'para-taco',
    name: 'Gaonera de Rib Eye',
    tagline: 'Rib Eye en láminas delgadas que se sellan en segundos.',
    image: 'images/cat-arrachera.jpg',
    promoBadge: '-13% OFERTA',
    isPromoHook: true,
    featuredOnHome: true,
    variants: [
      { id: 'gaonera-500', label: 'Paq 500 g', price: 279, servingsNote: '8–10 tacos grandes' },
      {
        id: 'gaonera-1kg',
        label: 'Paq 1 kg',
        price: 549,
        compareAtPrice: 629,
        servingsNote: '18–20 tacos grandes',
        isStar: true,
      },
    ],
  },
  {
    id: 'bistec-parrillero',
    category: 'para-taco',
    name: 'Bistec parrillero',
    tagline: 'Pierna de cerdo en corte grueso con marinado norteño.',
    image: 'images/parrilla-fuego.jpg',
    variants: [{ id: 'bistec-1kg', label: 'Paq 1 kg', price: 185, servingsNote: 'Rinde 4 personas' }],
  },
  {
    id: 'costilla-y-flecha',
    category: 'para-taco',
    name: 'Costilla y flecha',
    tagline: 'Dorada a fuego medio con huesito y grasita sabrosa.',
    image: 'images/parrilla-fuego.jpg',
    variants: [{ id: 'costilla-flecha-1kg', label: 'Paq 1 kg', price: 265 }],
  },
  {
    id: 'costillas-baby-back',
    category: 'para-taco',
    name: 'Costillas Baby Back',
    tagline: 'Tiernas y listas para salsa BBQ o rub navideño al horno.',
    image: 'images/promo-temporada.jpg',
    promoBadge: '-14% PROMO',
    isPromoHook: true,
    variants: [
      {
        id: 'baby-back-1kg',
        label: 'Paq 1 kg',
        price: 215,
        compareAtPrice: 249,
        servingsNote: 'Rinde 3–4 personas',
        isStar: true,
      },
    ],
  },
  {
    id: 'salchiribs',
    category: 'embutidos',
    name: 'Salchiribs',
    tagline: 'Embutido ahumado con hueso de costilla para sostenerlo.',
    image: 'images/parrilla-fuego.jpg',
    promoBadge: '-14% PROMO',
    variants: [
      { id: 'salchiribs-500', label: 'Paq 500 g', price: 125 },
      {
        id: 'salchiribs-1kg',
        label: 'Paq 1 kg',
        price: 219,
        compareAtPrice: 255,
        isStar: true,
      },
    ],
  },
  {
    id: 'chorizo',
    category: 'embutidos',
    name: 'Chorizo artesanal',
    tagline: 'Elige variedad: verde, rojo, argentino o brasileño.',
    image: 'images/parrilla-fuego.jpg',
    variants: [{ id: 'chorizo-500', label: 'Paq 500 g', price: 89 }],
  },
  {
    id: 'chistorra',
    category: 'embutidos',
    name: 'Chistorra',
    tagline: 'Crujiente por fuera y jugosa para abrir el apetito.',
    image: 'images/parrilla-fuego.jpg',
    variants: [
      { id: 'chistorra-500', label: 'Paq 500 g', price: 140 },
      { id: 'chistorra-1kg', label: 'Paq 1 kg', price: 245, isStar: true },
    ],
  },
  {
    id: 'salchicha-asar',
    category: 'embutidos',
    name: 'Salchicha para asar',
    tagline: 'La clásica salchicha roja norteña indispensable en la parrilla.',
    image: 'images/parrilla-fuego.jpg',
    variants: [{ id: 'salchicha-500', label: 'Paq 500 g', price: 75 }],
  },
  {
    id: 'hamburguesa-arrachera',
    category: 'complementos',
    name: 'Hamburguesa de arrachera',
    tagline: 'Puntas de arrachera directo al molino · 150 g por pieza (1.2 kg).',
    image: 'images/pkg-posada.jpg',
    promoBadge: '-14% PROMO',
    isPromoHook: true,
    variants: [
      {
        id: 'burger-8pz',
        label: 'Paq 8 piezas',
        price: 245,
        compareAtPrice: 285,
        servingsNote: '8 burgers de 150 g',
        isStar: true,
      },
    ],
  },
  {
    id: 'carne-res-premium',
    category: 'complementos',
    name: 'Carne de res molida premium 80/20',
    tagline: 'Mix de sirloin y pulpas con la proporción ideal de jugo.',
    image: 'images/pkg-nochebuena.jpg',
    variants: [{ id: 'molida-500', label: 'Paq 500 g', price: 155 }],
  },
  {
    id: 'tocino',
    category: 'complementos',
    name: 'Tocino',
    tagline: 'Rebanado grueso y ahumado para acompañar burgers o guarniciones.',
    image: 'images/parrilla-fuego.jpg',
    variants: [
      { id: 'tocino-250', label: 'Paq 250 g', price: 75 },
      { id: 'tocino-1kg', label: 'Paq 1 kg', price: 255 },
    ],
  },
  {
    id: 'tuetano',
    category: 'complementos',
    name: 'Tuétano',
    tagline: 'Canoas listas para sazonar con sal en grano sobre la brasa.',
    image: 'images/pkg-nochebuena.jpg',
    variants: [{ id: 'tuetano-500', label: 'Par de 500 g', price: 95 }],
  },
  {
    id: 'carbon-mezquite',
    category: 'complementos',
    name: 'Carbón de mezquite',
    tagline: 'Encendido rápido, brasa duradera y aroma norteño.',
    image: 'images/pkg-grancena.jpg',
    variants: [{ id: 'carbon-3kg', label: 'Bolsa de 3 kg', price: 125 }],
  },
  {
    id: 'chicharron-ramos',
    category: 'complementos',
    name: 'Chicharrón estilo norteño (La Ramos)',
    tagline: 'Pork belly crujiente estilo Monterrey listo para guacamole.',
    image: 'images/promo-temporada.jpg',
    badge: 'Favorito Regio',
    promoBadge: '-12% PROMO',
    variants: [
      {
        id: 'chicharron-500',
        label: 'Paq 500 g',
        price: 325,
        compareAtPrice: 369,
        servingsNote: 'Botana para 5–6 pers',
        isStar: true,
      },
    ],
  },
];

export const QUERETARO_COLONIAS = [
  'Juriquilla',
  'Zibatá',
  'El Refugio',
  'Álamos / Carretas',
  'Centro Histórico',
  'Milenio III / Cimatario',
  'Corregidora / El Pueblito',
  'Tejeda / Candiles',
  'Jurica / Altozano',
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
    eta: 'Rutas diarias y fines de semana',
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
    context: 'Juriquilla, Querétaro',
    orderTag: 'Paquete Gran Cena Navideña',
  },
  {
    id: 't2',
    quote:
      'Por WhatsApp me confirmaron el peso exacto de una picaña y un brisket antes de mandar el repartidor a Álamos. Puntuales y excelente trato.',
    author: 'Luis Fernando R.',
    context: 'Álamos, Querétaro',
    orderTag: 'Picaña + Brisket',
  },
  {
    id: 't3',
    quote:
      'La arrachera en fajas largas y las salchiribs salvaron nuestra posada en Zibatá. Súper rendidor el paquete y mucho mejor precio que en boutique.',
    author: 'Familia Torres',
    context: 'Zibatá, Querétaro',
    orderTag: 'Paquete Posada Parrillera',
  },
];
