import { ArrowLeft, Clock, Info, MapPin, Star, TrendingUp } from 'lucide-react';
import { useCampusLoop } from '../context/CampusLoopContext';
import { RESTAURANT_MENU_ITEMS } from '../data/restaurants';
import { DietBadge } from './ui/DietBadge';
import { FoodImage } from './ui/FoodImage';
import { QuantityStepper } from './ui/QuantityStepper';

export function RestaurantDetailSheet() {
  const {
    activeRestaurant,
    setActiveRestaurant,
    foodCart,
    addMenuItemToCart,
    updateFoodCartQty,
  } = useCampusLoop();

  if (!activeRestaurant) return null;

  const menuItems = RESTAURANT_MENU_ITEMS.filter(
    (m) => m.restaurantId === activeRestaurant.id
  );
  const tracker = activeRestaurant.qualityTracker;
  const displayRating =
    tracker.currentWeeklyRating ?? tracker.mostRecentHistoricalRating;

  const getCartQty = (id: string) => foodCart.find((c) => c.id === id)?.quantity ?? 0;

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col bg-canvas"
      role="dialog"
      aria-modal="true"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-ink/10 bg-surface px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => setActiveRestaurant(null)}
            aria-label="Go back"
            className="rounded-full p-1 text-ink hover:bg-canvas"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div className="min-w-0">
            <h2 className="truncate text-sm font-extrabold text-ink">
              {activeRestaurant.name}
            </h2>
            <p className="truncate text-[11px] text-muted">
              {activeRestaurant.locality} • {activeRestaurant.distanceKm} km •{' '}
              {activeRestaurant.deliveryEta}
            </p>
          </div>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 space-y-4 overflow-y-auto p-3.5 pb-24">
        {/* Restaurant Quality Tracker (Food + Dineout Combined) */}
        <section className="rounded-2xl border border-ink/10 bg-surface p-3.5 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1 rounded-full bg-salt px-2 py-0.5 text-[10px] font-extrabold text-brand">
                <TrendingUp className="h-3 w-3" />
                Quality Tracker (Food + Dineout)
              </div>
              <p className="mt-1 text-xs font-bold text-ink">
                {tracker.isHistoricalFallback
                  ? 'Most Recent Historical Rating'
                  : 'Weekly Combined Rating'}
              </p>
            </div>
            <div className="flex items-center gap-1 rounded-xl bg-emerald-600 px-2.5 py-1 text-white">
              <Star className="h-3.5 w-3.5 fill-white" />
              <span className="text-sm font-extrabold">{displayRating}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl bg-canvas p-2.5">
              <p className="text-[10px] text-muted">Food Delivery Quality</p>
              <p className="text-sm font-extrabold text-ink">{tracker.foodQualityScore} ★</p>
            </div>
            <div className="rounded-xl bg-canvas p-2.5">
              <p className="text-[10px] text-muted">Dineout Experience</p>
              <p className="text-sm font-extrabold text-ink">{tracker.dineoutExperienceScore} ★</p>
            </div>
          </div>

          {/* Mini Rating Trend Graph */}
          <div>
            <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-muted">
              4-Week Combined Trend
            </p>
            <div className="grid grid-cols-4 gap-2 items-end h-16 rounded-xl bg-canvas p-2">
              {tracker.trend.map((pt) => {
                const heightPct = Math.max(25, Math.min(100, ((pt.combinedRating - 3.0) / 2.0) * 100));
                return (
                  <div key={pt.week} className="flex flex-col items-center justify-end h-full gap-0.5">
                    <span className="text-[9px] font-bold text-ink">{pt.combinedRating}</span>
                    <div
                      className="w-full max-w-[26px] rounded-t-md bg-brand"
                      style={{ height: `${heightPct}%` }}
                    />
                    <span className="text-[9px] text-muted">{pt.week}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="flex items-start gap-1.5 text-[10px] leading-snug text-muted">
            <Info className="mt-0.5 h-3 w-3 shrink-0 text-brand" />
            <span>{tracker.contextNote} (Simulated demonstration rating)</span>
          </p>
        </section>

        {/* Menu Items */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-ink">
              Menu ({menuItems.length} items)
            </h3>
            <span className="inline-flex items-center gap-1 text-[11px] text-muted">
              <MapPin className="h-3 w-3 text-brand" /> {activeRestaurant.locality}
            </span>
          </div>

          {menuItems.map((item) => {
            const qty = getCartQty(item.id);
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-ink/8 bg-surface p-3"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <FoodImage
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 shrink-0 rounded-xl"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <DietBadge diet={item.diet} showLabel={false} />
                      {item.isBestseller && (
                        <span className="text-[10px] font-extrabold text-brand">
                          ★ Bestseller
                        </span>
                      )}
                    </div>
                    <p className="truncate text-xs font-extrabold text-ink">{item.name}</p>
                    <p className="line-clamp-1 text-[10px] text-muted">{item.description}</p>
                    <p className="mt-1 text-xs font-extrabold text-ink">₹{item.price}</p>
                  </div>
                </div>

                <div className="shrink-0">
                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => addMenuItemToCart(item)}
                      className="rounded-xl border border-brand/30 bg-surface px-3 py-1.5 text-xs font-extrabold text-brand hover:bg-brand hover:text-white"
                    >
                      ADD
                    </button>
                  ) : (
                    <QuantityStepper
                      size="sm"
                      value={qty}
                      onChange={(next) => updateFoodCartQty(item.id, next)}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </section>

        <div className="flex items-center gap-1.5 text-[10px] text-muted">
          <Clock className="h-3 w-3 text-brand" />
          <span>Simulated campus delivery estimate for Great Lakes, Chennai.</span>
        </div>
      </div>
    </div>
  );
}
