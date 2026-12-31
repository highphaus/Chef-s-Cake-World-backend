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

export function normalizeProductEggless<T extends Record<string, any>>(prod: T): T {
  const catSlug = String(prod?.category?.slug || prod?.categorySlug || '').toLowerCase();
  const catName = String(prod?.category?.name || prod?.categoryName || '').toLowerCase();
  const combinedCat = `${catSlug} ${catName}`;
  const isPlum = combinedCat.includes('plum');
  const isDedicatedEggless = combinedCat.includes('eggless');

  if (isPlum) {
    const allergens = Array.isArray(prod.allergens) ? [...prod.allergens] : [];
    if (!allergens.includes('Egg')) allergens.push('Egg');
    return {
      ...prod,
      egglessAvailable: false,
      eggOptionAvailable: true,
      allergens,
    };
  }

  const menuPrice = getEgglessMenuPricing(
    catSlug || catName,
    String(prod?.name || ''),
    prod?.itemType
  );
  const hasEggless = isDedicatedEggless || Boolean(menuPrice);
  const egglessWeightPrices = menuPrice
    ? { '500g': menuPrice.p500, '1 kg': menuPrice.p1k }
    : prod.weightPrices;

  const nextFlavours =
    isDedicatedEggless && String(prod?.name || '').toLowerCase().includes('fruit flavour')
      ? FRUIT_EGGLESS_FLAVOURS
      : prod.availableFlavours;

  const allergens = Array.isArray(prod.allergens) ? [...prod.allergens] : [];
  if (!hasEggless && !allergens.includes('Egg')) {
    allergens.push('Egg');
  }

  return {
    ...prod,
    egglessAvailable: hasEggless,
    eggOptionAvailable: !isDedicatedEggless,
    ...(hasEggless && egglessWeightPrices
      ? {
          egglessBasePrice: menuPrice ? menuPrice.p500 : prod.basePrice,
          egglessWeightPrices,
        }
      : {}),
    availableFlavours: nextFlavours,
    allergens,
  };
}
