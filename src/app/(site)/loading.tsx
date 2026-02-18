import { GameGridSkeleton } from '@/components/ui';

export default function Loading() {
  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header skeleton */}
        <div className="mb-8 space-y-3">
          <div className="h-10 w-64 rounded-xl bg-surface-700 animate-pulse" />
          <div className="h-5 w-96 rounded-lg bg-surface-700 animate-pulse" />
        </div>

        <GameGridSkeleton count={8} />
      </div>
    </div>
  );
}
