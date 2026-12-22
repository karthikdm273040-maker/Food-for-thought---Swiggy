import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_RESCUE_MEALS } from '../data/foodRescue';
import { INSTAMART_CATALOG } from '../data/instamart';
import { INITIAL_PREBOOK_WINDOWS } from '../data/prebooking';
import { INITIAL_VENDING_ITEMS } from '../data/vending';
import type {
  CampusDropPoint,
  CartFoodItem,
  FoodOrderRecord,
  InstamartProduct,
  PrebookDish,
  PrebookMealWindow,
  PrebookOrderRecord,
  RescueMeal,
  Restaurant,
  RestaurantMenuItem,
  TabId,
  VendingItem,
  VendingOrderRecord,
} from '../types/campus';

const STORAGE_KEY = 'swiggy-campus-glim-v1';

interface PersistedState {
  dropPoint: CampusDropPoint;
  foodOrders: FoodOrderRecord[];
  prebookOrders: PrebookOrderRecord[];
  vendingOrders: VendingOrderRecord[];
  socialConsentEnabled: boolean;
  shareMyActivityWithPeers: boolean;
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
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  dropPoint: CampusDropPoint;
  setDropPoint: (point: CampusDropPoint) => void;

  // Restaurant Detail & Quality Tracker Modal
  activeRestaurant: Restaurant | null;
  setActiveRestaurant: (rest: Restaurant | null) => void;

  // Food + Instamart Combined Checkout
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  foodCart: CartFoodItem[];
  addMenuItemToCart: (item: RestaurantMenuItem) => void;
  addRescueMealToCart: (meal: RescueMeal) => void;
  updateFoodCartQty: (id: string, qty: number) => void;

  instamartCart: Record<string, number>;
  dismissedPairingIds: string[];
  addInstamartPairing: (productId: string) => void;
  updateInstamartQty: (productId: string, qty: number) => void;
  dismissInstamartPairing: (productId: string) => void;

  foodOrders: FoodOrderRecord[];
  placeFoodOrder: (paymentMethod: string) => FoodOrderRecord | null;
  advanceFoodOrderStatus: (orderId: string) => void;

  // Campus Food Rescue
  rescueMeals: RescueMeal[];

  // Campus Pre-booking
  prebookWindows: PrebookMealWindow[];
  updatePrebookWindowTimes: (windowId: string, start: string, end: string) => void;
  prebookOrders: PrebookOrderRecord[];
  placePrebookOrder: (
    dish: PrebookDish,
    windowId: string,
    quantity: number
  ) => PrebookOrderRecord | null;
  advancePrebookBatchStatus: (orderId: string) => void;

  // Smart Vending
  vendingItems: VendingItem[];
  vendingOrders: VendingOrderRecord[];
  simulateVendingPurchase: (
    machineName: string,
    cart: Record<string, number>,
    totalAmount: number
  ) => VendingOrderRecord;

  // Student Zone DPDP Consent
  socialConsentEnabled: boolean;
  setSocialConsentEnabled: (val: boolean) => void;
  shareMyActivityWithPeers: boolean;
  setShareMyActivityWithPeers: (val: boolean) => void;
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

  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [dropPoint, setDropPoint] = useState<CampusDropPoint>(
    initial.dropPoint ?? 'Academic Block, Great Lakes'
  );
  const [activeRestaurant, setActiveRestaurant] = useState<Restaurant | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const [rescueMeals, setRescueMeals] = useState<RescueMeal[]>(() =>
    INITIAL_RESCUE_MEALS.map((m) => ({ ...m }))
  );

  const [foodCart, setFoodCart] = useState<CartFoodItem[]>([]);
  const [instamartCart, setInstamartCart] = useState<Record<string, number>>({});
  const [dismissedPairingIds, setDismissedPairingIds] = useState<string[]>([]);
  const [foodOrders, setFoodOrders] = useState<FoodOrderRecord[]>(initial.foodOrders ?? []);

  const [prebookWindows, setPrebookWindows] = useState<PrebookMealWindow[]>(() =>
    INITIAL_PREBOOK_WINDOWS.map((w) => ({ ...w }))
  );
  const [prebookOrders, setPrebookOrders] = useState<PrebookOrderRecord[]>(
    initial.prebookOrders ?? []
  );

  const [vendingItems, setVendingItems] = useState<VendingItem[]>(() =>
    INITIAL_VENDING_ITEMS.map((v) => ({ ...v }))
  );
  const [vendingOrders, setVendingOrders] = useState<VendingOrderRecord[]>(
    initial.vendingOrders ?? []
  );

  const [socialConsentEnabled, setSocialConsentEnabled] = useState<boolean>(
    initial.socialConsentEnabled ?? true
  );
  const [shareMyActivityWithPeers, setShareMyActivityWithPeers] = useState<boolean>(
    initial.shareMyActivityWithPeers ?? false
  );

  useEffect(() => {
    try {
      const payload: PersistedState = {
        dropPoint,
        foodOrders,
        prebookOrders,
        vendingOrders,
        socialConsentEnabled,
        shareMyActivityWithPeers,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota issues
    }
  }, [
    dropPoint,
    foodOrders,
    prebookOrders,
    vendingOrders,
    socialConsentEnabled,
    shareMyActivityWithPeers,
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

  const placeFoodOrder = (paymentMethod: string): FoodOrderRecord | null => {
    if (foodCart.length === 0) return null;

    const foodSubtotal = foodCart.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
    const instamartList: { product: InstamartProduct; quantity: number }[] = [];
    let instamartSubtotal = 0;

    for (const [prodId, qty] of Object.entries(instamartCart)) {
      if (qty <= 0) continue;
      const product = INSTAMART_CATALOG.find((p) => p.id === prodId);
      if (product) {
        instamartList.push({ product, quantity: qty });
        instamartSubtotal += product.price * qty;
      }
    }

    const deliveryFee = foodSubtotal >= 249 ? 0 : 29;
    const totalAmount = foodSubtotal + instamartSubtotal + deliveryFee;

    setRescueMeals((prev) =>
      prev.map((meal) => {
        const ordered = foodCart.find((c) => c.id === meal.id && c.isRescue);
        if (!ordered) return meal;
        return { ...meal, portionsLeft: Math.max(0, meal.portionsLeft - ordered.quantity) };
      })
    );

    const record: FoodOrderRecord = {
      id: makeId('ORD'),
      foodItems: foodCart.map((i) => ({ ...i })),
      instamartItems: instamartList,
      foodSubtotal,
      instamartSubtotal,
      deliveryFee,
      totalAmount,
      paymentMethod,
      foodStatus: 'Preparing at Restaurant',
      instamartStatus: instamartList.length > 0 ? 'Packing at Darkstore' : undefined,
      foodEta: foodCart[0]?.deliveryEta ?? '24–30 mins',
      instamartEta: instamartList.length > 0 ? '15–20 mins (Separate Rider)' : undefined,
      dropPoint,
      createdAt: nowLabel(),
    };

    setFoodOrders((prev) => [record, ...prev]);
    setFoodCart([]);
    setInstamartCart({});
    setDismissedPairingIds([]);
    return record;
  };

  const advanceFoodOrderStatus = (orderId: string) => {
    setFoodOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              foodStatus: 'Out for Delivery',
              instamartStatus: o.instamartStatus ? 'Separate Rider Assigned' : undefined,
            }
          : o
      )
    );
  };

  const updatePrebookWindowTimes = (windowId: string, start: string, end: string) => {
    setPrebookWindows((prev) =>
      prev.map((w) =>
        w.id === windowId ? { ...w, orderWindowStart: start, orderWindowEnd: end } : w
      )
    );
  };

  const placePrebookOrder = (
    dish: PrebookDish,
    windowId: string,
    quantity: number
  ): PrebookOrderRecord | null => {
    const win = prebookWindows.find((w) => w.id === windowId);
    if (!win || quantity <= 0) return null;

    const nextBatchCount = win.currentBatchOrders + 1;
    const isPooled = nextBatchCount >= win.batchTargetOrders;

    setPrebookWindows((prev) =>
      prev.map((w) => (w.id === windowId ? { ...w, currentBatchOrders: nextBatchCount } : w))
    );

    const dishSavings = (dish.regularPrice - dish.prebookPrice) * quantity;
    const totalSavings = dishSavings + win.estimatedDeliverySavings;
    const totalPaid = dish.prebookPrice * quantity;

    const record: PrebookOrderRecord = {
      id: makeId('PBK'),
      dishName: dish.name,
      restaurantName: dish.restaurantName,
      quantity,
      windowLabel: win.label,
      deliverySlot: win.deliverySlot,
      dropPoint,
      totalPaid,
      estimatedSavings: totalSavings,
      batchCode: `GLIM-${win.mealType.slice(0, 3).toUpperCase()}-04`,
      batchStatus: isPooled ? 'Batch Pooled • Rider Assigned' : 'Batch Forming',
      createdAt: nowLabel(),
    };

    setPrebookOrders((prev) => [record, ...prev]);
    return record;
  };

  const advancePrebookBatchStatus = (orderId: string) => {
    setPrebookOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        if (o.batchStatus === 'Batch Forming') {
          return { ...o, batchStatus: 'Batch Pooled • Rider Assigned' };
        }
        if (o.batchStatus === 'Batch Pooled • Rider Assigned') {
          return { ...o, batchStatus: 'Out for Campus Drop' };
        }
        return o;
      })
    );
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

  return (
    <CampusLoopContext.Provider
      value={{
        activeTab,
        setActiveTab,
        dropPoint,
        setDropPoint,
        activeRestaurant,
        setActiveRestaurant,
        isCheckoutOpen,
        setIsCheckoutOpen,
        foodCart,
        addMenuItemToCart,
        addRescueMealToCart,
        updateFoodCartQty,
        instamartCart,
        dismissedPairingIds,
        addInstamartPairing,
        updateInstamartQty,
        dismissInstamartPairing,
        foodOrders,
        placeFoodOrder,
        advanceFoodOrderStatus,
        rescueMeals,
        prebookWindows,
        updatePrebookWindowTimes,
        prebookOrders,
        placePrebookOrder,
        advancePrebookBatchStatus,
        vendingItems,
        vendingOrders,
        simulateVendingPurchase,
        socialConsentEnabled,
        setSocialConsentEnabled,
        shareMyActivityWithPeers,
        setShareMyActivityWithPeers,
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
