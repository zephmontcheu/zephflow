import React from "react";
import Link from "next/link";
import { Bell, Plus } from "lucide-react";

import { ThemeToggle } from "@/components/ThemeToggle";

interface HeaderProps {
  title?: string;
  subtitle?: string;
  showNewProjectButton?: boolean;
}

export default function Header({
  title = "Projects",
  subtitle = "Manage and monitor your active autonomous workflows.",
  showNewProjectButton = true
}: HeaderProps) {
  return (
    <header className="h-[100px] flex-shrink-0 flex items-center justify-between px-10 border-b border-outline-variant/10 bg-surface/80 backdrop-blur-md z-10 sticky top-0">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight text-primary">{title}</h1>
        <p className="text-base text-muted-slate mt-1">{subtitle}</p>
      </div>
      
      <div className="flex items-center gap-6">
        <ThemeToggle />
        <button className="w-10 h-10 rounded-full flex items-center justify-center bg-surface border border-outline-variant/30 text-primary hover:bg-surface-container transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-sunset-vibe-start border border-surface"></span>
        </button>
        {showNewProjectButton && (
          <Link href="/projects/new" className="btn-gradient-aura text-white text-base font-medium px-6 py-3 rounded-xl hover:scale-[1.02] transition-all duration-200 flex items-center gap-2">
            <Plus className="w-5 h-5" />
            New Project
          </Link>
        )}
      </div>
    </header>
  );
}
