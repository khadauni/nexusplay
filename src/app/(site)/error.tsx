'use client';

import { Button, GradientText } from '@/components/ui';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
          <svg
            className="w-8 h-8 text-red-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>

        <h1 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-3">
          Something Went <GradientText>Wrong</GradientText>
        </h1>
        <p className="text-slate-500 max-w-md mx-auto mb-8">
          An unexpected error occurred. Don&apos;t worry — your progress is safe.
          Try refreshing the page.
        </p>

        <Button onClick={reset}>Try Again</Button>
      </div>
    </div>
  );
}
