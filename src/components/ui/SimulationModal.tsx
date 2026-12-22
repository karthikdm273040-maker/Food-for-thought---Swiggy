import { CheckCircle2, X } from 'lucide-react';
import React from 'react';

interface SimulationModalProps {
  open: boolean;
  title: string;
  subtitle?: string;
  badgeText?: string;
  onClose: () => void;
  children: React.ReactNode;
}

export function SimulationModal({
  open,
  title,
  subtitle,
  badgeText = 'Confirmed',
  onClose,
  children,
}: SimulationModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-md rounded-t-3xl border border-ink/10 bg-surface p-6 shadow-2xl sm:rounded-3xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full p-1.5 text-muted transition hover:bg-salt hover:text-ink"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-4 flex items-start gap-3 pr-6">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
              {badgeText}
            </span>
            <h3 className="mt-1 text-lg font-extrabold text-ink">{title}</h3>
            {subtitle && <p className="text-xs text-muted">{subtitle}</p>}
          </div>
        </div>

        <div className="space-y-3 text-sm text-ink">{children}</div>

        <div className="mt-5">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-2xl bg-brand px-4 py-3 text-sm font-bold text-white transition hover:bg-brand-hover"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
