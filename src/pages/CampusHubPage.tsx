import {
  ChevronRight,
  Cpu,
  GraduationCap,
  Heart,
  Leaf,
  Mic,
  Search,
  Star,
  TrendingUp,
} from 'lucide-react';
import { useState } from 'react';
import { DietBadge } from '../components/ui/DietBadge';
import { FoodImage } from '../components/ui/FoodImage';
import { QuantityStepper } from '../components/ui/QuantityStepper';
import { useCampusLoop } from '../context/CampusLoopContext';
import { campusDataProvider } from '../services/dataProvider';
import type { FoodCategory } from '../types/campus';
import { InstamartPage } from './InstamartPage';

const SUB_TABS = [
  { id: 'all', label: 'All' },
  { id: 'gourmet', label: 'Gourmet' },
  { id: 'offers', label: 'Offers' },
  { id: 'rescue', label: 'Food Rescue' },
  { id: 'vending', label: 'Vending' },
  { id: 'healthy', label: 'EatRight' },
] as const;

const CATEGORY_CAROUSEL: { id: 'All' | FoodCategory; label: string; image: string }[] = [
  { id: 'All', label: 'All', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=180&q=80' },
  { id: 'Biryani', label: 'Biryani', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=180&q=80' },
  { id: 'South Indian', label: 'South Indian', image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=180&q=80' },
  { id: 'Pizza', label: 'Pizza', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=180&q=80' },
  { id: 'Burgers', label: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=180&q=80' },
  { id: 'North Indian', label: 'North Indian', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=180&q=80' },
  { id: 'Chinese', label: 'Chinese', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=180&q=80' },
  { id: 'Bowls', label: 'Bowls', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=180&q=80' },
  { id: 'Desserts & Bakery', label: 'Bakery', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=180&q=80' },
];

export function CampusHubPage() {
  const {
    activeVertical,
    setActiveVertical,
    setActiveTab,
    setActiveRestaurant,
    rescueMeals,
    foodCart,
    addMenuItemToCart,
    updateFoodCartQty,
  } = useCampusLoop();

  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<(typeof SUB_TABS)[number]['id']>('all');
  const [selectedCategory, setSelectedCategory] = useState<'All' | FoodCategory>('All');
  const [likedIds, setLikedIds] = useState<string[]>([]);

  if (activeVertical === 'instamart') {
    return <InstamartPage />;
  }

  if (activeVertical === 'dineout') {
    const dineoutSpots = campusDataProvider.getRestaurants().slice(0, 8);
    return (
      <div className="min-h-full bg-[#121318] px-3.5 py-4 text-white space-y-4">
        <div className="rounded-2xl bg-gradient-to-br from-[#0F3D24] to-[#1A1D24] p-4 border border-white/10">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-300">
            Swiggy Dineout • ECR &amp; Mahabalipuram
          </span>
          <h2 className="mt-1 text-lg font-extrabold">Up to 50% OFF on Coastal Dining</h2>
          <p className="mt-0.5 text-xs text-white/75">
            Book tables near Mahabalipuram &amp; view combined Food + Dineout quality scores.
          </p>
        </div>

        <div className="space-y-2.5">
          {dineoutSpots.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setActiveRestaurant(r)}
              className="flex w-full items-center gap-3 rounded-2xl bg-[#1C1E26] p-3 text-left border border-white/10"
            >
              <FoodImage src={r.image} alt={r.name} className="h-16 w-16 shrink-0 rounded-xl" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-extrabold">{r.name}</p>
                <p className="truncate text-[11px] text-white/70">
                  {r.locality} • ₹{r.priceForTwo} for two
                </p>
                <span className="mt-1 inline-block rounded bg-emerald-600/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                  Dineout {r.qualityTracker.dineoutExperienceScore} ★
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (activeVertical === 'scenes') {
    return (
      <div className="p-4 space-y-4">
        <div className="rounded-2xl bg-gradient-to-r from-[#282C3F] to-[#4A3267] p-5 text-white">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-pink-200">
            Swiggy Scenes • Chennai &amp; ECR
          </span>
          <h2 className="mt-1 text-lg font-extrabold">Campus &amp; Weekend Socials</h2>
          <p className="mt-1 text-xs text-white/80">
            Discover beachside acoustic nights, club mixers, and student hangout spots.
          </p>
          <button
            type="button"
            onClick={() => setActiveTab('campus')}
            className="mt-3 rounded-xl bg-brand px-4 py-2 text-xs font-extrabold text-white"
          >
            Open Great Lakes Campus Hub →
          </button>
        </div>
      </div>
    );
  }

  // FOOD HOME SCREEN (matching WhatsApp Image 2.53.30 PM & 2.53.32 PM)
  const restaurants = campusDataProvider.getRestaurants();
  const menuItems = campusDataProvider.getMenuItems();
  const q = searchQuery.trim().toLowerCase();

  const filteredRestaurants = restaurants.filter((rest) => {
    if (activeSubTab === 'gourmet' && !rest.isGourmet) return false;
    if (activeSubTab === 'offers' && !rest.offerText) return false;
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

  const topOffers = restaurants.filter((r) => r.offerText).slice(0, 6);
  const newDeals = restaurants.slice(4, 10);
  const popularDishes = menuItems
    .filter((m) => {
      if (!m.isBestseller) return false;
      if (vegOnly && m.diet !== 'veg') return false;
      if (selectedCategory !== 'All' && m.category !== selectedCategory) return false;
      if (q && !m.name.toLowerCase().includes(q) && !m.restaurantName.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    })
    .slice(0, 8);

  const getCartQty = (id: string) => foodCart.find((c) => c.id === id)?.quantity ?? 0;

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-4">
      {/* Dark Green Promotional Top Section (Search + Sub-Tabs + Offer Zone) */}
      <div className="bg-gradient-to-b from-[#0D4629] via-[#0B3B24] to-[#082B1A] px-3.5 pt-1 pb-4 text-white">
        {/* Rounded White Search Bar + VEG Toggle */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Try 'Biryani in 25 mins'"
              className="w-full rounded-2xl bg-white py-2.5 pl-9 pr-8 text-xs font-medium text-ink shadow-xs outline-none"
            />
            <Mic className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-brand" />
          </div>

          <button
            type="button"
            onClick={() => setVegOnly((v) => !v)}
            className="flex flex-col items-center justify-center rounded-2xl bg-white px-2.5 py-1.5 text-ink shadow-xs"
          >
            <span className="text-[9px] font-extrabold leading-none">VEG</span>
            <div
              className={`mt-1 flex h-3.5 w-7 items-center rounded-full p-0.5 transition ${
                vegOnly ? 'bg-[#1BA672] justify-end' : 'bg-ink/20 justify-start'
              }`}
            >
              <span className="h-2.5 w-2.5 rounded-full bg-white" />
            </div>
          </button>
        </div>

        {/* Sub-Navigation Horizontal Strip (All, Gourmet, Offers, Food Rescue, Vending, EatRight) */}
        <div className="no-scrollbar mt-3 flex gap-4 overflow-x-auto border-b border-white/10 pb-1">
          {SUB_TABS.map((tab) => {
            const active = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  if (tab.id === 'rescue') {
                    setActiveTab('rescue');
                  } else if (tab.id === 'vending') {
                    setActiveTab('vending');
                  } else {
                    setActiveSubTab(tab.id);
                  }
                }}
                className={`shrink-0 pb-1.5 text-xs font-bold transition ${
                  active
                    ? 'border-b-2 border-white text-white'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Offer Zone Banner */}
        <div className="mt-3 flex items-center justify-between rounded-2xl bg-white/10 px-3.5 py-3">
          <div>
            <p className="text-lg font-extrabold leading-tight text-[#FFE500]">Offer Zone</p>
            <p className="text-[11px] text-white/90">
              Great Lakes Campus &amp; Mahabalipuram Deals
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('rescue')}
            className="rounded-xl bg-white px-3 py-1.5 text-[11px] font-extrabold text-[#0B3B24]"
          >
            40% Rescue
          </button>
        </div>
      </div>

      {/* Main White/Canvas Body */}
      <div className="space-y-5 px-3.5">
        {/* Student Zone Ribbon (Auto-recognises Great Lakes Chennai) */}
        <button
          type="button"
          onClick={() => setActiveTab('campus')}
          className="flex w-full items-center justify-between gap-3 rounded-2xl border border-brand/25 bg-gradient-to-r from-[#FF5200] to-[#FF7A33] p-3.5 text-left text-white shadow-sm"
        >
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-[9px] font-extrabold uppercase">
              <GraduationCap className="h-3 w-3" /> Student Zone • Great Lakes Chennai
            </div>
            <p className="mt-1 text-sm font-extrabold leading-tight">
              Campus Food, Rescue, Buddy &amp; Vending
            </p>
            <p className="mt-0.5 text-[10px] text-white/90">
              Verified institutional access • Tap to enter Student Zone
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center rounded-xl bg-white px-2.5 py-1.5 text-[11px] font-extrabold text-brand">
            Enter <ChevronRight className="h-3.5 w-3.5" />
          </span>
        </button>

        {/* Campus Pre-booking Promotional Ribbon */}
        <button
          type="button"
          onClick={() => setActiveTab('prebook')}
          className="flex w-full items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-[#E8F8F0] px-3.5 py-2.5 text-left"
        >
          <div className="min-w-0">
            <p className="text-xs font-extrabold text-emerald-900">
              🍱 Campus Pre-booking • Lunch Slot OPEN
            </p>
            <p className="text-[10px] text-emerald-800">
              Order 9:00 AM – 11:45 AM • Delivery 12:45 PM – 1:15 PM
            </p>
          </div>
          <span className="shrink-0 rounded-lg bg-[#1BA672] px-2.5 py-1 text-[10px] font-extrabold text-white">
            Pre-book
          </span>
        </button>

        {/* Top Offer For You (Horizontal 3-card Carousel matching Screenshot) */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-ink">Top Offer For You</h2>
            <button
              type="button"
              onClick={() => setActiveSubTab('offers')}
              className="text-xs font-extrabold text-brand"
            >
              See All
            </button>
          </div>

          <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
            {topOffers.map((rest) => (
              <div
                key={rest.id}
                onClick={() => setActiveRestaurant(rest)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setActiveRestaurant(rest)}
                className="w-32 shrink-0 cursor-pointer"
              >
                <div className="relative h-32 w-32 overflow-hidden rounded-2xl bg-white shadow-xs">
                  <FoodImage src={rest.image} alt={rest.name} className="h-full w-full" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
                  <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-extrabold text-brand">
                    one
                  </span>
                  <button
                    type="button"
                    onClick={(e) => toggleLike(rest.id, e)}
                    aria-label="Favourite"
                    className="absolute right-2 top-2 text-white"
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        likedIds.includes(rest.id) ? 'fill-red-500 text-red-500' : ''
                      }`}
                    />
                  </button>
                  <p className="absolute bottom-2 left-2 right-2 text-[11px] font-extrabold leading-tight text-white">
                    {rest.offerText}
                  </p>
                </div>
                <p className="mt-1.5 truncate text-xs font-extrabold text-ink">{rest.name}</p>
                <p className="flex items-center gap-1 text-[10px] font-bold text-ink">
                  <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#1BA672] text-[8px] text-white">
                    ★
                  </span>
                  {rest.rating} • {rest.deliveryEta}
                </p>
                <p className="truncate text-[10px] text-muted">{rest.primaryCategory}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Offers You Can't Miss (Pastel Coupon Tiles matching Screenshot) */}
        <section className="space-y-2">
          <h2 className="text-sm font-extrabold text-ink">Offers You Can&apos;t Miss</h2>
          <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setActiveTab('rescue')}
              className="w-24 shrink-0 rounded-2xl bg-[#E8F8F0] p-2.5 text-center"
            >
              <p className="text-[10px] font-bold text-emerald-800">Food Rescue</p>
              <p className="mt-0.5 text-sm font-extrabold text-emerald-700">40% OFF</p>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('prebook')}
              className="w-24 shrink-0 rounded-2xl bg-[#FFF0E6] p-2.5 text-center"
            >
              <p className="text-[10px] font-bold text-brand">Lunch Pool</p>
              <p className="mt-0.5 text-sm font-extrabold text-brand">Pre-book</p>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('vending')}
              className="w-24 shrink-0 rounded-2xl bg-[#EEF2FF] p-2.5 text-center"
            >
              <p className="text-[10px] font-bold text-indigo-800">Smart Pods</p>
              <p className="mt-0.5 text-sm font-extrabold text-indigo-700">Vending</p>
            </button>
            <button
              type="button"
              onClick={() => setActiveVertical('instamart')}
              className="w-24 shrink-0 rounded-2xl bg-[#F3E8FF] p-2.5 text-center"
            >
              <p className="text-[10px] font-bold text-purple-800">Instamart</p>
              <p className="mt-0.5 text-sm font-extrabold text-purple-700">7 Mins</p>
            </button>
          </div>
        </section>

        {/* Food Categories Strip */}
        <section className="space-y-2">
          <h2 className="text-sm font-extrabold text-ink">Explore Categories</h2>
          <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
            {CATEGORY_CAROUSEL.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className="flex shrink-0 flex-col items-center gap-1"
                >
                  <div
                    className={`h-14 w-14 overflow-hidden rounded-full border-2 p-0.5 ${
                      active ? 'border-brand' : 'border-transparent'
                    }`}
                  >
                    <FoodImage
                      src={cat.image}
                      alt={cat.label}
                      className="h-full w-full rounded-full"
                    />
                  </div>
                  <span
                    className={`text-[10px] font-bold ${active ? 'text-brand' : 'text-ink'}`}
                  >
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Try New Deals (Horizontal Carousel matching Screenshot) */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-ink">Try New Deals</h2>
            <button
              type="button"
              onClick={() => setActiveTab('rescue')}
              className="text-xs font-extrabold text-brand"
            >
              Food Rescue
            </button>
          </div>
          <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
            {newDeals.map((rest) => (
              <div
                key={rest.id}
                onClick={() => setActiveRestaurant(rest)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setActiveRestaurant(rest)}
                className="w-32 shrink-0 cursor-pointer"
              >
                <div className="relative h-32 w-32 overflow-hidden rounded-2xl bg-white shadow-xs">
                  <FoodImage src={rest.image} alt={rest.name} className="h-full w-full" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />
                  <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-extrabold text-brand">
                    one
                  </span>
                  <p className="absolute bottom-2 left-2 right-2 text-[11px] font-extrabold text-white">
                    {rest.offerText ?? `₹${rest.priceForTwo} FOR TWO`}
                  </p>
                </div>
                <p className="mt-1.5 truncate text-xs font-extrabold text-ink">{rest.name}</p>
                <p className="text-[10px] font-bold text-ink">
                  ★ {rest.rating} • {rest.deliveryEta}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Campus Services Quick Strip (Food Rescue & Vending) */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setActiveTab('rescue')}
            className="flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-[#E8F8F0] p-3 text-left"
          >
            <Leaf className="h-5 w-5 shrink-0 text-emerald-700" />
            <div>
              <p className="text-xs font-extrabold text-ink">Food Rescue</p>
              <p className="text-[10px] text-emerald-800">
                {rescueMeals.filter((r) => r.portionsLeft > 0).length} surplus deals
              </p>
            </div>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('vending')}
            className="flex items-center gap-2.5 rounded-2xl border border-indigo-200 bg-[#EEF2FF] p-3 text-left"
          >
            <Cpu className="h-5 w-5 shrink-0 text-indigo-700" />
            <div>
              <p className="text-xs font-extrabold text-ink">Smart Vending</p>
              <p className="text-[10px] text-indigo-800">3 Great Lakes pods</p>
            </div>
          </button>
        </div>

        {/* Popular Dishes Quick Add */}
        <section className="space-y-2.5">
          <h2 className="text-sm font-extrabold text-ink">Recommended Dishes</h2>
          <div className="space-y-2">
            {popularDishes.map((item) => {
              const qty = getCartQty(item.id);
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2.5 rounded-2xl border border-ink/8 bg-white p-2.5 shadow-xs"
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
                        <span className="text-[10px] font-bold text-[#1BA672]">
                          ★ {item.rating}
                        </span>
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
                        className="rounded-xl border border-ink/15 bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#1BA672] shadow-xs hover:bg-[#1BA672] hover:text-white"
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
        <section className="space-y-2.5 pb-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-ink">
              All Restaurants ({filteredRestaurants.length})
            </h2>
            <span className="text-[10px] text-muted">Mahabalipuram &amp; Manamai</span>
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
                  className="flex w-full items-center gap-3 rounded-2xl border border-ink/8 bg-white p-2.5 text-left shadow-xs transition hover:border-brand/40"
                >
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl">
                    <FoodImage src={rest.image} alt={rest.name} className="h-full w-full" />
                    {rest.offerText && (
                      <span className="absolute bottom-1 left-1 right-1 truncate rounded bg-black/80 px-1.5 py-0.5 text-center text-[9px] font-extrabold text-white">
                        {rest.offerText}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-1">
                      <h3 className="truncate text-sm font-extrabold text-ink">{rest.name}</h3>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] font-bold">
                      <span className="inline-flex items-center gap-0.5 rounded bg-[#1BA672] px-1.5 py-0.2 text-white">
                        <Star className="h-2.5 w-2.5 fill-white" /> {rest.rating}
                      </span>
                      <span className="text-ink">{rest.deliveryEta}</span>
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
                      <span className="text-[10px] text-muted">₹{rest.priceForTwo} for two</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
