import React from "react";
import Link from "next/link";
import { Folder, Users, Network, Cloud, BarChart2, Settings, Stethoscope, LayoutDashboard } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-[280px] h-full flex-shrink-0 flex flex-col justify-between py-10 px-6 border-r border-outline-variant/30 bg-surface z-20 relative">
      {/* Logo */}
      <div>
        <div className="px-2 mb-16 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg btn-gradient-aura flex items-center justify-center">
            <Stethoscope className="text-white w-5 h-5" />
          </div>
          <span className="text-2xl font-bold tracking-tight">Zephflow</span>
        </div>
        
        {/* Navigation Links */}
        <nav className="space-y-3">
          <Link href="/dashboard" className="flex items-center gap-3 px-3 py-3 rounded-lg text-muted-slate hover:text-primary hover:bg-surface-container transition-colors">
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </Link>
          <Link href="/projects" className="flex items-center gap-3 px-3 py-3 rounded-lg text-primary bg-white/5 font-medium relative overflow-hidden group">
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full btn-gradient-aura"></div>
            <Folder className="w-5 h-5" />
            Projects
          </Link>
          <Link href="#" className="flex items-center gap-3 px-3 py-3 rounded-lg text-muted-slate hover:text-primary hover:bg-surface-container transition-colors">
            <Users className="w-5 h-5" />
            Agents
          </Link>
          <Link href="#" className="flex items-center gap-3 px-3 py-3 rounded-lg text-muted-slate hover:text-primary hover:bg-surface-container transition-colors">
            <Network className="w-5 h-5" />
            Workflow
          </Link>
          <Link href="#" className="flex items-center gap-3 px-3 py-3 rounded-lg text-muted-slate hover:text-primary hover:bg-surface-container transition-colors">
            <Cloud className="w-5 h-5" />
            Cloud
          </Link>
          <Link href="#" className="flex items-center gap-3 px-3 py-3 rounded-lg text-muted-slate hover:text-primary hover:bg-surface-container transition-colors">
            <BarChart2 className="w-5 h-5" />
            Usage
          </Link>
        </nav>
      </div>

      {/* Bottom Actions */}
      <div className="space-y-3 border-t border-outline-variant/30 pt-6">
        <Link href="#" className="flex items-center gap-3 px-3 py-3 rounded-lg text-muted-slate hover:text-primary hover:bg-surface-container transition-colors">
          <Settings className="w-5 h-5" />
          Settings
        </Link>
        
        <div className="flex items-center gap-3 px-3 py-3 mt-3">
          {/* Mock Avatar */}
          <div className="w-8 h-8 rounded-full border border-outline-variant/50 bg-surface-container flex items-center justify-center text-sm font-bold">
            ER
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold">Elena Rostova</span>
            <span className="text-[11px] text-muted-slate">Pro Plan</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
