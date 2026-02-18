'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, error, options, placeholder, ...props }, ref) => {
    return (
      <select
        ref={ref}
        className={cn(
          'w-full rounded-lg border bg-white/[0.03] px-3 py-2.5 text-sm text-white',
          'transition-all duration-200 appearance-none cursor-pointer',
          'focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50',
          'backdrop-blur-sm',
          error
            ? 'border-red-400/50 focus:ring-red-400/50 focus:border-red-400/50'
            : 'border-white/[0.08] hover:border-white/[0.15]',
          className
        )}
        {...props}
      >
        {placeholder && (
          <option value="" className="bg-[#0a0a1a] text-white/50">
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option
            key={opt.value}
            value={opt.value}
            className="bg-[#0a0a1a] text-white"
          >
            {opt.label}
          </option>
        ))}
      </select>
    );
  }
);
Select.displayName = 'Select';
