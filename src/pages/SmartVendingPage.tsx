import { Cpu, MapPin, QrCode, X, Zap } from 'lucide-react';
import { useState } from 'react';
import { DietBadge } from '../components/ui/DietBadge';
import { FoodImage } from '../components/ui/FoodImage';
import { QuantityStepper } from '../components/ui/QuantityStepper';
import { SimulationModal } from '../components/ui/SimulationModal';
import { useCampusLoop } from '../context/CampusLoopContext';
import { VENDING_MACHINES } from '../data/vending';
import type { VendingItem, VendingOrderRecord } from '../types/campus';

const VENDING_CATEGORIES = ['All', 'Snacks', 'Beverages', 'Essentials'] as const;

export function SmartVendingPage() {
  const { vendingItems, simulateVendingPurchase } = useCampusLoop();

  const [selectedMachineId, setSelectedMachineId] = useState(VENDING_MACHINES[0].id);
  const [category, setCategory] = useState<(typeof VENDING_CATEGORIES)[number]>('All');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [detailItem, setDetailItem] = useState<VendingItem | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<VendingOrderRecord | null>(null);

  const activeMachine =
    VENDING_MACHINES.find((m) => m.id === selectedMachineId) ?? VENDING_MACHINES[0];

  const machineItems = vendingItems.filter((item) => {
    if (item.machineId !== activeMachine.id) return false;
    if (category !== 'All' && item.category !== category) return false;
    return true;
  });

  const cartItems = vendingItems.filter(
    (item) => item.machineId === activeMachine.id && (cart[item.id] ?? 0) > 0
  );
  const cartCount = cartItems.reduce((sum, item) => sum + (cart[item.id] ?? 0), 0);
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * (cart[item.id] ?? 0),
    0
  );

  const handleMachineChange = (machineId: string) => {
    setSelectedMachineId(machineId);
    setCart({});
  };

  const handlePurchase = () => {
    if (cartCount === 0) return;
    const machineCart: Record<string, number> = {};
    for (const item of cartItems) {
      machineCart[item.id] = cart[item.id];
    }
    const order = simulateVendingPurchase(activeMachine.name, machineCart, cartTotal);
    setConfirmedOrder(order);
    setCart({});
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="rounded-2xl border border-brand/20 bg-gradient-to-r from-salt to-surface p-4">
        <div className="inline-flex items-center gap-1 rounded-full bg-brand px-2.5 py-0.5 text-[10px] font-extrabold text-white">
          <Cpu className="h-3 w-3" /> 24×7 Smart Vending
        </div>
        <h1 className="mt-1.5 text-lg font-extrabold text-ink">Great Lakes Vending Pods</h1>
        <p className="mt-0.5 text-xs text-muted">
          Check live pod stock, pay via QR, and collect with an instant 4-digit code.
        </p>
      </div>

      {/* Machine Locations */}
      <div className="flex gap-2.5 overflow-x-auto pb-1">
        {VENDING_MACHINES.map((machine) => {
          const isActive = machine.id === activeMachine.id;
          return (
            <button
              key={machine.id}
              type="button"
              onClick={() => handleMachineChange(machine.id)}
              className={`w-56 shrink-0 rounded-2xl border p-3 text-left transition ${
                isActive
                  ? 'border-brand bg-salt/60 shadow-xs'
                  : 'border-ink/10 bg-surface'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-brand">
                  <MapPin className="h-3 w-3" /> {machine.walkMinutes} min walk
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
                    machine.status === 'Online'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {machine.status}
                </span>
              </div>
              <p className="mt-1.5 truncate text-xs font-extrabold text-ink">{machine.name}</p>
              <p className="truncate text-[10px] text-muted">{machine.location}</p>
            </button>
          );
        })}
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {VENDING_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`shrink-0 rounded-full px-3.5 py-1 text-xs font-bold transition ${
              category === cat
                ? 'bg-brand text-white'
                : 'border border-ink/10 bg-surface text-ink'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 gap-2.5">
        {machineItems.map((item) => {
          const qty = cart[item.id] ?? 0;
          const outOfStock = item.stock === 0;

          return (
            <div
              key={item.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-ink/10 bg-surface shadow-xs"
            >
              <button
                type="button"
                onClick={() => setDetailItem(item)}
                className="text-left"
              >
                <div className="relative h-24 w-full">
                  <FoodImage src={item.image} alt={item.name} className="h-full w-full" />
                  <span
                    className={`absolute right-1.5 top-1.5 rounded px-1.5 py-0.5 text-[9px] font-bold ${
                      outOfStock
                        ? 'bg-ink/85 text-white'
                        : 'bg-surface/95 text-emerald-700'
                    }`}
                  >
                    {outOfStock ? 'Out' : `${item.stock} left`}
                  </span>
                </div>

                <div className="p-2.5">
                  <div className="flex items-center gap-1">
                    {item.diet && <DietBadge diet={item.diet} showLabel={false} />}
                    <span className="text-[10px] text-muted">{item.unit}</span>
                  </div>
                  <p className="mt-0.5 line-clamp-2 text-xs font-extrabold text-ink">
                    {item.name}
                  </p>
                </div>
              </button>

              <div className="flex items-center justify-between border-t border-ink/6 px-2.5 py-2">
                <span className="text-xs font-extrabold text-ink">₹{item.price}</span>
                {!outOfStock && (
                  <QuantityStepper
                    size="sm"
                    value={qty}
                    max={item.stock}
                    onChange={(next) => setCart((prev) => ({ ...prev, [item.id]: next }))}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* QR Pay Bar */}
      {cartCount > 0 && (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-brand/25 bg-surface p-3 shadow-sm">
          <div>
            <p className="text-[11px] font-semibold text-muted">{cartCount} item(s)</p>
            <p className="text-base font-extrabold text-brand">₹{cartTotal}</p>
          </div>
          <button
            type="button"
            onClick={handlePurchase}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2.5 text-xs font-extrabold text-white hover:bg-brand-hover"
          >
            <Zap className="h-3.5 w-3.5" />
            QR Pay &amp; Dispense
          </button>
        </div>
      )}

      {/* Product Detail Modal */}
      {detailItem && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-[374px] overflow-hidden rounded-t-3xl bg-surface shadow-2xl sm:rounded-3xl">
            <button
              type="button"
              onClick={() => setDetailItem(null)}
              aria-label="Close detail"
              className="absolute right-3 top-3 z-10 rounded-full bg-surface/90 p-1.5 text-ink"
            >
              <X className="h-4 w-4" />
            </button>
            <FoodImage src={detailItem.image} alt={detailItem.name} className="h-44 w-full" />
            <div className="p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-salt px-2.5 py-0.5 text-[10px] font-bold text-brand">
                  {detailItem.category}
                </span>
                <span className="text-xs font-bold text-emerald-700">
                  {detailItem.stock} in stock
                </span>
              </div>
              <h3 className="text-base font-extrabold text-ink">{detailItem.name}</h3>
              <p className="text-xs text-muted">{detailItem.description}</p>
              <div className="flex items-center justify-between pt-2">
                <span className="text-lg font-extrabold text-ink">₹{detailItem.price}</span>
                <QuantityStepper
                  value={cart[detailItem.id] ?? 0}
                  max={detailItem.stock}
                  onChange={(next) =>
                    setCart((prev) => ({ ...prev, [detailItem.id]: next }))
                  }
                />
              </div>
              <button
                type="button"
                onClick={() => setDetailItem(null)}
                className="w-full rounded-xl bg-brand py-2.5 text-xs font-extrabold text-white"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dispense Confirmation */}
      <SimulationModal
        open={Boolean(confirmedOrder)}
        onClose={() => setConfirmedOrder(null)}
        title="Dispensing Ready"
        subtitle={confirmedOrder?.machineName}
        badgeText="QR Paid • Collect Now"
      >
        {confirmedOrder && (
          <div className="space-y-2.5 rounded-xl bg-canvas p-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-ink/10 bg-surface text-brand">
              <QrCode className="h-8 w-8" />
            </div>
            <div>
              <p className="text-[11px] text-muted">Enter 4-digit collection code on pod</p>
              <p className="mt-1 font-mono text-3xl font-extrabold tracking-widest text-brand">
                {confirmedOrder.dispenseCode}
              </p>
            </div>
            <p className="text-xs text-muted">{confirmedOrder.itemsSummary}</p>
            <div className="flex justify-between border-t border-ink/10 pt-2 text-xs">
              <span className="text-muted">{confirmedOrder.itemCount} item(s)</span>
              <span className="font-bold text-ink">Paid ₹{confirmedOrder.totalAmount}</span>
            </div>
          </div>
        )}
      </SimulationModal>
    </div>
  );
}
