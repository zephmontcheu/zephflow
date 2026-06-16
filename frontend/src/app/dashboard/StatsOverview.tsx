import React from "react";

export default function StatsOverview({ activeProjectsCount }: { activeProjectsCount: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
      <div className="glass-panel p-md rounded-2xl flex flex-col gap-sm">
        <div className="flex justify-between items-center">
          <span className="font-label-caps text-label-caps text-on-surface-variant">Active Projects</span>
          <span className="material-symbols-outlined text-emerald-pulse-start">show_chart</span>
        </div>
        <div className="text-display text-primary">{activeProjectsCount}</div>
        <div className="w-full h-1 bg-surface-dim rounded-full overflow-hidden mt-sm">
          <div className="h-full bg-emerald-pulse-start w-[70%]"></div>
        </div>
      </div>
      <div className="glass-panel p-md rounded-2xl flex flex-col gap-sm">
        <div className="flex justify-between items-center">
          <span className="font-label-caps text-label-caps text-on-surface-variant">Total Tokens</span>
          <span className="material-symbols-outlined text-sunset-vibe-start">data_usage</span>
        </div>
        <div className="text-display text-primary">
          2.4<span className="text-headline-md text-on-surface-variant">M</span>
        </div>
        <div className="w-full h-1 bg-surface-dim rounded-full overflow-hidden mt-sm">
          <div className="h-full bg-gradient-to-r from-sunset-vibe-start to-sunset-vibe-end w-[85%]"></div>
        </div>
      </div>
      <div className="glass-panel p-md rounded-2xl flex flex-col gap-sm">
        <div className="flex justify-between items-center">
          <span className="font-label-caps text-label-caps text-on-surface-variant">Agent Health</span>
          <div className="w-3 h-3 rounded-full bg-emerald-pulse-start animate-pulse shadow-[0_0_8px_#10B981]"></div>
        </div>
        <div className="text-display text-primary">
          98.4<span className="text-headline-md text-on-surface-variant">%</span>
        </div>
        <p className="font-caption text-caption text-on-surface-variant mt-sm">Uptime across all nodes</p>
      </div>
    </div>
  );
}
