export interface EgglessMenuPrice {
  p500: number;
  p1k: number;
}

export const FRUIT_EGGLESS_FLAVOURS: string[] = [
  'Mango Cream',
  'Pineapple Cream',
  'Kiwi Cream',
  'Green Apple Cream',
  'Litchi Cream',
  'Blueberry Cream',
  'Passion Fruit Cream',
  'Orange Cream',
  'Strawberry Cream',
  'Blackberry Cream',
];

export const EGGLESS_MENU_PRICES: Record<string, EgglessMenuPrice> = {
  'white forest': { p500: 435, p1k: 770 },
  'black forest': { p500: 420, p1k: 740 },
  butterscotch: { p500: 455, p1k: 810 },
  'butter scotch': { p500: 455, p1k: 810 },
  'royal butter scotch': { p500: 485, p1k: 870 },
  'chocolate truffle': { p500: 565, p1k: 1030 },
  'fruit flavour cake': { p500: 510, p1k: 920 },
  'rich chocolate': { p500: 675, p1k: 1250 },
  'milky nut cake': { p500: 625, p1k: 1150 },
  'mexican coffee': { p500: 675, p1k: 1250 },
  'mexican coffee cake': { p500: 675, p1k: 1250 },
  'spanish delight': { p500: 675, p1k: 1250 },
  'tender coconut cake': { p500: 675, p1k: 1250 },
  'milk belgium': { p500: 675, p1k: 1250 },
  'chocolate dutch truffle': { p500: 615, p1k: 1130 },
  'choco almond': { p500: 600, p1k: 1100 },
  'magic chocolate': { p500: 600, p1k: 1100 },
  'choco dragon truffle': { p500: 675, p1k: 1250 },
  'choco crunchy': { p500: 675, p1k: 1250 },
  'classic vanilla': { p500: 455, p1k: 810 },
  'payasam cake': { p500: 600, p1k: 1100 },
  'rich almond': { p500: 620, p1k: 1140 },
  'rich almond cake': { p500: 620, p1k: 1140 },
};

export function getEgglessMenuPricing(
  categorySlugOrName: string,
  productName: string,
  itemType?: string
): EgglessMenuPrice | null {
  const catLower = String(categorySlugOrName || '').toLowerCase();
  if (
    itemType === 'pastry' ||
    catLower.includes('plum') ||
    catLower.includes('cheesecake') ||
    catLower.includes('pastr')
  ) {
    return null;
  }
  if (catLower.includes('fruit')) {
    return EGGLESS_MENU_PRICES['fruit flavour cake'];
  }
  const normalizedName = String(productName || '').toLowerCase().trim().replace(/\s+/g, ' ');
  return EGGLESS_MENU_PRICES[normalizedName] || null;
}

const EGGLESS_SHARED_IMAGES: Record<string, string> = {
  'eggless-white-forest': '/Cakes/White Forest.webp',
  'eggless-black-forest': '/Cakes/black forest.webp',
  'eggless-fruit-flavour-cake': '/Cakes/Mango.webp',
  'eggless-milky-nut-cake': '/Cakes/12.webp',
  'eggless-mexican-coffee': '/Cakes/Mexican coffee.webp',
  'eggless-tender-coconut-cake': '/Cakes/WhatsApp Image 2026-12-23 at 9.29.50 PM.webp',
  'eggless-milk-belgium': '/Cakes/WhatsApp Image 2026-12-23 at 4.25.44 PM.webp',
  'eggless-chocolate-dutch-truffle': '/Cakes/10.jpg.webp',
  'eggless-rich-almond': '/Cakes/WhatsApp Image 2026-12-23 at 4.25.45 PM.webp',
};

export function normalizeProductEggless<T extends Record<string, any>>(prod: T): T {
  const catSlug = String(prod?.category?.slug || prod?.categorySlug || '').toLowerCase();
  const catName = String(prod?.category?.name || prod?.categoryName || '').toLowerCase();
  const combinedCat = `${catSlug} ${catName}`;
  const isDedicatedEggless = combinedCat.includes('eggless');

  const nextFlavours =
    isDedicatedEggless && String(prod?.name || '').toLowerCase().includes('fruit flavour')
      ? FRUIT_EGGLESS_FLAVOURS
      : prod.availableFlavours;

  const allergens = Array.isArray(prod.allergens) ? [...prod.allergens] : [];
  if (!isDedicatedEggless && !allergens.includes('Egg')) {
    allergens.push('Egg');
  }

  const prodSlug = String(prod?.slug || '').toLowerCase();
  const sharedImage = isDedicatedEggless ? EGGLESS_SHARED_IMAGES[prodSlug] : undefined;
  const images =
    Array.isArray(prod.images) && prod.images.length > 0
      ? prod.images
      : sharedImage
        ? [sharedImage]
        : prod.images;

  return {
    ...prod,
    egglessAvailable: isDedicatedEggless,
    eggOptionAvailable: !isDedicatedEggless,
    availableFlavours: nextFlavours,
    allergens,
    images,
  };
}
