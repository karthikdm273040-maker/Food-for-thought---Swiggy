import {
  ChevronRight,
  Clock,
  Cpu,
  CreditCard,
  FileText,
  Gift,
  Heart,
  HelpCircle,
  MapPin,
  RotateCcw,
  Ticket,
  Wallet,
} from 'lucide-react';
import { useState } from 'react';
import { useCampusLoop } from '../context/CampusLoopContext';

const MENU_ROWS = [
  { label: 'My Vouchers', icon: Ticket },
  { label: 'Partner Rewards', icon: Gift },
  { label: 'Account Statements', icon: FileText },
  { label: 'Favourites', icon: Heart },
  { label: 'Help & Support', icon: HelpCircle },
];

export function OrdersPage() {
  const {
    dropPoint,
    foodOrders,
    prebookOrders,
    vendingOrders,
    setTrackingOrderId,
  } = useCampusLoop();

  const [showPastOrders, setShowPastOrders] = useState(true);
  const [activeNotice, setActiveNotice] = useState<string | null>(null);

  const totalOrderCount =
    foodOrders.length + prebookOrders.length + vendingOrders.length;

  return (
    <div className="bg-[#F4F5F7] min-h-full pb-6">
      {/* Coral-Red Gradient Profile Header (matching WhatsApp Image 4.14.10 PM) */}
      <div className="bg-gradient-to-br from-[#C84B31] to-[#9B3322] px-4 pt-5 pb-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-lg font-extrabold">Karthik Nair</h1>
            <p className="text-xs text-white/85">+91 90000 12345 • karthik.glim@campus.edu</p>
          </div>
          <button
            type="button"
            onClick={() => setActiveNotice('24×7 Campus Help Desk is available for active orders.')}
            className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold"
          >
            Help
          </button>
        </div>
      </div>

      <div className="-mt-3 space-y-3 px-3.5">
        {/* Swiggy One Active Card */}
        <div className="rounded-2xl bg-white p-3.5 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-extrabold text-brand">one</span>
              <span className="rounded bg-[#1BA672] px-1.5 py-0.5 text-[9px] font-extrabold text-white">
                ACTIVE
              </span>
            </div>
            <ChevronRight className="h-4 w-4 text-muted" />
          </div>
          <p className="mt-1 text-xs font-bold text-ink">₹148 saved in 30 days</p>
          <p className="text-[11px] text-muted">Great Lakes Student One Benefits</p>
        </div>

        {/* 4 Quick Action Tiles */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { label: 'Saved Address', icon: MapPin, msg: `Active Drop: ${dropPoint}` },
            { label: 'Payment Modes', icon: CreditCard, msg: 'Google Pay (UPI), Campus Wallet, Card' },
            { label: 'My Refunds', icon: RotateCcw, msg: 'No pending refunds.' },
            { label: 'Swiggy Money', icon: Wallet, msg: 'Campus Wallet Balance: ₹450' },
          ].map((tile) => {
            const Icon = tile.icon;
            return (
              <button
                key={tile.label}
                type="button"
                onClick={() => setActiveNotice(tile.msg)}
                className="flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-white p-2.5 text-center shadow-xs"
              >
                <Icon className="h-4 w-4 text-ink" />
                <span className="text-[10px] font-bold leading-tight text-ink">
                  {tile.label}
                </span>
              </button>
            );
          })}
        </div>

        {activeNotice && (
          <div className="rounded-xl border border-brand/20 bg-salt px-3 py-2 text-xs font-semibold text-ink">
            {activeNotice}
          </div>
        )}

        {/* Swiggy List Rows */}
        <div className="divide-y divide-ink/8 rounded-2xl bg-white shadow-xs">
          {MENU_ROWS.map((row) => {
            const Icon = row.icon;
            return (
              <button
                key={row.label}
                type="button"
                onClick={() => setActiveNotice(`${row.label} — Demo account section`)}
                className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-bold text-ink hover:bg-canvas"
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4 text-muted" />
                  {row.label}
                </span>
                <ChevronRight className="h-4 w-4 text-muted" />
              </button>
            );
          })}
        </div>

        {/* Floating Pill Button: BROWSE PAST ORDERS */}
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => setShowPastOrders((v) => !v)}
            className="rounded-full bg-[#1C1E26] px-5 py-2.5 text-[11px] font-extrabold uppercase tracking-wide text-white shadow-md"
          >
            {showPastOrders ? 'Hide' : 'Browse'} Past Orders ({totalOrderCount})
          </button>
        </div>

        {/* Past Orders List */}
        {showPastOrders && (
          <div className="space-y-2.5">
            {totalOrderCount === 0 && (
              <div className="rounded-2xl bg-white p-5 text-center text-xs text-muted shadow-xs">
                No past orders yet. Place a Food, Pre-book, or Vending order to track it here.
              </div>
            )}

            {foodOrders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl bg-white p-3.5 text-xs shadow-xs space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-ink">{order.id}</span>
                  <span className="rounded-full bg-salt px-2 py-0.5 text-[10px] font-bold text-brand">
                    {order.trackingStatus}
                  </span>
                </div>
                <div className="space-y-0.5 text-muted">
                  {order.foodItems.map((f) => (
                    <p key={f.id}>
                      {f.quantity}× {f.name} ({f.restaurant})
                    </p>
                  ))}
                  {order.instamartItems.length > 0 && (
                    <p className="font-semibold text-[#5B21B6]">
                      + Instamart:{' '}
                      {order.instamartItems
                        .map((i) => `${i.quantity}× ${i.product.name}`)
                        .join(', ')}
                    </p>
                  )}
                </div>
                <div className="flex items-center justify-between border-t border-ink/8 pt-2">
                  <span className="font-extrabold text-ink">₹{order.totalAmount}</span>
                  <button
                    type="button"
                    onClick={() => setTrackingOrderId(order.id)}
                    className="rounded-xl bg-[#1BA672] px-3 py-1.5 text-[11px] font-extrabold text-white"
                  >
                    Track Order
                  </button>
                </div>
              </div>
            ))}

            {prebookOrders.map((ord) => (
              <div
                key={ord.id}
                className="rounded-2xl bg-white p-3.5 text-xs shadow-xs space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 font-bold text-brand">
                    <Clock className="h-3.5 w-3.5" /> Pre-booked • {ord.id}
                  </span>
                  <span className="rounded-full bg-[#E8F8F0] px-2 py-0.5 text-[10px] font-bold text-[#1BA672]">
                    {ord.deliverySlot}
                  </span>
                </div>
                <p className="font-bold text-ink">
                  {ord.items.map((i) => `${i.quantity}× ${i.dishName}`).join(', ')}
                </p>
                <p className="text-[11px] text-muted">{ord.dropPoint}</p>
                <p className="font-extrabold text-ink">Paid ₹{ord.totalPaid}</p>
              </div>
            ))}

            {vendingOrders.map((v) => (
              <div
                key={v.id}
                className="flex items-center justify-between rounded-2xl bg-white p-3.5 text-xs shadow-xs"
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
      </div>
    </div>
  );
}
