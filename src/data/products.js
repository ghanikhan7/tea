import { productFront, productGallery } from '@/utils/brandAssets';

/**
 * Verified T TONIC product catalogue based strictly on official 100g pouch details.
 * MRP remains null/configurable until official retail pricing is supplied.
 */
export const PRODUCTS = [
  {
    id: 't-tonic-chai-masala-100g',
    slug: 't-tonic-chai-masala',
    name: 'T Tonic Chai Masala',
    shortName: 'Chai Masala',
    category: 'Chai Masala',
    packSize: '100g',
    price: null, // MRP blank on pack; set numeric INR value when pricing is confirmed
    inStock: true,
    origin: 'Somajiguda, Hyderabad, India',
    manufacturer: 'Archana Foods',
    heritage: 'Three-Generation Family Recipe',
    shelfLife: '12 Months from the date of Mfg.',
    summary:
      'Crafted by Archana Foods in Somajiguda, Hyderabad from a cherished three-generation family recipe, T Tonic Chai Masala blends six natural spices with no caffeine added, no artificial flavours, and no added preservatives.',
    verifiedHighlights: [
      '6 natural spices: Ginger, Cardamom, Cinnamon, Cloves, Black Pepper & Black Cardamom',
      'No caffeine added · No artificial flavours · No added preservatives',
      '100g pack · 12 months shelf life from date of manufacturing',
      'Women-owned business · Made in India · FSSAI licensed',
    ],
    ingredients: [
      'Ginger',
      'Cardamom',
      'Cinnamon',
      'Cloves',
      'Black Pepper',
      'Black Cardamom',
    ],
    keyBenefits: [
      'Helps in relieving stress',
      'Helps in increasing metabolism',
      'Natural ingredients',
      'Helps in refreshing mood',
      'Boosts energy',
    ],
    howToUse: [
      'Add 1 spoon with 100 to 150 ml hot boiling water & tea',
      'Blend to taste with milk',
      'Can also be used with salad',
    ],
    storage: [
      'Store in a cool & dry place',
      'Keep away from moisture',
    ],
    nutritionalInfo: [
      { label: 'Energy', value: '343.43 kcal' },
      { label: 'Fat', value: '5.19 g' },
      { label: 'Carbohydrates', value: '70.88 g' },
      { label: 'Protein', value: '10.8 g' },
      { label: 'Sugar', value: '< 0.5 g' },
    ],
    certifications: [
      'FSSAI Licensed',
      'No Caffeine Added',
      'No Artificial Flavours',
      'No Added Preservatives',
      '100% Vegetarian',
      'Women Owned Business',
      'Made in India',
    ],
    image: productFront,
    gallery: productGallery,
  },
];

export function getProductBySlug(slug) {
  return PRODUCTS.find((product) => product.slug === slug) || null;
}

export function searchProducts(query = '') {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return PRODUCTS;
  }

  return PRODUCTS.filter((product) =>
    [
      product.name,
      product.category,
      product.packSize,
      product.origin,
      product.summary,
      ...(product.ingredients || []),
    ]
      .filter(Boolean)
      .some((field) => field.toLowerCase().includes(normalized))
  );
}
