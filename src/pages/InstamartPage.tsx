import { CheckCircle2, Clock, Plus, Search, ShoppingBag, Store } from 'lucide-react';
import { useState } from 'react';
import { FoodImage } from '../components/ui/FoodImage';
import { QuantityStepper } from '../components/ui/QuantityStepper';
import { SimulationModal } from '../components/ui/SimulationModal';
import { useCampusLoop } from '../context/CampusLoopContext';
import { campusDataProvider } from '../services/dataProvider';
import type { FoodOrderRecord, InstamartProduct } from '../types/campus';

const CATEGORIES: ('All' | InstamartProduct['category'])[] = [
  'All',
  'Beverages',
  'Desserts & Ice Cream',
  'Snacks & Chips',
  'Dairy & Bakery',
  'Dorm Essentials',
];

export function InstamartPage() {
  const {
    instamartCart,
    addInstamartPairing,
    updateInstamartQty,
    placeInstamartStandaloneOrder,
    setTrackingOrderId,
  } = useCampusLoop();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [confirmedOrder, setConfirmedOrder] = useState<FoodOrderRecord | null>(null);

  const allProducts = campusDataProvider.getInstamartProducts();
  const q = search.trim().toLowerCase();

  const filtered = allProducts.filter((p) => {
    if (category !== 'All' && p.category !== category) return false;
    if (q && !p.name.toLowerCase().includes(q) && !p.category.toLowerCase().includes(q)) {
      return false;
    }
    return true;
  });

  const dealClockItems = allProducts.slice(0, 4);
  const cartEntries = allProducts.filter((p) => (instamartCart[p.id] ?? 0) > 0);
  const totalCount = cartEntries.reduce((s, p) => s + (instamartCart[p.id] ?? 0), 0);
  const totalAmount = cartEntries.reduce(
    (s, p) => s + p.price * (instamartCart[p.id] ?? 0),
    0
  );

  const handleCheckout = () => {
    const order = placeInstamartStandaloneOrder('Swiggy UPI / GPay');
    if (order) setConfirmedOrder(order);
  };

  return (
    <div className="space-y-4 p-3.5">
      {/* Search Bar matching Instamart Screenshot */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for 'Cola', 'Ice Cream', 'Chips'..."
          className="w-full rounded-2xl border border-ink/10 bg-white py-2.5 pl-10 pr-4 text-xs font-medium text-ink shadow-xs outline-none focus:border-purple-600"
        />
      </div>

      {/* DEAL O' CLOCK Card matching WhatsApp Image 2.53.31 PM */}
      <section className="overflow-hidden rounded-3xl border border-purple-200 bg-[#F3EDFF] shadow-xs">
        <div className="flex items-center justify-between bg-gradient-to-r from-[#2D1458] to-[#5B21B6] px-4 py-2.5 text-white">
          <span className="text-sm font-extrabold tracking-wide">⚡ DEAL O&apos; CLOCK</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold">
            <Clock className="h-3 w-3 text-amber-300" /> 05:09:08
          </span>
        </div>

        <div className="divide-y divide-purple-200/70 bg-white/75 px-3">
          {dealClockItems.map((item) => {
            const qty = instamartCart[item.id] ?? 0;
            return (
              <div key={item.id} className="flex items-center justify-between gap-2.5 py-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <FoodImage
                    src={item.image}
                    alt={item.name}
                    className="h-12 w-12 shrink-0 rounded-xl"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-extrabold text-ink">{item.name}</p>
                    <p className="text-[10px] text-muted">{item.unit}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="text-xs font-extrabold text-ink">₹{item.price}</span>
                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => addInstamartPairing(item.id)}
                      className="rounded-xl border border-purple-300 bg-white px-3 py-1 text-[11px] font-extrabold text-purple-700 hover:bg-purple-50"
                    >
                      ADD
                    </button>
                  ) : (
                    <QuantityStepper
                      size="sm"
                      value={qty}
                      onChange={(next) => updateInstamartQty(item.id, next)}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Category Filter */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold transition ${
              category === cat
                ? 'bg-[#5B21B6] text-white'
                : 'border border-ink/10 bg-white text-ink'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 gap-2.5">
        {filtered.slice(0, 30).map((product) => {
          const qty = instamartCart[product.id] ?? 0;
          return (
            <div
              key={product.id}
              className="flex flex-col justify-between rounded-2xl border border-ink/10 bg-white p-2.5 shadow-xs"
            >
              <div>
                <FoodImage
                  src={product.image}
                  alt={product.name}
                  className="h-24 w-full rounded-xl"
                />
                <p className="mt-2 line-clamp-2 text-xs font-extrabold text-ink">
                  {product.name}
                </p>
                <p className="text-[10px] text-muted">{product.unit}</p>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-xs font-extrabold text-ink">₹{product.price}</span>
                {qty === 0 ? (
                  <button
                    type="button"
                    onClick={() => addInstamartPairing(product.id)}
                    className="inline-flex items-center gap-0.5 rounded-xl border border-purple-300 bg-white px-2.5 py-1 text-[11px] font-extrabold text-purple-700"
                  >
                    <Plus className="h-3 w-3" /> ADD
                  </button>
                ) : (
                  <QuantityStepper
                    size="sm"
                    value={qty}
                    onChange={(next) => updateInstamartQty(product.id, next)}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Instamart Checkout Bar */}
      {totalCount > 0 && (
        <div className="sticky bottom-2 z-10 flex items-center justify-between rounded-2xl bg-[#5B21B6] px-4 py-3 text-white shadow-lg">
          <div>
            <p className="text-xs font-extrabold">
              <Store className="mr-1 inline h-3.5 w-3.5" />
              {totalCount} Instamart item(s) • ₹{totalAmount}
            </p>
            <p className="text-[10px] text-white/85">Fulfilled separately from darkstore</p>
          </div>
          <button
            type="button"
            onClick={handleCheckout}
            className="rounded-xl bg-white px-3.5 py-2 text-xs font-extrabold text-[#5B21B6]"
          >
            Pay &amp; Order
          </button>
        </div>
      )}

      <SimulationModal
        open={Boolean(confirmedOrder)}
        onClose={() => setConfirmedOrder(null)}
        title="Instamart Order Placed"
        subtitle="Fulfilled from Instamart Darkstore"
        badgeText="7–15 mins"
      >
        {confirmedOrder && (
          <div className="space-y-2 rounded-xl bg-canvas p-3.5 text-xs">
            <div className="flex justify-between">
              <span className="text-muted">Order ID</span>
              <span className="font-mono font-bold text-ink">{confirmedOrder.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Items</span>
              <span className="font-semibold">
                {confirmedOrder.instamartItems.reduce((s, i) => s + i.quantity, 0)} items
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Total Paid</span>
              <span className="font-extrabold text-[#1BA672]">₹{confirmedOrder.totalAmount}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                const id = confirmedOrder.id;
                setConfirmedOrder(null);
                setTrackingOrderId(id);
              }}
              className="mt-2 inline-flex w-full items-center justify-center gap-1 rounded-xl bg-brand py-2 text-xs font-extrabold text-white"
            >
              <CheckCircle2 className="h-3.5 w-3.5" /> Track Instamart Order
            </button>
          </div>
        )}
      </SimulationModal>

      {filtered.length === 0 && (
        <div className="rounded-2xl bg-white p-6 text-center text-xs text-muted">
          <ShoppingBag className="mx-auto mb-2 h-8 w-8 text-muted/50" />
          No Instamart products match your search.
        </div>
      )}
    </div>
  );
}
