'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Badge } from '@/components/ui';
import { cn, formatNumber } from '@/lib/utils';
import type { Game } from '@/types/game';

interface GameCardProps {
  game: Game;
  index?: number;
  variant?: 'default' | 'featured' | 'compact';
}

export function GameCard({ game, index = 0, variant = 'default' }: GameCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1] as const,
      }}
    >
      <Link href={`/games/${game.slug}`} className="block group">
        <div
          className={cn(
            'relative rounded-2xl overflow-hidden bg-white/[0.03] border border-white/[0.06] transition-all duration-300',
            'hover:bg-white/[0.06] hover:border-white/[0.12] hover:shadow-xl hover:shadow-brand-300/[0.06]',
            'hover:-translate-y-1',
            variant === 'featured' && 'md:col-span-2 md:row-span-2'
          )}
        >
          {/* Thumbnail */}
          <div className="relative aspect-video overflow-hidden bg-surface-700">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
              style={{
                backgroundImage: `url(${game.thumbnail})`,
                backgroundColor: '#1a1a24',
              }}
            />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Play button overlay */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="flex items-center justify-center w-14 h-14 rounded-full bg-brand-300/90 backdrop-blur-sm shadow-lg shadow-brand-300/30"
              >
                <svg
                  className="w-6 h-6 text-white ml-0.5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              </motion.div>
            </div>

            {/* Top badges */}
            <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
              {game.categories.slice(0, 1).map((cat) => (
                <Badge key={cat} variant="brand" size="sm">
                  {cat}
                </Badge>
              ))}
            </div>

            <div className="absolute top-2.5 right-2.5">
              <Badge variant="accent" size="sm">
                {game.gameType.toUpperCase()}
              </Badge>
            </div>

            {/* New badge */}
            {game.isNew && (
              <div className="absolute bottom-2.5 left-2.5">
                <Badge variant="success" size="sm">
                  NEW
                </Badge>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-4">
            <h3 className="font-heading text-base font-semibold text-white truncate group-hover:text-brand-200 transition-colors duration-200">
              {game.title}
            </h3>
            <p className="mt-1.5 text-sm text-slate-500 line-clamp-2 leading-relaxed">
              {game.shortDescription}
            </p>

            {/* Meta */}
            <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
              <div className="flex items-center gap-3">
                {/* Rating */}
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  <span className="text-slate-400 font-medium">{game.rating}</span>
                </span>

                {/* Play count */}
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                  {formatNumber(game.playCount)}
                </span>
              </div>

              <span className="text-slate-600">{game.developer}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
