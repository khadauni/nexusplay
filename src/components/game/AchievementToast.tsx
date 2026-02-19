'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AchievementNotification {
  id: string;
  name: string;
  icon: string;
}

// Global event system for achievement notifications
const listeners: Set<(achievement: AchievementNotification) => void> = new Set();

export function notifyAchievement(achievement: AchievementNotification) {
  listeners.forEach((listener) => listener(achievement));
}

export function AchievementToast() {
  const [queue, setQueue] = useState<AchievementNotification[]>([]);

  useEffect(() => {
    const handler = (achievement: AchievementNotification) => {
      setQueue((prev) => [...prev, achievement]);
    };
    listeners.add(handler);
    return () => { listeners.delete(handler); };
  }, []);

  useEffect(() => {
    if (queue.length > 0) {
      const timer = setTimeout(() => {
        setQueue((prev) => prev.slice(1));
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [queue]);

  return (
    <div className="fixed top-4 right-4 z-[100] space-y-2">
      <AnimatePresence mode="popLayout">
        {queue.slice(0, 3).map((achievement) => (
          <motion.div
            key={achievement.id}
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.9 }}
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-surface-800/95 backdrop-blur-xl border border-amber-400/20 shadow-lg shadow-amber-400/10"
          >
            <span className="text-2xl">{achievement.icon}</span>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-amber-400 font-semibold">
                Achievement Unlocked!
              </p>
              <p className="text-sm font-medium text-white">{achievement.name}</p>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
