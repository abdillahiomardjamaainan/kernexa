"use client";

import { Bell, Search, User, ChevronDown } from "lucide-react";

export default function TopBar() {
  return (
    <header className="fixed top-0 left-60 right-0 h-14 bg-[#111827] border-b border-[#1e293b] flex items-center justify-between px-6 z-20">
      {/* Search */}
      <div className="relative flex items-center w-72">
        <Search className="absolute left-3 w-4 h-4 text-slate-500 pointer-events-none" />
        <input
          type="text"
          placeholder="Rechercher..."
          className="w-full bg-[#0a0f1e] border border-[#1e293b] rounded-md pl-9 pr-12 py-1.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 transition-colors"
        />
        <kbd className="absolute right-3 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded border border-[#1e293b] bg-[#1a2236] text-slate-500 text-[10px] font-mono select-none pointer-events-none">
          ⌘K
        </kbd>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-3">
        {/* Notification bell */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative w-8 h-8 flex items-center justify-center rounded-md text-slate-400 hover:text-slate-100 hover:bg-white/5 transition-colors"
        >
          <Bell className="w-4 h-4" />
          {/* Unread dot */}
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-blue-500 rounded-full" />
        </button>

        {/* Divider */}
        <div className="w-px h-5 bg-[#1e293b]" />

        {/* User dropdown */}
        <button
          type="button"
          className="flex items-center gap-2 px-2 py-1.5 rounded-md text-sm text-slate-400 hover:text-slate-100 hover:bg-white/5 transition-colors"
        >
          <div className="w-6 h-6 rounded-full bg-blue-600/30 border border-blue-500/40 flex items-center justify-center shrink-0">
            <User className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <span className="text-slate-300 font-medium">admin</span>
          <span className="text-slate-500">·</span>
          <span className="text-slate-500">Admin</span>
          <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
        </button>
      </div>
    </header>
  );
}
