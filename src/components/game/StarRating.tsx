'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';

interface StarRatingProps {
  slug: string;
  initialRating?: number;
  ratingCount?: number;
  userRating?: number | null;
  size?: 'sm' | 'md' | 'lg';
  onRate?: (rating: number, avgRating: number, count: number) => void;
}

export function StarRating({
  slug,
  initialRating = 0,
  ratingCount = 0,
  userRating: initialUserRating = null,
  size = 'md',
  onRate,
}: StarRatingProps) {
  const { data: session } = useSession();
  const [hoveredStar, setHoveredStar] = useState(0);
  const [userRating, setUserRating] = useState(initialUserRating);
  const [avgRating, setAvgRating] = useState(initialRating);
  const [count, setCount] = useState(ratingCount);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const handleRate = async (score: number) => {
    if (!session?.user) return;
    if (isSubmitting) return;

    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/games/${slug}/rate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ score }),
      });

      if (res.ok) {
        const data = await res.json();
        setUserRating(score);
        setAvgRating(data.rating);
        setCount(data.ratingCount);
        onRate?.(score, data.rating, data.ratingCount);
      }
    } catch (error) {
      console.error('Rating error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const displayRating = hoveredStar || userRating || 0;

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => handleRate(star)}
            onMouseEnter={() => session?.user && setHoveredStar(star)}
            onMouseLeave={() => setHoveredStar(0)}
            disabled={!session?.user || isSubmitting}
            className={`transition-all duration-150 ${
              session?.user
                ? 'cursor-pointer hover:scale-110'
                : 'cursor-default opacity-80'
            }`}
            title={session?.user ? `Rate ${star} stars` : 'Sign in to rate'}
          >
            <svg
              className={`${sizeClasses[size]} transition-colors`}
              fill={star <= displayRating ? '#fbbf24' : 'none'}
              stroke={star <= displayRating ? '#fbbf24' : '#475569'}
              viewBox="0 0 24 24"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
              />
            </svg>
          </button>
        ))}
      </div>
      <span className="text-sm text-slate-400">
        <span className="font-medium text-white">{avgRating.toFixed(1)}</span>
        <span className="text-slate-500 ml-1">({count})</span>
      </span>
      {userRating && (
        <span className="text-xs text-amber-400/70">Your: {userRating}/5</span>
      )}
    </div>
  );
}
