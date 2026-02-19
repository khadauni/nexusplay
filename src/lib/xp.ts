// XP reward values for different actions
export const XP_REWARDS = {
  PLAY_GAME: 5,         // Playing a game
  RATE_GAME: 3,         // Rating a game
  WRITE_COMMENT: 5,     // Writing a comment
  ADD_FAVORITE: 1,      // Favoriting a game
  DAILY_LOGIN: 10,      // Daily login bonus
  STREAK_BONUS: 5,      // Per streak day multiplier
} as const;

// Level titles
export function getLevelTitle(level: number): string {
  if (level >= 50) return 'Grandmaster';
  if (level >= 40) return 'Master';
  if (level >= 30) return 'Expert';
  if (level >= 25) return 'Veteran';
  if (level >= 20) return 'Elite';
  if (level >= 15) return 'Pro';
  if (level >= 10) return 'Experienced';
  if (level >= 7) return 'Skilled';
  if (level >= 5) return 'Intermediate';
  if (level >= 3) return 'Beginner';
  return 'Newcomer';
}

// Level color for UI
export function getLevelColor(level: number): string {
  if (level >= 50) return '#ff6b6b'; // Red
  if (level >= 40) return '#ffd93d'; // Gold
  if (level >= 30) return '#a855f7'; // Purple
  if (level >= 20) return '#3b82f6'; // Blue
  if (level >= 10) return '#22c55e'; // Green
  return '#94a3b8'; // Slate
}
