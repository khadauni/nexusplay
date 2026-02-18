'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Badge, Button } from '@/components/ui';
import { cn, formatNumber } from '@/lib/utils';
import type { Game } from '@/types/game';

interface FeaturedCarouselProps {
  games: Game[];
}

export function FeaturedCarousel({ games }: FeaturedCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout>(null);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % games.length);
  }, [games.length]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + games.length) % games.length);
  }, [games.length]);

  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(nextSlide, 5000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, nextSlide]);

  const game = games[activeIndex];
  if (!game) return null;

  return (
    <div
      className="relative rounded-2xl lg:rounded-3xl overflow-hidden bg-surface-700 border border-white/[0.06]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative aspect-[21/9] sm:aspect-[2.4/1] lg:aspect-[2.8/1]">
        {/* Background */}
        {games.map((g, i) => (
          <motion.div
            key={g.id}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${g.coverImage})`,
              backgroundColor: '#1a1a24',
            }}
            initial={false}
            animate={{
              opacity: i === activeIndex ? 1 : 0,
              scale: i === activeIndex ? 1 : 1.05,
            }}
            transition={{ duration: 0.7, ease: 'easeInOut' }}
          />
        ))}

        {/* Overlay gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="px-6 sm:px-10 lg:px-14 max-w-xl">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="brand">Featured</Badge>
                <Badge variant="accent">{game.gameType.toUpperCase()}</Badge>
              </div>

              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                {game.title}
              </h2>

              <p className="mt-2 text-sm sm:text-base text-slate-300 line-clamp-2 max-w-md">
                {game.shortDescription}
              </p>

              <div className="mt-3 flex items-center gap-4 text-sm text-slate-400">
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  {game.rating}
                </span>
                <span>{formatNumber(game.playCount)} plays</span>
              </div>

              <div className="mt-5">
                <Link href={`/games/${game.slug}`}>
                  <Button size="lg">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                    Play Now
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Nav arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-black/60 transition-all opacity-0 group-hover:opacity-100 sm:opacity-100"
          aria-label="Previous game"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-black/60 transition-all"
          aria-label="Next game"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
          {games.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300',
                i === activeIndex
                  ? 'w-8 bg-brand-300'
                  : 'w-1.5 bg-white/30 hover:bg-white/50'
              )}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
