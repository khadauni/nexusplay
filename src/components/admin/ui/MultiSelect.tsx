'use client';

import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface MultiSelectProps {
  options: { value: string; label: string; color?: string }[];
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  error?: boolean;
}

export function MultiSelect({
  options,
  value,
  onChange,
  placeholder = 'Select...',
  error,
}: MultiSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggle = (val: string) => {
    if (value.includes(val)) {
      onChange(value.filter((v) => v !== val));
    } else {
      onChange([...value, val]);
    }
  };

  const selectedLabels = options.filter((o) => value.includes(o.value));

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'w-full rounded-lg border bg-white/[0.03] px-3 py-2.5 text-sm text-left',
          'transition-all duration-200 min-h-[42px]',
          'focus:outline-none focus:ring-2 focus:ring-brand-500/50',
          'backdrop-blur-sm',
          error
            ? 'border-red-400/50'
            : 'border-white/[0.08] hover:border-white/[0.15]'
        )}
      >
        {selectedLabels.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {selectedLabels.map((item) => (
              <span
                key={item.value}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-brand-500/20 text-brand-300 border border-brand-500/20"
              >
                {item.label}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(item.value);
                  }}
                  className="hover:text-white transition-colors"
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
        ) : (
          <span className="text-white/30">{placeholder}</span>
        )}
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-1 w-full rounded-lg border border-white/[0.08] bg-[#12121f] shadow-xl shadow-black/20 backdrop-blur-xl max-h-48 overflow-y-auto">
          {options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => toggle(opt.value)}
              className={cn(
                'w-full px-3 py-2 text-sm text-left flex items-center gap-2',
                'hover:bg-white/[0.05] transition-colors',
                value.includes(opt.value) ? 'text-brand-400' : 'text-white/70'
              )}
            >
              <div
                className={cn(
                  'w-4 h-4 rounded border flex items-center justify-center text-[10px] shrink-0',
                  value.includes(opt.value)
                    ? 'bg-brand-500 border-brand-500 text-white'
                    : 'border-white/20'
                )}
              >
                {value.includes(opt.value) && '✓'}
              </div>
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
