import { Badge, GlassCard } from '@/components/ui';
import { formatNumber, formatDate } from '@/lib/utils';
import type { Game } from '@/types/game';

interface GameInfoProps {
  game: Game;
}

export function GameInfo({ game }: GameInfoProps) {
  return (
    <div className="space-y-6">
      {/* Title and Meta */}
      <div>
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {game.categories.map((cat) => (
            <Badge key={cat} variant="brand">
              {cat}
            </Badge>
          ))}
          <Badge variant="accent">{game.gameType.toUpperCase()}</Badge>
          {game.isNew && <Badge variant="success">NEW</Badge>}
        </div>

        <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
          {game.title}
        </h1>

        <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-400">
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span className="font-medium text-white">{game.rating}</span>
            <span className="text-slate-500">({formatNumber(game.ratingCount)} ratings)</span>
          </span>

          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            {formatNumber(game.playCount)} plays
          </span>

          <span className="text-slate-500">by {game.developer}</span>
        </div>
      </div>

      {/* Description */}
      <GlassCard className="p-5">
        <h2 className="font-heading text-base font-semibold text-white mb-2">
          About This Game
        </h2>
        <p className="text-sm text-slate-400 leading-relaxed whitespace-pre-line">
          {game.description}
        </p>
      </GlassCard>

      {/* Controls */}
      <GlassCard className="p-5">
        <h2 className="font-heading text-base font-semibold text-white mb-3">
          How to Play
        </h2>
        <p className="text-sm text-slate-400 leading-relaxed mb-4">
          {game.instructions}
        </p>

        {game.controls.keyboardControls && (
          <div className="space-y-2">
            <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              Controls
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(game.controls.keyboardControls).map(
                ([key, action]) => (
                  <div
                    key={key}
                    className="flex items-center gap-2 text-sm"
                  >
                    <kbd className="px-2 py-0.5 rounded-md bg-surface-600 border border-white/[0.08] text-xs font-mono text-slate-300 whitespace-nowrap">
                      {key}
                    </kbd>
                    <span className="text-slate-500">{action}</span>
                  </div>
                )
              )}
            </div>
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-xs text-slate-500">Input:</span>
          {game.controls.type.map((t) => (
            <Badge key={t} variant="outline" size="sm">
              {t}
            </Badge>
          ))}
        </div>
      </GlassCard>

      {/* Details */}
      <GlassCard className="p-5">
        <h2 className="font-heading text-base font-semibold text-white mb-3">
          Details
        </h2>
        <dl className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm">
          {[
            ['Developer', game.developer],
            ['Version', game.version],
            ['Published', formatDate(game.publishedAt)],
            ['Updated', formatDate(game.updatedAt)],
            ['Size', `${(game.bundleSize / 1_000_000).toFixed(1)} MB`],
            ['Type', game.gameType === '2d' ? '2D Game' : '3D Game'],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-slate-500">{label}</dt>
              <dd className="font-medium text-slate-300">{value}</dd>
            </div>
          ))}
        </dl>
      </GlassCard>

      {/* Tags */}
      {game.tags.length > 0 && (
        <div>
          <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
            Tags
          </h3>
          <div className="flex flex-wrap gap-2">
            {game.tags.map((tag) => (
              <Badge key={tag} variant="outline" size="sm">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
