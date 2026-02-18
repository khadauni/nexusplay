import Link from 'next/link';
import { Button, GradientText } from '@/components/ui';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        {/* 404 glow */}
        <div className="relative inline-block mb-6">
          <span className="font-heading text-8xl sm:text-9xl font-extrabold text-surface-700">
            404
          </span>
          <span className="absolute inset-0 font-heading text-8xl sm:text-9xl font-extrabold bg-gradient-to-r from-brand-300 to-accent-electric bg-clip-text text-transparent opacity-50 blur-sm">
            404
          </span>
        </div>

        <h1 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-3">
          Page <GradientText>Not Found</GradientText>
        </h1>
        <p className="text-slate-500 max-w-md mx-auto mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back to playing some games!
        </p>

        <div className="flex items-center justify-center gap-4">
          <Link href="/">
            <Button>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Go Home
            </Button>
          </Link>
          <Link href="/games">
            <Button variant="outline">Browse Games</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
