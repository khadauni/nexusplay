'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameFullscreen } from '@/hooks/useGameFullscreen';
import type { Game } from '@/types/game';

interface GamePlayerProps {
  game: Game;
}

export function GamePlayer({ game }: GamePlayerProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const { isFullscreen, toggleFullscreen } = useGameFullscreen(containerRef);

  const handleLoad = useCallback(() => {
    setIsLoading(false);
    setHasError(false);
  }, []);

  const handleError = useCallback(() => {
    setIsLoading(false);
    setHasError(true);
  }, []);

  const handleRetry = useCallback(() => {
    setIsLoading(true);
    setHasError(false);
    if (iframeRef.current) {
      iframeRef.current.src = game.bundlePath;
    }
  }, [game.bundlePath]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'f' || e.key === 'F') {
        const active = document.activeElement;
        const isInput =
          active instanceof HTMLInputElement ||
          active instanceof HTMLTextAreaElement;
        if (!isInput) {
          e.preventDefault();
          toggleFullscreen();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleFullscreen]);

  return (
    <div className="relative" ref={containerRef}>
      <div
        className={`relative bg-surface-800 border border-white/[0.06] overflow-hidden transition-all duration-300 ${
          isFullscreen
            ? 'rounded-none'
            : 'rounded-2xl aspect-video'
        }`}
      >
        {/* Start screen */}
        {!isStarted && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-surface-800">
            {/* Background glow */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-brand-300/[0.08] blur-[80px]" />
            </div>

            <div className="relative text-center px-4">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-brand-300/20 to-accent-electric/20 border border-brand-300/20 flex items-center justify-center">
                <svg className="w-10 h-10 text-brand-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-white mb-2">
                {game.title}
              </h3>
              <p className="text-sm text-slate-400 mb-6 max-w-sm">
                {game.shortDescription}
              </p>

              <button
                onClick={() => setIsStarted(true)}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-brand-300 to-accent-electric text-white font-semibold shadow-lg shadow-brand-300/25 hover:shadow-brand-300/40 hover:brightness-110 transition-all duration-200 active:scale-[0.97]"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                Play Now
              </button>

              <p className="mt-4 text-xs text-slate-600">
                Press F for fullscreen
              </p>
            </div>
          </div>
        )}

        {/* Loading overlay */}
        <AnimatePresence>
          {isStarted && isLoading && !hasError && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-surface-800"
            >
              <div className="relative w-12 h-12 mb-4">
                <div className="absolute inset-0 rounded-full border-2 border-surface-600" />
                <div className="absolute inset-0 rounded-full border-2 border-brand-300 border-t-transparent animate-spin" />
              </div>
              <p className="text-sm text-slate-400">
                Loading {game.title}...
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error state */}
        {hasError && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-surface-800">
            <div className="w-16 h-16 mb-4 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
              <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="15" y1="9" x2="9" y2="15" />
                <line x1="9" y1="9" x2="15" y2="15" />
              </svg>
            </div>
            <h3 className="font-heading text-lg font-semibold text-white mb-1">
              Failed to Load Game
            </h3>
            <p className="text-sm text-slate-500 mb-4">
              Something went wrong loading this game
            </p>
            <button
              onClick={handleRetry}
              className="px-5 py-2 rounded-lg bg-surface-600 text-white text-sm font-medium hover:bg-surface-500 transition-colors"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Game iframe */}
        {isStarted && (
          <iframe
            ref={iframeRef}
            src={game.bundlePath}
            className="w-full h-full absolute inset-0"
            onLoad={handleLoad}
            onError={handleError}
            allow="fullscreen; autoplay"
            title={`Play ${game.title}`}
            loading="eager"
          />
        )}
      </div>

      {/* Controls bar */}
      <div className="flex items-center justify-between mt-3 px-1">
        <div className="flex items-center gap-2">
          {isStarted && (
            <button
              onClick={handleRetry}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-white/[0.05] transition-all"
              title="Reload game"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 4v6h6" />
                <path d="M3.51 15a9 9 0 102.13-9.36L1 10" />
              </svg>
              Reload
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] text-slate-600 hidden sm:inline">
            Press F for fullscreen
          </span>
          <button
            onClick={toggleFullscreen}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-white/[0.05] transition-all"
            title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {isFullscreen ? (
                <>
                  <path d="M8 3v3a2 2 0 01-2 2H3" />
                  <path d="M21 8h-3a2 2 0 01-2-2V3" />
                  <path d="M3 16h3a2 2 0 012 2v3" />
                  <path d="M16 21v-3a2 2 0 012-2h3" />
                </>
              ) : (
                <>
                  <path d="M8 3H5a2 2 0 00-2 2v3" />
                  <path d="M21 8V5a2 2 0 00-2-2h-3" />
                  <path d="M3 16v3a2 2 0 002 2h3" />
                  <path d="M16 21h3a2 2 0 002-2v-3" />
                </>
              )}
            </svg>
            {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          </button>
        </div>
      </div>
    </div>
  );
}
