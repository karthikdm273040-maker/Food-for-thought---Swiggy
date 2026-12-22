export type TabId = 'home' | 'campus' | 'prebook' | 'rescue' | 'vending' | 'orders';

export type VerticalId = 'food' | 'instamart' | 'dineout' | 'scenes';

export type UserRole = 'student' | 'ambassador';

export type CampusDropPoint =
  | 'Academic Block, Great Lakes'
  | 'Hostel Block A, Great Lakes'
  | 'Hostel Block B, Great Lakes'
  | 'Management Library, Great Lakes'
  | 'Dining & Sports Quad, Great Lakes';

export type DietType = 'veg' | 'non-veg';

export type FoodCategory =
  | 'Biryani'
  | 'South Indian'
  | 'Pizza'
  | 'Burgers'
  | 'Coastal & Seafood'
  | 'North Indian'
  | 'Chinese'
  | 'Bowls'
  | 'Desserts & Bakery';

export interface WeeklyRatingPoint {
  week: string;
  foodRating: number;
  dineoutRating: number;
  combinedRating: number;
}

export interface RestaurantQualityTracker {
  currentWeeklyRating: number | null;
  mostRecentHistoricalRating: number;
  foodQualityScore: number;
  dineoutExperienceScore: number;
  isHistoricalFallback: boolean;
  contextNote: string;
  trend: WeeklyRatingPoint[];
}

export interface Restaurant {
  id: string;
  name: string;
  locality: 'Mahabalipuram' | 'Manamai' | 'ECR Corridor';
  distanceKm: number;
  cuisine: string;
  primaryCategory: FoodCategory;
  rating: number;
  deliveryEta: string;
  priceForTwo: number;
  image: string;
  offerText?: string;
  isGourmet?: boolean;
  isPrebookPartner: boolean;
  qualityTracker: RestaurantQualityTracker;
}

export interface RestaurantMenuItem {
  id: string;
  restaurantId: string;
  restaurantName: string;
  name: string;
  category: FoodCategory;
  diet: DietType;
  price: number;
  rating: number;
  deliveryEta: string;
  image: string;
  description: string;
  isBestseller?: boolean;
}

export interface InstamartProduct {
  id: string;
  name: string;
  category:
    | 'Beverages'
    | 'Desserts & Ice Cream'
    | 'Snacks & Chips'
    | 'Dairy & Bakery'
    | 'Dorm Essentials';
  unit: string;
  price: number;
  image: string;
  diet?: DietType;
  tags: string[];
}

export interface MealPairingRecommendation {
  product: InstamartProduct;
  reason: string;
  matchedCategory: FoodCategory;
}

export interface RescueMeal {
  id: string;
  title: string;
  restaurantId: string;
  restaurant: string;
  locality: string;
  deliveryEta: string;
  diet: DietType;
  category: FoodCategory;
  originalPrice: number;
  rescuePrice: number;
  portionsLeft: number;
  reservationDeadline: string;
  image: string;
  description: string;
}

export interface PrebookMealWindow {
  id: string;
  label: string;
  mealType: 'Lunch' | 'Snacks' | 'Dinner';
  status: 'active' | 'opening-soon';
  orderWindowStart: string;
  orderWindowEnd: string;
  deliverySlot: string;
  anticipatedTiming?: string;
}

export interface PrebookDish {
  id: string;
  restaurantId: string;
  restaurantName: string;
  windowIds: string[];
  name: string;
  category: FoodCategory;
  diet: DietType;
  regularPrice: number;
  prebookPrice: number;
  image: string;
  description: string;
}

export interface PrebookOrderItem {
  dishId: string;
  dishName: string;
  restaurantName: string;
  unitPrice: number;
  regularPrice: number;
  quantity: number;
}

export interface PrebookOrderRecord {
  id: string;
  items: PrebookOrderItem[];
  windowLabel: string;
  deliverySlot: string;
  dropPoint: CampusDropPoint;
  subtotal: number;
  discountSaved: number;
  deliveryFee: number;
  totalPaid: number;
  paymentMethod: string;
  createdAt: string;
}

export interface CartFoodItem {
  id: string;
  name: string;
  restaurant: string;
  category: FoodCategory;
  diet: DietType;
  unitPrice: number;
  originalPrice?: number;
  quantity: number;
  isRescue: boolean;
  deliveryEta: string;
  image: string;
}

export type OrderTrackingStatus =
  | 'Order confirmed'
  | 'Preparing your order'
  | 'Delivery partner assigned'
  | 'On the way'
  | 'Delivered';

export interface DeliveryPartnerInfo {
  name: string;
  phone: string;
  rating: number;
  vehicle: string;
  avatar: string;
}

export interface FoodOrderRecord {
  id: string;
  foodItems: CartFoodItem[];
  instamartItems: { product: InstamartProduct; quantity: number }[];
  foodSubtotal: number;
  instamartSubtotal: number;
  deliveryFee: number;
  totalAmount: number;
  paymentMethod: string;
  trackingStatus: OrderTrackingStatus;
  instamartStatus?: 'Packing at Darkstore' | 'Separate Rider Assigned' | 'Delivered';
  foodEta: string;
  instamartEta?: string;
  dropPoint: CampusDropPoint;
  partner: DeliveryPartnerInfo;
  instructions?: string;
  createdAt: string;
}

export interface VendingMachine {
  id: string;
  name: string;
  location: string;
  walkMinutes: number;
  status: 'Online' | 'Offline';
  slotsAvailable: number;
}

export interface VendingItem {
  id: string;
  machineId: string;
  name: string;
  category: 'Snacks' | 'Beverages' | 'Essentials';
  price: number;
  stock: number;
  unit: string;
  diet?: DietType;
  image: string;
  description: string;
}

export interface VendingOrderRecord {
  id: string;
  machineName: string;
  itemsSummary: string;
  itemCount: number;
  totalAmount: number;
  dispenseCode: string;
  createdAt: string;
}

export interface FoodBuddyPost {
  id: string;
  studentName: string;
  cohort: string;
  mealPreference: string;
  preferredTime: string;
  campusLocation: string;
  introMessage: string;
  diet: DietType;
  connectionStatus: 'none' | 'pending' | 'accepted';
}

export interface PrivacyRequestRecord {
  id: string;
  type: 'Access' | 'Correction' | 'Erasure';
  status: 'Submitted (Simulated)';
  createdAt: string;
}

export interface AmbassadorProfile {
  name: string;
  cohort: string;
  referralCode: string;
  registrationsCount: number;
  referralsCount: number;
  activeCampusPeers: number;
  campaignsJoined: number;
  rescueMealsPromoted: number;
  pointsEarned: number;
  tier: string;
  rewards: { title: string; status: 'Unlocked' | 'In Progress'; progress: string }[];
  campaigns: { id: string; title: string; dates: string; participation: string }[];
}
