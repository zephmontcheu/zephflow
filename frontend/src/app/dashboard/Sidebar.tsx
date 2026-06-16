"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Dashboard", icon: "dashboard", path: "/dashboard", exact: true },
    { name: "Projects", icon: "folder_open", path: "/projects", exact: false },
    { name: "Agents", icon: "smart_toy", path: "/dashboard/agents", exact: false },
    { name: "Workflow", icon: "account_tree", path: "/dashboard/workflow", exact: false },
    { name: "Cloud", icon: "cloud", path: "/dashboard/cloud", exact: false },
    { name: "Usage", icon: "leaderboard", path: "/dashboard/usage", exact: false },
  ];

  return (
    <nav className="hidden md:flex flex-col h-full py-lg px-md fixed left-0 top-0 w-[280px] bg-glass-surface backdrop-blur-[30px] border-r border-glass-border shadow-[0_4px_30px_rgba(29,29,31,0.05)] z-50">
      <div className="flex items-center gap-sm mb-xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="Zephflow Logo"
          className="w-8 h-8 rounded-lg object-cover"
          src="https://lh3.googleusercontent.com/aida/AP1WRLtB4Njd51qzYL7ULBknAVWWAuIOED-bSguregBztBYb75eRxH3hb-n1nwpjCfiPq7uQsfZulkyiAzig4LXbrW5bECnzrYbZVo9JAZQM02OhYU-mUoMj2X6ky7KADxaHXfEE9P-QPdqlQCUAKMcmW_OrFg01RFQdG5-tQ_-YDWelXD26c0tnf2rQqlK6DToj59r57-Aw38w2szXf3_NRIWt5-SQgqUtyOpDkJFLEazo9upTsLuObbFMsfrY"
        />
        <div>
          <h1 className="font-headline-sm text-headline-sm font-bold text-primary">Zephflow</h1>
          <p className="font-caption text-caption text-on-surface-variant">AI Orchestration</p>
        </div>
      </div>
      <div className="flex flex-col gap-sm flex-1">
        {navItems.map((item) => {
          const isActive = item.exact ? pathname === item.path : pathname.startsWith(item.path);
          return (
            <Link
              key={item.name}
              href={item.path}
              className={`flex items-center gap-sm px-sm py-sm rounded-lg transition-colors duration-200 ${
                isActive
                  ? "text-primary font-bold border-r-2 border-electric-aura-start bg-surface-container-low"
                  : "text-on-surface-variant opacity-70 hover:bg-surface-container-low"
              }`}
            >
              <span
                className="material-symbols-outlined"
                data-icon={item.icon}
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {item.icon}
              </span>
              <span className="font-label-caps text-label-caps">{item.name}</span>
            </Link>
          );
        })}
      </div>
      <button className="gradient-bg-electric text-on-primary font-label-caps text-label-caps py-sm px-md rounded-full shadow-[0_4px_12px_rgba(42,129,255,0.3)] hover:scale-[0.98] transition-transform duration-200 w-full mb-md">
        New Pipeline
      </button>
      <div className="flex flex-col gap-sm pt-md border-t border-glass-border">
        <Link
          href="/dashboard/settings"
          className="flex items-center gap-sm px-sm py-sm rounded-lg text-on-surface-variant opacity-70 hover:bg-surface-container-low transition-colors duration-200"
        >
          <span className="material-symbols-outlined" data-icon="settings">
            settings
          </span>
          <span className="font-label-caps text-label-caps">Settings</span>
        </Link>
        <Link
          href="/dashboard/help"
          className="flex items-center gap-sm px-sm py-sm rounded-lg text-on-surface-variant opacity-70 hover:bg-surface-container-low transition-colors duration-200"
        >
          <span className="material-symbols-outlined" data-icon="help_outline">
            help_outline
          </span>
          <span className="font-label-caps text-label-caps">Help</span>
        </Link>
      </div>
    </nav>
  );
}
