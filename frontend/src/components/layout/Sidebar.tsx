"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Folder, Users, Network, Cloud, BarChart2, Settings, Stethoscope, LayoutDashboard } from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, exact: true },
  { name: "Projects", href: "/projects", icon: Folder, exact: false },
  { name: "Agents", href: "#", icon: Users, exact: false },
  { name: "Workflow", href: "#", icon: Network, exact: false },
  { name: "Cloud", href: "#", icon: Cloud, exact: false },
  { name: "Usage", href: "#", icon: BarChart2, exact: false },
];

export default function Sidebar() {
  const pathname = usePathname();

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
        <nav className="space-y-1">
          {navItems.map(({ name, href, icon: Icon, exact }) => {
            const isActive = exact ? pathname === href : pathname.startsWith(href);
            return (
              <Link
                key={name}
                href={href}
                className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors relative overflow-hidden group ${
                  isActive
                    ? "text-primary bg-white/5 font-medium"
                    : "text-muted-slate hover:text-primary hover:bg-surface-container"
                }`}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full btn-gradient-aura" />
                )}
                <Icon className="w-5 h-5" />
                {name}
              </Link>
            );
          })}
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
