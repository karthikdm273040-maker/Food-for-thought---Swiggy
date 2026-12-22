import type {
  CartFoodItem,
  FoodCategory,
  InstamartProduct,
  MealPairingRecommendation,
} from '../types/campus';

interface PairingRule {
  productId: string;
  reason: string;
}

const CATEGORY_PAIRING_RULES: Record<FoodCategory, PairingRule[]> = {
  Biryani: [
    { productId: 'im-raita', reason: 'Cooling mint raita balances spiced dum biryani.' },
    { productId: 'im-brownie', reason: 'Rich chocolate brownie for a sweet post-biryani finish.' },
    { productId: 'im-icecream', reason: 'Creamy vanilla scoop pairs well with warm spices.' },
    { productId: 'im-cola', reason: 'Chilled fizz to refresh your palate.' },
  ],
  Pizza: [
    { productId: 'im-garlicbread', reason: 'Cheesy garlic breadsticks to share alongside pizza.' },
    { productId: 'im-cola', reason: 'Ice-cold cola complements wood-fired crust.' },
    { productId: 'im-brownie', reason: 'Warm fudge brownie completes your pizza night.' },
  ],
  Burgers: [
    { productId: 'im-fries', reason: 'Crispy salted fries are the classic burger sidekick.' },
    { productId: 'im-cola', reason: 'Chilled soft drink to pair with smoky burger flavours.' },
    { productId: 'im-icecream', reason: 'Cool vanilla tub for dessert after a savoury burger.' },
  ],
  'South Indian': [
    { productId: 'im-coffee', reason: 'Authentic Madras filter coffee rounds out a tiffin meal.' },
    { productId: 'im-icecream', reason: 'Sweet vanilla scoop after crisp masala dosa.' },
  ],
  'Coastal & Seafood': [
    { productId: 'im-cola', reason: 'Chilled fizz cuts through coastal masala spices.' },
    { productId: 'im-icecream', reason: 'Cool vanilla dessert after a spicy seafood meal.' },
    { productId: 'im-raita', reason: 'Cooling yogurt raita on the side.' },
  ],
  'North Indian': [
    { productId: 'im-raita', reason: 'Mint boondi raita pairs naturally with rich curries.' },
    { productId: 'im-brownie', reason: 'Sweet chocolate treat to finish your meal.' },
    { productId: 'im-cola', reason: 'Refreshing cold beverage.' },
  ],
  Chinese: [
    { productId: 'im-cola', reason: 'Chilled soda complements spicy schezwan flavours.' },
    { productId: 'im-icecream', reason: 'Cool vanilla scoop after wok-tossed noodles.' },
  ],
  Bowls: [
    { productId: 'im-cola', reason: 'Refreshing drink to go with your bowl.' },
    { productId: 'im-brownie', reason: 'Bite-sized chocolate dessert to complete your meal.' },
  ],
  'Desserts & Bakery': [
    { productId: 'im-coffee', reason: 'Chilled filter coffee pairs naturally with bakes.' },
    { productId: 'im-icecream', reason: 'Pair warm bakery treats with a scoop of vanilla.' },
  ],
};

/**
 * Generates contextual Instamart pairing recommendations from the active Food cart
 * using predefined category pairing rules.
 */
export function getMealPairings(
  foodItems: CartFoodItem[],
  catalog: InstamartProduct[],
  dismissedIds: string[] = []
): MealPairingRecommendation[] {
  if (foodItems.length === 0) return [];

  const catalogById = new Map(catalog.map((p) => [p.id, p]));
  const seenProducts = new Set<string>(dismissedIds);
  const results: MealPairingRecommendation[] = [];

  for (const item of foodItems) {
    const rules = CATEGORY_PAIRING_RULES[item.category] ?? [];
    for (const rule of rules) {
      if (seenProducts.has(rule.productId)) continue;
      const product = catalogById.get(rule.productId);
      if (!product) continue;

      seenProducts.add(rule.productId);
      results.push({
        product,
        reason: rule.reason,
        matchedCategory: item.category,
      });

      if (results.length >= 4) return results;
    }
  }

  return results;
}
