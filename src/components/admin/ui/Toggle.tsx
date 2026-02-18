'use client';

import { cn } from '@/lib/utils';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
}

export function Toggle({ checked, onChange, label, description, disabled }: ToggleProps) {
  return (
    <button
      type="button"
      onClick={() => !disabled && onChange(!checked)}
      className={cn(
        'flex items-center gap-3 w-full text-left group',
        disabled && 'opacity-50 cursor-not-allowed'
      )}
    >
      <div
        className={cn(
          'relative w-10 h-5.5 rounded-full transition-all duration-300 shrink-0',
          checked
            ? 'bg-brand-500 shadow-[0_0_12px_rgba(168,85,247,0.4)]'
            : 'bg-white/[0.08]'
        )}
      >
        <div
          className={cn(
            'absolute top-0.5 w-4.5 h-4.5 rounded-full bg-white transition-all duration-300 shadow-sm',
            checked ? 'left-5' : 'left-0.5'
          )}
        />
      </div>
      {(label || description) && (
        <div>
          {label && (
            <span className="text-sm text-white/90 font-medium">{label}</span>
          )}
          {description && (
            <p className="text-xs text-white/40">{description}</p>
          )}
        </div>
      )}
    </button>
  );
}
