import { Clock, Leaf, Plus, ShieldAlert, Truck } from 'lucide-react';
import { useState } from 'react';
import { DietBadge } from '../components/ui/DietBadge';
import { FoodImage } from '../components/ui/FoodImage';
import { QuantityStepper } from '../components/ui/QuantityStepper';
import { useCampusLoop } from '../context/CampusLoopContext';

export function FoodRescuePage() {
  const {
    rescueMeals,
    foodCart,
    addRescueMealToCart,
    updateFoodCartQty,
    isCampusAccessExpired,
    setActiveTab,
    setActiveVertical,
  } = useCampusLoop();

  const [dietFilter, setDietFilter] = useState<'all' | 'veg' | 'non-veg'>('all');

  if (isCampusAccessExpired) {
    return (
      <div className="p-4">
        <div className="rounded-3xl border border-red-200 bg-white p-6 text-center space-y-3">
          <ShieldAlert className="mx-auto h-10 w-10 text-red-600" />
          <h1 className="text-base font-extrabold text-ink">Campus Access Expired</h1>
          <p className="text-xs text-muted">
            Campus Food Rescue is available only during active institutional enrolment (Aug 2026 –
            May 2027).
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

  const filteredMeals = rescueMeals.filter((meal) => {
    if (dietFilter !== 'all' && meal.diet !== dietFilter) return false;
    return true;
  });

  const getCartQty = (id: string) => foodCart.find((c) => c.id === id)?.quantity ?? 0;

  return (
    <div className="space-y-4">
      {/* Header Banner */}
      <div className="rounded-2xl border border-brand/20 bg-gradient-to-r from-salt to-surface p-4">
        <div className="inline-flex items-center gap-1 rounded-full bg-brand px-2.5 py-0.5 text-[10px] font-extrabold text-white">
          <Leaf className="h-3 w-3" />
          Good Food. Less Waste. • 40% OFF
        </div>
        <h1 className="mt-1.5 text-lg font-extrabold text-ink">Campus Food Rescue</h1>
        <p className="mt-0.5 text-xs text-muted">
          Surplus portions from Mahabalipuram &amp; Manamai kitchens delivered via regular
          restaurant delivery.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {(['all', 'veg', 'non-veg'] as const).map((diet) => (
          <button
            key={diet}
            type="button"
            onClick={() => setDietFilter(diet)}
            className={`rounded-full px-3.5 py-1 text-xs font-bold capitalize transition ${
              dietFilter === diet
                ? 'bg-brand text-white'
                : 'border border-ink/10 bg-surface text-ink hover:bg-salt'
            }`}
          >
            {diet === 'all' ? 'All Meals' : diet}
          </button>
        ))}
      </div>

      {/* Rescue Meals List */}
      <div className="space-y-3">
        {filteredMeals.map((meal) => {
          const qty = getCartQty(meal.id);
          const soldOut = meal.portionsLeft === 0;

          return (
            <div
              key={meal.id}
              className="overflow-hidden rounded-2xl border border-ink/10 bg-surface shadow-xs"
            >
              <div className="flex gap-3 p-3">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl">
                  <FoodImage src={meal.image} alt={meal.title} className="h-full w-full" />
                  <span className="absolute left-1.5 top-1.5 rounded bg-brand px-1.5 py-0.5 text-[9px] font-extrabold text-white">
                    40% OFF
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <DietBadge diet={meal.diet} showLabel={false} />
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        soldOut
                          ? 'bg-ink/10 text-muted'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {soldOut ? 'Sold Out' : `${meal.portionsLeft} left`}
                    </span>
                  </div>

                  <h2 className="mt-1 truncate text-sm font-extrabold text-ink">{meal.title}</h2>
                  <p className="truncate text-[11px] font-semibold text-brand">
                    {meal.restaurant} • {meal.locality}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-[11px] text-muted">{meal.description}</p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-ink/6 bg-canvas/60 px-3 py-2 text-[10px] text-muted">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3 text-brand" /> {meal.reservationDeadline}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Truck className="h-3 w-3 text-brand" /> {meal.deliveryEta}
                </span>
              </div>

              <div className="flex items-center justify-between border-t border-ink/8 px-3 py-2.5">
                <div>
                  <span className="text-base font-extrabold text-ink">₹{meal.rescuePrice}</span>
                  <span className="ml-1.5 text-xs text-muted line-through">
                    ₹{meal.originalPrice}
                  </span>
                </div>

                {soldOut ? (
                  <span className="text-xs font-bold text-muted">Unavailable</span>
                ) : qty === 0 ? (
                  <button
                    type="button"
                    onClick={() => addRescueMealToCart(meal)}
                    className="inline-flex items-center gap-1 rounded-xl bg-brand px-3.5 py-1.5 text-xs font-extrabold text-white transition hover:bg-brand-hover"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add to Cart
                  </button>
                ) : (
                  <QuantityStepper
                    size="sm"
                    max={meal.portionsLeft}
                    value={qty}
                    onChange={(next) => updateFoodCartQty(meal.id, next)}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
