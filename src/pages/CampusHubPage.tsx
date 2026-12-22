import {
  ChevronRight,
  Clock,
  Leaf,
  Plus,
  Search,
  Sparkles,
  Star,
  TrendingUp,
} from 'lucide-react';
import { useState } from 'react';
import { DietBadge } from '../components/ui/DietBadge';
import { FoodImage } from '../components/ui/FoodImage';
import { QuantityStepper } from '../components/ui/QuantityStepper';
import { useCampusLoop } from '../context/CampusLoopContext';
import { RESTAURANT_MENU_ITEMS, RESTAURANTS } from '../data/restaurants';
import type { FoodCategory } from '../types/campus';

const CATEGORY_STRIP: {
  id: 'All' | 'Rescue' | FoodCategory;
  label: string;
  image: string;
  isSpecial?: boolean;
}[] = [
  {
    id: 'All',
    label: 'All',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'Rescue',
    label: '40% Rescue',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=200&q=80',
    isSpecial: true,
  },
  {
    id: 'Biryani',
    label: 'Biryani',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'South Indian',
    label: 'South Indian',
    image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'Pizza',
    label: 'Pizza',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'Burgers',
    label: 'Burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'Coastal & Seafood',
    label: 'Coastal',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'Chinese',
    label: 'Chinese',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'Desserts & Bakery',
    label: 'Desserts',
    image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=200&q=80',
  },
];

export function CampusHubPage() {
  const {
    setActiveTab,
    setActiveRestaurant,
    rescueMeals,
    foodCart,
    addMenuItemToCart,
    addRescueMealToCart,
    updateFoodCartQty,
    prebookWindows,
  } = useCampusLoop();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | FoodCategory>('All');
  const [vegOnly, setVegOnly] = useState(false);

  const q = searchQuery.trim().toLowerCase();

  const filteredRestaurants = RESTAURANTS.filter((rest) => {
    if (selectedCategory !== 'All' && rest.primaryCategory !== selectedCategory) return false;
    if (
      q &&
      !rest.name.toLowerCase().includes(q) &&
      !rest.cuisine.toLowerCase().includes(q) &&
      !rest.locality.toLowerCase().includes(q)
    ) {
      return false;
    }
    return true;
  });

  const popularDishes = RESTAURANT_MENU_ITEMS.filter((item) => {
    if (!item.isBestseller) return false;
    if (vegOnly && item.diet !== 'veg') return false;
    if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
    if (
      q &&
      !item.name.toLowerCase().includes(q) &&
      !item.restaurantName.toLowerCase().includes(q)
    ) {
      return false;
    }
    return true;
  }).slice(0, 8);

  const featuredRescue = rescueMeals.filter((m) => m.portionsLeft > 0).slice(0, 5);
  const getCartQty = (id: string) => foodCart.find((c) => c.id === id)?.quantity ?? 0;

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search biryani, Mahabalipuram, dosa..."
          className="w-full rounded-2xl border border-ink/10 bg-surface py-2.5 pl-10 pr-4 text-xs font-medium text-ink shadow-xs outline-none focus:border-brand"
        />
      </div>

      {/* Prominent Campus Pre-booking Promotional Ribbon */}
      <button
        type="button"
        onClick={() => setActiveTab('prebook')}
        className="flex w-full items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#FF5200] to-[#FF7A33] p-3.5 text-left text-white shadow-sm transition hover:opacity-95"
      >
        <div className="min-w-0">
          <div className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-extrabold uppercase">
            <Clock className="h-3 w-3" /> Campus Pre-booking
          </div>
          <p className="mt-1 text-sm font-extrabold leading-tight">
            Batch Lunch &amp; Dinner • Save up to ₹45
          </p>
          <p className="mt-0.5 text-[11px] text-white/90">
            {prebookWindows[0]?.currentBatchOrders}/{prebookWindows[0]?.batchTargetOrders} orders in
            next {prebookWindows[0]?.mealType} pool
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-0.5 rounded-xl bg-white px-2.5 py-1.5 text-[11px] font-extrabold text-brand">
          Pre-book <ChevronRight className="h-3.5 w-3.5" />
        </span>
      </button>

      {/* Food Categories & Food Rescue Carousel */}
      <section aria-label="Food categories">
        <div className="flex gap-3 overflow-x-auto pb-1">
          {CATEGORY_STRIP.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  if (cat.id === 'Rescue') {
                    setActiveTab('rescue');
                  } else {
                    setSelectedCategory(cat.id);
                  }
                }}
                className="flex shrink-0 flex-col items-center gap-1"
              >
                <div
                  className={`relative h-14 w-14 overflow-hidden rounded-full border-2 p-0.5 transition ${
                    cat.isSpecial
                      ? 'border-emerald-600'
                      : isSelected
                        ? 'border-brand'
                        : 'border-transparent'
                  }`}
                >
                  <FoodImage
                    src={cat.image}
                    alt={cat.label}
                    className="h-full w-full rounded-full"
                  />
                </div>
                <span
                  className={`text-[10px] font-bold ${
                    cat.isSpecial
                      ? 'text-emerald-700'
                      : isSelected
                        ? 'text-brand'
                        : 'text-ink'
                  }`}
                >
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Horizontal Promotional Offers Carousel */}
      <section aria-label="Campus offers">
        <div className="flex gap-2.5 overflow-x-auto pb-1">
          <div className="w-64 shrink-0 rounded-2xl border border-brand/20 bg-salt/70 p-3">
            <span className="rounded-md bg-brand px-1.5 py-0.5 text-[9px] font-extrabold text-white">
              PILOT OFFER
            </span>
            <p className="mt-1 text-xs font-extrabold text-ink">40% OFF Surplus Meals</p>
            <p className="text-[10px] text-muted">Evening Food Rescue from nearby kitchens</p>
          </div>
          <div className="w-64 shrink-0 rounded-2xl border border-ink/10 bg-surface p-3">
            <span className="inline-flex items-center gap-1 rounded-md bg-ink px-1.5 py-0.5 text-[9px] font-extrabold text-white">
              <Sparkles className="h-2.5 w-2.5" /> CHECKOUT PAIRING
            </span>
            <p className="mt-1 text-xs font-extrabold text-ink">Complete Meal + Instamart</p>
            <p className="text-[10px] text-muted">Raita, brownies &amp; cold drinks at checkout</p>
          </div>
        </div>
      </section>

      {/* Campus Food Rescue Horizontal Strip */}
      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-1.5 text-sm font-extrabold text-ink">
            <Leaf className="h-4 w-4 text-emerald-600" />
            Food Rescue • 40% Off
          </h2>
          <button
            type="button"
            onClick={() => setActiveTab('rescue')}
            className="text-[11px] font-extrabold text-brand"
          >
            View all ({rescueMeals.length}) →
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-1">
          {featuredRescue.map((meal) => {
            const qty = getCartQty(meal.id);
            return (
              <div
                key={meal.id}
                className="w-44 shrink-0 overflow-hidden rounded-2xl border border-ink/10 bg-surface shadow-xs"
              >
                <div className="relative h-24 w-full">
                  <FoodImage src={meal.image} alt={meal.title} className="h-full w-full" />
                  <span className="absolute left-2 top-2 rounded bg-brand px-1.5 py-0.5 text-[9px] font-extrabold text-white">
                    40% OFF
                  </span>
                  <span className="absolute bottom-1.5 right-1.5 rounded bg-ink/80 px-1.5 py-0.5 text-[9px] font-bold text-white">
                    {meal.portionsLeft} left
                  </span>
                </div>
                <div className="p-2.5">
                  <p className="truncate text-xs font-extrabold text-ink">{meal.title}</p>
                  <p className="truncate text-[10px] text-muted">{meal.restaurant}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-extrabold text-ink">₹{meal.rescuePrice}</span>
                      <span className="ml-1 text-[10px] text-muted line-through">
                        ₹{meal.originalPrice}
                      </span>
                    </div>
                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => addRescueMealToCart(meal)}
                        className="rounded-lg border border-brand/30 bg-salt/60 px-2 py-1 text-[10px] font-extrabold text-brand hover:bg-brand hover:text-white"
                      >
                        <Plus className="inline h-3 w-3" /> Add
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
              </div>
            );
          })}
        </div>
      </section>

      {/* Popular Dishes Near Great Lakes */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-ink">Popular Dishes</h2>
          <label className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-bold text-ink">
            <input
              type="checkbox"
              checked={vegOnly}
              onChange={(e) => setVegOnly(e.target.checked)}
              className="h-3.5 w-3.5 accent-emerald-600"
            />
            Veg Only
          </label>
        </div>

        <div className="space-y-2">
          {popularDishes.map((item) => {
            const qty = getCartQty(item.id);
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2.5 rounded-2xl border border-ink/8 bg-surface p-2.5 shadow-xs"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <FoodImage
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 shrink-0 rounded-xl"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <DietBadge diet={item.diet} showLabel={false} />
                      <span className="text-[10px] font-bold text-emerald-700">
                        ★ {item.rating}
                      </span>
                      <span className="text-[10px] text-muted">• {item.deliveryEta}</span>
                    </div>
                    <p className="truncate text-xs font-extrabold text-ink">{item.name}</p>
                    <p className="truncate text-[10px] text-muted">{item.restaurantName}</p>
                    <p className="mt-0.5 text-xs font-extrabold text-ink">₹{item.price}</p>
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
        </div>
      </section>

      {/* All 26 Mahabalipuram & Manamai Restaurants */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-ink">
            Restaurants Near Great Lakes ({filteredRestaurants.length})
          </h2>
          <span className="text-[10px] text-muted">Tap for menu &amp; quality tracker</span>
        </div>

        <div className="space-y-3">
          {filteredRestaurants.map((rest) => {
            const trackerRating =
              rest.qualityTracker.currentWeeklyRating ??
              rest.qualityTracker.mostRecentHistoricalRating;

            return (
              <button
                key={rest.id}
                type="button"
                onClick={() => setActiveRestaurant(rest)}
                className="flex w-full items-center gap-3 rounded-2xl border border-ink/8 bg-surface p-2.5 text-left shadow-xs transition hover:border-brand/40"
              >
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl">
                  <FoodImage src={rest.image} alt={rest.name} className="h-full w-full" />
                  {rest.offerText && (
                    <span className="absolute bottom-1 left-1 right-1 truncate rounded bg-ink/85 px-1.5 py-0.5 text-center text-[9px] font-extrabold text-white">
                      {rest.offerText}
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-start justify-between gap-1">
                    <h3 className="truncate text-sm font-extrabold text-ink">{rest.name}</h3>
                    {rest.isGourmet && (
                      <span className="shrink-0 rounded bg-ink px-1.5 py-0.5 text-[9px] font-bold text-white">
                        GOURMET
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                    <span className="inline-flex items-center gap-0.5 rounded bg-emerald-600 px-1.5 py-0.2 text-white">
                      <Star className="h-2.5 w-2.5 fill-white" />
                      {rest.rating}
                    </span>
                    <span className="text-ink">• {rest.deliveryEta}</span>
                    <span className="text-muted">• {rest.locality}</span>
                  </div>

                  <p className="truncate text-[11px] text-muted">{rest.cuisine}</p>

                  <div className="flex items-center justify-between pt-0.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-salt px-2 py-0.5 text-[10px] font-bold text-brand">
                      <TrendingUp className="h-2.5 w-2.5" />
                      {rest.qualityTracker.isHistoricalFallback
                        ? `Historical ${trackerRating}★`
                        : `Weekly ${trackerRating}★`}
                    </span>
                    <span className="text-[10px] font-semibold text-muted">
                      ₹{rest.priceForTwo} for two
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <p className="pt-1 text-center text-[10px] text-muted">
        Simulated Mahabalipuram &amp; Manamai restaurant listings for Great Lakes, Chennai.
      </p>
    </div>
  );
}
