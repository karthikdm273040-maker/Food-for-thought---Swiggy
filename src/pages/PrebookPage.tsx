import { CheckCircle2, PackageCheck, Settings2, Users } from 'lucide-react';
import { useState } from 'react';
import { DietBadge } from '../components/ui/DietBadge';
import { FoodImage } from '../components/ui/FoodImage';
import { QuantityStepper } from '../components/ui/QuantityStepper';
import { SimulationModal } from '../components/ui/SimulationModal';
import { useCampusLoop } from '../context/CampusLoopContext';
import { PREBOOK_DISHES } from '../data/prebooking';
import type { PrebookDish, PrebookOrderRecord } from '../types/campus';

export function PrebookPage() {
  const {
    dropPoint,
    prebookWindows,
    updatePrebookWindowTimes,
    prebookOrders,
    placePrebookOrder,
    advancePrebookBatchStatus,
  } = useCampusLoop();

  const [selectedWindowId, setSelectedWindowId] = useState(prebookWindows[0].id);
  const [dietFilter, setDietFilter] = useState<'all' | 'veg' | 'non-veg'>('all');
  const [showScheduleConfig, setShowScheduleConfig] = useState(false);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<PrebookOrderRecord | null>(null);

  const activeWindow =
    prebookWindows.find((w) => w.id === selectedWindowId) ?? prebookWindows[0];

  const dishes = PREBOOK_DISHES.filter((d) => {
    if (!d.windowIds.includes(activeWindow.id)) return false;
    if (dietFilter !== 'all' && d.diet !== dietFilter) return false;
    return true;
  });

  const batchPct = Math.min(
    100,
    Math.round((activeWindow.currentBatchOrders / activeWindow.batchTargetOrders) * 100)
  );

  const handleConfirmPrebook = (dish: PrebookDish) => {
    const qty = quantities[dish.id] ?? 1;
    const record = placePrebookOrder(dish, activeWindow.id, qty);
    if (record) {
      setConfirmedOrder(record);
      setQuantities((prev) => ({ ...prev, [dish.id]: 1 }));
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-[#FF5200] to-[#FF7A33] p-4 text-white">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-extrabold uppercase">
            Campus Pre-booking
          </span>
          <button
            type="button"
            onClick={() => setShowScheduleConfig((v) => !v)}
            className="inline-flex items-center gap-1 rounded-lg bg-white/20 px-2 py-1 text-[10px] font-bold hover:bg-white/30"
          >
            <Settings2 className="h-3 w-3" />
            Configure Times
          </button>
        </div>
        <h1 className="mt-1.5 text-lg font-extrabold">Schedule &amp; Pool Campus Meals</h1>
        <p className="text-[11px] text-white/90">
          Drop at <strong>{dropPoint}</strong> • Individual checkout, operationally batched delivery
        </p>
      </div>

      {/* Meal Window Tabs */}
      <div className="grid grid-cols-3 gap-2">
        {prebookWindows.map((win) => {
          const active = win.id === activeWindow.id;
          return (
            <button
              key={win.id}
              type="button"
              onClick={() => setSelectedWindowId(win.id)}
              className={`rounded-2xl border p-2.5 text-left transition ${
                active
                  ? 'border-brand bg-salt/60'
                  : 'border-ink/10 bg-surface hover:border-brand/40'
              }`}
            >
              <p className="text-[11px] font-extrabold text-ink">{win.mealType}</p>
              <p className="text-[10px] text-muted">{win.deliverySlot}</p>
            </button>
          );
        })}
      </div>

      {/* Configurable Start & End Times */}
      {showScheduleConfig && (
        <div className="rounded-2xl border border-brand/25 bg-surface p-3.5 space-y-2">
          <p className="text-xs font-extrabold text-ink">
            Configure Pre-booking Window ({activeWindow.mealType})
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <label className="block text-[10px] font-bold text-muted">Start Time</label>
              <input
                type="time"
                value={activeWindow.orderWindowStart}
                onChange={(e) =>
                  updatePrebookWindowTimes(
                    activeWindow.id,
                    e.target.value,
                    activeWindow.orderWindowEnd
                  )
                }
                className="mt-1 w-full rounded-xl border border-ink/15 bg-canvas px-2.5 py-1.5 text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-muted">Cutoff Time</label>
              <input
                type="time"
                value={activeWindow.orderWindowEnd}
                onChange={(e) =>
                  updatePrebookWindowTimes(
                    activeWindow.id,
                    activeWindow.orderWindowStart,
                    e.target.value
                  )
                }
                className="mt-1 w-full rounded-xl border border-ink/15 bg-canvas px-2.5 py-1.5 text-xs font-bold"
              />
            </div>
          </div>
        </div>
      )}

      {/* Batch Formation Indicator */}
      <div className="rounded-2xl border border-ink/10 bg-surface p-3.5 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 font-extrabold text-ink">
            <Users className="h-4 w-4 text-brand" />
            Batch Formation ({activeWindow.currentBatchOrders}/{activeWindow.batchTargetOrders})
          </span>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
            Save ~₹{activeWindow.estimatedDeliverySavings} delivery
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-canvas">
          <div
            className="h-full rounded-full bg-brand transition-all"
            style={{ width: `${batchPct}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] text-muted">
          <span>
            Order window: {activeWindow.orderWindowStart} – {activeWindow.orderWindowEnd}
          </span>
          <span>Drop: {activeWindow.deliverySlot}</span>
        </div>
      </div>

      {/* Diet Filter */}
      <div className="flex gap-2">
        {(['all', 'veg', 'non-veg'] as const).map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDietFilter(d)}
            className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
              dietFilter === d
                ? 'bg-brand text-white'
                : 'border border-ink/10 bg-surface text-ink'
            }`}
          >
            {d === 'all' ? 'All' : d}
          </button>
        ))}
      </div>

      {/* Participating Pre-book Dishes */}
      <div className="space-y-2.5">
        {dishes.map((dish) => {
          const qty = quantities[dish.id] ?? 1;
          const savings = (dish.regularPrice - dish.prebookPrice) * qty;

          return (
            <div
              key={dish.id}
              className="rounded-2xl border border-ink/10 bg-surface p-3 shadow-xs space-y-2.5"
            >
              <div className="flex items-start gap-3">
                <FoodImage
                  src={dish.image}
                  alt={dish.name}
                  className="h-18 w-18 shrink-0 rounded-xl"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <DietBadge diet={dish.diet} showLabel={false} />
                    <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">
                      Save ₹{savings}
                    </span>
                  </div>
                  <h3 className="mt-0.5 truncate text-xs font-extrabold text-ink">{dish.name}</h3>
                  <p className="truncate text-[10px] font-semibold text-brand">
                    {dish.restaurantName}
                  </p>
                  <p className="line-clamp-1 text-[10px] text-muted">{dish.description}</p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-ink/6 pt-2">
                <div>
                  <span className="text-sm font-extrabold text-ink">
                    ₹{dish.prebookPrice * qty}
                  </span>
                  <span className="ml-1.5 text-[11px] text-muted line-through">
                    ₹{dish.regularPrice * qty}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <QuantityStepper
                    size="sm"
                    min={1}
                    max={5}
                    value={qty}
                    onChange={(next) => setQuantities((prev) => ({ ...prev, [dish.id]: next }))}
                  />
                  <button
                    type="button"
                    onClick={() => handleConfirmPrebook(dish)}
                    className="rounded-xl bg-brand px-3 py-1.5 text-xs font-extrabold text-white hover:bg-brand-hover"
                  >
                    Pre-book
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Pre-booked Orders & Batch Tracking */}
      {prebookOrders.length > 0 && (
        <section className="space-y-2 pt-2">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-muted">
            Your Pre-booked Batches
          </h2>
          {prebookOrders.map((ord) => (
            <div
              key={ord.id}
              className="rounded-2xl border border-ink/10 bg-surface p-3.5 text-xs space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-ink">{ord.id}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-salt px-2 py-0.5 text-[10px] font-bold text-brand">
                  <PackageCheck className="h-3 w-3" /> {ord.batchStatus}
                </span>
              </div>
              <p className="font-extrabold text-ink">
                {ord.quantity}× {ord.dishName}
              </p>
              <p className="text-[11px] text-muted">
                {ord.restaurantName} • {ord.deliverySlot} • Batch {ord.batchCode}
              </p>
              <div className="flex items-center justify-between border-t border-ink/8 pt-2">
                <span className="font-bold text-emerald-700">
                  Est. Savings: ₹{ord.estimatedSavings}
                </span>
                {ord.batchStatus !== 'Out for Campus Drop' && (
                  <button
                    type="button"
                    onClick={() => advancePrebookBatchStatus(ord.id)}
                    className="rounded-lg border border-brand/30 bg-canvas px-2.5 py-1 text-[10px] font-extrabold text-brand"
                  >
                    Simulate Next Stage →
                  </button>
                )}
              </div>
            </div>
          ))}
        </section>
      )}

      <SimulationModal
        open={Boolean(confirmedOrder)}
        onClose={() => setConfirmedOrder(null)}
        title="Pre-booking Confirmed"
        subtitle={confirmedOrder?.restaurantName}
        badgeText="Batch Reserved"
      >
        {confirmedOrder && (
          <div className="space-y-2 rounded-xl bg-canvas p-3.5 text-xs">
            <div className="flex justify-between">
              <span className="text-muted">Order ID</span>
              <span className="font-mono font-bold text-ink">{confirmedOrder.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Dish</span>
              <span className="font-semibold">
                {confirmedOrder.quantity}× {confirmedOrder.dishName}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Delivery Slot</span>
              <span className="font-semibold">{confirmedOrder.deliverySlot}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Batch Status</span>
              <span className="inline-flex items-center gap-1 font-bold text-brand">
                <CheckCircle2 className="h-3.5 w-3.5" /> {confirmedOrder.batchStatus}
              </span>
            </div>
            <div className="flex justify-between border-t border-ink/10 pt-2">
              <span className="font-bold text-emerald-700">Estimated Savings</span>
              <span className="font-extrabold text-emerald-700">
                ₹{confirmedOrder.estimatedSavings}
              </span>
            </div>
          </div>
        )}
      </SimulationModal>
    </div>
  );
}
