import React from "react";
import Link from "next/link";
import { captureEvent } from "@/lib/analytics";
import { LayoutDashboard, History, FileText, Settings, Gift, LogOut, Zap } from 'lucide-react';

const navItems = [
  { label: "Dashboard", icon: <LayoutDashboard size={20} />, href: "/dashboard" },
  { label: "Analysis History", icon: <History size={20} />, href: "/history" },
  { label: "Cover Letters", icon: <FileText size={20} />, href: "/history#cover-letters" },
  { label: "Settings", icon: <Settings size={20} />, href: "/dashboard/settings" },
];

interface SidebarProps {
  onReferClick?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onReferClick }) => {
  const handleReferClick = () => {
    captureEvent('sidebar_refer_clicked');
    onReferClick?.();
  };

  return (
    <aside className="w-64 h-screen bg-slate-950 text-white flex flex-col fixed left-0 top-0 z-20 border-r border-slate-800">
      <div className="p-8">
        <Link href="/dashboard" className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-black text-white text-xl shadow-lg shadow-indigo-500/20">
            R
          </div>
          <span className="text-xl font-black tracking-tighter">
            ResuMatch <span className="text-indigo-400">AI</span>
          </span>
        </Link>

        <nav className="space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all text-slate-400 hover:bg-white/5 hover:text-white group"
              onClick={() => captureEvent('nav_item_clicked', { label: item.label })}
            >
              <span className="transition-transform group-hover:scale-110">{item.icon}</span>
              <span className="font-bold text-sm">{item.label}</span>
            </Link>
          ))}
          <button
            onClick={handleReferClick}
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all text-slate-400 hover:bg-white/5 hover:text-white group text-left"
          >
            <span className="transition-transform group-hover:scale-110 text-amber-400"><Gift size={20} /></span>
            <span className="font-bold text-sm">Refer & Earn</span>
          </button>
        </nav>
      </div>

      <div className="mt-auto p-6">
        <div className="p-5 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl shadow-xl shadow-indigo-950/50 relative overflow-hidden group">
          <Zap className="absolute -right-4 -top-4 w-24 h-24 text-white/10 rotate-12 transition-transform group-hover:scale-110" />
          <p className="text-[10px] font-black text-indigo-200 uppercase tracking-[0.2em] mb-2 relative z-10">
            Free Plan
          </p>
          <p className="text-sm font-bold text-white mb-4 leading-tight relative z-10">
            Get unlimited analyses and priority support.
          </p>
          <Link
            href="/pricing"
            className="block w-full py-2.5 bg-white text-indigo-600 text-xs font-black rounded-xl transition-all hover:bg-indigo-50 text-center relative z-10 shadow-sm"
            onClick={() => captureEvent('upgrade_clicked', { source: 'sidebar' })}
          >
            Upgrade Now
          </Link>
        </div>

        <div className="mt-6 flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
          <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-lg font-bold border border-slate-700 group-hover:border-slate-500 transition-colors">
            👤
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-bold truncate">User Account</p>
            <Link
              href="/sign-out"
              className="text-[10px] font-bold text-slate-500 hover:text-indigo-400 transition-colors uppercase tracking-widest flex items-center gap-1"
            >
              <LogOut size={10} />
              Sign out
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;