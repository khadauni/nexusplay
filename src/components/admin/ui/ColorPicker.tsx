'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

const PRESET_COLORS = [
  '#a855f7', '#3b82f6', '#06b6d4', '#ec4899',
  '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6',
  '#14b8a6', '#f97316', '#6366f1', '#84cc16',
  '#e11d48', '#0ea5e9', '#d946ef', '#eab308',
];

interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
  error?: boolean;
}

export function ColorPicker({ value, onChange, error }: ColorPickerProps) {
  const [customColor, setCustomColor] = useState(value || '#a855f7');

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-8 gap-2">
        {PRESET_COLORS.map((color) => (
          <button
            key={color}
            type="button"
            onClick={() => {
              onChange(color);
              setCustomColor(color);
            }}
            className={cn(
              'w-8 h-8 rounded-lg transition-all duration-200',
              'hover:scale-110 hover:shadow-lg',
              value === color && 'ring-2 ring-white ring-offset-2 ring-offset-[#0a0a1a]'
            )}
            style={{ backgroundColor: color }}
          />
        ))}
      </div>

      <div className="flex items-center gap-2">
        <div
          className="w-8 h-8 rounded-lg border border-white/10 shrink-0"
          style={{ backgroundColor: value || customColor }}
        />
        <input
          type="text"
          value={value || customColor}
          onChange={(e) => {
            const v = e.target.value;
            setCustomColor(v);
            if (/^#[0-9A-Fa-f]{6}$/.test(v)) {
              onChange(v);
            }
          }}
          placeholder="#a855f7"
          className={cn(
            'flex-1 rounded-lg border bg-white/[0.03] px-3 py-2 text-sm text-white',
            'placeholder:text-white/30 transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:ring-brand-500/50',
            error ? 'border-red-400/50' : 'border-white/[0.08]'
          )}
        />
      </div>
    </div>
  );
}
