import type { DietType } from '../../types/campus';

interface DietBadgeProps {
  diet: DietType;
  showLabel?: boolean;
}

export function DietBadge({ diet, showLabel = true }: DietBadgeProps) {
  const isNonVeg = diet === 'non-veg';
  const borderColor = isNonVeg ? 'border-red-600' : 'border-emerald-600';
  const dotColor = isNonVeg ? 'bg-red-600' : 'bg-emerald-600';

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
      <span
        className={`inline-flex h-3.5 w-3.5 items-center justify-center rounded-[3px] border ${borderColor}`}
        aria-hidden="true"
      >
        <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
      </span>
      {showLabel && <span>{isNonVeg ? 'Non-Veg' : 'Veg'}</span>}
    </span>
  );
}
