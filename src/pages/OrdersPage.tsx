import {
  Award,
  Clock,
  Cpu,
  Eye,
  EyeOff,
  Flame,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  User,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { useCampusLoop } from '../context/CampusLoopContext';
import {
  AMBASSADOR_DATA,
  FRIEND_ACTIVITIES,
  POPULAR_CAMPUS_ORDERS,
} from '../data/campusSocial';

type AccountSubTab = 'orders' | 'social' | 'ambassador';

export function OrdersPage() {
  const {
    dropPoint,
    foodOrders,
    advanceFoodOrderStatus,
    prebookOrders,
    advancePrebookBatchStatus,
    vendingOrders,
    socialConsentEnabled,
    setSocialConsentEnabled,
    shareMyActivityWithPeers,
    setShareMyActivityWithPeers,
    setActiveTab,
  } = useCampusLoop();

  const [subTab, setSubTab] = useState<AccountSubTab>('orders');

  const visibleFriends = socialConsentEnabled
    ? FRIEND_ACTIVITIES.filter((f) => f.consentGranted)
    : [];

  return (
    <div className="space-y-4">
      {/* Student Profile Header */}
      <div className="flex items-center justify-between rounded-2xl border border-ink/10 bg-surface p-3.5">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-salt text-brand">
            <User className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-sm font-extrabold text-ink">
              Great Lakes Student Account
            </h1>
            <p className="inline-flex items-center gap-1 truncate text-[11px] text-muted">
              <MapPin className="h-3 w-3 text-brand" /> {dropPoint}
            </p>
          </div>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-ink/10 bg-surface p-1">
        {(
          [
            ['orders', 'My Orders'],
            ['social', 'Student Zone'],
            ['ambassador', 'Ambassador'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setSubTab(id)}
            className={`rounded-xl py-2 text-xs font-extrabold transition ${
              subTab === id ? 'bg-brand text-white' : 'text-muted hover:text-ink'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* 1. ORDERS & TRACKING */}
      {subTab === 'orders' && (
        <div className="space-y-3">
          {foodOrders.length === 0 &&
            prebookOrders.length === 0 &&
            vendingOrders.length === 0 && (
              <div className="rounded-2xl border border-ink/10 bg-surface p-6 text-center">
                <ShoppingBag className="mx-auto h-8 w-8 text-muted/60" />
                <p className="mt-2 text-sm font-extrabold text-ink">No orders yet</p>
                <p className="mt-1 text-xs text-muted">
                  Place a Food, Pre-book, Rescue, or Vending order to track it here.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('home')}
                  className="mt-3 rounded-xl bg-brand px-4 py-2 text-xs font-extrabold text-white"
                >
                  Explore Food
                </button>
              </div>
            )}

          {foodOrders.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl border border-ink/10 bg-surface p-3.5 text-xs space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-ink">{order.id}</span>
                <span className="rounded-full bg-salt px-2 py-0.5 text-[10px] font-bold text-brand">
                  Food: {order.foodStatus}
                </span>
              </div>

              <div className="space-y-0.5 text-muted">
                {order.foodItems.map((f) => (
                  <p key={f.id}>
                    {f.quantity}× {f.name} ({f.restaurant})
                  </p>
                ))}
              </div>

              {order.instamartItems.length > 0 && (
                <div className="rounded-xl bg-canvas p-2 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-ink">Instamart (Separate)</span>
                    <span className="text-[10px] font-bold text-emerald-700">
                      {order.instamartStatus}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted">
                    {order.instamartItems
                      .map((i) => `${i.quantity}× ${i.product.name}`)
                      .join(', ')}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-ink/8 pt-2">
                <span className="font-extrabold text-ink">₹{order.totalAmount}</span>
                {order.foodStatus !== 'Out for Delivery' && (
                  <button
                    type="button"
                    onClick={() => advanceFoodOrderStatus(order.id)}
                    className="rounded-lg border border-brand/30 bg-canvas px-2.5 py-1 text-[10px] font-extrabold text-brand"
                  >
                    Update Tracking →
                  </button>
                )}
              </div>
            </div>
          ))}

          {prebookOrders.map((ord) => (
            <div
              key={ord.id}
              className="rounded-2xl border border-ink/10 bg-surface p-3.5 text-xs space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 font-bold text-brand">
                  <Clock className="h-3.5 w-3.5" /> Pre-book • {ord.batchCode}
                </span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                  {ord.batchStatus}
                </span>
              </div>
              <p className="font-extrabold text-ink">
                {ord.quantity}× {ord.dishName}
              </p>
              <p className="text-[11px] text-muted">
                {ord.restaurantName} • {ord.deliverySlot}
              </p>
              <div className="flex items-center justify-between pt-1">
                <span className="font-bold text-ink">Paid ₹{ord.totalPaid}</span>
                {ord.batchStatus !== 'Out for Campus Drop' && (
                  <button
                    type="button"
                    onClick={() => advancePrebookBatchStatus(ord.id)}
                    className="rounded-lg border border-brand/30 bg-canvas px-2.5 py-1 text-[10px] font-extrabold text-brand"
                  >
                    Advance Batch →
                  </button>
                )}
              </div>
            </div>
          ))}

          {vendingOrders.map((v) => (
            <div
              key={v.id}
              className="flex items-center justify-between rounded-2xl border border-ink/10 bg-surface p-3.5 text-xs"
            >
              <div className="min-w-0 pr-2">
                <p className="inline-flex items-center gap-1 font-bold text-ink">
                  <Cpu className="h-3.5 w-3.5 text-brand" /> {v.machineName}
                </p>
                <p className="truncate text-[11px] text-muted">{v.itemsSummary}</p>
              </div>
              <div className="text-right shrink-0">
                <span className="rounded-lg bg-salt px-2 py-1 font-mono text-xs font-extrabold text-brand">
                  {v.dispenseCode}
                </span>
                <p className="mt-1 font-bold text-ink">₹{v.totalAmount}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 2. STUDENT ZONE & SOCIAL DISCOVERY (DPDP Consent) */}
      {subTab === 'social' && (
        <div className="space-y-3.5">
          {/* Privacy & DPDP Consent Controls */}
          <div className="rounded-2xl border border-brand/20 bg-surface p-3.5 space-y-2.5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-brand" />
              <h2 className="text-xs font-extrabold text-ink">
                Privacy &amp; Consent Settings (DPDP)
              </h2>
            </div>

            <label className="flex cursor-pointer items-center justify-between rounded-xl bg-canvas p-2.5 text-xs">
              <div className="pr-2">
                <p className="font-bold text-ink">View Consented Peer Activity</p>
                <p className="text-[10px] text-muted">
                  Only shows friends who opted in to campus discovery
                </p>
              </div>
              <input
                type="checkbox"
                checked={socialConsentEnabled}
                onChange={(e) => setSocialConsentEnabled(e.target.checked)}
                className="h-4 w-4 accent-brand"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-xl bg-canvas p-2.5 text-xs">
              <div className="pr-2">
                <p className="font-bold text-ink">Share My Orders with Cohort</p>
                <p className="text-[10px] text-muted">
                  {shareMyActivityWithPeers ? 'Visible to opted-in peers' : 'Private (default)'}
                </p>
              </div>
              <input
                type="checkbox"
                checked={shareMyActivityWithPeers}
                onChange={(e) => setShareMyActivityWithPeers(e.target.checked)}
                className="h-4 w-4 accent-brand"
              />
            </label>
          </div>

          {/* Friends' Activity */}
          <div className="rounded-2xl border border-ink/10 bg-surface p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-1.5 text-xs font-extrabold text-ink">
                <Users className="h-3.5 w-3.5 text-brand" /> Friends on Campus
              </h3>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-muted">
                {socialConsentEnabled ? (
                  <>
                    <Eye className="h-3 w-3 text-emerald-600" /> Consent On
                  </>
                ) : (
                  <>
                    <EyeOff className="h-3 w-3" /> Hidden
                  </>
                )}
              </span>
            </div>

            {visibleFriends.length === 0 ? (
              <p className="rounded-xl bg-canvas p-3 text-center text-[11px] text-muted">
                Enable peer discovery consent above to view opted-in campus orders.
              </p>
            ) : (
              visibleFriends.map((f) => (
                <div
                  key={f.id}
                  className="flex items-center justify-between rounded-xl bg-canvas p-2.5 text-xs"
                >
                  <div className="min-w-0 pr-2">
                    <p className="font-bold text-ink">
                      {f.studentName}{' '}
                      <span className="font-normal text-muted">({f.cohort})</span>
                    </p>
                    <p className="truncate text-[11px] text-muted">
                      Ordered {f.dishName} • {f.restaurantName}
                    </p>
                  </div>
                  <span className="shrink-0 text-[10px] text-muted">{f.timeAgo}</span>
                </div>
              ))
            )}
          </div>

          {/* Popular Great Lakes Orders */}
          <div className="rounded-2xl border border-ink/10 bg-surface p-3.5 space-y-2">
            <h3 className="flex items-center gap-1.5 text-xs font-extrabold text-ink">
              <Flame className="h-3.5 w-3.5 text-brand" /> Popular at Great Lakes This Week
            </h3>
            {POPULAR_CAMPUS_ORDERS.map((pop) => (
              <div
                key={pop.id}
                className="flex items-center justify-between rounded-xl bg-canvas p-2.5 text-xs"
              >
                <div className="min-w-0 pr-2">
                  <p className="truncate font-bold text-ink">{pop.dishName}</p>
                  <p className="text-[10px] text-muted">{pop.restaurantName}</p>
                </div>
                <span className="shrink-0 rounded-full bg-salt px-2 py-0.5 text-[10px] font-bold text-brand">
                  {pop.campusOrdersThisWeek} orders
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. CAMPUS AMBASSADOR */}
      {subTab === 'ambassador' && (
        <div className="space-y-3.5">
          <div className="rounded-2xl bg-gradient-to-r from-[#282C3F] to-[#3E445E] p-4 text-white">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-brand px-2 py-0.5 text-[10px] font-extrabold">
                {AMBASSADOR_DATA.tier}
              </span>
              <Award className="h-5 w-5 text-amber-300" />
            </div>
            <h2 className="mt-2 text-base font-extrabold">{AMBASSADOR_DATA.name}</h2>
            <p className="text-[11px] text-white/80">{AMBASSADOR_DATA.cohort}</p>
            <div className="mt-3 flex items-center justify-between rounded-xl bg-white/10 px-3 py-2 text-xs">
              <span>Referral Code</span>
              <span className="font-mono font-extrabold text-amber-300">
                {AMBASSADOR_DATA.referralCode}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-2xl border border-ink/10 bg-surface p-2.5">
              <p className="text-base font-extrabold text-brand">
                {AMBASSADOR_DATA.referralsCount}
              </p>
              <p className="text-[10px] text-muted">Referrals</p>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-surface p-2.5">
              <p className="text-base font-extrabold text-ink">
                {AMBASSADOR_DATA.activeCampusPeers}
              </p>
              <p className="text-[10px] text-muted">Active Peers</p>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-surface p-2.5">
              <p className="text-base font-extrabold text-emerald-700">
                {AMBASSADOR_DATA.pointsEarned}
              </p>
              <p className="text-[10px] text-muted">Points</p>
            </div>
          </div>

          <div className="rounded-2xl border border-ink/10 bg-surface p-3.5 space-y-2">
            <h3 className="text-xs font-extrabold text-ink">Campaign Participation</h3>
            {AMBASSADOR_DATA.campaigns.map((c) => (
              <div key={c.id} className="rounded-xl bg-canvas p-2.5 text-xs">
                <div className="flex justify-between font-bold text-ink">
                  <span>{c.title}</span>
                  <span className="text-[10px] text-muted">{c.dates}</span>
                </div>
                <p className="mt-0.5 text-[11px] text-brand">{c.participation}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-ink/10 bg-surface p-3.5 space-y-2">
            <h3 className="text-xs font-extrabold text-ink">Illustrative Rewards</h3>
            {AMBASSADOR_DATA.rewards.map((r) => (
              <div
                key={r.title}
                className="flex items-center justify-between rounded-xl bg-canvas p-2.5 text-xs"
              >
                <div>
                  <p className="font-bold text-ink">{r.title}</p>
                  <p className="text-[10px] text-muted">{r.progress}</p>
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    r.status === 'Unlocked'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-salt text-brand'
                  }`}
                >
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Honest MCP / Simulation Boundary Note */}
      <div className="rounded-xl border border-ink/8 bg-surface p-3 text-[10px] text-muted">
        <strong>Environment Mode:</strong> Local demonstration datasets &amp; simulated order,
        payment, and batching flows (no live Swiggy MCP server configured in this workspace).
      </div>
    </div>
  );
}
