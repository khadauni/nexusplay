import { Metadata } from 'next';
import { GradientText, GlassCard } from '@/components/ui';
import { AnimatedSection } from '@/components/shared/AnimatedSection';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';

export const metadata: Metadata = {
  title: 'About NexusPlay',
  description:
    'NexusPlay is the ultimate destination for free online HTML5 games. Learn about our mission and platform.',
};

const features = [
  {
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    title: 'Instant Play',
    description:
      'No downloads, no installs, no waiting. Click and play instantly in your browser on any device.',
  },
  {
    icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6z M14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6z M4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2z',
    title: 'Curated Collection',
    description:
      'Every game is hand-picked and tested for quality. We bring you only the best HTML5 gaming experiences.',
  },
  {
    icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
    title: 'Cross-Platform',
    description:
      'Play on desktop, tablet, or phone. Our games adapt to your screen for the best experience everywhere.',
  },
  {
    icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
    title: 'Safe & Secure',
    description:
      'All games run in sandboxed environments. Your data stays private and your device stays safe.',
  },
  {
    icon: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z',
    title: 'Always Growing',
    description:
      'New games added regularly. Our library is constantly expanding with fresh titles across all genres.',
  },
  {
    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
    title: 'Community Driven',
    description:
      'Ratings, play counts, and community favorites help you discover the most loved games.',
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20 sm:pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Breadcrumbs items={[{ label: 'About' }]} />
        </div>

        {/* Hero */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            The Future of{' '}
            <GradientText>Browser Gaming</GradientText>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
            NexusPlay is the ultimate destination for free online HTML5 games.
            We believe gaming should be instant, accessible, and free for
            everyone. No downloads, no installs — just pure fun.
          </p>
        </AnimatedSection>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <AnimatedSection key={feature.title} delay={i * 0.05}>
              <GlassCard variant="interactive" className="p-6 h-full">
                <div className="w-10 h-10 rounded-xl bg-brand-300/10 border border-brand-300/20 flex items-center justify-center mb-4">
                  <svg
                    className="w-5 h-5 text-brand-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={feature.icon} />
                  </svg>
                </div>
                <h3 className="font-heading text-base font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {feature.description}
                </p>
              </GlassCard>
            </AnimatedSection>
          ))}
        </div>

        {/* Mission */}
        <AnimatedSection className="mt-20">
          <GlassCard variant="elevated" className="p-8 sm:p-12 text-center">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-4">
              Our Mission
            </h2>
            <p className="text-slate-400 leading-relaxed max-w-2xl mx-auto">
              We&apos;re building the world&apos;s best platform for browser-based gaming.
              Our goal is to make high-quality games accessible to everyone,
              regardless of device or location. Whether you have five minutes or
              five hours, NexusPlay has something for you.
            </p>
          </GlassCard>
        </AnimatedSection>
      </div>
    </div>
  );
}
