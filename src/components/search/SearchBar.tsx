'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useDebounce } from '@/hooks/useDebounce';
import { cn } from '@/lib/utils';

interface SearchBarProps {
  defaultValue?: string;
  autoFocus?: boolean;
  large?: boolean;
}

export function SearchBar({
  defaultValue = '',
  autoFocus = false,
  large = false,
}: SearchBarProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState(defaultValue);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const debouncedQuery = useDebounce(query, 300);

  // Fetch suggestions
  useEffect(() => {
    if (debouncedQuery.length < 2) {
      setSuggestions([]);
      return;
    }

    fetch(`/api/search?q=${encodeURIComponent(debouncedQuery)}&suggestions=true`)
      .then((res) => res.json())
      .then((data) => {
        if (data.suggestions) setSuggestions(data.suggestions);
      })
      .catch(() => {});
  }, [debouncedQuery]);

  // Cmd+K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSubmit = useCallback(
    (searchQuery?: string) => {
      const q = searchQuery || query;
      if (q.trim()) {
        router.push(`/search?q=${encodeURIComponent(q.trim())}`);
        setShowSuggestions(false);
      }
    },
    [query, router]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && suggestions[selectedIndex]) {
        setQuery(suggestions[selectedIndex]);
        handleSubmit(suggestions[selectedIndex]);
      } else {
        handleSubmit();
      }
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
      inputRef.current?.blur();
    }
  };

  return (
    <div className="relative">
      <div
        className={cn(
          'relative flex items-center bg-white/[0.03] border border-white/[0.08] rounded-xl transition-all duration-200',
          'focus-within:border-brand-300/30 focus-within:bg-white/[0.05] focus-within:shadow-lg focus-within:shadow-brand-300/5',
          large ? 'h-14' : 'h-11'
        )}
      >
        <svg
          className={cn(
            'flex-shrink-0 text-slate-500',
            large ? 'w-5 h-5 ml-4' : 'w-4 h-4 ml-3'
          )}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowSuggestions(true);
            setSelectedIndex(-1);
          }}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          onKeyDown={handleKeyDown}
          placeholder="Search games, categories, tags..."
          autoFocus={autoFocus}
          className={cn(
            'flex-1 bg-transparent border-none outline-none text-white placeholder:text-slate-500',
            large ? 'text-base px-3' : 'text-sm px-2.5'
          )}
        />

        <div className="hidden sm:flex items-center gap-1 mr-3">
          <kbd className="px-1.5 py-0.5 rounded bg-surface-600 border border-white/[0.08] text-[10px] font-mono text-slate-500">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Suggestions dropdown */}
      <AnimatePresence>
        {showSuggestions && suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 right-0 mt-2 z-50 bg-surface-700/95 backdrop-blur-xl border border-white/[0.08] rounded-xl shadow-xl shadow-black/30 overflow-hidden"
          >
            {suggestions.map((suggestion, i) => (
              <button
                key={suggestion}
                onMouseDown={() => {
                  setQuery(suggestion);
                  handleSubmit(suggestion);
                }}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-2.5 text-sm text-left transition-colors',
                  i === selectedIndex
                    ? 'bg-brand-300/10 text-white'
                    : 'text-slate-400 hover:bg-white/[0.04] hover:text-white'
                )}
              >
                <svg className="w-4 h-4 flex-shrink-0 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                {suggestion}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
