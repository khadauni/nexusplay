'use client';

import { cn } from '@/lib/utils';
import { type ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  variant?: 'default' | 'elevated' | 'interactive';
  className?: string;
  onClick?: () => void;
}

const variants = {
  default:
    'bg-white/[0.03] backdrop-blur-md border border-white/[0.06]',
  elevated:
    'bg-white/[0.05] backdrop-blur-xl border border-white/[0.08] shadow-xl shadow-black/20',
  interactive:
    'bg-white/[0.03] backdrop-blur-md border border-white/[0.06] hover:bg-white/[0.07] hover:border-white/[0.12] hover:shadow-lg hover:shadow-brand-300/5 transition-all duration-300 cursor-pointer',
};

export function GlassCard({
  children,
  variant = 'default',
  className,
  onClick,
}: GlassCardProps) {
  return (
    <div
      className={cn('glass rounded-2xl', variants[variant], className)}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
