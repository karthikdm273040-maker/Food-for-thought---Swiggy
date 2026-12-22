import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  CreditCard,
  MapPin,
  Plus,
  ShieldAlert,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import { DietBadge } from '../components/ui/DietBadge';
import { FoodImage } from '../components/ui/FoodImage';
import { QuantityStepper } from '../components/ui/QuantityStepper';
import { useCampusLoop } from '../context/CampusLoopContext';
import { campusDataProvider } from '../services/dataProvider';
import type { PrebookOrderRecord } from '../types/campus';

const PAYMENT_METHODS = ['Swiggy UPI / GPay', 'Campus Wallet', 'Card'];

export function PrebookPage() {
  const {
    dropPoint,
    isCampusAccessExpired,
    setActiveTab,
    setActiveVertical,
    prebookWindows,
    prebookCart,
    setPrebookItemQty,
    removePrebookItem,
    placePrebookCartOrder,
  } = useCampusLoop();

  const [dietFilter, setDietFilter] = useState<'all' | 'veg' | 'non-veg'>('all');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0]);
  const [confirmedOrder, setConfirmedOrder] = useState<PrebookOrderRecord | null>(null);

  if (isCampusAccessExpired) {
    return (
      <div className="p-4">
        <div className="rounded-3xl border border-red-200 bg-white p-6 text-center space-y-3">
          <ShieldAlert className="mx-auto h-10 w-10 text-red-600" />
          <h1 className="text-base font-extrabold text-ink">Campus Access Expired</h1>
          <p className="text-xs text-muted">
            Pre-booking is available only during active institutional enrolment (Aug 2026 – May
            2027).
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveVertical('food');
              setActiveTab('home');
            }}
            className="w-full rounded-2xl bg-brand py-2.5 text-xs font-extrabold text-white"
          >
            Go to Regular Swiggy Food
          </button>
        </div>
      </div>
    );
  }

  const allDishes = campusDataProvider.getPrebookDishes();
  const lunchWindow = prebookWindows[0];
  const filteredDishes = allDishes.filter((d) =>
    dietFilter === 'all' ? true : d.diet === dietFilter
  );

  const cartItems = allDishes
    .filter((d) => (prebookCart[d.id] ?? 0) > 0)
    .map((dish) => ({ dish, qty: prebookCart[dish.id] }));

  const totalItems = cartItems.reduce((s, e) => s + e.qty, 0);
  const subtotal = cartItems.reduce((s, e) => s + e.dish.prebookPrice * e.qty, 0);
  const regularTotal = cartItems.reduce((s, e) => s + e.dish.regularPrice * e.qty, 0);
  const deliveryFee = subtotal === 0 ? 0 : subtotal >= 199 ? 0 : 15;
  const totalPayable = subtotal + deliveryFee;

  const handleCheckoutSubmit = () => {
    const order = placePrebookCartOrder(paymentMethod);
    if (order) {
      setConfirmedOrder(order);
    }
  };

  return (
    <div className="space-y-4 p-3.5">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-[#FF5200] to-[#FF7A33] p-4 text-white">
        <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-extrabold uppercase">
          Campus Pre-booking • Great Lakes
        </span>
        <h1 className="mt-1.5 text-lg font-extrabold">Schedule Your Campus Lunch</h1>
        <p className="text-[11px] text-white/90">
          Add dishes across participating restaurants into one consolidated pre-booking cart.
        </p>
      </div>

      {/* Three Meal Windows: Lunch (Active), Snacks (Disabled), Dinner (Disabled) */}
      <section className="space-y-2">
        <h2 className="text-xs font-extrabold uppercase tracking-wider text-muted">
          Meal Windows
        </h2>
        <div className="space-y-2">
          {prebookWindows.map((win) => {
            const isActive = win.status === 'active';
            return (
              <div
                key={win.id}
                className={`rounded-2xl border p-3 transition ${
                  isActive
                    ? 'border-brand bg-white shadow-xs'
                    : 'border-ink/10 bg-ink/5 opacity-60 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-extrabold text-ink">{win.mealType}</span>
                    {isActive ? (
                      <span className="rounded-full bg-[#E8F8F0] px-2 py-0.5 text-[10px] font-extrabold text-[#1BA672]">
                        OPEN NOW
                      </span>
                    ) : (
                      <span className="rounded-full bg-ink/10 px-2 py-0.5 text-[10px] font-extrabold text-muted">
                        Opening Soon
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-bold text-ink">{win.deliverySlot}</span>
                </div>

                {isActive ? (
                  <p className="mt-1 text-[11px] text-muted">
                    Order between <strong>{win.orderWindowStart}</strong> –{' '}
                    <strong>{win.orderWindowEnd}</strong> • Expected delivery{' '}
                    <strong>{win.deliverySlot}</strong>
                  </p>
                ) : (
                  <p className="mt-1 text-[11px] text-muted">{win.anticipatedTiming}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Diet Filter */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {(['all', 'veg', 'non-veg'] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDietFilter(d)}
              className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
                dietFilter === d
                  ? 'bg-brand text-white'
                  : 'border border-ink/10 bg-white text-ink'
              }`}
            >
              {d === 'all' ? 'All Lunch Items' : d}
            </button>
          ))}
        </div>
        <span className="text-[10px] font-semibold text-muted">
          {filteredDishes.length} dishes
        </span>
      </div>

      {/* Multi-Item Dish List (Default Qty = 0) */}
      <div className="space-y-2.5">
        {filteredDishes.map((dish) => {
          const qty = prebookCart[dish.id] ?? 0;

          return (
            <div
              key={dish.id}
              className="flex items-center justify-between gap-2.5 rounded-2xl border border-ink/10 bg-white p-3 shadow-xs"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <FoodImage
                  src={dish.image}
                  alt={dish.name}
                  className="h-16 w-16 shrink-0 rounded-xl"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <DietBadge diet={dish.diet} showLabel={false} />
                    <span className="truncate text-[10px] font-bold text-brand">
                      {dish.restaurantName}
                    </span>
                  </div>
                  <p className="truncate text-xs font-extrabold text-ink">{dish.name}</p>
                  <div className="mt-1 flex items-center gap-1.5">
                    <span className="text-xs font-extrabold text-ink">₹{dish.prebookPrice}</span>
                    <span className="text-[10px] text-muted line-through">
                      ₹{dish.regularPrice}
                    </span>
                  </div>
                </div>
              </div>

              <div className="shrink-0">
                {qty === 0 ? (
                  <button
                    type="button"
                    onClick={() => setPrebookItemQty(dish.id, 1)}
                    className="inline-flex items-center gap-0.5 rounded-xl border border-ink/15 bg-white px-3 py-1.5 text-xs font-extrabold text-[#1BA672] shadow-xs hover:bg-[#1BA672] hover:text-white"
                  >
                    <Plus className="h-3.5 w-3.5" /> ADD
                  </button>
                ) : (
                  <QuantityStepper
                    size="sm"
                    min={0}
                    max={10}
                    value={qty}
                    onChange={(next) => setPrebookItemQty(dish.id, next)}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Consolidated Pre-booking Cart Bar */}
      {totalItems > 0 && (
        <div className="sticky bottom-2 z-10 flex items-center justify-between rounded-2xl bg-[#1BA672] px-4 py-3 text-white shadow-lg">
          <div>
            <p className="text-xs font-extrabold">
              {totalItems} {totalItems === 1 ? 'dish' : 'dishes'} • ₹{subtotal}
            </p>
            <p className="text-[10px] text-white/90">
              Lunch Window ({lunchWindow.deliverySlot})
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfirmedOrder(null);
              setCheckoutOpen(true);
            }}
            className="rounded-xl bg-white px-3.5 py-2 text-xs font-extrabold text-[#1BA672]"
          >
            Review &amp; Checkout →
          </button>
        </div>
      )}

      {/* Pre-booking Checkout Sheet */}
      {checkoutOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex max-h-[88vh] w-full max-w-[382px] flex-col overflow-hidden rounded-t-3xl bg-canvas shadow-2xl sm:rounded-3xl">
            <div className="flex items-center gap-2.5 border-b border-ink/10 bg-white px-4 py-3">
              <button
                type="button"
                onClick={() => {
                  setCheckoutOpen(false);
                  setConfirmedOrder(null);
                }}
                aria-label="Go back"
                className="rounded-full p-1 text-ink hover:bg-canvas"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <div>
                <h2 className="text-sm font-extrabold text-ink">
                  {confirmedOrder ? 'Pre-booking Confirmed' : 'Pre-booking Checkout'}
                </h2>
                <p className="text-[11px] text-muted">{lunchWindow.label}</p>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {confirmedOrder ? (
                <div className="space-y-3">
                  <div className="rounded-2xl border border-emerald-200 bg-white p-4 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-[#1BA672]" />
                    <h3 className="mt-2 text-base font-extrabold text-ink">
                      Pre-booked Order Confirmed!
                    </h3>
                    <p className="mt-0.5 text-xs text-muted">
                      Order ID:{' '}
                      <span className="font-mono font-bold text-ink">{confirmedOrder.id}</span>
                    </p>
                  </div>

                  <div className="rounded-2xl border border-ink/10 bg-white p-3.5 text-xs space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted">Lunch Window</span>
                      <span className="font-bold text-ink">{confirmedOrder.windowLabel}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">Expected Delivery</span>
                      <span className="font-bold text-[#1BA672]">
                        {confirmedOrder.deliverySlot}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">Campus Destination</span>
                      <span className="inline-flex items-center gap-1 font-bold text-ink">
                        <MapPin className="h-3 w-3 text-brand" /> {confirmedOrder.dropPoint}
                      </span>
                    </div>
                    <div className="border-t border-ink/8 pt-2 space-y-1">
                      {confirmedOrder.items.map((it) => (
                        <div key={it.dishId} className="flex justify-between text-muted">
                          <span>
                            {it.quantity}× {it.dishName}
                          </span>
                          <span className="font-semibold text-ink">
                            ₹{it.unitPrice * it.quantity}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between border-t border-ink/10 pt-2 text-sm font-extrabold text-ink">
                      <span>Paid ({confirmedOrder.paymentMethod})</span>
                      <span className="text-[#1BA672]">₹{confirmedOrder.totalPaid}</span>
                    </div>
                  </div>
                </div>
              ) : cartItems.length === 0 ? (
                <div className="rounded-2xl bg-white p-6 text-center">
                  <ShoppingBag className="mx-auto h-8 w-8 text-muted" />
                  <p className="mt-2 text-xs font-bold text-ink">Your pre-booking cart is empty</p>
                </div>
              ) : (
                <>
                  {/* Consolidated Cart Items */}
                  <div className="rounded-2xl border border-ink/10 bg-white p-3.5 space-y-2.5">
                    <h3 className="text-xs font-extrabold text-ink">
                      Selected Lunch Items ({totalItems})
                    </h3>
                    {cartItems.map(({ dish, qty }) => (
                      <div
                        key={dish.id}
                        className="flex items-center justify-between gap-2 border-t border-ink/6 pt-2.5 first:border-t-0 first:pt-0"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-bold text-ink">{dish.name}</p>
                          <p className="truncate text-[10px] text-muted">{dish.restaurantName}</p>
                          <p className="text-xs font-extrabold text-ink">
                            ₹{dish.prebookPrice * qty}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <QuantityStepper
                            size="sm"
                            min={0}
                            max={10}
                            value={qty}
                            onChange={(next) => setPrebookItemQty(dish.id, next)}
                          />
                          <button
                            type="button"
                            onClick={() => removePrebookItem(dish.id)}
                            aria-label={`Remove ${dish.name}`}
                            className="rounded-lg p-1.5 text-muted hover:text-red-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Delivery Destination & Window */}
                  <div className="rounded-2xl border border-ink/10 bg-white p-3.5 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-ink">
                      <Clock className="h-3.5 w-3.5 text-brand" />
                      <span>Delivery Slot: {lunchWindow.deliverySlot}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-muted">
                      <MapPin className="h-3.5 w-3.5 text-brand" />
                      <span>{dropPoint}</span>
                    </div>
                  </div>

                  {/* Payment & Bill Summary */}
                  <div className="rounded-2xl border border-ink/10 bg-white p-3.5 space-y-2.5 text-xs">
                    <div className="flex items-center gap-1.5 font-extrabold text-ink">
                      <CreditCard className="h-3.5 w-3.5 text-brand" />
                      <span>Payment Method</span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {PAYMENT_METHODS.map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setPaymentMethod(m)}
                          className={`rounded-xl border px-2 py-1.5 text-[10px] font-bold ${
                            paymentMethod === m
                              ? 'border-brand bg-salt text-brand'
                              : 'border-ink/10 bg-canvas text-muted'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-1 border-t border-ink/8 pt-2">
                      <div className="flex justify-between text-muted">
                        <span>Item Subtotal</span>
                        <span className="font-semibold text-ink">₹{subtotal}</span>
                      </div>
                      <div className="flex justify-between text-[#1BA672]">
                        <span>Pre-booking Savings</span>
                        <span className="font-bold">-₹{regularTotal - subtotal}</span>
                      </div>
                      <div className="flex justify-between text-muted">
                        <span>Campus Delivery Fee</span>
                        <span className="font-semibold text-ink">
                          {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                        </span>
                      </div>
                      <div className="flex justify-between border-t border-ink/10 pt-2 text-sm font-extrabold text-ink">
                        <span>To Pay</span>
                        <span className="text-[#1BA672]">₹{totalPayable}</span>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {!confirmedOrder && cartItems.length > 0 && (
              <div className="border-t border-ink/10 bg-white p-3.5">
                <button
                  type="button"
                  onClick={handleCheckoutSubmit}
                  className="w-full rounded-2xl bg-[#1BA672] py-3 text-xs font-extrabold text-white hover:bg-[#158F61]"
                >
                  Place Pre-booked Order • ₹{totalPayable}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
