import type { Category, CategoryId, DiscountCode, Product, ProductFeature, ProductImage, ProductVariant, SiteSettings } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'casseroles',
    slug: 'casseroles',
    name: 'Triply Stainless Steel Casseroles',
    shortName: 'Casseroles',
    navName: 'Casseroles',
    eyebrow: 'The table, elevated',
    description: 'From a weeknight dal to a Sunday pulao — the piece that goes from stove to table.',
    longDescription:
      'A good casserole does more than hold food. It cooks evenly, carries beautifully to the table and looks right at home in a modern kitchen. Each Green Plum casserole is built from three bonded layers, with a tempered glass lid so you can watch every simmer.',
    image: 'images/casserole.webp',
    secondaryImage: 'images/casserole-lifestyle.webp',
  },
  {
    id: 'biryani-pots',
    slug: 'biryani-pots',
    name: 'Triply Biryani Pots',
    shortName: 'Biryani Pots',
    navName: 'Biryani Pots',
    eyebrow: 'Made for the feast',
    description: 'Deep, generous pots for dum biryani, pulao and every celebration in between.',
    longDescription:
      'A biryani deserves room to breathe. Our biryani pots are deep enough for layered rice, slow-cooked dum and the occasional crowd. The triply body spreads heat gently across the base, with a glass lid that lets you keep an eye on the steam.',
    image: 'images/biryani-pot.webp',
    secondaryImage: 'images/biryani-lifestyle.webp',
  },
  {
    id: 'kadhais',
    slug: 'kadhais',
    name: 'Triply Kadhai & Woks',
    shortName: 'Kadhai & Woks',
    navName: 'Kadhai & Woks',
    eyebrow: 'The everyday workhorse',
    description: 'A deep, rounded cooking well for sabzi, paneer, kadhai masala and everything after.',
    longDescription:
      'The kadhai is the heart of an Indian kitchen. Green Plum kadhais are shaped for easy stirring and deep, rounded heat, with sturdy loop handles and a mirror finish that moves from hob to dining table without a second thought.',
    image: 'images/kadhai.webp',
    secondaryImage: 'images/kadhai-lifestyle.webp',
  },
  {
    id: 'saucepans',
    slug: 'saucepans',
    name: 'Triply Saucepans',
    shortName: 'Saucepans',
    navName: 'Saucepans',
    eyebrow: 'Small pan, big comfort',
    description: 'For chai, kheer, pasta or a quick tadka — a long-handled essential for daily cooking.',
    longDescription:
      'Some dishes ask for a smaller pan and a longer handle. Our saucepans are balanced for easy lifting and pouring, with a triply body that handles everything from morning milk to slow-simmered kheer.',
    image: 'images/saucepan.webp',
    secondaryImage: 'images/kheer-lifestyle.webp',
  },
  {
    id: 'tope-stockpots',
    slug: 'tope-stockpots',
    name: 'Tope & Stockpots',
    shortName: 'Tope & Stockpots',
    navName: 'Tope & Stockpots',
    eyebrow: 'Room for more',
    description: 'Deep vessels for dal, stock, rice and large-family cooking, built to last through the years.',
    longDescription:
      'When the pot is for everyone, it needs to be generous and dependable. Our tope and stockpots bring together deep capacity, bonded triply construction and comfortable loop handles for the meals that bring people together.',
    image: 'images/tope.webp',
    secondaryImage: 'images/story-kitchen.webp',
  },
  {
    id: 'cookware-sets',
    slug: 'cookware-sets',
    name: 'Triply Cookware Sets',
    shortName: 'Cookware Sets',
    navName: 'Cookware Sets',
    eyebrow: 'A kitchen, complete',
    description: 'Thoughtfully matched sets that cover the daily cook — and look beautiful doing it.',
    longDescription:
      'Building a kitchen, or starting fresh? Our curated sets bring together the pieces you reach for most, finished in the same mirror-polished stainless steel so your kitchen feels considered from the first day.',
    image: 'images/cookware-set.webp',
    secondaryImage: 'images/feast-table.webp',
  },
];

export const CASSEROLE_BIRYANI_GROUP = {
  slug: 'casseroles-biryani-pots',
  name: 'Casseroles & Biryani Pots',
  eyebrow: 'From stove to table',
  description: 'Generous vessels for slow-cooked favourites, celebratory biryanis and everyday meals.',
  longDescription:
    'Deep, beautifully finished and made to move from hob to table. Explore our casseroles for daily cooking and our biryani pots for the meals that deserve a centrepiece.',
  image: 'images/biryani-lifestyle.webp',
  members: ['casseroles', 'biryani-pots'] as CategoryId[],
};

export function getCategory(slug?: string): { slug: string; name: string; eyebrow: string; description: string; longDescription: string; image: string; members: CategoryId[]; isGroup: boolean } | null {
  if (!slug) return null;
  if (slug === CASSEROLE_BIRYANI_GROUP.slug) {
    return { ...CASSEROLE_BIRYANI_GROUP, isGroup: true };
  }
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return null;
  return {
    slug: cat.slug,
    name: cat.name,
    eyebrow: cat.eyebrow,
    description: cat.description,
    longDescription: cat.longDescription,
    image: cat.secondaryImage,
    members: [cat.id],
    isGroup: false,
  };
}

export const img = (src: string, alt: string, label: string): ProductImage => ({ src, alt, label });

const features = {
  triply: {
    title: 'Triply, bonded as one',
    text: '304 stainless steel inside, an aluminium core and 430 magnetic stainless steel outside — three layers working together.',
  },
  heat: {
    title: 'Even heat, fewer hotspots',
    text: 'The aluminium core spreads heat across the base and walls for steadier cooking and less stirring.',
  },
  induction: {
    title: 'Gas + induction ready',
    text: 'The magnetic stainless steel exterior makes every piece suitable for induction cooktops as well as gas.',
  },
  lid: {
    title: 'Tempered glass lid',
    text: 'A clear glass lid with a brushed steel rim lets you watch food as it cooks without lifting the lid.',
  },
  handles: {
    title: 'Riveted steel handles',
    text: 'Sturdy stainless steel loop handles are riveted to the body for a confident, comfortable grip.',
  },
  longHandle: {
    title: 'Balanced long handle',
    text: 'A riveted stainless steel handle with a helper loop on the opposite side makes lifting and pouring easier.',
  },
  finish: {
    title: 'Mirror-polished finish',
    text: 'A reflective stainless steel exterior that looks at home on the table as well as the stove.',
  },
} satisfies Record<string, ProductFeature>;

function v(
  id: string,
  label: string,
  capacity: string,
  price: number,
  mrp: number,
  stock: number,
  sku: string,
  dimensions: string,
  weight: string,
  pieces?: number,
): ProductVariant {
  return { id, label, capacity, price, mrp, stock, sku, dimensions, weight, ...(pieces ? { pieces } : {}) };
}

const KEYWORD_HINTS: Record<CategoryId, string[]> = {
  casseroles: ['casserole', 'dal', 'curry', 'pulao', 'serving', 'table'],
  'biryani-pots': ['biryani', 'handi', 'dum', 'pulao', 'feast', 'pot'],
  kadhais: ['kadhai', 'kadai', 'wok', 'karahi', 'sabzi', 'paneer'],
  saucepans: ['saucepan', 'chai', 'kheer', 'tadka', 'milk', 'pasta'],
  'tope-stockpots': ['tope', 'stockpot', 'stock', 'dal', 'rice', 'soup'],
  'cookware-sets': ['set', 'combo', 'kitchen', 'gift', 'bundle'],
};

type Extra = Partial<Pick<Product, 'badge' | 'bestseller' | 'newArrival' | 'included' | 'features' | 'care'>>;

function product(
  base: Pick<Product, 'id' | 'slug' | 'name' | 'category' | 'tagline' | 'description' | 'story' | 'images' | 'variants' | 'lid' | 'handles'> &
    Extra,
): Product {
  return {
    triply: true,
    active: true,
    hsn: '7323',
    keywords: [
      ...base.name.toLowerCase().split(/\s+/),
      ...KEYWORD_HINTS[base.category],
      'triply',
      'stainless steel',
      'cookware',
      'induction',
      'gas',
      'glass lid',
    ],
    included: ['1 × Cookware piece', '1 × Tempered glass lid'],
    features: [features.triply, features.heat, features.induction, features.lid, features.handles, features.finish],
    care: [
      'Hand wash with a soft sponge and mild dish soap.',
      'Dry with a soft cloth to keep the mirror finish spot-free.',
      'Use low to medium heat; preheat gently and avoid sudden temperature changes.',
      'Silicone, wooden or gentle stainless steel utensils are recommended.',
    ],
    ...base,
  } as Product;
}

export const SEED_PRODUCTS: Product[] = [
  /* ───────────── Casseroles ───────────── */
  product({
    id: 'gp-casserole-classic',
    slug: 'triply-stainless-steel-casserole-with-glass-lid',
    name: 'Triply Casserole with Glass Lid',
    category: 'casseroles',
    tagline: 'The everyday casserole, reimagined in mirror-polished triply steel.',
    description:
      'A beautifully proportioned casserole for dals, curries, pulao and slow-simmered favourites. Three bonded layers spread heat evenly, while the tempered glass lid lets you watch every simmer.',
    story:
      'This is the piece that started the Green Plum collection. We wanted a casserole that felt as good on the dining table as it did on the stove — so we paired a mirror-polished triply body with clean loop handles and a glass lid trimmed in brushed steel.',
    images: [
      img('images/casserole.webp', 'Mirror-polished triply stainless steel casserole with glass lid', 'Studio'),
      img('images/casserole-lifestyle.webp', 'Triply casserole filled with saffron biryani on a marble table', 'At the table'),
      img('images/macro-detail.webp', 'Close-up of the riveted steel handle on a triply casserole', 'The detail'),
    ],
    badge: 'Bestseller',
    bestseller: true,
    lid: 'Tempered glass lid with brushed stainless steel rim and steel knob',
    handles: 'Two riveted stainless steel loop handles',
    variants: [
      v('1-5l', '1.5 L', '1.5 L', 2299, 2999, 32, 'GP-CAS-15', '18 cm × 9.5 cm (with handles 26 cm)', '0.95 kg'),
      v('2l', '2 L', '2 L', 2699, 3499, 28, 'GP-CAS-20', '20 cm × 10 cm (with handles 28 cm)', '1.15 kg'),
      v('2-5l', '2.5 L', '2.5 L', 2999, 3899, 18, 'GP-CAS-22', '22 cm × 10.5 cm (with handles 30 cm)', '1.35 kg'),
      v('3l', '3 L', '3 L', 3499, 4499, 9, 'GP-CAS-24', '24 cm × 11.5 cm (with handles 32 cm)', '1.6 kg'),
    ],
  }),
  product({
    id: 'gp-casserole-deep',
    slug: 'triply-deep-casserole-with-glass-lid',
    name: 'Triply Deep Casserole with Glass Lid',
    category: 'casseroles',
    tagline: 'Extra depth for one-pot dinners, dum cooking and bigger gatherings.',
    description:
      'A taller casserole for recipes that need room — think dum pulao, vegetable kofta curry or a full pot of dal for the family. The triply body and glass lid keep the cooking gentle and visible.',
    story:
      'For the days when the recipe grows, the Deep Casserole gives it space. Higher walls reduce spills while the aluminium core carries heat evenly up the sides.',
    images: [
      img('images/stockpot.webp', 'Deep triply stainless steel casserole with glass lid', 'Studio'),
      img('images/casserole-lifestyle.webp', 'Deep casserole served with biryani at a warm dining table', 'At the table'),
      img('images/craft-kitchen.webp', 'Triply cookware styled on a walnut kitchen counter', 'In the kitchen'),
    ],
    lid: 'Tempered glass lid with brushed stainless steel rim and steel knob',
    handles: 'Two riveted stainless steel loop handles',
    variants: [
      v('3l', '3 L', '3 L', 3299, 4299, 21, 'GP-CASD-20', '20 cm × 14 cm (with handles 28 cm)', '1.45 kg'),
      v('4l', '4 L', '4 L', 3799, 4899, 16, 'GP-CASD-22', '22 cm × 15 cm (with handles 30 cm)', '1.7 kg'),
      v('5l', '5 L', '5 L', 4299, 5599, 11, 'GP-CASD-24', '24 cm × 16 cm (with handles 32 cm)', '1.95 kg'),
    ],
  }),
  product({
    id: 'gp-casserole-handi',
    slug: 'triply-handi-casserole-with-glass-lid',
    name: 'Triply Handi Casserole with Glass Lid',
    category: 'casseroles',
    tagline: 'Rounded sides, deep flavour. A handi-shaped casserole for slow cooking.',
    description:
      'Inspired by the familiar handi, this rounded casserole is made for slow-cooked curries, undhiyu, biryani and rich gravies. The triply base and walls surround food with gentle, even heat.',
    story:
      'The handi is where Indian cooking slows down. We kept its generous curves and gave them a contemporary triple-layer steel body and a clean, easy-to-serve silhouette.',
    images: [
      img('images/casserole.webp', 'Triply handi casserole with rounded sides and glass lid', 'Studio'),
      img('images/biryani-lifestyle.webp', 'Handi casserole opened to reveal layered biryani', 'At the table'),
      img('images/feast-table.webp', 'Festive Indian spread styled with stainless steel cookware', 'The feast'),
    ],
    badge: 'New',
    newArrival: true,
    lid: 'Tempered glass lid with brushed stainless steel rim and steel knob',
    handles: 'Two riveted stainless steel loop handles',
    variants: [
      v('2l', '2 L', '2 L', 2899, 3799, 19, 'GP-HANDI-20', '21 cm × 10.5 cm (with handles 29 cm)', '1.25 kg'),
      v('3l', '3 L', '3 L', 3399, 4399, 14, 'GP-HANDI-22', '23 cm × 11.5 cm (with handles 31 cm)', '1.5 kg'),
      v('4l', '4 L', '4 L', 3899, 4999, 8, 'GP-HANDI-24', '25 cm × 12.5 cm (with handles 33 cm)', '1.8 kg'),
    ],
  }),

  /* ───────────── Biryani pots ───────────── */
  product({
    id: 'gp-biryani-pot',
    slug: 'triply-stainless-steel-biryani-pot-with-glass-lid',
    name: 'Triply Biryani Pot with Glass Lid',
    category: 'biryani-pots',
    tagline: 'Deep, generous and made for the dum. Your biryani deserves this pot.',
    description:
      'A wide, deep biryani pot with a heavy-feeling triply body that spreads heat gently under layered rice. The tempered glass lid keeps steam in and lets you watch the dum without opening the pot.',
    story:
      'Biryani is part recipe, part ritual. We shaped this pot with enough depth for layers of rice and marinated filling, and handles that stay easy to grip when the pot is full. From Eid lunches to Sunday dinners, it is built to be the centrepiece.',
    images: [
      img('images/biryani-pot.webp', 'Triply stainless steel biryani pot with glass lid on ivory backdrop', 'Studio'),
      img('images/biryani-lifestyle.webp', 'Biryani pot opened at a candlelit dining table with steam rising', 'The dum'),
      img('images/feast-table.webp', 'Festive biryani feast with mirror-polished stainless steel cookware', 'The feast'),
    ],
    badge: 'Bestseller',
    bestseller: true,
    lid: 'Tempered glass lid with brushed stainless steel rim and steel knob',
    handles: 'Two riveted stainless steel loop handles',
    features: [features.triply, features.heat, features.induction, features.lid, features.handles, features.finish],
    variants: [
      v('3l', '3 L', '3 L', 3499, 4599, 24, 'GP-BIR-22', '22 cm × 13.5 cm (with handles 30 cm)', '1.65 kg'),
      v('4l', '4 L', '4 L', 3999, 5199, 20, 'GP-BIR-24', '24 cm × 14.5 cm (with handles 32 cm)', '1.95 kg'),
      v('5l', '5 L', '5 L', 4699, 5999, 13, 'GP-BIR-26', '26 cm × 15.5 cm (with handles 34 cm)', '2.3 kg'),
      v('6l', '6 L', '6 L', 5499, 6999, 6, 'GP-BIR-28', '28 cm × 16.5 cm (with handles 36 cm)', '2.65 kg'),
    ],
  }),
  product({
    id: 'gp-biryani-handi',
    slug: 'triply-dum-biryani-handi-with-glass-lid',
    name: 'Triply Dum Biryani Handi with Glass Lid',
    category: 'biryani-pots',
    tagline: 'A classic handi silhouette for dum-style biryani and slow-cooked celebrations.',
    description:
      'Rounded sides and a deep belly make this handi ideal for dum biryani, yakhni pulao and slow-simmered curries. Triply steel keeps heat steady from base to rim.',
    story:
      'Inspired by the handis of old, reshaped for the modern kitchen. The broad base gives rice room to cook evenly; the glass lid lets you check the steam without breaking the dum.',
    images: [
      img('images/biryani-pot.webp', 'Triply dum biryani handi with rounded body and glass lid', 'Studio'),
      img('images/biryani-lifestyle.webp', 'Dum biryani handi uncovered at the table', 'At the table'),
      img('images/macro-detail.webp', 'Macro detail of stainless steel cookware handle', 'The detail'),
    ],
    lid: 'Tempered glass lid with brushed stainless steel rim and steel knob',
    handles: 'Two riveted stainless steel loop handles',
    variants: [
      v('2-5l', '2.5 L', '2.5 L', 2999, 3999, 17, 'GP-DUM-20', '21 cm × 12.5 cm (with handles 29 cm)', '1.45 kg'),
      v('3-5l', '3.5 L', '3.5 L', 3499, 4499, 12, 'GP-DUM-22', '23 cm × 13.5 cm (with handles 31 cm)', '1.75 kg'),
      v('4-5l', '4.5 L', '4.5 L', 4299, 5499, 7, 'GP-DUM-24', '25 cm × 14.5 cm (with handles 33 cm)', '2.1 kg'),
    ],
  }),

  /* ───────────── Kadhais ───────────── */
  product({
    id: 'gp-kadhai-classic',
    slug: 'triply-stainless-steel-kadhai-with-glass-lid',
    name: 'Triply Kadhai with Glass Lid',
    category: 'kadhais',
    tagline: 'The one you reach for every day. Deep, balanced and beautifully polished.',
    description:
      'A do-it-all kadhai for sabzi, paneer, dal tadka, noodles and more. The rounded triply well distributes heat evenly, while loop handles make lifting and serving effortless.',
    story:
      'Every Indian kitchen has a kadhai that never leaves the stove. We made ours from triply stainless steel, gave it a deep cooking well and a mirror-polished finish so it can go straight from the flame to the table.',
    images: [
      img('images/kadhai.webp', 'Mirror-polished triply stainless steel kadhai with glass lid', 'Studio'),
      img('images/kadhai-lifestyle.webp', 'Triply kadhai of paneer butter masala on an induction cooktop', 'On the stove'),
      img('images/kadhai-dal.webp', 'Kadhai filled with dal tadka photographed from above', 'Everyday dal'),
      img('images/macro-detail.webp', 'Macro detail of a riveted stainless steel handle', 'The detail'),
    ],
    badge: 'Bestseller',
    bestseller: true,
    lid: 'Tempered glass lid with brushed stainless steel rim and steel knob',
    handles: 'Two riveted stainless steel loop handles',
    variants: [
      v('20cm', '20 cm', '1.2 L', 2199, 2899, 36, 'GP-KAD-20', '20 cm × 7 cm (with handles 27 cm)', '0.95 kg'),
      v('22cm', '22 cm', '1.6 L', 2499, 3299, 30, 'GP-KAD-22', '22 cm × 7.5 cm (with handles 29 cm)', '1.1 kg'),
      v('24cm', '24 cm', '2 L', 2799, 3699, 26, 'GP-KAD-24', '24 cm × 8 cm (with handles 31 cm)', '1.3 kg'),
      v('26cm', '26 cm', '2.6 L', 3299, 4299, 15, 'GP-KAD-26', '26 cm × 8.5 cm (with handles 34 cm)', '1.55 kg'),
      v('28cm', '28 cm', '3.2 L', 3799, 4899, 8, 'GP-KAD-28', '28 cm × 9 cm (with handles 36 cm)', '1.8 kg'),
    ],
  }),
  product({
    id: 'gp-kadhai-deep',
    slug: 'triply-deep-kadhai-with-glass-lid',
    name: 'Triply Deep Kadhai with Glass Lid',
    category: 'kadhais',
    tagline: 'Deeper walls for generous curries, frying and family-sized sabzis.',
    description:
      'All the ease of a kadhai with extra depth for gravies, frying and big-batch cooking. The triply body spreads heat evenly, and the glass lid helps you keep an eye on the simmer.',
    story:
      'When one kadhai has to feed everyone, depth matters. This taller profile gives you room to stir without spilling and space for oil to circulate when frying.',
    images: [
      img('images/kadhai.webp', 'Deep triply stainless steel kadhai with glass lid', 'Studio'),
      img('images/kadhai-dal.webp', 'Deep kadhai filled with dal tadka', 'The daily cook'),
      img('images/craft-kitchen.webp', 'Stainless steel kadhai styled on a walnut butcher block', 'In the kitchen'),
    ],
    lid: 'Tempered glass lid with brushed stainless steel rim and steel knob',
    handles: 'Two riveted stainless steel loop handles',
    variants: [
      v('24cm', '24 cm', '2.4 L', 2899, 3799, 23, 'GP-KADD-24', '24 cm × 9.5 cm (with handles 31 cm)', '1.45 kg'),
      v('26cm', '26 cm', '3 L', 3399, 4399, 14, 'GP-KADD-26', '26 cm × 10 cm (with handles 34 cm)', '1.75 kg'),
      v('28cm', '28 cm', '3.6 L', 3899, 4999, 9, 'GP-KADD-28', '28 cm × 10.5 cm (with handles 36 cm)', '2.05 kg'),
    ],
  }),
  product({
    id: 'gp-tadka-kadhai',
    slug: 'triply-tadka-kadhai-with-glass-lid',
    name: 'Triply Tadka Kadhai with Glass Lid',
    category: 'kadhais',
    tagline: 'A small kadhai for the first sizzle — tempering, roasting and small batches.',
    description:
      'Compact and handy, the Tadka Kadhai is made for mustard seeds, curry leaves, dry roasting spices and quick two-serving sabzis. Triply construction means even heat for gentle tempering.',
    story:
      'Every great dal begins with a tadka. This little kadhai is sized for that first sizzle, with a mirror-polished body and a glass lid for the rest of the recipe.',
    images: [
      img('images/kadhai.webp', 'Compact triply tadka kadhai with glass lid', 'Studio'),
      img('images/kadhai-dal.webp', 'Dal tadka finished with a tempered garnish', 'The tempering'),
      img('images/macro-detail.webp', 'Macro detail of riveted stainless steel handle', 'The detail'),
    ],
    lid: 'Tempered glass lid with brushed stainless steel rim and steel knob',
    handles: 'Two riveted stainless steel loop handles',
    variants: [
      v('14cm', '14 cm', '0.6 L', 1299, 1699, 40, 'GP-TAD-14', '14 cm × 5.5 cm (with handles 21 cm)', '0.55 kg'),
      v('16cm', '16 cm', '0.8 L', 1499, 1999, 28, 'GP-TAD-16', '16 cm × 6 cm (with handles 23 cm)', '0.65 kg'),
      v('18cm', '18 cm', '1.1 L', 1799, 2299, 19, 'GP-TAD-18', '18 cm × 6.5 cm (with handles 25 cm)', '0.8 kg'),
    ],
  }),

  /* ───────────── Saucepans ───────────── */
  product({
    id: 'gp-saucepan',
    slug: 'triply-stainless-steel-saucepan-with-glass-lid',
    name: 'Triply Saucepan with Glass Lid',
    category: 'saucepans',
    tagline: 'A balanced long handle, a mirror finish and even heat for everyday simmering.',
    description:
      'From morning chai to a slow kheer, this saucepan is the daily companion. Its triply body cooks evenly, and the riveted long handle with a helper loop makes lifting and pouring comfortable.',
    story:
      'The saucepan is quietly essential. We gave ours a generous cooking well, a balanced long handle and a glass lid, so it moves easily from milk to pasta to dessert.',
    images: [
      img('images/saucepan.webp', 'Triply stainless steel saucepan with long handle and glass lid', 'Studio'),
      img('images/kheer-lifestyle.webp', 'Saucepan of creamy kheer with saffron and pistachios', 'Something sweet'),
      img('images/macro-detail.webp', 'Macro detail of riveted stainless steel cookware handle', 'The detail'),
    ],
    badge: 'Bestseller',
    bestseller: true,
    lid: 'Tempered glass lid with brushed stainless steel rim and steel knob',
    handles: 'Riveted stainless steel long handle with helper loop',
    features: [features.triply, features.heat, features.induction, features.lid, features.longHandle, features.finish],
    variants: [
      v('16cm', '16 cm', '1 L', 1899, 2499, 34, 'GP-SAU-16', '16 cm × 8 cm (with handle 33 cm)', '0.85 kg'),
      v('18cm', '18 cm', '1.4 L', 2199, 2899, 27, 'GP-SAU-18', '18 cm × 8.5 cm (with handle 35 cm)', '1 kg'),
      v('20cm', '20 cm', '1.8 L', 2499, 3299, 20, 'GP-SAU-20', '20 cm × 9 cm (with handle 37 cm)', '1.2 kg'),
      v('22cm', '22 cm', '2.2 L', 2899, 3799, 10, 'GP-SAU-22', '22 cm × 9.5 cm (with handle 39 cm)', '1.4 kg'),
    ],
  }),
  product({
    id: 'gp-saucepan-deep',
    slug: 'triply-deep-saucepan-with-glass-lid',
    name: 'Triply Deep Saucepan with Glass Lid',
    category: 'saucepans',
    tagline: 'More depth for pasta, soups, kheer and one-pan meals.',
    description:
      'A deeper saucepan with the same balanced handle and triply performance. Higher walls give you room for boiling, simmering and reducing without watching quite so closely.',
    story:
      'For recipes that start small and grow, the Deep Saucepan offers extra height without losing the easy handling of a long-handled pan.',
    images: [
      img('images/saucepan.webp', 'Deep triply stainless steel saucepan with long handle and glass lid', 'Studio'),
      img('images/kheer-lifestyle.webp', 'Creamy kheer served from a triply saucepan', 'Something sweet'),
      img('images/craft-kitchen.webp', 'Cookware styled on a walnut kitchen counter', 'In the kitchen'),
    ],
    lid: 'Tempered glass lid with brushed stainless steel rim and steel knob',
    handles: 'Riveted stainless steel long handle with helper loop',
    features: [features.triply, features.heat, features.induction, features.lid, features.longHandle, features.finish],
    variants: [
      v('18cm', '18 cm', '2 L', 2499, 3299, 22, 'GP-SAUD-18', '18 cm × 12 cm (with handle 35 cm)', '1.25 kg'),
      v('20cm', '20 cm', '2.5 L', 2799, 3699, 15, 'GP-SAUD-20', '20 cm × 12.5 cm (with handle 37 cm)', '1.5 kg'),
      v('22cm', '22 cm', '3 L', 3199, 4199, 9, 'GP-SAUD-22', '22 cm × 13 cm (with handle 39 cm)', '1.75 kg'),
    ],
  }),
  product({
    id: 'gp-milk-pan',
    slug: 'triply-milk-pan-with-glass-lid',
    name: 'Triply Milk Pan with Glass Lid',
    category: 'saucepans',
    tagline: 'A small, thoughtful pan for milk, chai, sauces and warming leftovers.',
    description:
      'Sized for daily rituals, the Milk Pan heats milk and tea evenly thanks to its triply base. A long handle keeps pouring easy, and the glass lid guards against splashes.',
    story:
      'The first thing many of us cook each morning is a cup of chai. This little pan is designed around that ritual — small enough to feel nimble, sturdy enough for every day.',
    images: [
      img('images/saucepan.webp', 'Triply stainless steel milk pan with glass lid and long handle', 'Studio'),
      img('images/kheer-lifestyle.webp', 'Kheer garnished with saffron and nuts', 'Something sweet'),
      img('images/feast-table.webp', 'Festive table with stainless steel cookware and Indian dishes', 'The feast'),
    ],
    lid: 'Tempered glass lid with brushed stainless steel rim and steel knob',
    handles: 'Riveted stainless steel long handle with helper loop',
    features: [features.triply, features.heat, features.induction, features.lid, features.longHandle, features.finish],
    variants: [
      v('14cm', '14 cm', '0.7 L', 1499, 1999, 30, 'GP-MILK-14', '14 cm × 7.5 cm (with handle 31 cm)', '0.7 kg'),
      v('16cm', '16 cm', '1 L', 1699, 2199, 24, 'GP-MILK-16', '16 cm × 8 cm (with handle 33 cm)', '0.85 kg'),
      v('18cm', '18 cm', '1.3 L', 1999, 2599, 13, 'GP-MILK-18', '18 cm × 8.5 cm (with handle 35 cm)', '1 kg'),
    ],
  }),

  /* ───────────── Tope & stockpots ───────────── */
  product({
    id: 'gp-tope',
    slug: 'triply-stainless-steel-tope-with-glass-lid',
    name: 'Triply Tope with Glass Lid',
    category: 'tope-stockpots',
    tagline: 'The dependable tope, rebuilt in triply steel for even, everyday cooking.',
    description:
      'A familiar shape with a considered upgrade. This tope brings triply construction to daily dal, rice, sabzi and more, with a tempered glass lid and comfortable loop handles.',
    story:
      'The tope has always been about utility. We kept its straightforward, generous form and gave it a triply body, a mirror finish and a glass lid that makes everyday cooking a little more enjoyable.',
    images: [
      img('images/tope.webp', 'Triply stainless steel tope with glass lid', 'Studio'),
      img('images/kheer-lifestyle.webp', 'Kheer served in a mirror-polished triply saucepan', 'Something sweet'),
      img('images/macro-detail.webp', 'Close-up of handle rivets on triply cookware', 'The detail'),
    ],
    lid: 'Tempered glass lid with brushed stainless steel rim and steel knob',
    handles: 'Two riveted stainless steel loop handles',
    variants: [
      v('2l', '2 L', '2 L', 2499, 3299, 26, 'GP-TOPE-18', '18 cm × 10 cm (with handles 26 cm)', '1.1 kg'),
      v('3l', '3 L', '3 L', 2899, 3799, 21, 'GP-TOPE-20', '20 cm × 10.5 cm (with handles 28 cm)', '1.35 kg'),
      v('4l', '4 L', '4 L', 3399, 4399, 14, 'GP-TOPE-22', '22 cm × 11 cm (with handles 30 cm)', '1.6 kg'),
      v('5l', '5 L', '5 L', 3799, 4999, 8, 'GP-TOPE-24', '24 cm × 11.5 cm (with handles 32 cm)', '1.85 kg'),
    ],
  }),
  product({
    id: 'gp-tope-deep',
    slug: 'triply-deep-tope-with-glass-lid',
    name: 'Triply Deep Tope with Glass Lid',
    category: 'tope-stockpots',
    tagline: 'A taller tope for big-batch dal, rice, boiling and meal prep.',
    description:
      'When the family grows or the weekend calls for batch cooking, the Deep Tope gives you extra capacity in a familiar, easy-to-handle shape. Triply walls spread heat gently and evenly.',
    story:
      'The deep tope is for the cooks who like to make enough for tomorrow. Extra height means less stirring and fewer boil-overs, with the same even triply performance.',
    images: [
      img('images/tope.webp', 'Deep triply stainless steel tope with glass lid', 'Studio'),
      img('images/story-kitchen.webp', 'Serene modern Indian kitchen with green cabinetry and marble island', 'In the kitchen'),
      img('images/macro-detail.webp', 'Macro detail of stainless steel handle and rim', 'The detail'),
    ],
    lid: 'Tempered glass lid with brushed stainless steel rim and steel knob',
    handles: 'Two riveted stainless steel loop handles',
    variants: [
      v('4l', '4 L', '4 L', 3199, 4199, 18, 'GP-TOPED-20', '20 cm × 14 cm (with handles 28 cm)', '1.65 kg'),
      v('5l', '5 L', '5 L', 3599, 4699, 12, 'GP-TOPED-22', '22 cm × 14.5 cm (with handles 30 cm)', '1.9 kg'),
      v('6l', '6 L', '6 L', 3999, 5299, 6, 'GP-TOPED-24', '24 cm × 15 cm (with handles 32 cm)', '2.2 kg'),
    ],
  }),
  product({
    id: 'gp-stockpot',
    slug: 'triply-stainless-steel-stockpot-with-glass-lid',
    name: 'Triply Stockpot with Glass Lid',
    category: 'tope-stockpots',
    tagline: 'Deep, tall and generous. For stocks, biryani batches, pasta and festive cooking.',
    description:
      'A tall stockpot built for volume. The triply body handles long simmers and large batches, while the tempered glass lid keeps heat in and lets you see the progress.',
    story:
      'Some meals are made in quantity — a vat of stock, a party-sized pulao, a festive kheer. This tall stockpot brings triply performance to those big occasions without asking for extra attention.',
    images: [
      img('images/stockpot.webp', 'Tall triply stainless steel stockpot with glass lid', 'Studio'),
      img('images/feast-table.webp', 'Festive Indian spread with stainless steel cookware', 'The feast'),
      img('images/macro-detail.webp', 'Close-up of riveted stainless steel handle', 'The detail'),
    ],
    lid: 'Tempered glass lid with brushed stainless steel rim and steel knob',
    handles: 'Two riveted stainless steel loop handles',
    variants: [
      v('6l', '6 L', '6 L', 3999, 5299, 14, 'GP-STOCK-24', '24 cm × 16 cm (with handles 32 cm)', '2.35 kg'),
      v('8l', '8 L', '8 L', 4699, 6199, 9, 'GP-STOCK-26', '26 cm × 18 cm (with handles 34 cm)', '2.8 kg'),
      v('10l', '10 L', '10 L', 5499, 7199, 5, 'GP-STOCK-28', '28 cm × 19.5 cm (with handles 36 cm)', '3.3 kg'),
    ],
  }),

  /* ───────────── Cookware sets ───────────── */
  product({
    id: 'gp-set-everyday',
    slug: 'the-everyday-triply-cookware-set',
    name: 'The Everyday Triply Cookware Set',
    category: 'cookware-sets',
    tagline: 'Four essential pieces. One considered kitchen. Everything for the daily cook.',
    description:
      'The set we recommend first. A 2 L casserole, 24 cm kadhai, 18 cm saucepan and 3 L tope — the four shapes that cover most Indian cooking, finished in matching mirror-polished triply steel with tempered glass lids.',
    story:
      'We looked at the vessels we use most in a week and brought them together: cook, simmer, temper, serve, repeat. The Everyday Set is a complete daily kitchen in one considered box.',
    images: [
      img('images/cookware-set.webp', 'Four-piece everyday triply stainless steel cookware set with glass lids', 'The set'),
      img('images/feast-table.webp', 'Indian meal spread styled with the everyday cookware set', 'At the table'),
      img('images/story-kitchen.webp', 'The cookware set styled in a calm green and ivory kitchen', 'In the kitchen'),
    ],
    badge: 'Bestseller',
    bestseller: true,
    lid: 'Four tempered glass lids with brushed stainless steel rims and steel knobs',
    handles: 'Riveted stainless steel loop handles; long handle with helper loop on the saucepan',
    included: [
      '1 × Triply Casserole, 2 L (20 cm) with glass lid',
      '1 × Triply Kadhai, 24 cm (2 L) with glass lid',
      '1 × Triply Saucepan, 18 cm (1.4 L) with glass lid',
      '1 × Triply Tope, 3 L (20 cm) with glass lid',
    ],
    variants: [
      v('set-4', '4-piece set', '4 pieces', 7999, 10996, 12, 'GP-SET-EVERYDAY', 'Largest piece: 24 cm kadhai', '5.2 kg', 4),
    ],
  }),
  product({
    id: 'gp-set-biryani',
    slug: 'the-biryani-feast-triply-cookware-set',
    name: 'The Biryani Feast Triply Cookware Set',
    category: 'cookware-sets',
    tagline: 'Three pieces for the celebration kitchen — biryani pot, casserole and kadhai.',
    description:
      'Everything a feast needs. A 4 L biryani pot for the centrepiece, a 2 L casserole for the curry and a 24 cm kadhai for the sides — all in matching mirror-polished triply steel with glass lids.',
    story:
      'Built around the Sunday feast: slow dum in the biryani pot, a rich gravy in the casserole and a kadhai of paneer on the side. This set makes hosting feel a little more effortless.',
    images: [
      img('images/cookware-set.webp', 'Biryani feast triply cookware set with glass lids', 'The set'),
      img('images/biryani-lifestyle.webp', 'Biryani pot opened at a candlelit dinner', 'The dum'),
      img('images/feast-table.webp', 'Festive spread with biryani, paneer and kheer', 'The feast'),
    ],
    badge: 'Set of 3',
    lid: 'Three tempered glass lids with brushed stainless steel rims and steel knobs',
    handles: 'Riveted stainless steel loop handles',
    included: [
      '1 × Triply Biryani Pot, 4 L (24 cm) with glass lid',
      '1 × Triply Casserole, 2 L (20 cm) with glass lid',
      '1 × Triply Kadhai, 24 cm (2 L) with glass lid',
    ],
    variants: [
      v('set-3', '3-piece set', '3 pieces', 7299, 9797, 10, 'GP-SET-BIRYANI', 'Largest piece: 26 cm biryani pot', '5 kg', 3),
    ],
  }),
  product({
    id: 'gp-set-complete',
    slug: 'the-complete-kitchen-triply-cookware-set',
    name: 'The Complete Kitchen Triply Cookware Set',
    category: 'cookware-sets',
    tagline: 'Five pieces. A full kitchen, thoughtfully matched in mirror-polished triply steel.',
    description:
      'Our most complete collection: a 4 L biryani pot, 2 L casserole, 24 cm kadhai, 18 cm saucepan and 3 L tope, each with a tempered glass lid. One purchase, a considered kitchen.',
    story:
      'For a new home, a wedding gift or a full refresh — this is the whole Green Plum daily range in one set. Every piece shares the same three-layer construction and mirror-polished finish.',
    images: [
      img('images/cookware-set.webp', 'Five-piece complete kitchen triply stainless steel cookware set', 'The set'),
      img('images/feast-table.webp', 'A complete Indian meal served with the triply kitchen range', 'The feast'),
      img('images/story-kitchen.webp', 'The cookware range in a serene luxury Indian kitchen', 'In the kitchen'),
    ],
    badge: 'Set of 5',
    lid: 'Five tempered glass lids with brushed stainless steel rims and steel knobs',
    handles: 'Riveted stainless steel loop handles; long handle with helper loop on the saucepan',
    included: [
      '1 × Triply Biryani Pot, 4 L (24 cm) with glass lid',
      '1 × Triply Casserole, 2 L (20 cm) with glass lid',
      '1 × Triply Kadhai, 24 cm (2 L) with glass lid',
      '1 × Triply Saucepan, 18 cm (1.4 L) with glass lid',
      '1 × Triply Tope, 3 L (20 cm) with glass lid',
    ],
    variants: [
      v('set-5', '5-piece set', '5 pieces', 9499, 12994, 8, 'GP-SET-COMPLETE', 'Largest piece: 26 cm biryani pot', '6.6 kg', 5),
    ],
  }),
  product({
    id: 'gp-set-starter',
    slug: 'the-new-kitchen-triply-cookware-set',
    name: 'The New Kitchen Triply Cookware Set',
    category: 'cookware-sets',
    tagline: 'A lighter four-piece set for first homes, small families and compact kitchens.',
    description:
      'Compact sizes, complete capability. A 1.5 L casserole, 22 cm kadhai, 16 cm saucepan and 2 L tope cover everyday meals without crowding your cabinets.',
    story:
      'Not every kitchen needs the biggest pot. This set scales our essentials for smaller households and clever storage, without compromising on triply construction or finish.',
    images: [
      img('images/cookware-set.webp', 'Compact four-piece triply stainless steel cookware set', 'The set'),
      img('images/casserole-lifestyle.webp', 'Casserole served at a bright marble table', 'At the table'),
      img('images/story-kitchen.webp', 'Bright modern Indian kitchen with green cabinetry', 'In the kitchen'),
    ],
    badge: 'Set of 4',
    lid: 'Four tempered glass lids with brushed stainless steel rims and steel knobs',
    handles: 'Riveted stainless steel loop handles; long handle with helper loop on the saucepan',
    included: [
      '1 × Triply Casserole, 1.5 L (18 cm) with glass lid',
      '1 × Triply Kadhai, 22 cm (1.6 L) with glass lid',
      '1 × Triply Saucepan, 16 cm (1 L) with glass lid',
      '1 × Triply Tope, 2 L (18 cm) with glass lid',
    ],
    variants: [
      v('set-4', '4-piece set', '4 pieces', 6799, 8596, 15, 'GP-SET-STARTER', 'Largest piece: 22 cm kadhai', '4.1 kg', 4),
    ],
  }),
  product({
    id: 'gp-set-entertainer',
    slug: 'the-entertainers-triply-cookware-set',
    name: "The Entertainer's Triply Cookware Set",
    category: 'cookware-sets',
    tagline: 'Four large-format pieces for hosts who cook for a crowd.',
    description:
      'Big occasions, beautifully handled. A 5 L biryani pot, 4 L deep casserole, 28 cm kadhai and 6 L stockpot give you generous capacity across the board, all in mirror-polished triply steel.',
    story:
      'For the family that is always hosting: a pot for the rice, a deep casserole for the gravy, a wide kadhai for the sabzi and a stockpot for the stock or kheer. Everything matches; everything works hard.',
    images: [
      img('images/cookware-set.webp', 'Large-format four-piece triply cookware set for entertaining', 'The set'),
      img('images/feast-table.webp', 'Festive feast styled with large-format triply cookware', 'The feast'),
      img('images/craft-kitchen.webp', 'Cookware styled on a walnut counter with linen and brass', 'The craft'),
    ],
    badge: 'Set of 4',
    lid: 'Four tempered glass lids with brushed stainless steel rims and steel knobs',
    handles: 'Riveted stainless steel loop handles',
    included: [
      '1 × Triply Biryani Pot, 5 L (26 cm) with glass lid',
      '1 × Triply Deep Casserole, 4 L (22 cm) with glass lid',
      '1 × Triply Kadhai, 28 cm (3.2 L) with glass lid',
      '1 × Triply Stockpot, 6 L (24 cm) with glass lid',
    ],
    variants: [
      v('set-4', '4-piece set', '4 pieces', 10999, 14896, 6, 'GP-SET-ENTERTAINER', 'Largest piece: 28 cm kadhai', '8.1 kg', 4),
    ],
  }),
];

export const DEFAULT_DISCOUNT_CODES: DiscountCode[] = [
  {
    code: 'GREEN10',
    type: 'percent',
    value: 10,
    minOrder: 2999,
    maxDiscount: 750,
    active: true,
    description: '10% off orders above ₹2,999. Maximum discount ₹750.',
  },
  {
    code: 'TRIPLY500',
    type: 'flat',
    value: 500,
    minOrder: 4999,
    active: true,
    description: 'Flat ₹500 off orders above ₹4,999.',
  },
  {
    code: 'WELCOME200',
    type: 'flat',
    value: 200,
    minOrder: 1999,
    active: true,
    description: 'Flat ₹200 off orders above ₹1,999.',
  },
];

export const DEFAULT_SETTINGS: SiteSettings = {
  announcement: 'Complimentary shipping on orders above ₹2,999  ·  GST invoice with every order',
  freeShippingThreshold: 2999,
  shippingFee: 149,
  codFee: 49,
  codEnabled: true,
  supportEmail: 'care@greenplum.in',
  supportWhatsapp: '919876543210',
  supportHours: 'Mon–Sat, 10 am – 6 pm IST',
  sellerState: 'Maharashtra',
  sellerGstin: '',
  returnWindowDays: 7,
};

export const FAQS = [
  {
    q: 'What is Triply stainless steel cookware?',
    a: 'Triply cookware is made from three layers bonded together: a 304 stainless steel cooking surface, an aluminium core and a 430 magnetic stainless steel exterior. Each layer has a job — the inner layer meets your food, the aluminium core spreads heat and the outer layer works on induction.',
  },
  {
    q: 'Is Green Plum cookware compatible with induction?',
    a: 'Yes. Every Green Plum piece has a magnetic 430 stainless steel outer layer, so it works on induction cooktops as well as gas stoves.',
  },
  {
    q: 'How do I care for my cookware?',
    a: 'Hand wash with a soft sponge and mild dish soap, then dry with a soft cloth to keep the mirror finish spot-free. Use low to medium heat, preheat gently and avoid sudden temperature changes. Silicone, wooden or gentle stainless steel utensils are recommended.',
  },
  {
    q: 'Can the glass lids go in the oven?',
    a: 'No. Our tempered glass lids are intended for stovetop use with the lid on the vessel. Do not place them in an oven, under a broiler or over a direct flame.',
  },
  {
    q: 'What are your delivery and return policies?',
    a: 'Orders are usually dispatched within 1–2 business days. Delivery estimates are shown at checkout for your PIN code. If a piece arrives damaged or is not as described, contact us within 48 hours with photos. Unused items in original packaging can be returned within 7 days of delivery; refunds are issued to the original payment method after quality inspection.',
  },
  {
    q: 'Do you provide a GST invoice?',
    a: 'Yes. Every order includes a GST invoice with a tax breakup that you can download from your order page. Add your GSTIN at checkout if you need it printed on the invoice.',
  },
  {
    q: 'Is Cash on Delivery available?',
    a: 'Cash on Delivery is shown at checkout where it is enabled for your PIN code. A small handling fee may apply and is displayed before you confirm the order.',
  },
];
