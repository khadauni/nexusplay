'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

interface KeyboardControlsEditorProps {
  controls: Record<string, string>;
  onChange: (controls: Record<string, string>) => void;
}

export function KeyboardControlsEditor({
  controls,
  onChange,
}: KeyboardControlsEditorProps) {
  const [newKey, setNewKey] = useState('');
  const [newAction, setNewAction] = useState('');

  const entries = Object.entries(controls);

  const addEntry = () => {
    if (newKey.trim() && newAction.trim()) {
      onChange({ ...controls, [newKey.trim()]: newAction.trim() });
      setNewKey('');
      setNewAction('');
    }
  };

  const removeEntry = (key: string) => {
    const updated = { ...controls };
    delete updated[key];
    onChange(updated);
  };

  return (
    <div className="space-y-3">
      {entries.length > 0 && (
        <div className="space-y-1.5">
          {entries.map(([key, action]) => (
            <div
              key={key}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06]"
            >
              <kbd className="px-2 py-0.5 rounded bg-white/[0.08] text-xs font-mono text-brand-300 min-w-[60px] text-center">
                {key}
              </kbd>
              <span className="text-xs text-white/40">→</span>
              <span className="text-sm text-white/70 flex-1">{action}</span>
              <button
                type="button"
                onClick={() => removeEntry(key)}
                className="text-white/30 hover:text-red-400 transition-colors text-sm"
              >
                &times;
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2">
        <input
          type="text"
          value={newKey}
          onChange={(e) => setNewKey(e.target.value)}
          placeholder="Key (e.g. Space)"
          className={cn(
            'flex-1 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-sm text-white',
            'placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-brand-500/50'
          )}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addEntry();
            }
          }}
        />
        <input
          type="text"
          value={newAction}
          onChange={(e) => setNewAction(e.target.value)}
          placeholder="Action (e.g. Jump)"
          className={cn(
            'flex-1 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-sm text-white',
            'placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-brand-500/50'
          )}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addEntry();
            }
          }}
        />
        <button
          type="button"
          onClick={addEntry}
          disabled={!newKey.trim() || !newAction.trim()}
          className="px-3 py-2 rounded-lg bg-brand-500/20 text-brand-400 text-sm font-medium hover:bg-brand-500/30 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Add
        </button>
      </div>
    </div>
  );
}
