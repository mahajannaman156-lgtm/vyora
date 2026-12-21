/* ==========================================================================
   VYORA — Centralized Site Content & Placeholders
   ==========================================================================
   Edit ALL text, placeholders, statistics, product categories, and image
   paths right here without touching any component files!
   ========================================================================== */

export const BRAND = {
  name: 'VYORA',
  logoSrc: './assets/vyora-logo.png',
  logoAlt: 'Vyora logo',
  footerDescription:
    'FMCG wholesale trading supplying genuine daily-use products to grocers, kirana stores, and retailers.',
};

/* Replace these placeholders with your real business details */
export const CONTACT_INFO = {
  phone: '9019624122',
  email: 'vyorcommerce1@gmail.com',
  address: 'Near Athani sugar factory,Kempwad,Tal Athani,Belagavi-591304',
  officeAddress: 'C S Mahajan complex Opp BSNL office Ainapur-591303,Belagavi,Karnataka',
};

/* Hero slideshow (auto-advances every 5.5 seconds) */
export const SLIDE_INTERVAL_MS = 5500;

export const HERO_SLIDES = [
  {
    id: 'supply',
    image: './assets/photo-dispatch.jpg',
    objectPosition: 'center 55%',
    alt: 'Delivery vehicles parked outside the Vyora warehouse ready for dispatch',
    eyebrow: 'Dependable Wholesale Supply',
    title: 'Smooth replenishment without the guesswork.',
    subtitle:
      'Clear pricing, careful packing, and consistent availability built around the everyday needs of grocers and kirana stores.',
    dotLabel: 'Slide 1: Reliable supply',
  },
  {
    id: 'warehouse',
    image: './assets/photo-stock.jpg',
    objectPosition: 'center center',
    alt: 'Vyora wholesale godown stocked with FMCG cartons and packaged goods',
    eyebrow: 'FMCG Wholesale Trading',
    title: 'Stocked deep for every counter and shelf.',
    subtitle:
      'Daily-use staples, packaged goods, and household essentials sourced cleanly and ready in wholesale quantities for your store.',
    dotLabel: 'Slide 2: Warehouse stock',
  },
  {
    id: 'floor',
    image: './assets/photo-floor.jpg',
    objectPosition: 'center center',
    alt: 'Wide view of the Vyora warehouse floor stocked with bulk oil tins and cartons',
    eyebrow: 'For Grocers & Retailers',
    title: 'Bulk inventory ready whenever you restock.',
    subtitle:
      'Organized pallets and steady stock levels across essential categories so your fastest-moving items stay ready for your store.',
    dotLabel: 'Slide 3: Bulk warehouse floor',
  },
];

/* Sample statistics — replace values and remove the note once finalized */
export const STATS = [
  { id: 'retailers', target: 500, suffix: '+', label: 'Retailers served' },
  { id: 'brands', target: 50, suffix: '+', label: 'Brands stocked' },
  { id: 'genuine', target: 100, suffix: '%', label: 'Genuine stock' },
  { id: 'dispatch', target: 24, suffix: ' hrs', label: 'Typical dispatch' },
];

export const STATS_NOTE =
  'Sample figures — replace with your actual business statistics.';

/* About Us copy and three highlight cards */
export const ABOUT = {
  eyebrow: 'About Vyora',
  title: 'A straightforward wholesale partner for everyday retail.',
  paragraphs: [
    'Vyora is an FMCG wholesale trading company built to help shop owners, kirana stores, and retailers keep fast-moving essentials in stock without hassle. We focus on organized sourcing, clean billing, and honest wholesale pricing across the daily-use categories your customers look for most.',
    'Whether you are topping up staple goods or broadening your shelf range, our team works directly with you to keep restocking calm, predictable, and dependable.',
  ],
  highlights: [
    {
      id: 'genuine',
      icon: 'shield',
      title: 'Genuine products',
      text: 'Original, properly sealed goods sourced carefully so every item on your shelf earns customer trust.',
    },
    {
      id: 'rates',
      icon: 'tag',
      title: 'Fair wholesale rates',
      text: 'Clear, competitive trade rates structured to support healthy retail margins across core daily goods.',
    },
    {
      id: 'supply',
      icon: 'truck',
      title: 'Dependable supply',
      text: 'Consistent inventory handling and careful dispatch so your essential categories stay ready for sale.',
    },
  ],
};

/* Dedicated Naman Oil flagship showcase section (all 6 pack variants) */
export const NAMAN_OIL_SHOWCASE = {
  badge: 'Our Main Focus',
  eyebrow: 'Flagship Oil Brand',
  title: 'Naman Oil',
  tagline: 'Purity In Every Drop',
  description:
    'Our flagship edible oil range crafted for consistent quality, clean taste, and dependable wholesale supply across jars, tins, and pouches for grocers, kirana stores, and retailers.',
  products: [
    {
      id: 'purelite-jar',
      name: 'Naman PureLite Sunflower Oil',
      tag: 'Jar Pack',
      image: './assets/naman-oils/purelite-jar.jpg',
      alt: 'Naman PureLite Refined Sunflower Oil yellow jar',
      darkBg: false,
    },
    {
      id: 'purelite-tin',
      name: 'Naman PureLite Sunflower Oil',
      tag: 'Bulk Tin',
      image: './assets/naman-oils/purelite-tin.jpg',
      alt: 'Naman PureLite Refined Sunflower Oil bulk metal tin',
      darkBg: false,
    },
    {
      id: 'purelite-pouch',
      name: 'Naman PureLite Sunflower Oil',
      tag: 'Retail Pouch',
      image: './assets/naman-oils/purelite-pouch.png',
      alt: 'Naman PureLite Refined Sunflower Oil pouch',
      darkBg: false,
    },
    {
      id: 'gold-soyabean',
      name: 'Naman Gold Soyabean Oil',
      tag: 'Refined Pouch',
      image: './assets/naman-oils/gold-soyabean.jpg',
      alt: 'Naman Gold Refined Soyabean Oil pouch',
      darkBg: false,
    },
    {
      id: 'nutri-gold',
      name: 'Naman Nutri Gold Vegetable Oil',
      tag: 'Refined Pouch',
      image: './assets/naman-oils/nutri-gold.jpg',
      alt: 'Naman Nutri Gold Refined Vegetable Oil pouch',
      darkBg: false,
    },
    {
      id: 'gold-1kg-pouch',
      name: 'Naman Gold Vegetable Oil',
      tag: '1 Kg Pouch',
      image: './assets/naman-oils/gold-1kg-pouch.png',
      alt: 'Naman Gold Refined Vegetable Oil 1 kg clear pouch',
      darkBg: false,
    },
  ],
};

/* Product categories — click any category to expand its product photos & names */
export const PRODUCT_CATEGORIES = [
  {
    id: 'staples',
    name: 'Staples',
    icon: 'bag',
    items: [
      { name: 'Naman Oil', image: './assets/products/naman-oil.jpg', featured: true },
      { name: 'Wheat Flour (Atta)', image: './assets/products/wheat-flour.jpg' },
      { name: 'Rice (Kolam & Basmati)', image: './assets/products/basmati-rice.jpg' },
      { name: 'Pulses & Dal', image: './assets/products/pulses-dal.jpg' },
      { name: 'Peanuts (Groundnuts)', image: './assets/products/peanuts.jpg' },
      { name: 'Sugar & Salt', image: './assets/products/sugar-salt.jpg' },
      { name: 'Sooji & Poha', image: './assets/products/sooji-poha.jpg' },
    ],
  },
  {
    id: 'packaged-foods',
    name: 'Packaged foods',
    icon: 'box',
    items: [
      { name: 'Biscuits & Cookies', image: './assets/products/biscuits-cookies.jpg' },
      { name: 'Instant Noodles', image: './assets/products/instant-noodles.jpg' },
      { name: 'Pasta & Vermicelli', image: './assets/products/pasta-vermicelli.jpg' },
      { name: 'Namkeen & Chips', image: './assets/products/namkeen-chips.jpg' },
      { name: 'Sauces & Ketchup', image: './assets/products/sauces-ketchup.jpg' },
      { name: 'Pickles & Jams', image: './assets/products/pickles-jams.jpg' },
    ],
  },
  {
    id: 'personal-care',
    name: 'Personal care',
    icon: 'droplet',
    items: [
      { name: 'Bath Soaps', image: './assets/products/bath-soaps.jpg' },
      { name: 'Shampoo & Hair Oil', image: './assets/products/shampoo-hair-oil.jpg' },
      { name: 'Toothpaste & Brushes', image: './assets/products/toothpaste-brushes.jpg' },
      { name: 'Face Wash & Creams', image: './assets/products/face-wash-creams.jpg' },
      { name: 'Talc & Deodorants', image: './assets/products/talc-deodorants.jpg' },
      { name: 'Hand Wash', image: './assets/products/hand-wash.jpg' },
    ],
  },
  {
    id: 'home-care',
    name: 'Home care',
    icon: 'home',
    items: [
      { name: 'Detergent Powder & Bars', image: './assets/products/detergent-powder.jpg' },
      { name: 'Liquid Detergents', image: './assets/products/liquid-detergents.jpg' },
      { name: 'Dishwash Bars & Gels', image: './assets/products/dishwash-bars.jpg' },
      { name: 'Floor & Surface Cleaners', image: './assets/products/floor-cleaners.jpg' },
      { name: 'Air Fresheners', image: './assets/products/air-fresheners.jpg' },
      { name: 'Tissues & Foils', image: './assets/products/tissues-foils.jpg' },
    ],
  },
];

/* Moving gallery strip tiles — all real Vyora photos */
export const GALLERY_TILES = [
  {
    id: 'warehouse',
    image: './assets/gallery/photo-warehouse.jpg',
    objectPosition: 'center center',
    alt: 'Spacious interior of the Vyora wholesale warehouse',
    caption: 'Warehouse',
  },
  {
    id: 'bulk-stock',
    image: './assets/photo-floor.jpg',
    objectPosition: 'center center',
    alt: 'Wide view of bulk oil tins and carton stacks on the warehouse floor',
    caption: 'Bulk Stock',
  },
  {
    id: 'stock',
    image: './assets/photo-stock.jpg',
    objectPosition: 'center center',
    alt: 'Stacked wholesale FMCG cartons inside the godown',
    caption: 'Stock',
  },
  {
    id: 'packing',
    image: './assets/gallery/photo-packing.jpg',
    objectPosition: '42% center',
    alt: 'Worker stacking sealed cartons on a pallet ready for dispatch',
    caption: 'Packing',
  },
  {
    id: 'sorting',
    image: './assets/gallery/photo-sorting.jpg',
    objectPosition: '28% center',
    alt: 'Team preparing and arranging rows of wholesale cartons',
    caption: 'Carton Prep',
  },
  {
    id: 'loading',
    image: './assets/gallery/photo-loading.jpg',
    objectPosition: 'center 58%',
    alt: 'Workers unloading wholesale sacks from a delivery truck',
    caption: 'Loading',
  },
  {
    id: 'dispatch',
    image: './assets/photo-dispatch.jpg',
    objectPosition: 'center 58%',
    alt: 'Delivery truck and pickup parked outside the warehouse entrance',
    caption: 'Dispatch',
  },
];

/* Four-step process at the bottom of the page */
export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Get in touch',
    text: 'Call or email us with your store details and the product categories you need.',
  },
  {
    number: '02',
    title: 'Get your rates',
    text: 'Receive clear wholesale pricing and current stock availability for your list.',
  },
  {
    number: '03',
    title: 'Confirm your order',
    text: 'Review quantities and finalize your order with transparent billing details.',
  },
  {
    number: '04',
    title: 'Delivered to you',
    text: 'Your stock is carefully packed and dispatched straight to your shop counter.',
  },
];
