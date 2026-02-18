'use client';

import { signOut } from 'next-auth/react';

export function AdminTopbar() {
  return (
    <header className="sticky top-0 z-30 h-16 border-b border-white/[0.06] bg-[#0a0a14]/60 backdrop-blur-xl flex items-center justify-between px-6">
      <div />

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-500 to-accent-electric flex items-center justify-center">
            <span className="text-white text-xs font-bold">A</span>
          </div>
          <span className="text-sm text-white/70 font-medium">Admin</span>
        </div>

        <button
          onClick={() => signOut({ callbackUrl: '/admin/login' })}
          className="px-3 py-1.5 rounded-lg text-xs font-medium text-white/50 hover:text-white/80 hover:bg-white/[0.05] border border-white/[0.06] transition-all"
        >
          Sign Out
        </button>
      </div>
    </header>
  );
}
