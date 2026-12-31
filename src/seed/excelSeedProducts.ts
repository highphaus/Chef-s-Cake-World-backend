import { normalizeProductEggless } from './egglessConfig.js';

export interface ExcelSeedItem {
  name: string;
  slug: string;
  description: string;
  categorySlug: string;
  categoryName: string;
  subcategorySlug: string;
  basePrice: number;
  weightPrices: Record<string, number>;
  egglessBasePrice?: number;
  egglessWeightPrices?: Record<string, number>;
  images: string[];
  availableWeights: string[];
  availableFlavours: string[];
  egglessAvailable: boolean;
  eggOptionAvailable: boolean;
  ingredients: string[];
  allergens: string[];
  preparationTimeHours: number;
  isBestSeller: boolean;
  isFeatured: boolean;
  isActive: boolean;
  itemType: 'cake' | 'pastry' | 'sweet';
  averageRating: number;
  reviewCount: number;
}

const RAW_EXCEL_SEED_PRODUCTS: ExcelSeedItem[] = [
  {
    "name": "Vancho",
    "slug": "vancho",
    "description": "Specialty handcrafted Vancho finished with signature gourmet toppings and balanced sweetness in 500g and 1 kg celebration sizes.",
    "categorySlug": "special-cakes",
    "categoryName": "Special Cakes",
    "subcategorySlug": "designer-cakes",
    "basePrice": 515,
    "weightPrices": {
      "500g": 515,
      "1 kg": 930
    },
    "images": [
      "/Cakes/Vancho.webp"
    ],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Vancho"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "White & Dark Chocolate Ganache",
      "Vanilla & Cocoa Marble Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 94
  },
  {
    "name": "Red Bee",
    "slug": "red-bee",
    "description": "Specialty handcrafted Red Bee finished with signature gourmet toppings and balanced sweetness in 500g and 1 kg celebration sizes.",
    "categorySlug": "special-cakes",
    "categoryName": "Special Cakes",
    "subcategorySlug": "designer-cakes",
    "basePrice": 560,
    "weightPrices": {
      "500g": 560,
      "1 kg": 1020
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Red Bee"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Crimson Cocoa Sponge & Cream Cheese",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.9,
    "reviewCount": 80
  },
  {
    "name": "Fudge Nut",
    "slug": "fudge-nut",
    "description": "Specialty handcrafted Fudge Nut finished with signature gourmet toppings and balanced sweetness in 500g and 1 kg celebration sizes.",
    "categorySlug": "special-cakes",
    "categoryName": "Special Cakes",
    "subcategorySlug": "designer-cakes",
    "basePrice": 560,
    "weightPrices": {
      "500g": 560,
      "1 kg": 1020
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Fudge Nut"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.9,
    "reviewCount": 79
  },
  {
    "name": "Boost & Honey",
    "slug": "boost-honey",
    "description": "Specialty handcrafted Boost & Honey finished with signature gourmet toppings and balanced sweetness in 500g and 1 kg celebration sizes.",
    "categorySlug": "special-cakes",
    "categoryName": "Special Cakes",
    "subcategorySlug": "designer-cakes",
    "basePrice": 535,
    "weightPrices": {
      "500g": 535,
      "1 kg": 970
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Boost & Honey"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Pure Golden Honey",
      "Malted Cocoa & Honey Glaze",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.9,
    "reviewCount": 79
  },
  {
    "name": "Dates & Almond",
    "slug": "dates-almond",
    "description": "Specialty handcrafted Dates & Almond finished with signature gourmet toppings and balanced sweetness in 500g and 1 kg celebration sizes.",
    "categorySlug": "special-cakes",
    "categoryName": "Special Cakes",
    "subcategorySlug": "designer-cakes",
    "basePrice": 515,
    "weightPrices": {
      "500g": 515,
      "1 kg": 930
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Dates & Almond"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Toasted Almonds",
      "Arabian Dates",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.9,
    "reviewCount": 79
  },
  {
    "name": "Kifaya",
    "slug": "kifaya",
    "description": "Specialty handcrafted Kifaya finished with signature gourmet toppings and balanced sweetness in 500g and 1 kg celebration sizes.",
    "categorySlug": "special-cakes",
    "categoryName": "Special Cakes",
    "subcategorySlug": "designer-cakes",
    "basePrice": 510,
    "weightPrices": {
      "500g": 510,
      "1 kg": 1040
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Kifaya"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.9,
    "reviewCount": 78
  },
  {
    "name": "Gulab Jamun Cake",
    "slug": "gulab-jamun-cake",
    "description": "Specialty handcrafted Gulab Jamun Cake finished with signature gourmet toppings and balanced sweetness in 500g and 1 kg celebration sizes.",
    "categorySlug": "special-cakes",
    "categoryName": "Special Cakes",
    "subcategorySlug": "designer-cakes",
    "basePrice": 675,
    "weightPrices": {
      "500g": 675,
      "1 kg": 1250
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Gulab Jamun Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Traditional Indian Mithai & Cardamom",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.9,
    "reviewCount": 78
  },
  {
    "name": "Rasagulla Cake",
    "slug": "rasagulla-cake",
    "description": "Specialty handcrafted Rasagulla Cake finished with signature gourmet toppings and balanced sweetness in 500g and 1 kg celebration sizes.",
    "categorySlug": "special-cakes",
    "categoryName": "Special Cakes",
    "subcategorySlug": "designer-cakes",
    "basePrice": 675,
    "weightPrices": {
      "500g": 675,
      "1 kg": 1250
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Rasagulla Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Traditional Indian Mithai & Cardamom",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.9,
    "reviewCount": 78
  },
  {
    "name": "Nutty Bubby",
    "slug": "nutty-bubby",
    "description": "Specialty handcrafted Nutty Bubby finished with signature gourmet toppings and balanced sweetness in 500g and 1 kg celebration sizes.",
    "categorySlug": "special-cakes",
    "categoryName": "Special Cakes",
    "subcategorySlug": "designer-cakes",
    "basePrice": 560,
    "weightPrices": {
      "500g": 560,
      "1 kg": 1020
    },
    "images": [
      "/Cakes/Nutty Bubble.webp"
    ],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Nutty Bubby"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Fresh Whipped Dairy Cream",
      "Artisanal Bakery Sponge"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 86
  },
  {
    "name": "Carrot Magic Cake",
    "slug": "carrot-magic-cake",
    "description": "Specialty handcrafted Carrot Magic Cake finished with signature gourmet toppings and balanced sweetness in 500g and 1 kg celebration sizes.",
    "categorySlug": "special-cakes",
    "categoryName": "Special Cakes",
    "subcategorySlug": "designer-cakes",
    "basePrice": 600,
    "weightPrices": {
      "500g": 600,
      "1 kg": 1100
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Carrot Magic Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Fresh Grated Carrot & Warm Spices",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.9,
    "reviewCount": 77
  },
  {
    "name": "Tender Coconut Cake",
    "slug": "tender-coconut-cake",
    "description": "Specialty handcrafted Tender Coconut Cake finished with signature gourmet toppings and balanced sweetness in 500g and 1 kg celebration sizes.",
    "categorySlug": "special-cakes",
    "categoryName": "Special Cakes",
    "subcategorySlug": "designer-cakes",
    "basePrice": 640,
    "weightPrices": {
      "500g": 640,
      "1 kg": 1180
    },
    "images": [
      "/Cakes/WhatsApp Image 2026-12-23 at 9.29.50 PM.webp"
    ],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Tender Coconut Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Tender Coconut & Shredded Coconut",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 84
  },
  {
    "name": "Raffafellow",
    "slug": "raffafellow",
    "description": "Specialty handcrafted Raffafellow finished with signature gourmet toppings and balanced sweetness in 500g and 1 kg celebration sizes.",
    "categorySlug": "special-cakes",
    "categoryName": "Special Cakes",
    "subcategorySlug": "designer-cakes",
    "basePrice": 750,
    "weightPrices": {
      "500g": 750,
      "1 kg": 1400
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Raffafellow"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Toasted Almonds",
      "Tender Coconut & Shredded Coconut",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.9,
    "reviewCount": 76
  },
  {
    "name": "Fresh Fruit Cake",
    "slug": "fresh-fruit-cake",
    "description": "Specialty handcrafted Fresh Fruit Cake finished with signature gourmet toppings and balanced sweetness in 500g and 1 kg celebration sizes.",
    "categorySlug": "special-cakes",
    "categoryName": "Special Cakes",
    "subcategorySlug": "designer-cakes",
    "basePrice": 650,
    "weightPrices": {
      "500g": 650,
      "1 kg": 1200
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Fresh Fruit Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Seasonal Fresh Fruits Compote",
      "Seasonal Fruit Compote",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.9,
    "reviewCount": 76
  },
  {
    "name": "Eclairs Cake",
    "slug": "eclairs-cake",
    "description": "Specialty handcrafted Eclairs Cake finished with signature gourmet toppings and balanced sweetness in 500g and 1 kg celebration sizes.",
    "categorySlug": "special-cakes",
    "categoryName": "Special Cakes",
    "subcategorySlug": "designer-cakes",
    "basePrice": 650,
    "weightPrices": {
      "500g": 650,
      "1 kg": 1100
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Eclairs Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.9,
    "reviewCount": 76
  },
  {
    "name": "Ferrero Rocher",
    "slug": "ferrero-rocher",
    "description": "Specialty handcrafted Ferrero Rocher finished with signature gourmet toppings and balanced sweetness in 500g and 1 kg celebration sizes.",
    "categorySlug": "special-cakes",
    "categoryName": "Special Cakes",
    "subcategorySlug": "designer-cakes",
    "basePrice": 750,
    "weightPrices": {
      "500g": 750,
      "1 kg": 1400
    },
    "images": [
      "/Cakes/WhatsApp Image 2026-12-23 at 9.22.21 PM.webp"
    ],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Ferrero Rocher"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Roasted Hazelnut Praline",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 95
  },
  {
    "name": "Raffaello Chocolate",
    "slug": "raffaello-chocolate",
    "description": "Specialty handcrafted Raffaello Chocolate finished with signature gourmet toppings and balanced sweetness in 500g and 1 kg celebration sizes.",
    "categorySlug": "special-cakes",
    "categoryName": "Special Cakes",
    "subcategorySlug": "designer-cakes",
    "basePrice": 750,
    "weightPrices": {
      "500g": 750,
      "1 kg": 1400
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Raffaello Chocolate"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Toasted Almonds",
      "Tender Coconut & Shredded Coconut",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.9,
    "reviewCount": 75
  },
  {
    "name": "Milk Belgium",
    "slug": "milk-belgium",
    "description": "Premium celebration Milk Belgium baked fresh to order with gourmet layers and decadent frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "premium-cakes",
    "categoryName": "Premium Cakes",
    "subcategorySlug": "premium-cakes",
    "basePrice": 625,
    "weightPrices": {
      "500g": 625,
      "1 kg": 1150
    },
    "images": [
      "/Cakes/WhatsApp Image 2026-12-23 at 4.25.44 PM.webp"
    ],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Milk Belgium"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Milk Couverture",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 93
  },
  {
    "name": "Lotus Biscoff",
    "slug": "lotus-biscoff",
    "description": "Premium celebration Lotus Biscoff baked fresh to order with gourmet layers and decadent frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "premium-cakes",
    "categoryName": "Premium Cakes",
    "subcategorySlug": "premium-cakes",
    "basePrice": 775,
    "weightPrices": {
      "500g": 775,
      "1 kg": 1450
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Lotus Biscoff"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Lotus Biscoff Spread & Biscuit Crunch",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Soy"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 74
  },
  {
    "name": "Peanut Butter",
    "slug": "peanut-butter",
    "description": "Premium celebration Peanut Butter baked fresh to order with gourmet layers and decadent frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "premium-cakes",
    "categoryName": "Premium Cakes",
    "subcategorySlug": "premium-cakes",
    "basePrice": 760,
    "weightPrices": {
      "500g": 760,
      "1 kg": 1420
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Peanut Butter"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Roasted Peanuts & Caramel",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Peanuts",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 74
  },
  {
    "name": "Ice-Cream Cake",
    "slug": "ice-cream-cake",
    "description": "Premium celebration Ice-Cream Cake baked fresh to order with gourmet layers and decadent frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "premium-cakes",
    "categoryName": "Premium Cakes",
    "subcategorySlug": "premium-cakes",
    "basePrice": 950,
    "weightPrices": {
      "500g": 950,
      "1 kg": 1800
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Ice-Cream Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Chilled Dessert Ice-Cream Layer",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 74
  },
  {
    "name": "Snickers Cake",
    "slug": "snickers-cake",
    "description": "Premium celebration Snickers Cake baked fresh to order with gourmet layers and decadent frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "premium-cakes",
    "categoryName": "Premium Cakes",
    "subcategorySlug": "premium-cakes",
    "basePrice": 625,
    "weightPrices": {
      "500g": 625,
      "1 kg": 1150
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Snickers Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Roasted Peanuts & Caramel",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Peanuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 73
  },
  {
    "name": "Spanish Delight",
    "slug": "spanish-delight",
    "description": "Premium celebration Spanish Delight baked fresh to order with gourmet layers and decadent frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "premium-cakes",
    "categoryName": "Premium Cakes",
    "subcategorySlug": "premium-cakes",
    "basePrice": 625,
    "weightPrices": {
      "500g": 625,
      "1 kg": 1150
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Spanish Delight"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Fresh Whipped Dairy Cream",
      "Artisanal Bakery Sponge"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 73
  },
  {
    "name": "Milky Nut Cake",
    "slug": "milky-nut-cake",
    "description": "Premium celebration Milky Nut Cake baked fresh to order with gourmet layers and decadent frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "premium-cakes",
    "categoryName": "Premium Cakes",
    "subcategorySlug": "premium-cakes",
    "basePrice": 560,
    "weightPrices": {
      "500g": 560,
      "1 kg": 1020
    },
    "images": [
      "/Cakes/12.webp"
    ],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Milky Nut Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Fresh Whipped Dairy Cream",
      "Artisanal Bakery Sponge"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 87
  },
  {
    "name": "Mexican Coffee Cake",
    "slug": "mexican-coffee-cake",
    "description": "Premium celebration Mexican Coffee Cake baked fresh to order with gourmet layers and decadent frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "premium-cakes",
    "categoryName": "Premium Cakes",
    "subcategorySlug": "premium-cakes",
    "basePrice": 625,
    "weightPrices": {
      "500g": 625,
      "1 kg": 1150
    },
    "images": [
      "/Cakes/Mexican coffee.webp"
    ],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Mexican Coffee Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Roasted Espresso Coffee",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 86
  },
  {
    "name": "French Nut",
    "slug": "french-nut",
    "description": "Premium celebration French Nut baked fresh to order with gourmet layers and decadent frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "premium-cakes",
    "categoryName": "Premium Cakes",
    "subcategorySlug": "premium-cakes",
    "basePrice": 615,
    "weightPrices": {
      "500g": 615,
      "1 kg": 1130
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "French Nut"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Fresh Whipped Dairy Cream",
      "Artisanal Bakery Sponge"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 72
  },
  {
    "name": "Pista Red Velvet",
    "slug": "pista-red-velvet",
    "description": "Premium celebration Pista Red Velvet baked fresh to order with gourmet layers and decadent frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "premium-cakes",
    "categoryName": "Premium Cakes",
    "subcategorySlug": "premium-cakes",
    "basePrice": 550,
    "weightPrices": {
      "500g": 550,
      "1 kg": 1000
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Pista Red Velvet"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Roasted Pistachios",
      "Crimson Cocoa Sponge & Cream Cheese",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 72
  },
  {
    "name": "Nutty Fantasy",
    "slug": "nutty-fantasy",
    "description": "Premium celebration Nutty Fantasy baked fresh to order with gourmet layers and decadent frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "premium-cakes",
    "categoryName": "Premium Cakes",
    "subcategorySlug": "premium-cakes",
    "basePrice": 600,
    "weightPrices": {
      "500g": 600,
      "1 kg": 1100
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Nutty Fantasy"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 71
  },
  {
    "name": "Ghee Butter Nut Crunchy",
    "slug": "ghee-butter-nut-crunchy",
    "description": "Premium celebration Ghee Butter Nut Crunchy baked fresh to order with gourmet layers and decadent frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "premium-cakes",
    "categoryName": "Premium Cakes",
    "subcategorySlug": "premium-cakes",
    "basePrice": 615,
    "weightPrices": {
      "500g": 615,
      "1 kg": 1130
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Ghee Butter Nut Crunchy"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Pure Clarified Ghee",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 71
  },
  {
    "name": "Butterscotch Crunchy",
    "slug": "butterscotch-crunchy",
    "description": "Premium celebration Butterscotch Crunchy baked fresh to order with gourmet layers and decadent frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "premium-cakes",
    "categoryName": "Premium Cakes",
    "subcategorySlug": "premium-cakes",
    "basePrice": 555,
    "weightPrices": {
      "500g": 555,
      "1 kg": 1010
    },
    "images": [
      "/Cakes/WhatsApp Image 2026-12-23 at 8.05.34 PM.webp"
    ],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Butterscotch Crunchy"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Golden Caramel & Butterscotch Praline",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 81
  },
  {
    "name": "Hammer Cake",
    "slug": "hammer-cake",
    "description": "Premium celebration Hammer Cake baked fresh to order with gourmet layers and decadent frosting in 1 kg celebration size.",
    "categorySlug": "premium-cakes",
    "categoryName": "Premium Cakes",
    "subcategorySlug": "premium-cakes",
    "basePrice": 1370,
    "weightPrices": {
      "1 kg": 1370
    },
    "images": [],
    "availableWeights": [
      "1 kg"
    ],
    "availableFlavours": [
      "Hammer Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 70
  },
  {
    "name": "Pista Nutty",
    "slug": "pista-nutty",
    "description": "Premium celebration Pista Nutty baked fresh to order with gourmet layers and decadent frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "premium-cakes",
    "categoryName": "Premium Cakes",
    "subcategorySlug": "premium-cakes",
    "basePrice": 600,
    "weightPrices": {
      "500g": 600,
      "1 kg": 1100
    },
    "images": [
      "/Cakes/WhatsApp Image 2026-12-23 at 4.25.45 PM (1).webp"
    ],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Pista Nutty"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Roasted Pistachios",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 94
  },
  {
    "name": "Choco Pista Nutty",
    "slug": "choco-pista-nutty",
    "description": "Premium celebration Choco Pista Nutty baked fresh to order with gourmet layers and decadent frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "premium-cakes",
    "categoryName": "Premium Cakes",
    "subcategorySlug": "premium-cakes",
    "basePrice": 600,
    "weightPrices": {
      "500g": 600,
      "1 kg": 1100
    },
    "images": [
      "/Cakes/6.webp"
    ],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco Pista Nutty"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Roasted Pistachios",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 93
  },
  {
    "name": "Rainbow Cake",
    "slug": "rainbow-cake",
    "description": "Premium celebration Rainbow Cake baked fresh to order with gourmet layers and decadent frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "premium-cakes",
    "categoryName": "Premium Cakes",
    "subcategorySlug": "premium-cakes",
    "basePrice": 675,
    "weightPrices": {
      "500g": 675,
      "1 kg": 1250
    },
    "images": [
      "/Cakes/9.jpg.webp"
    ],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Rainbow Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Rainbow Confetti Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 92
  },
  {
    "name": "Rich Almond Cake",
    "slug": "rich-almond-cake",
    "description": "Premium celebration Rich Almond Cake baked fresh to order with gourmet layers and decadent frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "premium-cakes",
    "categoryName": "Premium Cakes",
    "subcategorySlug": "premium-cakes",
    "basePrice": 570,
    "weightPrices": {
      "500g": 570,
      "1 kg": 1040
    },
    "images": [
      "/Cakes/WhatsApp Image 2026-12-23 at 4.25.45 PM.webp"
    ],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Rich Almond Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Toasted Almonds",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 91
  },
  {
    "name": "Chocochip",
    "slug": "chocochip",
    "description": "Premium celebration Chocochip baked fresh to order with gourmet layers and decadent frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "premium-cakes",
    "categoryName": "Premium Cakes",
    "subcategorySlug": "premium-cakes",
    "basePrice": 600,
    "weightPrices": {
      "500g": 600,
      "1 kg": 1000
    },
    "images": [
      "/Cakes/WhatsApp Image 2026-12-23 at 9.01.25 PM.webp"
    ],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Chocochip"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 90
  },
  {
    "name": "Milk Chip",
    "slug": "milk-chip",
    "description": "Premium celebration Milk Chip baked fresh to order with gourmet layers and decadent frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "premium-cakes",
    "categoryName": "Premium Cakes",
    "subcategorySlug": "premium-cakes",
    "basePrice": 600,
    "weightPrices": {
      "500g": 600,
      "1 kg": 1000
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Milk Chip"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Milk Couverture",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 68
  },
  {
    "name": "Laggera",
    "slug": "laggera",
    "description": "Premium celebration Laggera baked fresh to order with gourmet layers and decadent frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "premium-cakes",
    "categoryName": "Premium Cakes",
    "subcategorySlug": "premium-cakes",
    "basePrice": 675,
    "weightPrices": {
      "500g": 675,
      "1 kg": 1250
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Laggera"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 68
  },
  {
    "name": "Choco French Magic",
    "slug": "choco-french-magic",
    "description": "Premium celebration Choco French Magic baked fresh to order with gourmet layers and decadent frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "premium-cakes",
    "categoryName": "Premium Cakes",
    "subcategorySlug": "premium-cakes",
    "basePrice": 675,
    "weightPrices": {
      "500g": 675,
      "1 kg": 1250
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco French Magic"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 68
  },
  {
    "name": "Caramel Honey",
    "slug": "caramel-honey",
    "description": "Premium celebration Caramel Honey baked fresh to order with gourmet layers and decadent frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "premium-cakes",
    "categoryName": "Premium Cakes",
    "subcategorySlug": "premium-cakes",
    "basePrice": 570,
    "weightPrices": {
      "500g": 570,
      "1 kg": 1040
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Caramel Honey"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Golden Caramel & Butterscotch Praline",
      "Pure Golden Honey",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 67
  },
  {
    "name": "Choco Velvet",
    "slug": "choco-velvet",
    "description": "Indulgent Choco Velvet crafted with rich cocoa sponge and smooth chocolate ganache in 500g and 1 kg celebration sizes.",
    "categorySlug": "chocolate-cakes",
    "categoryName": "Chocolate Cakes",
    "subcategorySlug": "chocolate-cakes",
    "basePrice": 625,
    "weightPrices": {
      "500g": 625,
      "1 kg": 1150
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco Velvet"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Crimson Cocoa Sponge & Cream Cheese",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 67
  },
  {
    "name": "Choco Strawberry",
    "slug": "choco-strawberry",
    "description": "Indulgent Choco Strawberry crafted with rich cocoa sponge and smooth chocolate ganache in 500g and 1 kg celebration sizes.",
    "categorySlug": "chocolate-cakes",
    "categoryName": "Chocolate Cakes",
    "subcategorySlug": "chocolate-cakes",
    "basePrice": 500,
    "weightPrices": {
      "500g": 500,
      "1 kg": 900
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco Strawberry"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Strawberry Compote",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 67
  },
  {
    "name": "Choco Orange",
    "slug": "choco-orange",
    "description": "Indulgent Choco Orange crafted with rich cocoa sponge and smooth chocolate ganache in 500g and 1 kg celebration sizes.",
    "categorySlug": "chocolate-cakes",
    "categoryName": "Chocolate Cakes",
    "subcategorySlug": "chocolate-cakes",
    "basePrice": 545,
    "weightPrices": {
      "500g": 545,
      "1 kg": 990
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco Orange"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Orange Compote",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 66
  },
  {
    "name": "Choco Cashew",
    "slug": "choco-cashew",
    "description": "Indulgent Choco Cashew crafted with rich cocoa sponge and smooth chocolate ganache in 500g and 1 kg celebration sizes.",
    "categorySlug": "chocolate-cakes",
    "categoryName": "Chocolate Cakes",
    "subcategorySlug": "chocolate-cakes",
    "basePrice": 560,
    "weightPrices": {
      "500g": 560,
      "1 kg": 1020
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco Cashew"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Roasted Cashews",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 66
  },
  {
    "name": "Choco Forest",
    "slug": "choco-forest",
    "description": "Indulgent Choco Forest crafted with rich cocoa sponge and smooth chocolate ganache in 500g and 1 kg celebration sizes.",
    "categorySlug": "chocolate-cakes",
    "categoryName": "Chocolate Cakes",
    "subcategorySlug": "chocolate-cakes",
    "basePrice": 545,
    "weightPrices": {
      "500g": 545,
      "1 kg": 990
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco Forest"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 66
  },
  {
    "name": "Choco Delight",
    "slug": "choco-delight",
    "description": "Indulgent Choco Delight crafted with rich cocoa sponge and smooth chocolate ganache in 500g and 1 kg celebration sizes.",
    "categorySlug": "chocolate-cakes",
    "categoryName": "Chocolate Cakes",
    "subcategorySlug": "chocolate-cakes",
    "basePrice": 435,
    "weightPrices": {
      "500g": 435,
      "1 kg": 770
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco Delight"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 65
  },
  {
    "name": "Choco Walnut",
    "slug": "choco-walnut",
    "description": "Indulgent Choco Walnut crafted with rich cocoa sponge and smooth chocolate ganache in 500g and 1 kg celebration sizes.",
    "categorySlug": "chocolate-cakes",
    "categoryName": "Chocolate Cakes",
    "subcategorySlug": "chocolate-cakes",
    "basePrice": 550,
    "weightPrices": {
      "500g": 550,
      "1 kg": 1000
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco Walnut"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "California Walnuts",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 65
  },
  {
    "name": "Choco Almond",
    "slug": "choco-almond",
    "description": "Indulgent Choco Almond crafted with rich cocoa sponge and smooth chocolate ganache in 500g and 1 kg celebration sizes.",
    "categorySlug": "chocolate-cakes",
    "categoryName": "Chocolate Cakes",
    "subcategorySlug": "chocolate-cakes",
    "basePrice": 525,
    "weightPrices": {
      "500g": 525,
      "1 kg": 950
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco Almond"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Toasted Almonds",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 65
  },
  {
    "name": "Choco Oreo",
    "slug": "choco-oreo",
    "description": "Indulgent Choco Oreo crafted with rich cocoa sponge and smooth chocolate ganache in 500g and 1 kg celebration sizes.",
    "categorySlug": "chocolate-cakes",
    "categoryName": "Chocolate Cakes",
    "subcategorySlug": "chocolate-cakes",
    "basePrice": 515,
    "weightPrices": {
      "500g": 515,
      "1 kg": 930
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco Oreo"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 64
  },
  {
    "name": "Choco Dragon Truffle",
    "slug": "choco-dragon-truffle",
    "description": "Indulgent Choco Dragon Truffle crafted with rich cocoa sponge and smooth chocolate ganache in 500g and 1 kg celebration sizes.",
    "categorySlug": "chocolate-cakes",
    "categoryName": "Chocolate Cakes",
    "subcategorySlug": "chocolate-cakes",
    "basePrice": 515,
    "weightPrices": {
      "500g": 515,
      "1 kg": 930
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco Dragon Truffle"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 64
  },
  {
    "name": "Swiss Chocolate",
    "slug": "swiss-chocolate",
    "description": "Indulgent Swiss Chocolate crafted with rich cocoa sponge and smooth chocolate ganache in 500g and 1 kg celebration sizes.",
    "categorySlug": "chocolate-cakes",
    "categoryName": "Chocolate Cakes",
    "subcategorySlug": "chocolate-cakes",
    "basePrice": 500,
    "weightPrices": {
      "500g": 500,
      "1 kg": 900
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Swiss Chocolate"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 64
  },
  {
    "name": "Magic Chocolate",
    "slug": "magic-chocolate",
    "description": "Indulgent Magic Chocolate crafted with rich cocoa sponge and smooth chocolate ganache in 500g and 1 kg celebration sizes.",
    "categorySlug": "chocolate-cakes",
    "categoryName": "Chocolate Cakes",
    "subcategorySlug": "chocolate-cakes",
    "basePrice": 570,
    "weightPrices": {
      "500g": 570,
      "1 kg": 1040
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Magic Chocolate"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 63
  },
  {
    "name": "Galaxy Chocolate",
    "slug": "galaxy-chocolate",
    "description": "Indulgent Galaxy Chocolate crafted with rich cocoa sponge and smooth chocolate ganache in 500g and 1 kg celebration sizes.",
    "categorySlug": "chocolate-cakes",
    "categoryName": "Chocolate Cakes",
    "subcategorySlug": "chocolate-cakes",
    "basePrice": 625,
    "weightPrices": {
      "500g": 625,
      "1 kg": 1150
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Galaxy Chocolate"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 63
  },
  {
    "name": "Chocolate Truffle",
    "slug": "chocolate-truffle",
    "description": "Indulgent Chocolate Truffle crafted with rich cocoa sponge and smooth chocolate ganache in 500g and 1 kg celebration sizes.",
    "categorySlug": "chocolate-cakes",
    "categoryName": "Chocolate Cakes",
    "subcategorySlug": "chocolate-cakes",
    "basePrice": 515,
    "weightPrices": {
      "500g": 515,
      "1 kg": 930
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Chocolate Truffle"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 63
  },
  {
    "name": "Chocolate Dutch Truffle",
    "slug": "chocolate-dutch-truffle",
    "description": "Indulgent Chocolate Dutch Truffle crafted with rich cocoa sponge and smooth chocolate ganache in 500g and 1 kg celebration sizes.",
    "categorySlug": "chocolate-cakes",
    "categoryName": "Chocolate Cakes",
    "subcategorySlug": "chocolate-cakes",
    "basePrice": 565,
    "weightPrices": {
      "500g": 565,
      "1 kg": 1030
    },
    "images": [
      "/Cakes/10.jpg.webp"
    ],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Chocolate Dutch Truffle"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 86
  },
  {
    "name": "Choco Malai",
    "slug": "choco-malai",
    "description": "Indulgent Choco Malai crafted with rich cocoa sponge and smooth chocolate ganache in 500g and 1 kg celebration sizes.",
    "categorySlug": "chocolate-cakes",
    "categoryName": "Chocolate Cakes",
    "subcategorySlug": "chocolate-cakes",
    "basePrice": 650,
    "weightPrices": {
      "500g": 650,
      "1 kg": 1200
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco Malai"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 62
  },
  {
    "name": "Milk Chocolate Truffle",
    "slug": "milk-chocolate-truffle",
    "description": "Indulgent Milk Chocolate Truffle crafted with rich cocoa sponge and smooth chocolate ganache in 500g and 1 kg celebration sizes.",
    "categorySlug": "chocolate-cakes",
    "categoryName": "Chocolate Cakes",
    "subcategorySlug": "chocolate-cakes",
    "basePrice": 570,
    "weightPrices": {
      "500g": 570,
      "1 kg": 1040
    },
    "images": [
      "/Cakes/WhatsApp Image 2026-12-23 at 9.12.19 PM.webp"
    ],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Milk Chocolate Truffle"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 84
  },
  {
    "name": "Mango",
    "slug": "mango",
    "description": "Light, refreshing Mango fruit-flavoured fresh cream cake layered over soft vanilla sponge in 500g and 1 kg celebration sizes.",
    "categorySlug": "fruit-cakes",
    "categoryName": "Fruit Flavoured",
    "subcategorySlug": "fruit-cakes",
    "basePrice": 460,
    "weightPrices": {
      "500g": 460,
      "1 kg": 820
    },
    "images": [
      "/Cakes/Mango.webp"
    ],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Mango Cream"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Mango Compote",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 83
  },
  {
    "name": "Pineapple",
    "slug": "pineapple",
    "description": "Light, refreshing Pineapple fruit-flavoured fresh cream cake layered over soft vanilla sponge in 500g and 1 kg celebration sizes.",
    "categorySlug": "fruit-cakes",
    "categoryName": "Fruit Flavoured",
    "subcategorySlug": "fruit-cakes",
    "basePrice": 460,
    "weightPrices": {
      "500g": 460,
      "1 kg": 820
    },
    "images": [
      "/Cakes/WhatsApp Image 2026-12-23 at 9.18.19 PM.webp"
    ],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Pineapple Cream"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Pineapple Compote",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 82
  },
  {
    "name": "Kiwi",
    "slug": "kiwi",
    "description": "Light, refreshing Kiwi fruit-flavoured fresh cream cake layered over soft vanilla sponge in 500g and 1 kg celebration sizes.",
    "categorySlug": "fruit-cakes",
    "categoryName": "Fruit Flavoured",
    "subcategorySlug": "fruit-cakes",
    "basePrice": 460,
    "weightPrices": {
      "500g": 460,
      "1 kg": 820
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Kiwi Cream"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Kiwi Compote",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 61
  },
  {
    "name": "Green Apple",
    "slug": "green-apple",
    "description": "Light, refreshing Green Apple fruit-flavoured fresh cream cake layered over soft vanilla sponge in 500g and 1 kg celebration sizes.",
    "categorySlug": "fruit-cakes",
    "categoryName": "Fruit Flavoured",
    "subcategorySlug": "fruit-cakes",
    "basePrice": 460,
    "weightPrices": {
      "500g": 460,
      "1 kg": 820
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Green Apple Cream"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Green Apple Compote",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 60
  },
  {
    "name": "Litchi",
    "slug": "litchi",
    "description": "Light, refreshing Litchi fruit-flavoured fresh cream cake layered over soft vanilla sponge in 500g and 1 kg celebration sizes.",
    "categorySlug": "fruit-cakes",
    "categoryName": "Fruit Flavoured",
    "subcategorySlug": "fruit-cakes",
    "basePrice": 460,
    "weightPrices": {
      "500g": 460,
      "1 kg": 820
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Litchi Cream"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Litchi Compote",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 60
  },
  {
    "name": "Blue Berry",
    "slug": "blue-berry",
    "description": "Light, refreshing Blue Berry fruit-flavoured fresh cream cake layered over soft vanilla sponge in 500g and 1 kg celebration sizes.",
    "categorySlug": "fruit-cakes",
    "categoryName": "Fruit Flavoured",
    "subcategorySlug": "fruit-cakes",
    "basePrice": 460,
    "weightPrices": {
      "500g": 460,
      "1 kg": 820
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Blue Berry Cream"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Blueberry Compote",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 60
  },
  {
    "name": "Passion Fruit",
    "slug": "passion-fruit",
    "description": "Light, refreshing Passion Fruit fruit-flavoured fresh cream cake layered over soft vanilla sponge in 500g and 1 kg celebration sizes.",
    "categorySlug": "fruit-cakes",
    "categoryName": "Fruit Flavoured",
    "subcategorySlug": "fruit-cakes",
    "basePrice": 460,
    "weightPrices": {
      "500g": 460,
      "1 kg": 820
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Passion Fruit Cream"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Passion Fruit Compote",
      "Seasonal Fruit Compote",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 59
  },
  {
    "name": "Orange",
    "slug": "orange",
    "description": "Light, refreshing Orange fruit-flavoured fresh cream cake layered over soft vanilla sponge in 500g and 1 kg celebration sizes.",
    "categorySlug": "fruit-cakes",
    "categoryName": "Fruit Flavoured",
    "subcategorySlug": "fruit-cakes",
    "basePrice": 460,
    "weightPrices": {
      "500g": 460,
      "1 kg": 820
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Orange Cream"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Orange Compote",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 59
  },
  {
    "name": "Strawberry",
    "slug": "strawberry",
    "description": "Light, refreshing Strawberry fruit-flavoured fresh cream cake layered over soft vanilla sponge in 500g and 1 kg celebration sizes.",
    "categorySlug": "fruit-cakes",
    "categoryName": "Fruit Flavoured",
    "subcategorySlug": "fruit-cakes",
    "basePrice": 460,
    "weightPrices": {
      "500g": 460,
      "1 kg": 820
    },
    "images": [
      "/Cakes/11.jpg.webp"
    ],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Strawberry Cream"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Strawberry Compote",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 90
  },
  {
    "name": "Black Berry",
    "slug": "black-berry",
    "description": "Light, refreshing Black Berry fruit-flavoured fresh cream cake layered over soft vanilla sponge in 500g and 1 kg celebration sizes.",
    "categorySlug": "fruit-cakes",
    "categoryName": "Fruit Flavoured",
    "subcategorySlug": "fruit-cakes",
    "basePrice": 460,
    "weightPrices": {
      "500g": 460,
      "1 kg": 820
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Black Berry Cream"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Blackberry Compote",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 58
  },
  {
    "name": "Black Forest",
    "slug": "black-forest",
    "description": "Classic bakery-fresh Black Forest layered with airy whipped dairy cream and delicate sponge in 500g and 1 kg celebration sizes.",
    "categorySlug": "fresh-cream",
    "categoryName": "Fresh Cream",
    "subcategorySlug": "black-forest-cakes",
    "basePrice": 370,
    "weightPrices": {
      "500g": 370,
      "1 kg": 640
    },
    "images": [
      "/Cakes/black forest.webp"
    ],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Black Forest"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Dark Chocolate Shavings",
      "Red Cherries",
      "Rich Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 88
  },
  {
    "name": "White Forest",
    "slug": "white-forest",
    "description": "Classic bakery-fresh White Forest layered with airy whipped dairy cream and delicate sponge in 500g and 1 kg celebration sizes.",
    "categorySlug": "fresh-cream",
    "categoryName": "Fresh Cream",
    "subcategorySlug": "black-forest-cakes",
    "basePrice": 385,
    "weightPrices": {
      "500g": 385,
      "1 kg": 670
    },
    "images": [
      "/Cakes/White Forest.webp"
    ],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "White Forest"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "White Chocolate Shavings",
      "Sweet Cherries",
      "Vanilla Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 87
  },
  {
    "name": "Butter Scotch",
    "slug": "butter-scotch",
    "description": "Classic bakery-fresh Butter Scotch layered with airy whipped dairy cream and delicate sponge in 500g and 1 kg celebration sizes.",
    "categorySlug": "fresh-cream",
    "categoryName": "Fresh Cream",
    "subcategorySlug": "fresh-cream",
    "basePrice": 405,
    "weightPrices": {
      "500g": 405,
      "1 kg": 710
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Butter Scotch"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Golden Caramel & Butterscotch Praline",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 57
  },
  {
    "name": "Royal Butter Scotch",
    "slug": "royal-butter-scotch",
    "description": "Classic bakery-fresh Royal Butter Scotch layered with airy whipped dairy cream and delicate sponge in 500g and 1 kg celebration sizes.",
    "categorySlug": "fresh-cream",
    "categoryName": "Fresh Cream",
    "subcategorySlug": "fresh-cream",
    "basePrice": 435,
    "weightPrices": {
      "500g": 435,
      "1 kg": 770
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Royal Butter Scotch"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Golden Caramel & Butterscotch Praline",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 57
  },
  {
    "name": "Choco Butter Scotch",
    "slug": "choco-butter-scotch",
    "description": "Classic bakery-fresh Choco Butter Scotch layered with airy whipped dairy cream and delicate sponge in 500g and 1 kg celebration sizes.",
    "categorySlug": "fresh-cream",
    "categoryName": "Fresh Cream",
    "subcategorySlug": "fresh-cream",
    "basePrice": 450,
    "weightPrices": {
      "500g": 450,
      "1 kg": 800
    },
    "images": [
      "/Cakes/WhatsApp Image 2026-12-23 at 8.57.43 PM.webp"
    ],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco Butter Scotch"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Golden Caramel & Butterscotch Praline",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 84
  },
  {
    "name": "Red Velvet",
    "slug": "red-velvet",
    "description": "Classic bakery-fresh Red Velvet layered with airy whipped dairy cream and delicate sponge in 500g and 1 kg celebration sizes.",
    "categorySlug": "fresh-cream",
    "categoryName": "Fresh Cream",
    "subcategorySlug": "red-velvet-cakes",
    "basePrice": 560,
    "weightPrices": {
      "500g": 560,
      "1 kg": 1040
    },
    "images": [
      "/Cakes/Red Velvet.webp"
    ],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Red Velvet"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Crimson Cocoa Sponge & Cream Cheese",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 83
  },
  {
    "name": "Choco Red Velvet",
    "slug": "choco-red-velvet",
    "description": "Classic bakery-fresh Choco Red Velvet layered with airy whipped dairy cream and delicate sponge in 500g and 1 kg celebration sizes.",
    "categorySlug": "fresh-cream",
    "categoryName": "Fresh Cream",
    "subcategorySlug": "red-velvet-cakes",
    "basePrice": 600,
    "weightPrices": {
      "500g": 600,
      "1 kg": 1100
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco Red Velvet"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Crimson Cocoa Sponge & Cream Cheese",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 56
  },
  {
    "name": "German Black Forest",
    "slug": "german-black-forest",
    "description": "Classic bakery-fresh German Black Forest layered with airy whipped dairy cream and delicate sponge in 500g and 1 kg celebration sizes.",
    "categorySlug": "fresh-cream",
    "categoryName": "Fresh Cream",
    "subcategorySlug": "black-forest-cakes",
    "basePrice": 435,
    "weightPrices": {
      "500g": 435,
      "1 kg": 770
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "German Black Forest"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Dark Chocolate Shavings",
      "Red Cherries",
      "Rich Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 56
  },
  {
    "name": "Honey Almond",
    "slug": "honey-almond",
    "description": "Classic bakery-fresh Honey Almond layered with airy whipped dairy cream and delicate sponge in 500g and 1 kg celebration sizes.",
    "categorySlug": "fresh-cream",
    "categoryName": "Fresh Cream",
    "subcategorySlug": "fresh-cream",
    "basePrice": 425,
    "weightPrices": {
      "500g": 425,
      "1 kg": 750
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Honey Almond"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Toasted Almonds",
      "Pure Golden Honey",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 55
  },
  {
    "name": "Classic Vanilla",
    "slug": "classic-vanilla",
    "description": "Classic bakery-fresh Classic Vanilla layered with airy whipped dairy cream and delicate sponge in 500g and 1 kg celebration sizes.",
    "categorySlug": "fresh-cream",
    "categoryName": "Fresh Cream",
    "subcategorySlug": "vanilla-cakes",
    "basePrice": 405,
    "weightPrices": {
      "500g": 405,
      "1 kg": 710
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Classic Vanilla"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Fresh Whipped Dairy Cream",
      "Artisanal Bakery Sponge"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 55
  },
  {
    "name": "White Truffle",
    "slug": "white-truffle",
    "description": "Classic bakery-fresh White Truffle layered with airy whipped dairy cream and delicate sponge in 500g and 1 kg celebration sizes.",
    "categorySlug": "fresh-cream",
    "categoryName": "Fresh Cream",
    "subcategorySlug": "fresh-cream",
    "basePrice": 475,
    "weightPrices": {
      "500g": 475,
      "1 kg": 850
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "White Truffle"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "White Chocolate Couverture",
      "Whipped Ganache",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 55
  },
  {
    "name": "Choco Pistachio Kunafa",
    "slug": "choco-pistachio-kunafa",
    "description": "Chef-curated new creation: Choco Pistachio Kunafa, blending gourmet textures and rich cream layers in 500g and 1 kg celebration sizes.",
    "categorySlug": "new-cakes",
    "categoryName": "New Cakes",
    "subcategorySlug": "new-cakes",
    "basePrice": 775,
    "weightPrices": {
      "500g": 775,
      "1 kg": 1450
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco Pistachio Kunafa"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Roasted Pistachios",
      "Crispy Kataifi Kunafa & Pistachio Cream",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 54
  },
  {
    "name": "Choco Crunchy",
    "slug": "choco-crunchy",
    "description": "Chef-curated new creation: Choco Crunchy, blending gourmet textures and rich cream layers in 500g and 1 kg celebration sizes.",
    "categorySlug": "new-cakes",
    "categoryName": "New Cakes",
    "subcategorySlug": "new-cakes",
    "basePrice": 625,
    "weightPrices": {
      "500g": 625,
      "1 kg": 1150
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco Crunchy"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 54
  },
  {
    "name": "Choco Rocks",
    "slug": "choco-rocks",
    "description": "Chef-curated new creation: Choco Rocks, blending gourmet textures and rich cream layers in 500g and 1 kg celebration sizes.",
    "categorySlug": "new-cakes",
    "categoryName": "New Cakes",
    "subcategorySlug": "new-cakes",
    "basePrice": 775,
    "weightPrices": {
      "500g": 775,
      "1 kg": 1450
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco Rocks"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 54
  },
  {
    "name": "Italian French",
    "slug": "italian-french",
    "description": "Chef-curated new creation: Italian French, blending gourmet textures and rich cream layers in 500g and 1 kg celebration sizes.",
    "categorySlug": "new-cakes",
    "categoryName": "New Cakes",
    "subcategorySlug": "new-cakes",
    "basePrice": 625,
    "weightPrices": {
      "500g": 625,
      "1 kg": 1150
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Italian French"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Fresh Whipped Dairy Cream",
      "Artisanal Bakery Sponge"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 53
  },
  {
    "name": "Caramel Toffee",
    "slug": "caramel-toffee",
    "description": "Chef-curated new creation: Caramel Toffee, blending gourmet textures and rich cream layers in 500g and 1 kg celebration sizes.",
    "categorySlug": "new-cakes",
    "categoryName": "New Cakes",
    "subcategorySlug": "new-cakes",
    "basePrice": 575,
    "weightPrices": {
      "500g": 575,
      "1 kg": 1050
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Caramel Toffee"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Golden Caramel & Butterscotch Praline",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 53
  },
  {
    "name": "Italian Fudge",
    "slug": "italian-fudge",
    "description": "Chef-curated new creation: Italian Fudge, blending gourmet textures and rich cream layers in 500g and 1 kg celebration sizes.",
    "categorySlug": "new-cakes",
    "categoryName": "New Cakes",
    "subcategorySlug": "new-cakes",
    "basePrice": 625,
    "weightPrices": {
      "500g": 625,
      "1 kg": 1150
    },
    "images": [
      "/Cakes/Italian fudge.webp"
    ],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Italian Fudge"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 87
  },
  {
    "name": "Hazelnut",
    "slug": "hazelnut",
    "description": "Chef-curated new creation: Hazelnut, blending gourmet textures and rich cream layers in 500g and 1 kg celebration sizes.",
    "categorySlug": "new-cakes",
    "categoryName": "New Cakes",
    "subcategorySlug": "new-cakes",
    "basePrice": 675,
    "weightPrices": {
      "500g": 675,
      "1 kg": 1250
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Hazelnut"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Roasted Hazelnut Praline",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 52
  },
  {
    "name": "Mexican Coffee",
    "slug": "mexican-coffee",
    "description": "Chef-curated new creation: Mexican Coffee, blending gourmet textures and rich cream layers in 500g and 1 kg celebration sizes.",
    "categorySlug": "new-cakes",
    "categoryName": "New Cakes",
    "subcategorySlug": "new-cakes",
    "basePrice": 625,
    "weightPrices": {
      "500g": 625,
      "1 kg": 1150
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Mexican Coffee"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Roasted Espresso Coffee",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 52
  },
  {
    "name": "Arabian Delight",
    "slug": "arabian-delight",
    "description": "Chef-curated new creation: Arabian Delight, blending gourmet textures and rich cream layers in 500g and 1 kg celebration sizes.",
    "categorySlug": "new-cakes",
    "categoryName": "New Cakes",
    "subcategorySlug": "new-cakes",
    "basePrice": 675,
    "weightPrices": {
      "500g": 675,
      "1 kg": 1250
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Arabian Delight"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Fresh Whipped Dairy Cream",
      "Artisanal Bakery Sponge"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 52
  },
  {
    "name": "Payasam Cake",
    "slug": "payasam-cake",
    "description": "Chef-curated new creation: Payasam Cake, blending gourmet textures and rich cream layers in 500g and 1 kg celebration sizes.",
    "categorySlug": "new-cakes",
    "categoryName": "New Cakes",
    "subcategorySlug": "new-cakes",
    "basePrice": 600,
    "weightPrices": {
      "500g": 600,
      "1 kg": 1100
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Payasam Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Traditional Indian Mithai & Cardamom",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 51
  },
  {
    "name": "Ghee Choco Nut",
    "slug": "ghee-choco-nut",
    "description": "Chef-curated new creation: Ghee Choco Nut, blending gourmet textures and rich cream layers in 500g and 1 kg celebration sizes.",
    "categorySlug": "new-cakes",
    "categoryName": "New Cakes",
    "subcategorySlug": "new-cakes",
    "basePrice": 650,
    "weightPrices": {
      "500g": 650,
      "1 kg": 1200
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Ghee Choco Nut"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Pure Clarified Ghee",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 51
  },
  {
    "name": "Choco Caramel Feuilletine",
    "slug": "choco-caramel-feuilletine",
    "description": "Chef-curated new creation: Choco Caramel Feuilletine, blending gourmet textures and rich cream layers in 500g and 1 kg celebration sizes.",
    "categorySlug": "new-cakes",
    "categoryName": "New Cakes",
    "subcategorySlug": "new-cakes",
    "basePrice": 660,
    "weightPrices": {
      "500g": 660,
      "1 kg": 1200
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco Caramel Feuilletine"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Golden Caramel & Butterscotch Praline",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 51
  },
  {
    "name": "Choco Nutella Oreo",
    "slug": "choco-nutella-oreo",
    "description": "Chef-curated new creation: Choco Nutella Oreo, blending gourmet textures and rich cream layers in 500g and 1 kg celebration sizes.",
    "categorySlug": "new-cakes",
    "categoryName": "New Cakes",
    "subcategorySlug": "new-cakes",
    "basePrice": 660,
    "weightPrices": {
      "500g": 660,
      "1 kg": 1150
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco Nutella Oreo"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Roasted Hazelnut Praline",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 50
  },
  {
    "name": "Honey Nut",
    "slug": "honey-nut",
    "description": "Chef-curated new creation: Honey Nut, blending gourmet textures and rich cream layers in 500g and 1 kg celebration sizes.",
    "categorySlug": "new-cakes",
    "categoryName": "New Cakes",
    "subcategorySlug": "new-cakes",
    "basePrice": 600,
    "weightPrices": {
      "500g": 600,
      "1 kg": 1150
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Honey Nut"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Pure Golden Honey",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 50
  },
  {
    "name": "Choco Fudge",
    "slug": "choco-fudge",
    "description": "Chef-curated new creation: Choco Fudge, blending gourmet textures and rich cream layers in 500g and 1 kg celebration sizes.",
    "categorySlug": "new-cakes",
    "categoryName": "New Cakes",
    "subcategorySlug": "new-cakes",
    "basePrice": 650,
    "weightPrices": {
      "500g": 650,
      "1 kg": 1200
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco Fudge"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 50
  },
  {
    "name": "Mango Cheese Cake",
    "slug": "mango-cheese-cake",
    "description": "Velvety French-style Mango Cheese Cake set on a crisp butter biscuit base with smooth cream cheese richness (1 kg celebration size).",
    "categorySlug": "cheesecakes",
    "categoryName": "French Cheesecake",
    "subcategorySlug": "cheesecakes",
    "basePrice": 1700,
    "weightPrices": {
      "1 kg": 1700
    },
    "images": [],
    "availableWeights": [
      "1 kg"
    ],
    "availableFlavours": [
      "Mango Cheese Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Whipped Cream Cheese & Butter Biscuit Crust",
      "Mango Compote",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 49
  },
  {
    "name": "Strawberry Cheese Cake",
    "slug": "strawberry-cheese-cake",
    "description": "Velvety French-style Strawberry Cheese Cake set on a crisp butter biscuit base with smooth cream cheese richness (1 kg celebration size).",
    "categorySlug": "cheesecakes",
    "categoryName": "French Cheesecake",
    "subcategorySlug": "cheesecakes",
    "basePrice": 1700,
    "weightPrices": {
      "1 kg": 1700
    },
    "images": [],
    "availableWeights": [
      "1 kg"
    ],
    "availableFlavours": [
      "Strawberry Cheese Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Whipped Cream Cheese & Butter Biscuit Crust",
      "Strawberry Compote",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 49
  },
  {
    "name": "Blueberry Cheesecake",
    "slug": "blueberry-cheesecake",
    "description": "Velvety French-style Blueberry Cheesecake set on a crisp butter biscuit base with smooth cream cheese richness (1 kg celebration size).",
    "categorySlug": "cheesecakes",
    "categoryName": "French Cheesecake",
    "subcategorySlug": "cheesecakes",
    "basePrice": 1700,
    "weightPrices": {
      "1 kg": 1700
    },
    "images": [],
    "availableWeights": [
      "1 kg"
    ],
    "availableFlavours": [
      "Blueberry Cheesecake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Whipped Cream Cheese & Butter Biscuit Crust",
      "Blueberry Compote",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 49
  },
  {
    "name": "Chocolate Cheese Cake",
    "slug": "chocolate-cheese-cake",
    "description": "Velvety French-style Chocolate Cheese Cake set on a crisp butter biscuit base with smooth cream cheese richness (1 kg celebration size).",
    "categorySlug": "cheesecakes",
    "categoryName": "French Cheesecake",
    "subcategorySlug": "cheesecakes",
    "basePrice": 1700,
    "weightPrices": {
      "1 kg": 1700
    },
    "images": [],
    "availableWeights": [
      "1 kg"
    ],
    "availableFlavours": [
      "Chocolate Cheese Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Whipped Cream Cheese & Butter Biscuit Crust",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 48
  },
  {
    "name": "Pineapple Cheese Cake",
    "slug": "pineapple-cheese-cake",
    "description": "Velvety French-style Pineapple Cheese Cake set on a crisp butter biscuit base with smooth cream cheese richness (1 kg celebration size).",
    "categorySlug": "cheesecakes",
    "categoryName": "French Cheesecake",
    "subcategorySlug": "cheesecakes",
    "basePrice": 1700,
    "weightPrices": {
      "1 kg": 1700
    },
    "images": [],
    "availableWeights": [
      "1 kg"
    ],
    "availableFlavours": [
      "Pineapple Cheese Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Whipped Cream Cheese & Butter Biscuit Crust",
      "Pineapple Compote",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 48
  },
  {
    "name": "Oreo Cheese Cake",
    "slug": "oreo-cheese-cake",
    "description": "Velvety French-style Oreo Cheese Cake set on a crisp butter biscuit base with smooth cream cheese richness (1 kg celebration size).",
    "categorySlug": "cheesecakes",
    "categoryName": "French Cheesecake",
    "subcategorySlug": "cheesecakes",
    "basePrice": 1700,
    "weightPrices": {
      "1 kg": 1700
    },
    "images": [],
    "availableWeights": [
      "1 kg"
    ],
    "availableFlavours": [
      "Oreo Cheese Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Whipped Cream Cheese & Butter Biscuit Crust",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 48
  },
  {
    "name": "Velvet Cheese Cake",
    "slug": "velvet-cheese-cake",
    "description": "Velvety French-style Velvet Cheese Cake set on a crisp butter biscuit base with smooth cream cheese richness (1 kg celebration size).",
    "categorySlug": "cheesecakes",
    "categoryName": "French Cheesecake",
    "subcategorySlug": "cheesecakes",
    "basePrice": 1800,
    "weightPrices": {
      "1 kg": 1800
    },
    "images": [],
    "availableWeights": [
      "1 kg"
    ],
    "availableFlavours": [
      "Velvet Cheese Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Crimson Cocoa Sponge & Cream Cheese",
      "Whipped Cream Cheese & Butter Biscuit Crust",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 47
  },
  {
    "name": "Dubai Viral Cheese",
    "slug": "dubai-viral-cheese",
    "description": "Velvety French-style Dubai Viral Cheese set on a crisp butter biscuit base with smooth cream cheese richness (1 kg celebration size).",
    "categorySlug": "cheesecakes",
    "categoryName": "French Cheesecake",
    "subcategorySlug": "cheesecakes",
    "basePrice": 2500,
    "weightPrices": {
      "1 kg": 2500
    },
    "images": [],
    "availableWeights": [
      "1 kg"
    ],
    "availableFlavours": [
      "Dubai Viral Cheese"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": true,
    "ingredients": [
      "Whipped Cream Cheese & Butter Biscuit Crust",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 47
  },
  {
    "name": "Plum Cake",
    "slug": "plum-cake",
    "description": "Rich, slow-baked Plum Cake studded with steeped dried fruits, nuts, and aromatic spices, available in 1 Piece, 400g, 800g, and 1 kg celebration sizes.",
    "categorySlug": "plum-cakes",
    "categoryName": "Plum Cakes",
    "subcategorySlug": "plum-cakes",
    "basePrice": 200,
    "weightPrices": {
      "400g": 200,
      "800g": 400,
      "1 kg": 500,
      "1 Piece": 25
    },
    "images": [
      "/Cakes/Plum cake/Plum cake.webp"
    ],
    "availableWeights": [
      "400g",
      "800g",
      "1 kg",
      "1 Piece"
    ],
    "availableFlavours": [
      "Plum Cake"
    ],
    "egglessAvailable": false,
    "eggOptionAvailable": true,
    "ingredients": [
      "Candied Citrus Peel, Soaked Raisins & Warm Spices"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts",
      "Egg"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 84
  },
  {
    "name": "Rich Plum",
    "slug": "rich-plum",
    "description": "Rich, slow-baked Rich Plum studded with steeped dried fruits, nuts, and aromatic spices, available in 1 Piece, 400g, 800g, and 1 kg celebration sizes.",
    "categorySlug": "plum-cakes",
    "categoryName": "Plum Cakes",
    "subcategorySlug": "plum-cakes",
    "basePrice": 360,
    "weightPrices": {
      "400g": 360,
      "800g": 720,
      "1 kg": 900,
      "1 Piece": 45
    },
    "images": [
      "/Cakes/Plum cake/Rich Plum.webp"
    ],
    "availableWeights": [
      "400g",
      "800g",
      "1 kg",
      "1 Piece"
    ],
    "availableFlavours": [
      "Rich Plum"
    ],
    "egglessAvailable": false,
    "eggOptionAvailable": true,
    "ingredients": [
      "Candied Citrus Peel, Soaked Raisins & Warm Spices"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts",
      "Egg"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 83
  },
  {
    "name": "Exotic Plum",
    "slug": "exotic-plum",
    "description": "Rich, slow-baked Exotic Plum studded with steeped dried fruits, nuts, and aromatic spices, available in 1 Piece, 400g, 800g, and 1 kg celebration sizes.",
    "categorySlug": "plum-cakes",
    "categoryName": "Plum Cakes",
    "subcategorySlug": "plum-cakes",
    "basePrice": 400,
    "weightPrices": {
      "400g": 400,
      "800g": 800,
      "1 kg": 1000,
      "1 Piece": 50
    },
    "images": [
      "/Cakes/Plum cake/Exotic plum cake.webp"
    ],
    "availableWeights": [
      "400g",
      "800g",
      "1 kg",
      "1 Piece"
    ],
    "availableFlavours": [
      "Exotic Plum"
    ],
    "egglessAvailable": false,
    "eggOptionAvailable": true,
    "ingredients": [
      "Candied Citrus Peel, Soaked Raisins & Warm Spices"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts",
      "Egg"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 82
  },
  {
    "name": "Plum Jealousy",
    "slug": "plum-jealousy",
    "description": "Rich, slow-baked Plum Jealousy studded with steeped dried fruits, nuts, and aromatic spices, available in 1 Piece, 400g, 800g, and 1 kg celebration sizes.",
    "categorySlug": "plum-cakes",
    "categoryName": "Plum Cakes",
    "subcategorySlug": "plum-cakes",
    "basePrice": 440,
    "weightPrices": {
      "400g": 440,
      "800g": 880,
      "1 kg": 1100,
      "1 Piece": 55
    },
    "images": [
      "/Cakes/Plum cake/Jealousy.webp"
    ],
    "availableWeights": [
      "400g",
      "800g",
      "1 kg",
      "1 Piece"
    ],
    "availableFlavours": [
      "Plum Jealousy"
    ],
    "egglessAvailable": false,
    "eggOptionAvailable": true,
    "ingredients": [
      "Candied Citrus Peel, Soaked Raisins & Warm Spices"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts",
      "Egg"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 81
  },
  {
    "name": "Dates & Carrot",
    "slug": "dates-carrot",
    "description": "Rich, slow-baked Dates & Carrot studded with steeped dried fruits, nuts, and aromatic spices, available in 1 Piece, 400g, 800g, and 1 kg celebration sizes.",
    "categorySlug": "plum-cakes",
    "categoryName": "Plum Cakes",
    "subcategorySlug": "plum-cakes",
    "basePrice": 225,
    "weightPrices": {
      "400g": 225,
      "800g": 450,
      "1 kg": 560,
      "1 Piece": 28
    },
    "images": [
      "/Cakes/Plum cake/Carrot & Dates.webp"
    ],
    "availableWeights": [
      "400g",
      "800g",
      "1 kg",
      "1 Piece"
    ],
    "availableFlavours": [
      "Dates & Carrot"
    ],
    "egglessAvailable": false,
    "eggOptionAvailable": true,
    "ingredients": [
      "Arabian Dates",
      "Fresh Grated Carrot & Warm Spices"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Egg"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 95
  },
  {
    "name": "Rum Cake",
    "slug": "rum-cake",
    "description": "Rich, slow-baked Rum Cake studded with steeped dried fruits, nuts, and aromatic spices, available in 1 Piece, 400g, 800g, and 1 kg celebration sizes.",
    "categorySlug": "plum-cakes",
    "categoryName": "Plum Cakes",
    "subcategorySlug": "plum-cakes",
    "basePrice": 240,
    "weightPrices": {
      "400g": 240,
      "800g": 480,
      "1 kg": 600,
      "1 Piece": 30
    },
    "images": [
      "/Cakes/Plum cake/Rum.webp"
    ],
    "availableWeights": [
      "400g",
      "800g",
      "1 kg",
      "1 Piece"
    ],
    "availableFlavours": [
      "Rum Cake"
    ],
    "egglessAvailable": false,
    "eggOptionAvailable": true,
    "ingredients": [
      "Candied Citrus Peel, Soaked Raisins & Warm Spices"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts",
      "Egg"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 94
  },
  {
    "name": "Rum & Raisins",
    "slug": "rum-raisins",
    "description": "Rich, slow-baked Rum & Raisins studded with steeped dried fruits, nuts, and aromatic spices, available in 1 Piece, 400g, 800g, and 1 kg celebration sizes.",
    "categorySlug": "plum-cakes",
    "categoryName": "Plum Cakes",
    "subcategorySlug": "plum-cakes",
    "basePrice": 280,
    "weightPrices": {
      "400g": 280,
      "800g": 560,
      "1 kg": 700,
      "1 Piece": 35
    },
    "images": [
      "/Cakes/Plum cake/Rum & Raisins.webp"
    ],
    "availableWeights": [
      "400g",
      "800g",
      "1 kg",
      "1 Piece"
    ],
    "availableFlavours": [
      "Rum & Raisins"
    ],
    "egglessAvailable": false,
    "eggOptionAvailable": true,
    "ingredients": [
      "Candied Citrus Peel, Soaked Raisins & Warm Spices"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts",
      "Egg"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 93
  },
  {
    "name": "Banana Cake",
    "slug": "banana-cake",
    "description": "Rich, slow-baked Banana Cake studded with steeped dried fruits, nuts, and aromatic spices, available in 1 Piece, 400g, 800g, and 1 kg celebration sizes.",
    "categorySlug": "plum-cakes",
    "categoryName": "Plum Cakes",
    "subcategorySlug": "plum-cakes",
    "basePrice": 240,
    "weightPrices": {
      "400g": 240,
      "800g": 480,
      "1 kg": 600,
      "1 Piece": 30
    },
    "images": [
      "/Cakes/Plum cake/banana.webp"
    ],
    "availableWeights": [
      "400g",
      "800g",
      "1 kg",
      "1 Piece"
    ],
    "availableFlavours": [
      "Banana Cake"
    ],
    "egglessAvailable": false,
    "eggOptionAvailable": true,
    "ingredients": [
      "Ripe Banana Compote"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Egg"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 92
  },
  {
    "name": "Pineapple Cake",
    "slug": "pineapple-cake",
    "description": "Rich, slow-baked Pineapple Cake studded with steeped dried fruits, nuts, and aromatic spices, available in 1 Piece, 400g, 800g, and 1 kg celebration sizes.",
    "categorySlug": "plum-cakes",
    "categoryName": "Plum Cakes",
    "subcategorySlug": "plum-cakes",
    "basePrice": 240,
    "weightPrices": {
      "400g": 240,
      "800g": 480,
      "1 kg": 600,
      "1 Piece": 30
    },
    "images": [
      "/Cakes/Plum cake/Pineapple plum.webp"
    ],
    "availableWeights": [
      "400g",
      "800g",
      "1 kg",
      "1 Piece"
    ],
    "availableFlavours": [
      "Pineapple Cake"
    ],
    "egglessAvailable": false,
    "eggOptionAvailable": true,
    "ingredients": [
      "Pineapple Compote"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Egg"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": true,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.95,
    "reviewCount": 91
  },
  {
    "name": "White Forest",
    "slug": "eggless-white-forest",
    "description": "100% pure vegetarian Eggless White Forest baked fresh with soft sponge and creamy frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "eggless-cakes",
    "categoryName": "Eggless Cakes",
    "subcategorySlug": "eggless-cakes",
    "basePrice": 435,
    "weightPrices": {
      "500g": 435,
      "1 kg": 770
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "White Forest"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": false,
    "ingredients": [
      "White Chocolate Shavings",
      "Sweet Cherries",
      "Vanilla Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 44
  },
  {
    "name": "Black Forest",
    "slug": "eggless-black-forest",
    "description": "100% pure vegetarian Eggless Black Forest baked fresh with soft sponge and creamy frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "eggless-cakes",
    "categoryName": "Eggless Cakes",
    "subcategorySlug": "eggless-cakes",
    "basePrice": 420,
    "weightPrices": {
      "500g": 420,
      "1 kg": 740
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Black Forest"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": false,
    "ingredients": [
      "Dark Chocolate Shavings",
      "Red Cherries",
      "Rich Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 43
  },
  {
    "name": "Butterscotch",
    "slug": "eggless-butterscotch",
    "description": "100% pure vegetarian Eggless Butterscotch baked fresh with soft sponge and creamy frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "eggless-cakes",
    "categoryName": "Eggless Cakes",
    "subcategorySlug": "eggless-cakes",
    "basePrice": 455,
    "weightPrices": {
      "500g": 455,
      "1 kg": 810
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Butterscotch"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": false,
    "ingredients": [
      "Golden Caramel & Butterscotch Praline",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 43
  },
  {
    "name": "Royal Butter Scotch",
    "slug": "eggless-royal-butter-scotch",
    "description": "100% pure vegetarian Eggless Royal Butter Scotch baked fresh with soft sponge and creamy frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "eggless-cakes",
    "categoryName": "Eggless Cakes",
    "subcategorySlug": "eggless-cakes",
    "basePrice": 485,
    "weightPrices": {
      "500g": 485,
      "1 kg": 870
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Royal Butter Scotch"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": false,
    "ingredients": [
      "Golden Caramel & Butterscotch Praline",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 43
  },
  {
    "name": "Chocolate Truffle",
    "slug": "eggless-chocolate-truffle",
    "description": "100% pure vegetarian Eggless Chocolate Truffle baked fresh with soft sponge and creamy frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "eggless-cakes",
    "categoryName": "Eggless Cakes",
    "subcategorySlug": "eggless-cakes",
    "basePrice": 565,
    "weightPrices": {
      "500g": 565,
      "1 kg": 1030
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Chocolate Truffle"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": false,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 42
  },
  {
    "name": "Fruit Flavour Cake",
    "slug": "eggless-fruit-flavour-cake",
    "description": "100% pure vegetarian Eggless Fruit Flavour Cake baked fresh with soft sponge and creamy frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "eggless-cakes",
    "categoryName": "Eggless Cakes",
    "subcategorySlug": "eggless-cakes",
    "basePrice": 510,
    "weightPrices": {
      "500g": 510,
      "1 kg": 920
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Fruit Flavour Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": false,
    "ingredients": [
      "Seasonal Fruit Compote",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 42
  },
  {
    "name": "Rich Chocolate",
    "slug": "eggless-rich-chocolate",
    "description": "100% pure vegetarian Eggless Rich Chocolate baked fresh with soft sponge and creamy frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "eggless-cakes",
    "categoryName": "Eggless Cakes",
    "subcategorySlug": "eggless-cakes",
    "basePrice": 675,
    "weightPrices": {
      "500g": 675,
      "1 kg": 1250
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Rich Chocolate"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": false,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 42
  },
  {
    "name": "Milky Nut Cake",
    "slug": "eggless-milky-nut-cake",
    "description": "100% pure vegetarian Eggless Milky Nut Cake baked fresh with soft sponge and creamy frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "eggless-cakes",
    "categoryName": "Eggless Cakes",
    "subcategorySlug": "eggless-cakes",
    "basePrice": 625,
    "weightPrices": {
      "500g": 625,
      "1 kg": 1150
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Milky Nut Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": false,
    "ingredients": [
      "Fresh Whipped Dairy Cream",
      "Artisanal Bakery Sponge"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 41
  },
  {
    "name": "Mexican Coffee",
    "slug": "eggless-mexican-coffee",
    "description": "100% pure vegetarian Eggless Mexican Coffee baked fresh with soft sponge and creamy frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "eggless-cakes",
    "categoryName": "Eggless Cakes",
    "subcategorySlug": "eggless-cakes",
    "basePrice": 675,
    "weightPrices": {
      "500g": 675,
      "1 kg": 1250
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Mexican Coffee"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": false,
    "ingredients": [
      "Roasted Espresso Coffee",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 41
  },
  {
    "name": "Spanish Delight",
    "slug": "eggless-spanish-delight",
    "description": "100% pure vegetarian Eggless Spanish Delight baked fresh with soft sponge and creamy frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "eggless-cakes",
    "categoryName": "Eggless Cakes",
    "subcategorySlug": "eggless-cakes",
    "basePrice": 675,
    "weightPrices": {
      "500g": 675,
      "1 kg": 1250
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Spanish Delight"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": false,
    "ingredients": [
      "Fresh Whipped Dairy Cream",
      "Artisanal Bakery Sponge"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 41
  },
  {
    "name": "Tender Coconut Cake",
    "slug": "eggless-tender-coconut-cake",
    "description": "100% pure vegetarian Eggless Tender Coconut Cake baked fresh with soft sponge and creamy frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "eggless-cakes",
    "categoryName": "Eggless Cakes",
    "subcategorySlug": "eggless-cakes",
    "basePrice": 675,
    "weightPrices": {
      "500g": 675,
      "1 kg": 1250
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Tender Coconut Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": false,
    "ingredients": [
      "Tender Coconut & Shredded Coconut",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 40
  },
  {
    "name": "Milk Belgium",
    "slug": "eggless-milk-belgium",
    "description": "100% pure vegetarian Eggless Milk Belgium baked fresh with soft sponge and creamy frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "eggless-cakes",
    "categoryName": "Eggless Cakes",
    "subcategorySlug": "eggless-cakes",
    "basePrice": 675,
    "weightPrices": {
      "500g": 675,
      "1 kg": 1250
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Milk Belgium"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": false,
    "ingredients": [
      "Belgian Milk Couverture",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 40
  },
  {
    "name": "Chocolate Dutch Truffle",
    "slug": "eggless-chocolate-dutch-truffle",
    "description": "100% pure vegetarian Eggless Chocolate Dutch Truffle baked fresh with soft sponge and creamy frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "eggless-cakes",
    "categoryName": "Eggless Cakes",
    "subcategorySlug": "eggless-cakes",
    "basePrice": 615,
    "weightPrices": {
      "500g": 615,
      "1 kg": 1130
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Chocolate Dutch Truffle"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": false,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 40
  },
  {
    "name": "Choco Almond",
    "slug": "eggless-choco-almond",
    "description": "100% pure vegetarian Eggless Choco Almond baked fresh with soft sponge and creamy frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "eggless-cakes",
    "categoryName": "Eggless Cakes",
    "subcategorySlug": "eggless-cakes",
    "basePrice": 600,
    "weightPrices": {
      "500g": 600,
      "1 kg": 1100
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco Almond"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": false,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Toasted Almonds",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 39
  },
  {
    "name": "Magic Chocolate",
    "slug": "eggless-magic-chocolate",
    "description": "100% pure vegetarian Eggless Magic Chocolate baked fresh with soft sponge and creamy frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "eggless-cakes",
    "categoryName": "Eggless Cakes",
    "subcategorySlug": "eggless-cakes",
    "basePrice": 600,
    "weightPrices": {
      "500g": 600,
      "1 kg": 1100
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Magic Chocolate"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": false,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 39
  },
  {
    "name": "Choco Dragon Truffle",
    "slug": "eggless-choco-dragon-truffle",
    "description": "100% pure vegetarian Eggless Choco Dragon Truffle baked fresh with soft sponge and creamy frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "eggless-cakes",
    "categoryName": "Eggless Cakes",
    "subcategorySlug": "eggless-cakes",
    "basePrice": 675,
    "weightPrices": {
      "500g": 675,
      "1 kg": 1250
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco Dragon Truffle"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": false,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 39
  },
  {
    "name": "Choco Crunchy",
    "slug": "eggless-choco-crunchy",
    "description": "100% pure vegetarian Eggless Choco Crunchy baked fresh with soft sponge and creamy frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "eggless-cakes",
    "categoryName": "Eggless Cakes",
    "subcategorySlug": "eggless-cakes",
    "basePrice": 675,
    "weightPrices": {
      "500g": 675,
      "1 kg": 1250
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Choco Crunchy"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": false,
    "ingredients": [
      "Belgian Chocolate Ganache & Cocoa Sponge",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 38
  },
  {
    "name": "Classic Vanilla",
    "slug": "eggless-classic-vanilla",
    "description": "100% pure vegetarian Eggless Classic Vanilla baked fresh with soft sponge and creamy frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "eggless-cakes",
    "categoryName": "Eggless Cakes",
    "subcategorySlug": "eggless-cakes",
    "basePrice": 455,
    "weightPrices": {
      "500g": 455,
      "1 kg": 810
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Classic Vanilla"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": false,
    "ingredients": [
      "Fresh Whipped Dairy Cream",
      "Artisanal Bakery Sponge"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 38
  },
  {
    "name": "Payasam Cake",
    "slug": "eggless-payasam-cake",
    "description": "100% pure vegetarian Eggless Payasam Cake baked fresh with soft sponge and creamy frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "eggless-cakes",
    "categoryName": "Eggless Cakes",
    "subcategorySlug": "eggless-cakes",
    "basePrice": 600,
    "weightPrices": {
      "500g": 600,
      "1 kg": 1100
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Payasam Cake"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": false,
    "ingredients": [
      "Traditional Indian Mithai & Cardamom",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": false,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 38
  },
  {
    "name": "Rich Almond",
    "slug": "eggless-rich-almond",
    "description": "100% pure vegetarian Eggless Rich Almond baked fresh with soft sponge and creamy frosting in 500g and 1 kg celebration sizes.",
    "categorySlug": "eggless-cakes",
    "categoryName": "Eggless Cakes",
    "subcategorySlug": "eggless-cakes",
    "basePrice": 620,
    "weightPrices": {
      "500g": 620,
      "1 kg": 1140
    },
    "images": [],
    "availableWeights": [
      "500g",
      "1 kg"
    ],
    "availableFlavours": [
      "Rich Almond"
    ],
    "egglessAvailable": true,
    "eggOptionAvailable": false,
    "ingredients": [
      "Toasted Almonds",
      "Fresh Dairy Cream"
    ],
    "allergens": [
      "Dairy",
      "Gluten",
      "Tree Nuts"
    ],
    "preparationTimeHours": 3,
    "isBestSeller": false,
    "isFeatured": true,
    "isActive": true,
    "itemType": "cake",
    "averageRating": 4.8,
    "reviewCount": 37
  }
];

export const EXCEL_SEED_PRODUCTS: ExcelSeedItem[] = RAW_EXCEL_SEED_PRODUCTS.map((item) =>
  normalizeProductEggless(item)
);
