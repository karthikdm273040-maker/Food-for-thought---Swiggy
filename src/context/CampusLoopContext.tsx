import React, { createContext, useContext, useEffect, useState } from 'react';
import { campusDataProvider } from '../services/dataProvider';
import type {
  CampusDropPoint,
  CartFoodItem,
  FoodBuddyPost,
  FoodOrderRecord,
  InstamartProduct,
  OrderTrackingStatus,
  PrebookMealWindow,
  PrebookOrderItem,
  PrebookOrderRecord,
  PrivacyRequestRecord,
  RescueMeal,
  Restaurant,
  RestaurantMenuItem,
  TabId,
  VendingItem,
  VendingOrderRecord,
  VerticalId,
} from '../types/campus';

const STORAGE_KEY = 'swiggy-campus-glim-v3';

const TRACKING_STEPS: OrderTrackingStatus[] = [
  'Order confirmed',
  'Preparing your order',
  'Delivery partner assigned',
  'On the way',
  'Delivered',
];

const DEMO_PARTNERS = [
  {
    name: 'Suresh Kumar',
    phone: '+91 98401 23456',
    rating: 4.8,
    vehicle: 'TN 19 AB 4821 • Honda Activa',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
  },
  {
    name: 'Vignesh R.',
    phone: '+91 98402 67890',
    rating: 4.9,
    vehicle: 'TN 19 CD 7390 • TVS Jupiter',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
  },
];

interface PersistedState {
  dropPoint: CampusDropPoint;
  isCampusAccessExpired: boolean;
  foodOrders: FoodOrderRecord[];
  prebookOrders: PrebookOrderRecord[];
  vendingOrders: VendingOrderRecord[];
  consentOrdering: boolean;
  consentSocialBuddy: boolean;
  consentCampusOffers: boolean;
  privacyRequests: PrivacyRequestRecord[];
}

function loadPersisted(): Partial<PersistedState> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<PersistedState>;
  } catch {
    return {};
  }
}

interface CampusLoopContextValue {
  activeVertical: VerticalId;
  setActiveVertical: (v: VerticalId) => void;
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  canGoBack: boolean;
  goBack: () => void;
  dropPoint: CampusDropPoint;
  setDropPoint: (point: CampusDropPoint) => void;

  // Student Zone validity
  isCampusAccessExpired: boolean;
  setIsCampusAccessExpired: (expired: boolean) => void;

  // Overlays
  activeRestaurant: Restaurant | null;
  setActiveRestaurant: (rest: Restaurant | null) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  trackingOrderId: string | null;
  setTrackingOrderId: (id: string | null) => void;

  // Unified Food + Instamart Cart
  foodCart: CartFoodItem[];
  addMenuItemToCart: (item: RestaurantMenuItem) => void;
  addRescueMealToCart: (meal: RescueMeal) => void;
  updateFoodCartQty: (id: string, qty: number) => void;
  clearFoodCart: () => void;

  instamartCart: Record<string, number>;
  dismissedPairingIds: string[];
  addInstamartPairing: (productId: string) => void;
  updateInstamartQty: (productId: string, qty: number) => void;
  dismissInstamartPairing: (productId: string) => void;

  // Food + Instamart Unified Orders & Tracking
  foodOrders: FoodOrderRecord[];
  placeFoodOrder: (paymentMethod: string, instructions?: string) => FoodOrderRecord | null;
  advanceOrderTracking: (orderId: string) => void;

  // Campus Food Rescue
  rescueMeals: RescueMeal[];

  // Multi-item Campus Pre-booking
  prebookWindows: PrebookMealWindow[];
  prebookCart: Record<string, number>;
  setPrebookItemQty: (dishId: string, qty: number) => void;
  removePrebookItem: (dishId: string) => void;
  prebookOrders: PrebookOrderRecord[];
  placePrebookCartOrder: (paymentMethod: string) => PrebookOrderRecord | null;

  // Find a Food Buddy
  foodBuddies: FoodBuddyPost[];
  connectFoodBuddy: (id: string) => void;

  // Smart Vending
  vendingItems: VendingItem[];
  vendingOrders: VendingOrderRecord[];
  simulateVendingPurchase: (
    machineName: string,
    cart: Record<string, number>,
    totalAmount: number
  ) => VendingOrderRecord;

  // DPDP Privacy & Consent
  consentOrdering: boolean;
  setConsentOrdering: (val: boolean) => void;
  consentSocialBuddy: boolean;
  setConsentSocialBuddy: (val: boolean) => void;
  consentCampusOffers: boolean;
  setConsentCampusOffers: (val: boolean) => void;
  withdrawAllOptionalConsent: () => void;
  privacyRequests: PrivacyRequestRecord[];
  submitPrivacyRequest: (type: PrivacyRequestRecord['type']) => void;
}

const CampusLoopContext = createContext<CampusLoopContextValue | null>(null);

function makeId(prefix: string): string {
  return `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
}

function nowLabel(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function CampusLoopProvider({ children }: { children: React.ReactNode }) {
  const initial = loadPersisted();

  const [activeVertical, setActiveVerticalState] = useState<VerticalId>('food');
  const [activeTab, setActiveTabState] = useState<TabId>('home');
  const [navHistory, setNavHistory] = useState<{ tab: TabId; vertical: VerticalId }[]>([]);

  const setActiveTab = (nextTab: TabId) => {
    if (nextTab === activeTab) return;
    setNavHistory((prev) => [...prev.slice(-15), { tab: activeTab, vertical: activeVertical }]);
    setActiveTabState(nextTab);
  };

  const setActiveVertical = (nextVertical: VerticalId) => {
    if (nextVertical === activeVertical) return;
    setNavHistory((prev) => [...prev.slice(-15), { tab: activeTab, vertical: activeVertical }]);
    setActiveVerticalState(nextVertical);
  };

  const isRootHome = activeTab === 'home' && activeVertical === 'food';
  const canGoBack = navHistory.length > 0 && !isRootHome;

  const goBack = () => {
    if (navHistory.length === 0) {
      setActiveTabState('home');
      setActiveVerticalState('food');
      return;
    }
    const prevEntry = navHistory[navHistory.length - 1];
    setNavHistory((prev) => prev.slice(0, -1));
    setActiveTabState(prevEntry.tab);
    setActiveVerticalState(prevEntry.vertical);
  };
  const [dropPoint, setDropPoint] = useState<CampusDropPoint>(
    initial.dropPoint ?? 'Academic Block, Great Lakes'
  );
  const [isCampusAccessExpired, setIsCampusAccessExpired] = useState<boolean>(
    initial.isCampusAccessExpired ?? false
  );

  const [activeRestaurant, setActiveRestaurant] = useState<Restaurant | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [trackingOrderId, setTrackingOrderId] = useState<string | null>(null);

  const [rescueMeals, setRescueMeals] = useState<RescueMeal[]>(() =>
    campusDataProvider.getRescueMeals().map((m) => ({ ...m }))
  );

  const [foodCart, setFoodCart] = useState<CartFoodItem[]>([]);
  const [instamartCart, setInstamartCart] = useState<Record<string, number>>({});
  const [dismissedPairingIds, setDismissedPairingIds] = useState<string[]>([]);
  const [foodOrders, setFoodOrders] = useState<FoodOrderRecord[]>(initial.foodOrders ?? []);

  const [prebookWindows] = useState<PrebookMealWindow[]>(() =>
    campusDataProvider.getPrebookWindows().map((w) => ({ ...w }))
  );
  const [prebookCart, setPrebookCart] = useState<Record<string, number>>({});
  const [prebookOrders, setPrebookOrders] = useState<PrebookOrderRecord[]>(
    initial.prebookOrders ?? []
  );

  const [foodBuddies, setFoodBuddies] = useState<FoodBuddyPost[]>(() =>
    campusDataProvider.getFoodBuddies().map((b) => ({ ...b }))
  );

  const [vendingItems, setVendingItems] = useState<VendingItem[]>(() =>
    campusDataProvider.getVendingItems().map((v) => ({ ...v }))
  );
  const [vendingOrders, setVendingOrders] = useState<VendingOrderRecord[]>(
    initial.vendingOrders ?? []
  );

  const [consentOrdering, setConsentOrdering] = useState<boolean>(
    initial.consentOrdering ?? true
  );
  const [consentSocialBuddy, setConsentSocialBuddy] = useState<boolean>(
    initial.consentSocialBuddy ?? true
  );
  const [consentCampusOffers, setConsentCampusOffers] = useState<boolean>(
    initial.consentCampusOffers ?? true
  );
  const [privacyRequests, setPrivacyRequests] = useState<PrivacyRequestRecord[]>(
    initial.privacyRequests ?? []
  );

  useEffect(() => {
    try {
      const payload: PersistedState = {
        dropPoint,
        isCampusAccessExpired,
        foodOrders,
        prebookOrders,
        vendingOrders,
        consentOrdering,
        consentSocialBuddy,
        consentCampusOffers,
        privacyRequests,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota issues
    }
  }, [
    dropPoint,
    isCampusAccessExpired,
    foodOrders,
    prebookOrders,
    vendingOrders,
    consentOrdering,
    consentSocialBuddy,
    consentCampusOffers,
    privacyRequests,
  ]);

  const addMenuItemToCart = (item: RestaurantMenuItem) => {
    setFoodCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.id === item.id ? { ...c, quantity: Math.min(10, c.quantity + 1) } : c
        );
      }
      return [
        ...prev,
        {
          id: item.id,
          name: item.name,
          restaurant: item.restaurantName,
          category: item.category,
          diet: item.diet,
          unitPrice: item.price,
          quantity: 1,
          isRescue: false,
          deliveryEta: item.deliveryEta,
          image: item.image,
        },
      ];
    });
  };

  const addRescueMealToCart = (meal: RescueMeal) => {
    if (meal.portionsLeft <= 0) return;
    setFoodCart((prev) => {
      const existing = prev.find((c) => c.id === meal.id);
      const currentQty = existing?.quantity ?? 0;
      if (currentQty >= meal.portionsLeft) return prev;
      if (existing) {
        return prev.map((c) =>
          c.id === meal.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [
        ...prev,
        {
          id: meal.id,
          name: meal.title,
          restaurant: meal.restaurant,
          category: meal.category,
          diet: meal.diet,
          unitPrice: meal.rescuePrice,
          originalPrice: meal.originalPrice,
          quantity: 1,
          isRescue: true,
          deliveryEta: meal.deliveryEta,
          image: meal.image,
        },
      ];
    });
  };

  const updateFoodCartQty = (id: string, qty: number) => {
    setFoodCart((prev) => {
      if (qty <= 0) return prev.filter((c) => c.id !== id);
      const rescueMatch = rescueMeals.find((r) => r.id === id);
      const maxQty = rescueMatch ? rescueMatch.portionsLeft : 10;
      return prev.map((c) =>
        c.id === id ? { ...c, quantity: Math.min(maxQty, qty) } : c
      );
    });
  };

  const clearFoodCart = () => setFoodCart([]);

  const addInstamartPairing = (productId: string) => {
    setInstamartCart((prev) => ({
      ...prev,
      [productId]: Math.min(10, (prev[productId] ?? 0) + 1),
    }));
  };

  const updateInstamartQty = (productId: string, qty: number) => {
    setInstamartCart((prev) => {
      const next = { ...prev };
      if (qty <= 0) {
        delete next[productId];
      } else {
        next[productId] = Math.min(10, qty);
      }
      return next;
    });
  };

  const dismissInstamartPairing = (productId: string) => {
    setDismissedPairingIds((prev) => (prev.includes(productId) ? prev : [...prev, productId]));
  };

  const buildInstamartList = (): {
    list: { product: InstamartProduct; quantity: number }[];
    subtotal: number;
  } => {
    const catalog = campusDataProvider.getInstamartProducts();
    const list: { product: InstamartProduct; quantity: number }[] = [];
    let subtotal = 0;
    for (const [prodId, qty] of Object.entries(instamartCart)) {
      if (qty <= 0) continue;
      const product = catalog.find((p) => p.id === prodId);
      if (product) {
        list.push({ product, quantity: qty });
        subtotal += product.price * qty;
      }
    }
    return { list, subtotal };
  };

  const placeFoodOrder = (
    paymentMethod: string,
    instructions?: string
  ): FoodOrderRecord | null => {
    const foodSubtotal = foodCart.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
    const { list: instamartList, subtotal: instamartSubtotal } = buildInstamartList();
    if (foodCart.length === 0 && instamartList.length === 0) return null;

    const combinedSubtotal = foodSubtotal + instamartSubtotal;
    const deliveryFee = combinedSubtotal >= 249 ? 0 : 29;
    const totalAmount = combinedSubtotal + deliveryFee;

    setRescueMeals((prev) =>
      prev.map((meal) => {
        const ordered = foodCart.find((c) => c.id === meal.id && c.isRescue);
        if (!ordered) return meal;
        return { ...meal, portionsLeft: Math.max(0, meal.portionsLeft - ordered.quantity) };
      })
    );

    const partner = DEMO_PARTNERS[foodOrders.length % DEMO_PARTNERS.length];

    const record: FoodOrderRecord = {
      id: makeId('ORD'),
      foodItems: foodCart.map((i) => ({ ...i })),
      instamartItems: instamartList,
      foodSubtotal,
      instamartSubtotal,
      deliveryFee,
      totalAmount,
      paymentMethod,
      trackingStatus: foodCart.length > 0 ? 'Preparing your order' : 'Order confirmed',
      instamartStatus: instamartList.length > 0 ? 'Packing at Darkstore' : undefined,
      foodEta: foodCart[0]?.deliveryEta ?? '12–16 mins',
      instamartEta:
        instamartList.length > 0
          ? foodCart.length > 0
            ? '15–20 mins (Separate Delivery)'
            : '12–16 mins'
          : undefined,
      dropPoint,
      partner,
      instructions,
      createdAt: nowLabel(),
    };

    setFoodOrders((prev) => [record, ...prev]);
    setFoodCart([]);
    setInstamartCart({});
    setDismissedPairingIds([]);
    return record;
  };

  const advanceOrderTracking = (orderId: string) => {
    setFoodOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const idx = TRACKING_STEPS.indexOf(o.trackingStatus);
        const nextStatus =
          idx >= 0 && idx < TRACKING_STEPS.length - 1
            ? TRACKING_STEPS[idx + 1]
            : o.trackingStatus;
        return {
          ...o,
          trackingStatus: nextStatus,
          instamartStatus: o.instamartStatus
            ? nextStatus === 'Delivered'
              ? 'Delivered'
              : 'Separate Rider Assigned'
            : undefined,
        };
      })
    );
  };

  const setPrebookItemQty = (dishId: string, qty: number) => {
    setPrebookCart((prev) => {
      const next = { ...prev };
      if (qty <= 0) {
        delete next[dishId];
      } else {
        next[dishId] = Math.min(10, qty);
      }
      return next;
    });
  };

  const removePrebookItem = (dishId: string) => {
    setPrebookCart((prev) => {
      const next = { ...prev };
      delete next[dishId];
      return next;
    });
  };

  const placePrebookCartOrder = (paymentMethod: string): PrebookOrderRecord | null => {
    const allDishes = campusDataProvider.getPrebookDishes();
    const items: PrebookOrderItem[] = [];
    let subtotal = 0;
    let regularSubtotal = 0;

    for (const [dishId, qty] of Object.entries(prebookCart)) {
      if (qty <= 0) continue;
      const dish = allDishes.find((d) => d.id === dishId);
      if (dish) {
        items.push({
          dishId: dish.id,
          dishName: dish.name,
          restaurantName: dish.restaurantName,
          unitPrice: dish.prebookPrice,
          regularPrice: dish.regularPrice,
          quantity: qty,
        });
        subtotal += dish.prebookPrice * qty;
        regularSubtotal += dish.regularPrice * qty;
      }
    }

    if (items.length === 0) return null;

    const lunchWindow = prebookWindows[0];
    const deliveryFee = subtotal >= 199 ? 0 : 15;
    const discountSaved = Math.max(0, regularSubtotal - subtotal) + (deliveryFee === 0 ? 29 : 14);
    const totalPaid = subtotal + deliveryFee;

    const record: PrebookOrderRecord = {
      id: makeId('PBK'),
      items,
      windowLabel: lunchWindow.label,
      deliverySlot: lunchWindow.deliverySlot,
      dropPoint,
      subtotal,
      discountSaved,
      deliveryFee,
      totalPaid,
      paymentMethod,
      createdAt: nowLabel(),
    };

    setPrebookOrders((prev) => [record, ...prev]);
    setPrebookCart({});
    return record;
  };

  const connectFoodBuddy = (id: string) => {
    setFoodBuddies((prev) =>
      prev.map((b) =>
        b.id === id && b.connectionStatus === 'none'
          ? { ...b, connectionStatus: 'pending' }
          : b
      )
    );
    window.setTimeout(() => {
      setFoodBuddies((prev) =>
        prev.map((b) =>
          b.id === id && b.connectionStatus === 'pending'
            ? { ...b, connectionStatus: 'accepted' }
            : b
        )
      );
    }, 1400);
  };

  const simulateVendingPurchase = (
    machineName: string,
    cart: Record<string, number>,
    totalAmount: number
  ): VendingOrderRecord => {
    const itemCount = Object.values(cart).reduce((sum, n) => sum + n, 0);
    const names = Object.entries(cart)
      .filter(([, q]) => q > 0)
      .map(([id, q]) => {
        const found = vendingItems.find((v) => v.id === id);
        return found ? `${q}× ${found.name}` : `${q}× Item`;
      })
      .join(', ');

    setVendingItems((prev) =>
      prev.map((item) => {
        const bought = cart[item.id] ?? 0;
        if (bought <= 0) return item;
        return { ...item, stock: Math.max(0, item.stock - bought) };
      })
    );

    const order: VendingOrderRecord = {
      id: makeId('VND'),
      machineName,
      itemsSummary: names,
      itemCount,
      totalAmount,
      dispenseCode: String(Math.floor(1000 + Math.random() * 9000)),
      createdAt: nowLabel(),
    };

    setVendingOrders((prev) => [order, ...prev]);
    return order;
  };

  const withdrawAllOptionalConsent = () => {
    setConsentSocialBuddy(false);
    setConsentCampusOffers(false);
  };

  const submitPrivacyRequest = (type: PrivacyRequestRecord['type']) => {
    setPrivacyRequests((prev) => [
      {
        id: makeId('DPDP'),
        type,
        status: 'Submitted (Simulated)',
        createdAt: nowLabel(),
      },
      ...prev,
    ]);
  };

  return (
    <CampusLoopContext.Provider
      value={{
        activeVertical,
        setActiveVertical,
        activeTab,
        setActiveTab,
        canGoBack,
        goBack,
        dropPoint,
        setDropPoint,
        isCampusAccessExpired,
        setIsCampusAccessExpired,
        activeRestaurant,
        setActiveRestaurant,
        isCheckoutOpen,
        setIsCheckoutOpen,
        trackingOrderId,
        setTrackingOrderId,
        foodCart,
        addMenuItemToCart,
        addRescueMealToCart,
        updateFoodCartQty,
        clearFoodCart,
        instamartCart,
        dismissedPairingIds,
        addInstamartPairing,
        updateInstamartQty,
        dismissInstamartPairing,
        foodOrders,
        placeFoodOrder,
        advanceOrderTracking,
        rescueMeals,
        prebookWindows,
        prebookCart,
        setPrebookItemQty,
        removePrebookItem,
        prebookOrders,
        placePrebookCartOrder,
        foodBuddies,
        connectFoodBuddy,
        vendingItems,
        vendingOrders,
        simulateVendingPurchase,
        consentOrdering,
        setConsentOrdering,
        consentSocialBuddy,
        setConsentSocialBuddy,
        consentCampusOffers,
        setConsentCampusOffers,
        withdrawAllOptionalConsent,
        privacyRequests,
        submitPrivacyRequest,
      }}
    >
      {children}
    </CampusLoopContext.Provider>
  );
}

export function useCampusLoop(): CampusLoopContextValue {
  const ctx = useContext(CampusLoopContext);
  if (!ctx) {
    throw new Error('useCampusLoop must be used inside CampusLoopProvider');
  }
  return ctx;
}
