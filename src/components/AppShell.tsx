import {
  ArrowLeft,
  ChevronDown,
  Clock,
  GraduationCap,
  Leaf,
  ShoppingBag,
  Trash2,
  User,
  Utensils,
} from 'lucide-react';
import React from 'react';
import { useCampusLoop } from '../context/CampusLoopContext';
import { CAMPUS_DROP_POINTS } from '../data/campusSocial';
import { campusDataProvider } from '../services/dataProvider';
import type { CampusDropPoint, TabId, VerticalId } from '../types/campus';

const NAV_ITEMS: {
  id: TabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'home', label: 'Food', icon: Utensils },
  { id: 'campus', label: 'Student Zone', icon: GraduationCap },
  { id: 'prebook', label: 'Pre-book', icon: Clock },
  { id: 'rescue', label: 'Rescue', icon: Leaf },
  { id: 'orders', label: 'Account', icon: User },
];

const SERVICE_CAROUSEL: {
  id: VerticalId | 'student-zone';
  label: string;
  badge?: string;
  emoji?: string;
  isCampus?: boolean;
}[] = [
  { id: 'food', label: 'Food', emoji: '🍔' },
  { id: 'instamart', label: 'Instamart', badge: '7 mins', emoji: '🧺' },
  { id: 'dineout', label: 'Dineout', emoji: '🍽️' },
  { id: 'scenes', label: 'Scenes', emoji: '🪩' },
  { id: 'student-zone', label: 'Student Zone', badge: 'GLIM', isCampus: true },
];

export function AppShell({
  children,
  overlays,
}: {
  children: React.ReactNode;
  overlays?: React.ReactNode;
}) {
  const {
    activeVertical,
    setActiveVertical,
    activeTab,
    setActiveTab,
    canGoBack,
    goBack,
    dropPoint,
    setDropPoint,
    foodCart,
    instamartCart,
    clearFoodCart,
    setIsCheckoutOpen,
  } = useCampusLoop();

  const foodCount = foodCart.reduce((s, i) => s + i.quantity, 0);
  const foodSubtotal = foodCart.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
  const instamartCatalog = campusDataProvider.getInstamartProducts();
  const instamartCount = Object.values(instamartCart).reduce((s, q) => s + q, 0);
  const instamartSubtotal = Object.entries(instamartCart).reduce((s, [id, q]) => {
    const prod = instamartCatalog.find((p) => p.id === id);
    return s + (prod ? prod.price * q : 0);
  }, 0);
  const totalCartCount = foodCount + instamartCount;
  const combinedSubtotal = foodSubtotal + instamartSubtotal;
  const isDarkGreenHeader = activeTab === 'home' && activeVertical === 'food';
  const isDarkDineout = activeTab === 'home' && activeVertical === 'dineout';

  return (
    <div className="min-h-dvh w-full bg-white sm:flex sm:items-center sm:justify-center sm:bg-[#181A20] sm:py-4">
      {/* Centered 390 x 844 Smartphone Mockup */}
      <div className="relative flex min-h-dvh w-full flex-col bg-[#F8F8F8] text-ink sm:h-[844px] sm:min-h-0 sm:w-[390px] sm:overflow-hidden sm:rounded-[40px] sm:border-[8px] sm:border-[#282C3F] sm:shadow-2xl">
        {/* Authentic Swiggy Mobile Top Header */}
        <header
          className={`sticky top-0 z-20 transition-colors ${
            isDarkGreenHeader
              ? 'bg-gradient-to-b from-[#07301C] to-[#0D4629] text-white'
              : isDarkDineout
                ? 'bg-[#121318] text-white'
                : 'border-b border-ink/8 bg-white text-ink'
          }`}
        >
          <div className="flex items-center justify-between gap-2 px-4 pt-3 pb-2">
            <div className="flex min-w-0 flex-1 items-center gap-2">
              {canGoBack && (
                <button
                  type="button"
                  onClick={goBack}
                  aria-label="Go back"
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition ${
                    isDarkGreenHeader || isDarkDineout
                      ? 'text-white hover:bg-white/15'
                      : 'text-ink hover:bg-canvas'
                  }`}
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
              )}
              <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1">
                <span className="text-sm font-extrabold tracking-tight">Home</span>
                <ChevronDown className="h-3.5 w-3.5 opacity-80" />
                <span
                  className={`ml-1 rounded-full px-2 py-0.5 text-[9px] font-extrabold ${
                    isDarkGreenHeader || isDarkDineout
                      ? 'bg-white/15 text-white'
                      : 'bg-salt text-brand'
                  }`}
                >
                  Great Lakes Chennai
                </span>
              </div>
              <div className="relative flex items-center">
                <select
                  aria-label="Select campus drop point"
                  value={dropPoint}
                  onChange={(e) => setDropPoint(e.target.value as CampusDropPoint)}
                  className={`w-full max-w-[270px] appearance-none truncate bg-transparent pr-4 text-[11px] font-medium outline-none ${
                    isDarkGreenHeader || isDarkDineout ? 'text-white/80' : 'text-muted'
                  }`}
                >
                  {CAMPUS_DROP_POINTS.map((pt) => (
                    <option key={pt} value={pt} className="text-ink">
                      {pt}
                    </option>
                  ))}
                </select>
              </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsCheckoutOpen(true)}
              aria-label="Open cart"
              className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
                isDarkGreenHeader || isDarkDineout
                  ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                  : 'border-ink/15 bg-canvas text-ink hover:border-brand'
              }`}
            >
              <ShoppingBag className="h-4 w-4" />
              {totalCartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-brand px-1 text-[9px] font-extrabold text-white">
                  {totalCartCount}
                </span>
              )}
            </button>
          </div>

          {/* Horizontal Service Carousel (Food, Instamart, Dineout, Scenes, Student Zone) */}
          {activeTab === 'home' && (
            <div className="no-scrollbar flex gap-2 overflow-x-auto px-3 pb-2.5">
              {SERVICE_CAROUSEL.map((item) => {
                const isActive =
                  item.id !== 'student-zone' && activeVertical === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (item.id === 'student-zone') {
                        setActiveTab('campus');
                      } else {
                        setActiveVertical(item.id);
                      }
                    }}
                    className={`relative flex w-[76px] shrink-0 flex-col items-center justify-center rounded-2xl py-1.5 transition ${
                      isActive
                        ? isDarkGreenHeader
                          ? 'bg-[#0F5132] ring-1 ring-white/25 text-white'
                          : isDarkDineout
                            ? 'bg-[#1F2128] ring-1 ring-white/20 text-white'
                            : 'bg-white shadow-sm ring-1 ring-ink/10 text-ink'
                        : isDarkGreenHeader || isDarkDineout
                          ? 'bg-white/10 text-white/85 hover:bg-white/15'
                          : 'bg-canvas text-muted hover:text-ink'
                    }`}
                  >
                    {item.isCampus ? (
                      <GraduationCap className="h-4 w-4 text-[#FFE500]" />
                    ) : (
                      <span className="text-base leading-none">{item.emoji}</span>
                    )}
                    {item.badge && (
                      <span
                        className={`mt-0.5 rounded px-1.5 py-0.2 text-[8px] font-extrabold text-white ${
                          item.isCampus ? 'bg-brand' : 'bg-[#0066FF]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                    <span className="mt-0.5 text-[10px] font-bold whitespace-nowrap">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </header>

        {/* Scrollable Mobile Content Area */}
        <main className="no-scrollbar flex-1 overflow-y-auto pb-28">{children}</main>

        {/* Authentic Swiggy Floating Green View Cart Bar */}
        {totalCartCount > 0 && (
          <div className="pointer-events-none absolute bottom-[62px] left-0 right-0 z-20 px-3">
            <div className="pointer-events-auto flex items-center justify-between gap-2 rounded-2xl border border-ink/10 bg-white px-3 py-2 shadow-xl">
              <div className="flex min-w-0 items-center gap-2.5">
                {foodCart[0] ? (
                  <img
                    src={foodCart[0].image}
                    alt={foodCart[0].restaurant}
                    className="h-9 w-9 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3EDFF] text-sm">
                    🧺
                  </div>
                )}
                <div className="min-w-0">
                  <p className="truncate text-xs font-extrabold text-ink">
                    {foodCart.length > 0 && instamartCount > 0
                      ? 'Food + Instamart Basket'
                      : foodCart[0]?.restaurant ?? 'Instamart Basket'}
                  </p>
                  <p className="text-[10px] font-semibold text-muted">
                    {totalCartCount} {totalCartCount === 1 ? 'item' : 'items'} • ₹{combinedSubtotal}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsCheckoutOpen(true)}
                  className="rounded-xl bg-[#1BA672] px-3.5 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#158F61]"
                >
                  View Cart
                </button>
                {foodCart.length > 0 && (
                  <button
                    type="button"
                    onClick={clearFoodCart}
                    aria-label="Clear cart"
                    className="rounded-xl border border-ink/10 bg-canvas p-2 text-muted hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Persistent Swiggy Bottom Navigation */}
        <nav
          className="sticky bottom-0 z-20 grid grid-cols-5 border-t border-ink/10 bg-white py-1.5"
          aria-label="Bottom navigation"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id === 'home') setActiveVertical('food');
                  setActiveTab(item.id);
                }}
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

        {/* Scoped Mobile Overlays */}
        {overlays}
      </div>
    </div>
  );
}
