import {
  CheckCircle2,
  Clock,
  CreditCard,
  Info,
  Plus,
  ShoppingBag,
  Sparkles,
  Store,
  Utensils,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { useCampusLoop } from '../context/CampusLoopContext';
import { INSTAMART_CATALOG } from '../data/instamart';
import { getMealPairings } from '../services/aiPairingService';
import type { FoodOrderRecord } from '../types/campus';
import { DietBadge } from './ui/DietBadge';
import { FoodImage } from './ui/FoodImage';
import { QuantityStepper } from './ui/QuantityStepper';

const PAYMENT_METHODS = ['Swiggy UPI / GPay', 'Campus Wallet', 'Card'];

export function CheckoutSheet() {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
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
  const grandTotal = foodSubtotal + instamartSubtotal + deliveryFee;

  const primaryDishName = foodCart[0]?.name ?? 'your meal';

  const handleClose = () => {
    setConfirmedOrder(null);
    setIsCheckoutOpen(false);
  };

  const handlePlaceOrder = () => {
    const order = placeFoodOrder(paymentMethod);
    if (order) {
      setConfirmedOrder(order);
    }
  };

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col bg-canvas"
      role="dialog"
      aria-modal="true"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-ink/10 bg-surface px-4 py-3">
        <div>
          <h2 className="text-sm font-extrabold text-ink">
            {confirmedOrder ? 'Order Confirmed' : 'Consolidated Checkout'}
          </h2>
          <p className="text-[11px] text-muted truncate max-w-[260px]">
            Delivering to {dropPoint}
          </p>
        </div>
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close checkout"
          className="rounded-full p-1.5 text-muted hover:bg-salt hover:text-ink"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 space-y-3.5 overflow-y-auto p-3.5 pb-24">
        {confirmedOrder ? (
          <div className="space-y-3.5">
            <div className="rounded-2xl border border-emerald-200 bg-surface p-4 text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="mt-2 text-base font-extrabold text-ink">Payment &amp; Order Confirmed</h3>
              <p className="mt-0.5 text-xs text-muted">
                Order <span className="font-mono font-bold text-ink">{confirmedOrder.id}</span>
              </p>
            </div>

            {/* Distinct Order States */}
            <div className="rounded-2xl border border-ink/10 bg-surface p-3.5 space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-ink">Restaurant Food</span>
                <span className="rounded-full bg-salt px-2 py-0.5 text-[10px] font-bold text-brand">
                  {confirmedOrder.foodStatus} • {confirmedOrder.foodEta}
                </span>
              </div>
              {confirmedOrder.foodItems.map((item) => (
                <div key={item.id} className="flex justify-between text-muted">
                  <span>
                    {item.quantity}× {item.name}
                  </span>
                  <span className="font-semibold text-ink">
                    ₹{item.unitPrice * item.quantity}
                  </span>
                </div>
              ))}

              {confirmedOrder.instamartItems.length > 0 && (
                <div className="border-t border-ink/8 pt-2.5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-ink">Instamart Order</span>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                      {confirmedOrder.instamartStatus} • {confirmedOrder.instamartEta}
                    </span>
                  </div>
                  {confirmedOrder.instamartItems.map(({ product, quantity }) => (
                    <div key={product.id} className="flex justify-between text-muted">
                      <span>
                        {quantity}× {product.name}
                      </span>
                      <span className="font-semibold text-ink">
                        ₹{product.price * quantity}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex justify-between border-t border-ink/10 pt-2 text-sm font-extrabold text-ink">
                <span>Paid ({confirmedOrder.paymentMethod})</span>
                <span className="text-brand">₹{confirmedOrder.totalAmount}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="w-full rounded-2xl bg-brand py-3 text-xs font-extrabold text-white"
            >
              Back to Swiggy Campus
            </button>
          </div>
        ) : foodCart.length === 0 ? (
          <div className="rounded-2xl border border-ink/10 bg-surface p-8 text-center">
            <ShoppingBag className="mx-auto h-9 w-9 text-muted/60" />
            <h3 className="mt-2.5 text-sm font-extrabold text-ink">Your cart is empty</h3>
            <p className="mt-1 text-xs text-muted">
              Add a meal from Food or Food Rescue to see Instamart pairings at checkout.
            </p>
          </div>
        ) : (
          <>
            {/* 1. Restaurant Food Section */}
            <div className="rounded-2xl border border-ink/10 bg-surface p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Utensils className="h-3.5 w-3.5 text-brand" />
                  <h3 className="text-xs font-extrabold text-ink">Restaurant Food</h3>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-muted">
                  <Clock className="h-3 w-3 text-brand" /> {foodCart[0]?.deliveryEta}
                </span>
              </div>

              {foodCart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2.5 border-t border-ink/6 pt-2.5 first:border-t-0 first:pt-0"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <FoodImage
                      src={item.image}
                      alt={item.name}
                      className="h-12 w-12 shrink-0 rounded-xl"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1">
                        <DietBadge diet={item.diet} showLabel={false} />
                        <p className="truncate text-xs font-bold text-ink">{item.name}</p>
                      </div>
                      <p className="truncate text-[10px] text-muted">{item.restaurant}</p>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-extrabold text-ink">
                          ₹{item.unitPrice * item.quantity}
                        </span>
                        {item.isRescue && (
                          <span className="rounded bg-salt px-1 py-0.2 text-[9px] font-bold text-brand">
                            40% OFF
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <QuantityStepper
                    size="sm"
                    value={item.quantity}
                    onChange={(next) => updateFoodCartQty(item.id, next)}
                  />
                </div>
              ))}
            </div>

            {/* 2. Complementary Instamart Recommendations */}
            {pairings.length > 0 && (
              <div className="rounded-2xl border border-brand/25 bg-surface p-3.5 space-y-2.5">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-salt px-2 py-0.5 text-[10px] font-extrabold text-brand">
                    <Sparkles className="h-3 w-3" /> Complete your meal!
                  </span>
                  <h3 className="mt-1 text-xs font-extrabold text-ink">
                    Instamart pairings for {primaryDishName}
                  </h3>
                </div>

                <div className="flex gap-2.5 overflow-x-auto pb-1">
                  {pairings.map(({ product, reason }) => {
                    const addedQty = instamartCart[product.id] ?? 0;
                    return (
                      <div
                        key={product.id}
                        className="relative flex w-40 shrink-0 flex-col justify-between rounded-xl border border-ink/10 bg-canvas p-2.5"
                      >
                        <button
                          type="button"
                          onClick={() => dismissInstamartPairing(product.id)}
                          aria-label={`Dismiss ${product.name}`}
                          className="absolute right-1.5 top-1.5 rounded-full p-0.5 text-muted hover:bg-surface hover:text-ink"
                        >
                          <X className="h-3 w-3" />
                        </button>

                        <div>
                          <FoodImage
                            src={product.image}
                            alt={product.name}
                            className="h-20 w-full rounded-lg"
                          />
                          <p className="mt-1.5 line-clamp-2 text-[11px] font-extrabold text-ink">
                            {product.name}
                          </p>
                          <p className="text-[10px] text-muted">{product.unit}</p>
                          <p className="mt-1 line-clamp-2 text-[10px] leading-tight text-muted">
                            {reason}
                          </p>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-xs font-extrabold text-ink">₹{product.price}</span>
                          {addedQty === 0 ? (
                            <button
                              type="button"
                              onClick={() => addInstamartPairing(product.id)}
                              className="inline-flex items-center gap-0.5 rounded-lg border border-brand/40 bg-surface px-2 py-1 text-[10px] font-extrabold text-brand hover:bg-salt"
                            >
                              <Plus className="h-3 w-3" /> Add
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

                <div className="flex items-start gap-1.5 rounded-xl bg-canvas p-2 text-[10px] leading-snug text-muted">
                  <Info className="mt-0.5 h-3 w-3 shrink-0 text-brand" />
                  <span>
                    Separate Fulfilment: Instamart items are dispatched from darkstore inventory
                    and may arrive in a separate delivery.
                  </span>
                </div>
              </div>
            )}

            {/* Selected Instamart Items */}
            {selectedInstamart.length > 0 && (
              <div className="rounded-2xl border border-ink/10 bg-surface p-3.5 space-y-2">
                <div className="flex items-center gap-1.5">
                  <Store className="h-3.5 w-3.5 text-brand" />
                  <h3 className="text-xs font-extrabold text-ink">
                    Instamart Items (Separate Fulfilment)
                  </h3>
                </div>
                {selectedInstamart.map(({ product, qty }) => (
                  <div key={product.id} className="flex items-center justify-between gap-2 text-xs">
                    <span className="truncate font-semibold text-ink">
                      {qty}× {product.name}
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-bold text-ink">₹{product.price * qty}</span>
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

            {/* Payment & Bill Summary */}
            <div className="rounded-2xl border border-ink/10 bg-surface p-3.5 space-y-2.5">
              <div className="flex items-center gap-1.5">
                <CreditCard className="h-3.5 w-3.5 text-brand" />
                <h3 className="text-xs font-extrabold text-ink">Payment &amp; Bill Summary</h3>
              </div>

              <div className="grid grid-cols-3 gap-1.5">
                {PAYMENT_METHODS.map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`rounded-xl border px-2 py-1.5 text-[10px] font-bold transition ${
                      paymentMethod === method
                        ? 'border-brand bg-salt text-brand'
                        : 'border-ink/10 bg-canvas text-muted'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>

              <div className="space-y-1 border-t border-ink/8 pt-2.5 text-xs">
                <div className="flex justify-between text-muted">
                  <span>Restaurant Food Subtotal</span>
                  <span className="font-semibold text-ink">₹{foodSubtotal}</span>
                </div>
                {instamartSubtotal > 0 && (
                  <div className="flex justify-between text-muted">
                    <span>Instamart Subtotal</span>
                    <span className="font-semibold text-ink">₹{instamartSubtotal}</span>
                  </div>
                )}
                <div className="flex justify-between text-muted">
                  <span>Delivery Fee {foodSubtotal >= 249 ? '(Free ≥₹249)' : ''}</span>
                  <span className="font-semibold text-ink">
                    {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                  </span>
                </div>
                <div className="flex justify-between border-t border-ink/10 pt-2 text-sm font-extrabold text-ink">
                  <span>Consolidated Total</span>
                  <span className="text-brand">₹{grandTotal}</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Persistent Pay & Confirm Footer */}
      {!confirmedOrder && foodCart.length > 0 && (
        <div className="border-t border-ink/10 bg-surface p-3.5">
          <button
            type="button"
            onClick={handlePlaceOrder}
            className="flex w-full items-center justify-between rounded-2xl bg-brand px-4 py-3 text-xs font-extrabold text-white shadow-md transition hover:bg-brand-hover"
          >
            <span>₹{grandTotal} • {paymentMethod}</span>
            <span>Pay &amp; Confirm →</span>
          </button>
        </div>
      )}
    </div>
  );
}
