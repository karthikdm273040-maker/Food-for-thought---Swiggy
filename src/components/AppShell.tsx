import {
  ChevronDown,
  ChevronRight,
  Clock,
  Cpu,
  Leaf,
  MapPin,
  ShoppingBag,
  User,
  Utensils,
} from 'lucide-react';
import React from 'react';
import { useCampusLoop } from '../context/CampusLoopContext';
import { CAMPUS_DROP_POINTS } from '../data/campusSocial';
import type { CampusDropPoint, TabId } from '../types/campus';

const NAV_ITEMS: {
  id: TabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'home', label: 'Food', icon: Utensils },
  { id: 'prebook', label: 'Pre-book', icon: Clock },
  { id: 'rescue', label: 'Rescue', icon: Leaf },
  { id: 'vending', label: 'Vending', icon: Cpu },
  { id: 'orders', label: 'Account', icon: User },
];

export function AppShell({
  children,
  overlays,
}: {
  children: React.ReactNode;
  overlays?: React.ReactNode;
}) {
  const {
    activeTab,
    setActiveTab,
    dropPoint,
    setDropPoint,
    foodCart,
    instamartCart,
    setIsCheckoutOpen,
  } = useCampusLoop();

  const foodCount = foodCart.reduce((s, i) => s + i.quantity, 0);
  const instamartCount = Object.values(instamartCart).reduce((s, q) => s + q, 0);
  const totalCartItems = foodCount + instamartCount;
  const foodSubtotal = foodCart.reduce((s, i) => s + i.unitPrice * i.quantity, 0);

  return (
    <div className="min-h-dvh w-full bg-canvas sm:flex sm:items-center sm:justify-center sm:bg-[#1C1E26] sm:py-5">
      {/* Centered 390 x 844 Mobile Phone Viewport on Desktop, Full-width on Mobile */}
      <div className="relative flex min-h-dvh w-full flex-col bg-canvas text-ink sm:h-[844px] sm:min-h-0 sm:w-[390px] sm:overflow-hidden sm:rounded-[40px] sm:border-[8px] sm:border-[#282C3F] sm:shadow-2xl">
        {/* Authentic Swiggy Mobile Top Header */}
        <header className="sticky top-0 z-20 border-b border-ink/8 bg-surface px-4 py-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                <MapPin className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <span className="text-[11px] font-extrabold uppercase tracking-wide text-brand">
                    Swiggy Campus
                  </span>
                  <span className="rounded bg-salt px-1.5 py-0.2 text-[9px] font-bold text-brand">
                    GLIM
                  </span>
                </div>
                <div className="relative flex items-center">
                  <select
                    aria-label="Select campus drop point"
                    value={dropPoint}
                    onChange={(e) => setDropPoint(e.target.value as CampusDropPoint)}
                    className="max-w-[205px] appearance-none truncate bg-transparent pr-4 text-xs font-extrabold text-ink outline-none"
                  >
                    {CAMPUS_DROP_POINTS.map((pt) => (
                      <option key={pt} value={pt}>
                        {pt}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none -ml-3.5 h-3.5 w-3.5 shrink-0 text-brand" />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsCheckoutOpen(true)}
              aria-label="Open cart"
              className="relative inline-flex items-center gap-1 rounded-xl border border-ink/10 bg-canvas px-2.5 py-1.5 text-xs font-bold text-ink transition hover:border-brand"
            >
              <ShoppingBag className="h-4 w-4 text-brand" />
              {totalCartItems > 0 && (
                <span className="inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-brand px-1 text-[10px] font-extrabold text-white">
                  {totalCartItems}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* Scrollable Mobile Content Area */}
        <main className="flex-1 overflow-y-auto px-3.5 py-3.5 pb-28">{children}</main>

        {/* Persistent Floating View Cart Bar */}
        {foodCount > 0 && (
          <div className="pointer-events-none absolute bottom-16 left-0 right-0 z-20 px-3">
            <button
              type="button"
              onClick={() => setIsCheckoutOpen(true)}
              className="pointer-events-auto flex w-full items-center justify-between rounded-2xl bg-brand px-4 py-2.5 text-white shadow-lg transition hover:bg-brand-hover"
            >
              <div className="text-left">
                <p className="text-xs font-extrabold">
                  {foodCount} {foodCount === 1 ? 'item' : 'items'} • ₹{foodSubtotal}
                </p>
                <p className="text-[10px] text-white/90">
                  Tap to view cart &amp; Instamart pairings
                </p>
              </div>
              <span className="inline-flex items-center gap-0.5 text-xs font-extrabold">
                View Cart <ChevronRight className="h-4 w-4" />
              </span>
            </button>
          </div>
        )}

        {/* Persistent Swiggy-style Bottom Navigation */}
        <nav
          className="sticky bottom-0 z-20 grid grid-cols-5 border-t border-ink/10 bg-surface py-1.5"
          aria-label="Bottom navigation"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-bold transition ${
                  isActive ? 'text-brand' : 'text-muted hover:text-ink'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Scoped Mobile Overlays (Checkout Sheet, Restaurant Detail & Quality Tracker) */}
        {overlays}
      </div>
    </div>
  );
}
