import { Minus, Plus } from 'lucide-react';

interface QuantityStepperProps {
  value: number;
  max?: number;
  min?: number;
  onChange: (next: number) => void;
  size?: 'sm' | 'md';
}

export function QuantityStepper({
  value,
  max = 10,
  min = 0,
  onChange,
  size = 'md',
}: QuantityStepperProps) {
  const btnClass =
    size === 'sm'
      ? 'h-7 w-7 text-xs'
      : 'h-8 w-8 text-sm';

  return (
    <div className="inline-flex items-center rounded-lg border border-brand/30 bg-salt/60">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className={`${btnClass} inline-flex items-center justify-center rounded-l-lg font-semibold text-brand transition hover:bg-salt disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="min-w-[2rem] text-center text-sm font-bold text-ink">{value}</span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={`${btnClass} inline-flex items-center justify-center rounded-r-lg font-semibold text-brand transition hover:bg-salt disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
