import { INITIAL_FOOD_BUDDIES } from '../data/foodBuddies';
import { INITIAL_RESCUE_MEALS } from '../data/foodRescue';
import { INSTAMART_CATALOG } from '../data/instamart';
import { INITIAL_PREBOOK_WINDOWS, PREBOOK_DISHES } from '../data/prebooking';
import { RESTAURANT_MENU_ITEMS, RESTAURANTS } from '../data/restaurants';
import { INITIAL_VENDING_ITEMS, VENDING_MACHINES } from '../data/vending';

/**
 * Hybrid Data Provider Layer:
 * Abstracts restaurant, Instamart, and campus catalogue retrieval so live MCP
 * adapters can be plugged in when available without rewriting UI components.
 */
export const campusDataProvider = {
  getRestaurants: () => RESTAURANTS,
  getMenuItems: () => RESTAURANT_MENU_ITEMS,
  getInstamartProducts: () => INSTAMART_CATALOG,
  getRescueMeals: () => INITIAL_RESCUE_MEALS,
  getPrebookWindows: () => INITIAL_PREBOOK_WINDOWS,
  getPrebookDishes: () => PREBOOK_DISHES,
  getVendingMachines: () => VENDING_MACHINES,
  getVendingItems: () => INITIAL_VENDING_ITEMS,
  getFoodBuddies: () => INITIAL_FOOD_BUDDIES,
};
