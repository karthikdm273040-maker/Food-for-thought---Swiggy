import { ArrowLeft, MapPin, Phone, ShieldCheck, Utensils } from 'lucide-react';
import { useCampusLoop } from '../context/CampusLoopContext';
import type { OrderTrackingStatus } from '../types/campus';

const STATUS_PROGRESS: Record<OrderTrackingStatus, { pct: number; eta: string; subtitle: string }> = {
  'Order confirmed': {
    pct: 12,
    eta: '26 mins',
    subtitle: 'Your order has been received by the restaurant.',
  },
  'Preparing your order': {
    pct: 35,
    eta: '18 mins',
    subtitle: 'Restaurant is freshly preparing your meal.',
  },
  'Delivery partner assigned': {
    pct: 58,
    eta: '14 mins',
    subtitle: 'Delivery partner has arrived at the restaurant.',
  },
  'On the way': {
    pct: 82,
    eta: '6 mins',
    subtitle: 'On the way along ECR towards Great Lakes.',
  },
  Delivered: {
    pct: 100,
    eta: 'Delivered',
    subtitle: 'Order handed over safely at campus drop point.',
  },
};

export function OrderTrackingSheet() {
  const { trackingOrderId, setTrackingOrderId, foodOrders, advanceOrderTracking } =
    useCampusLoop();

  if (!trackingOrderId) return null;

  const order = foodOrders.find((o) => o.id === trackingOrderId);
  if (!order) return null;

  const info = STATUS_PROGRESS[order.trackingStatus];
  const restaurantLabel =
    order.foodItems[0]?.restaurant ?? 'Instamart Campus Darkstore';

  return (
    <div
      className="absolute inset-0 z-50 flex flex-col bg-[#ECEEF2]"
      role="dialog"
      aria-modal="true"
    >
      {/* Top Bar matching WhatsApp Image 4.35.10 PM */}
      <div className="flex items-center justify-between bg-white/95 px-3.5 py-3 shadow-xs">
        <button
          type="button"
          onClick={() => setTrackingOrderId(null)}
          aria-label="Back"
          className="rounded-full bg-canvas p-1.5 text-ink"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="text-center min-w-0 px-2">
          <p className="truncate text-xs font-extrabold text-ink">{restaurantLabel}</p>
          <p className="text-[10px] text-muted">
            {order.createdAt} •{' '}
            {order.foodItems.reduce((s, i) => s + i.quantity, 0) +
              order.instamartItems.reduce((s, i) => s + i.quantity, 0)}{' '}
            items
          </p>
        </div>
        <span className="w-7" />
      </div>

      {/* Simulated Map Canvas */}
      <div className="relative flex-1 overflow-hidden bg-[#E5E7EB]">
        {/* Stylized Campus / ECR Map Grid */}
        <svg viewBox="0 0 390 420" className="h-full w-full">
          <rect width="390" height="420" fill="#ECEEF2" />
          <path d="M0 120 H390 M0 260 H390 M110 0 V420 M280 0 V420" stroke="#FFFFFF" strokeWidth="14" />
          <path d="M60 360 Q180 220 310 90" stroke="#CBD5E1" strokeWidth="8" fill="none" />
          <path
            d="M60 360 Q180 220 310 90"
            stroke="#FF5200"
            strokeWidth="4"
            strokeDasharray="8 6"
            fill="none"
          />
          {/* Restaurant Pickup Pin */}
          <circle cx="60" cy="360" r="10" fill="#282C3F" />
          {/* Great Lakes Campus Destination Pin */}
          <circle cx="310" cy="90" r="10" fill="#1BA672" />
        </svg>

        {/* Restaurant Label */}
        <div className="absolute bottom-8 left-4 rounded-xl bg-white px-2.5 py-1 text-[10px] font-extrabold text-ink shadow-md">
          <Utensils className="mr-1 inline h-3 w-3 text-brand" />
          {restaurantLabel}
        </div>

        {/* Campus Destination Label */}
        <div className="absolute right-4 top-6 rounded-xl bg-white px-2.5 py-1 text-[10px] font-extrabold text-[#1BA672] shadow-md">
          <MapPin className="mr-1 inline h-3 w-3" />
          {order.dropPoint}
        </div>

        {/* Animated Moving Delivery Partner Marker */}
        <div
          className="absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-brand text-white shadow-lg transition-all duration-700"
          style={{
            left: `${15 + info.pct * 0.65}%`,
            top: `${82 - info.pct * 0.6}%`,
          }}
        >
          🛵
        </div>
      </div>

      {/* Bottom Delivery Information Card (matching WhatsApp Image 4.35.10 PM) */}
      <div className="rounded-t-3xl bg-white shadow-2xl">
        <div className="flex items-center gap-2 rounded-t-3xl bg-[#E8F8F0] px-4 py-2 text-[11px] font-bold text-[#1BA672]">
          <ShieldCheck className="h-4 w-4" />
          <span>On-Time Guarantee • {order.id}</span>
        </div>

        <div className="p-4 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-extrabold text-ink">{order.trackingStatus}</h2>
              <p className="mt-0.5 text-xs text-muted">{info.subtitle}</p>
            </div>
            <div className="shrink-0 rounded-xl bg-[#1BA672] px-3 py-1.5 text-center text-white">
              <p className="text-sm font-extrabold leading-none">{info.eta}</p>
            </div>
          </div>

          {/* Partner Row */}
          <div className="flex items-center justify-between rounded-2xl bg-canvas p-2.5">
            <div className="flex items-center gap-2.5">
              <img
                src={order.partner.avatar}
                alt={order.partner.name}
                className="h-10 w-10 rounded-full object-cover"
              />
              <div>
                <p className="text-xs font-extrabold text-ink">{order.partner.name}</p>
                <p className="text-[10px] text-muted">
                  ★ {order.partner.rating} • {order.partner.vehicle}
                </p>
              </div>
            </div>
            <a
              href={`tel:${order.partner.phone}`}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-salt text-brand"
              aria-label="Contact delivery partner"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>

          {/* Instructions & Status Stepper Button */}
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="truncate text-muted">
              {order.instructions
                ? `Note: ${order.instructions}`
                : 'Drop at campus gate / security'}
            </span>
            {order.trackingStatus !== 'Delivered' && (
              <button
                type="button"
                onClick={() => advanceOrderTracking(order.id)}
                className="shrink-0 rounded-xl bg-brand px-3 py-1.5 text-[11px] font-extrabold text-white"
              >
                Next Status →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
