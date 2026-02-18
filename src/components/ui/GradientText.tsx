import { cn } from '@/lib/utils';
import { type ReactNode } from 'react';

interface GradientTextProps {
  children: ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
}

export function GradientText({
  children,
  className,
  as: Component = 'span',
}: GradientTextProps) {
  return (
    <Component
      className={cn(
        'bg-gradient-to-r from-brand-300 via-accent-electric to-accent-cyan bg-clip-text text-transparent',
        className
      )}
    >
      {children}
    </Component>
  );
}
