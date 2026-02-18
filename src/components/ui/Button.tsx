'use client';

import { cn } from '@/lib/utils';
import { type ReactNode, type ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

const variantStyles = {
  primary:
    'bg-gradient-to-r from-brand-300 to-accent-electric text-white shadow-lg shadow-brand-300/25 hover:shadow-brand-300/40 hover:brightness-110',
  secondary:
    'bg-surface-600 text-white hover:bg-surface-500 border border-white/[0.06]',
  ghost:
    'bg-transparent text-slate-300 hover:bg-white/[0.05] hover:text-white',
  outline:
    'bg-transparent border border-brand-300/50 text-brand-300 hover:bg-brand-300/10 hover:border-brand-300',
};

const sizeStyles = {
  sm: 'px-4 py-2 text-sm rounded-lg',
  md: 'px-6 py-2.5 text-sm rounded-xl',
  lg: 'px-8 py-3.5 text-base rounded-xl',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
