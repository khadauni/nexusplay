import { cn } from '@/lib/utils';
import { type ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'brand' | 'accent' | 'success' | 'outline';
  size?: 'sm' | 'md';
  className?: string;
}

const variantStyles = {
  default: 'bg-surface-600 text-slate-300 border border-white/[0.06]',
  brand: 'bg-brand-300/15 text-brand-200 border border-brand-300/20',
  accent: 'bg-accent-electric/15 text-accent-neon border border-accent-electric/20',
  success: 'bg-accent-lime/15 text-accent-lime border border-accent-lime/20',
  outline: 'bg-transparent text-slate-400 border border-white/[0.1]',
};

const sizeStyles = {
  sm: 'px-2 py-0.5 text-[10px]',
  md: 'px-2.5 py-1 text-xs',
};

export function Badge({
  children,
  variant = 'default',
  size = 'md',
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full font-medium uppercase tracking-wider',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {children}
    </span>
  );
}
