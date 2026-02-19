import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { Analytics } from '@/components/shared/Analytics';
import { AuthProvider } from '@/components/auth/AuthProvider';
import { AchievementToast } from '@/components/game/AchievementToast';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#a855f7',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://nexusplay.com'),
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'NexusPlay',
  },
  title: {
    default: 'NexusPlay | Play Free HTML5 Games Online',
    template: '%s | NexusPlay',
  },
  description:
    'Discover and play hundreds of free 2D and 3D HTML5 games directly in your browser. No downloads, no installs — just pure gaming.',
  keywords: [
    'HTML5 games',
    'free online games',
    'browser games',
    '2D games',
    '3D games',
    'play online',
    'no download games',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'NexusPlay',
    title: 'NexusPlay | Play Free HTML5 Games Online',
    description:
      'Discover and play hundreds of free 2D and 3D HTML5 games directly in your browser.',
    images: [{ url: '/images/og-default.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NexusPlay | Play Free HTML5 Games Online',
    description:
      'Discover and play hundreds of free 2D and 3D HTML5 games directly in your browser.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased overflow-x-hidden">
        {/* Ambient background gradients */}
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute -top-[40%] -left-[20%] w-[70%] h-[70%] rounded-full bg-brand-300/[0.04] blur-[150px]" />
          <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-accent-electric/[0.03] blur-[130px]" />
          <div className="absolute -bottom-[30%] left-[20%] w-[60%] h-[60%] rounded-full bg-accent-cyan/[0.025] blur-[140px]" />
        </div>

        <AuthProvider>
          {children}
          <AchievementToast />
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  );
}
