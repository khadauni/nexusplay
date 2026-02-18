'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          'w-full rounded-lg border bg-white/[0.03] px-3 py-2.5 text-sm text-white',
          'placeholder:text-white/30 transition-all duration-200 resize-y min-h-[80px]',
          'focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50',
          'backdrop-blur-sm',
          error
            ? 'border-red-400/50 focus:ring-red-400/50 focus:border-red-400/50'
            : 'border-white/[0.08] hover:border-white/[0.15]',
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = 'Textarea';
