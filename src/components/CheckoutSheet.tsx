import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Info,
  MapPin,
  Plus,
  ShoppingBag,
  Sparkles,
  Store,
  Tag,
} from 'lucide-react';
import { useState } from 'react';
import { useCampusLoop } from '../context/CampusLoopContext';
import { INSTAMART_CATALOG } from '../data/instamart';
import { getMealPairings } from '../services/aiPairingService';
import type { FoodOrderRecord } from '../types/campus';
import { DietBadge } from './ui/DietBadge';
import { FoodImage } from './ui/FoodImage';
import { QuantityStepper } from './ui/QuantityStepper';

const PAYMENT_METHODS = ['Google Pay (UPI)', 'Swiggy Money', 'Card'];

export function CheckoutSheet() {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    setActiveVertical,
    setActiveTab,
    setTrackingOrderId,
    dropPoint,
    foodCart,
    updateFoodCartQty,
    instamartCart,
    dismissedPairingIds,
    addInstamartPairing,
    updateInstamartQty,
    dismissInstamartPairing,
    placeFoodOrder,
  } = useCampusLoop();

  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0]);
  const [cutleryNeeded, setCutleryNeeded] = useState(false);
  const [cookingNote, setCookingNote] = useState('');
  const [deliveryTab, setDeliveryTab] = useState<'type' | 'tip' | 'instructions'>('type');
  const [couponApplied, setCouponApplied] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<FoodOrderRecord | null>(null);

  if (!isCheckoutOpen) return null;

  const pairings = getMealPairings(foodCart, INSTAMART_CATALOG, dismissedPairingIds);

  const foodSubtotal = foodCart.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
  const selectedInstamart = Object.entries(instamartCart)
    .filter(([, q]) => q > 0)
    .map(([id, qty]) => {
      const product = INSTAMART_CATALOG.find((p) => p.id === id);
      return product ? { product, qty } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const instamartSubtotal = selectedInstamart.reduce(
    (s, entry) => s + entry.product.price * entry.qty,
    0
  );
  const deliveryFee = foodCart.length === 0 ? 0 : foodSubtotal >= 249 ? 0 : 29;
  const couponDiscount = couponApplied && foodSubtotal >= 199 ? 40 : 0;
  const totalSaved =
    foodCart.reduce(
      (s, i) => s + (i.originalPrice ? (i.originalPrice - i.unitPrice) * i.quantity : 0),
      0
    ) +
    couponDiscount +
    (deliveryFee === 0 && foodCart.length > 0 ? 29 : 0);

  const grandTotal = Math.max(0, foodSubtotal + instamartSubtotal + deliveryFee - couponDiscount);

  const handleClose = () => {
    setConfirmedOrder(null);
    setIsCheckoutOpen(false);
  };

  const handleExploreInstamart = () => {
    setIsCheckoutOpen(false);
    setActiveTab('home');
    setActiveVertical('instamart');
  };

  const handlePlaceOrder = () => {
    const order = placeFoodOrder(paymentMethod, cookingNote.trim() || undefined);
    if (order) {
      setConfirmedOrder(order);
    }
  };

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col bg-[#F4F5F7]"
      role="dialog"
      aria-modal="true"
    >
      {/* Swiggy Checkout Gradient Header (matching WhatsApp Image 2.53.31 PM (2)) */}
      <div className="bg-gradient-to-b from-[#8E351A] to-[#6A2411] px-4 pt-3 pb-3 text-white">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleClose}
            aria-label="Back"
            className="rounded-full p-1 hover:bg-white/15"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-extrabold">
              {confirmedOrder
                ? 'Order Confirmed'
                : foodCart[0]?.restaurant ?? 'Swiggy Checkout'}
            </p>
            <p className="truncate text-[11px] text-white/80">
              <MapPin className="mr-0.5 inline h-3 w-3" /> {dropPoint}
            </p>
          </div>
        </div>

        {!confirmedOrder && totalSaved > 0 && (
          <div className="mt-2.5 rounded-xl bg-white/15 px-3 py-1.5 text-[11px] font-bold">
            ✦ ₹{totalSaved} saved! With Campus &amp; Swiggy One benefits
          </div>
        )}
      </div>

      {/* Scrollable Body */}
      <div className="no-scrollbar flex-1 space-y-3 overflow-y-auto p-3 pb-28">
        {confirmedOrder ? (
          <div className="space-y-3">
            <div className="rounded-2xl border border-emerald-200 bg-white p-5 text-center shadow-xs">
              <CheckCircle2 className="mx-auto h-11 w-11 text-[#1BA672]" />
              <h3 className="mt-2 text-base font-extrabold text-ink">
                Order Placed Successfully!
              </h3>
              <p className="mt-0.5 text-xs text-muted">
                Order <span className="font-mono font-bold text-ink">{confirmedOrder.id}</span>
              </p>
              <button
                type="button"
                onClick={() => {
                  const id = confirmedOrder.id;
                  handleClose();
                  setTrackingOrderId(id);
                }}
                className="mt-3 w-full rounded-xl bg-[#1BA672] py-2.5 text-xs font-extrabold text-white"
              >
                Track Live Order →
              </button>
            </div>

            <div className="rounded-2xl bg-white p-3.5 text-xs space-y-2 shadow-xs">
              <div className="flex justify-between font-bold text-ink">
                <span>Restaurant Food</span>
                <span className="text-brand">{confirmedOrder.trackingStatus}</span>
              </div>
              {confirmedOrder.foodItems.map((f) => (
                <div key={f.id} className="flex justify-between text-muted">
                  <span>
                    {f.quantity}× {f.name}
                  </span>
                  <span>₹{f.unitPrice * f.quantity}</span>
                </div>
              ))}

              {confirmedOrder.instamartItems.length > 0 && (
                <div className="border-t border-ink/8 pt-2 space-y-1">
                  <div className="flex justify-between font-bold text-ink">
                    <span>Instamart Order (Separate Delivery)</span>
                    <span className="text-[#1BA672]">{confirmedOrder.instamartStatus}</span>
                  </div>
                  {confirmedOrder.instamartItems.map(({ product, quantity }) => (
                    <div key={product.id} className="flex justify-between text-muted">
                      <span>
                        {quantity}× {product.name}
                      </span>
                      <span>₹{product.price * quantity}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : foodCart.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 text-center shadow-xs">
            <ShoppingBag className="mx-auto h-10 w-10 text-muted/50" />
            <h3 className="mt-2.5 text-sm font-extrabold text-ink">Your cart is empty</h3>
            <p className="mt-1 text-xs text-muted">
              Add a meal from Food or Food Rescue to continue.
            </p>
          </div>
        ) : (
          <>
            {/* 1. Restaurant Food Items Card */}
            <div className="rounded-2xl bg-white p-3.5 shadow-xs space-y-3">
              {foodCart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 border-b border-ink/6 pb-2.5 last:border-b-0 last:pb-0"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <DietBadge diet={item.diet} showLabel={false} />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-extrabold text-ink">{item.name}</p>
                      <p className="truncate text-[10px] text-muted">{item.restaurant}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <QuantityStepper
                      size="sm"
                      value={item.quantity}
                      onChange={(next) => updateFoodCartQty(item.id, next)}
                    />
                    <span className="w-11 text-right text-xs font-extrabold text-ink">
                      ₹{item.unitPrice * item.quantity}
                    </span>
                  </div>
                </div>
              ))}

              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={cookingNote}
                  onChange={(e) => setCookingNote(e.target.value)}
                  placeholder="Cooking requests"
                  className="flex-1 rounded-xl border border-ink/15 px-2.5 py-1.5 text-[11px] outline-none focus:border-brand"
                />
                <button
                  type="button"
                  onClick={() => setCutleryNeeded((c) => !c)}
                  className={`rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold ${
                    cutleryNeeded
                      ? 'border-[#1BA672] bg-[#E8F8F0] text-[#1BA672]'
                      : 'border-ink/15 text-ink'
                  }`}
                >
                  {cutleryNeeded ? '✓ Cutlery' : 'Cutlery Needed'}
                </button>
              </div>
            </div>

            {/* 2. Complete Your Meal! AI-Picked Instamart Pairings */}
            <div className="rounded-2xl border border-brand/25 bg-white p-3.5 shadow-xs space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-salt px-2 py-0.5 text-[10px] font-extrabold text-brand">
                    <Sparkles className="h-3 w-3" /> Complete your meal!
                  </span>
                  <h3 className="mt-1 text-xs font-extrabold text-ink">
                    AI-picked Instamart pairings for your order
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleExploreInstamart}
                  className="shrink-0 rounded-xl bg-[#5B21B6] px-2.5 py-1.5 text-[10px] font-extrabold text-white"
                >
                  Explore Instamart
                </button>
              </div>

              {pairings.length > 0 && (
                <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1">
                  {pairings.map(({ product, reason }) => {
                    const addedQty = instamartCart[product.id] ?? 0;
                    return (
                      <div
                        key={product.id}
                        className="flex w-36 shrink-0 flex-col justify-between rounded-xl border border-ink/10 bg-canvas p-2"
                      >
                        <div>
                          <FoodImage
                            src={product.image}
                            alt={product.name}
                            className="h-18 w-full rounded-lg"
                          />
                          <p className="mt-1.5 line-clamp-2 text-[11px] font-extrabold text-ink">
                            {product.name}
                          </p>
                          <p className="mt-0.5 line-clamp-2 text-[9px] leading-tight text-muted">
                            {reason}
                          </p>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-xs font-extrabold text-ink">₹{product.price}</span>
                          {addedQty === 0 ? (
                            <button
                              type="button"
                              onClick={() => addInstamartPairing(product.id)}
                              className="inline-flex items-center gap-0.5 rounded-lg border border-[#1BA672]/40 bg-white px-2 py-1 text-[10px] font-extrabold text-[#1BA672]"
                            >
                              <Plus className="h-3 w-3" /> Add to Basket
                            </button>
                          ) : (
                            <QuantityStepper
                              size="sm"
                              value={addedQty}
                              onChange={(next) => updateInstamartQty(product.id, next)}
                            />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {selectedInstamart.length > 0 && (
                <div className="border-t border-ink/8 pt-2 space-y-1.5">
                  <p className="flex items-center gap-1 text-[11px] font-extrabold text-[#5B21B6]">
                    <Store className="h-3.5 w-3.5" /> Added from Instamart
                  </p>
                  {selectedInstamart.map(({ product, qty }) => (
                    <div key={product.id} className="flex items-center justify-between text-xs">
                      <span className="truncate font-semibold text-ink">
                        {qty}× {product.name}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-bold">₹{product.price * qty}</span>
                        <button
                          type="button"
                          onClick={() => dismissInstamartPairing(product.id)}
                          className="hidden"
                        />
                        <QuantityStepper
                          size="sm"
                          value={qty}
                          onChange={(next) => updateInstamartQty(product.id, next)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <p className="flex items-start gap-1.5 rounded-xl bg-canvas p-2 text-[10px] text-muted">
                <Info className="mt-0.5 h-3 w-3 shrink-0 text-brand" />
                <span>
                  Restaurant food and Instamart products may be fulfilled separately and arrive in
                  separate deliveries.
                </span>
              </p>
            </div>

            {/* 3. SAVINGS CORNER */}
            <div className="rounded-2xl bg-white p-3.5 shadow-xs space-y-2">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-muted">
                Savings Corner
              </p>
              <button
                type="button"
                onClick={() => setCouponApplied((c) => !c)}
                className="flex w-full items-center justify-between text-xs font-bold text-ink"
              >
                <span className="inline-flex items-center gap-2">
                  <Tag className="h-4 w-4 text-brand" />
                  {couponApplied ? 'CAMPUS40 Applied (-₹40)' : 'Apply Coupon (CAMPUS40)'}
                </span>
                <ChevronRight className="h-4 w-4 text-muted" />
              </button>
            </div>

            {/* 4. Delivery Type / Tip / Instructions */}
            <div className="rounded-2xl bg-white p-3.5 shadow-xs space-y-2.5">
              <div className="grid grid-cols-3 rounded-full bg-canvas p-1 text-[11px] font-bold">
                {(
                  [
                    ['type', 'Delivery Type'],
                    ['tip', 'Tip'],
                    ['instructions', 'Instructions'],
                  ] as const
                ).map(([k, label]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setDeliveryTab(k)}
                    className={`rounded-full py-1.5 ${
                      deliveryTab === k ? 'bg-ink text-white' : 'text-muted'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <p className="text-xs font-bold text-ink">
                {deliveryTab === 'type'
                  ? `Standard Campus Delivery (${foodCart[0]?.deliveryEta})`
                  : deliveryTab === 'tip'
                    ? 'Tipping is optional and 100% goes to your delivery partner'
                    : 'Drop at campus gate / hostel security desk'}
              </p>
            </div>

            {/* 5. To Pay Bill Summary */}
            <div className="rounded-2xl bg-white p-3.5 shadow-xs space-y-1.5 text-xs">
              <div className="flex justify-between font-extrabold text-ink">
                <span>To Pay</span>
                <span>₹{grandTotal}</span>
              </div>
              <div className="flex justify-between text-muted">
                <span>Restaurant Food</span>
                <span>₹{foodSubtotal}</span>
              </div>
              {instamartSubtotal > 0 && (
                <div className="flex justify-between text-muted">
                  <span>Instamart Items</span>
                  <span>₹{instamartSubtotal}</span>
                </div>
              )}
              <div className="flex justify-between text-muted">
                <span>Delivery Fee</span>
                <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-[#1BA672] font-bold">
                  <span>Coupon Discount</span>
                  <span>-₹{couponDiscount}</span>
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Sticky Bottom Pay Bar (matching WhatsApp Image 2.53.31 PM (2)) */}
      {!confirmedOrder && foodCart.length > 0 && (
        <div className="flex items-center justify-between gap-3 border-t border-ink/10 bg-white px-4 py-3">
          <div className="min-w-0">
            <p className="text-[9px] font-bold uppercase text-muted">Pay Using</p>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="bg-transparent text-xs font-extrabold text-ink outline-none"
            >
              {PAYMENT_METHODS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handlePlaceOrder}
            className="rounded-2xl bg-[#1BA672] px-6 py-3 text-sm font-extrabold text-white shadow-sm hover:bg-[#158F61]"
          >
            Pay ₹{grandTotal}
          </button>
        </div>
      )}
    </div>
  );
}
