import React from "react";
import { Database } from "@/types/supabase";

type Project = Database["public"]["Tables"]["projects"]["Row"];

export default function ActiveProjects({ projects }: { projects: Project[] }) {
  // Use data from DB or mock if empty
  const displayProjects = projects.length > 0 ? projects : [
    {
      id: "1",
      name: "Data Pipeline Alpha",
      status: "Active",
      agents_assigned: ["smart_toy", "cloud"],
      efficiency: 75,
      last_modified: new Date().toISOString()
    },
    {
      id: "2",
      name: "UI Component Gen",
      status: "Active",
      agents_assigned: ["code"],
      efficiency: 45,
      last_modified: new Date().toISOString()
    }
  ];

  return (
    <div className="flex-1 flex flex-col gap-md">
      <div className="flex justify-between items-center">
        <h3 className="font-headline-md text-headline-md text-primary">Active Projects</h3>
        <button className="text-electric-aura-start font-label-caps text-label-caps hover:underline">
          View All
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
        {displayProjects.map((project) => {
          const agents = project.agents_assigned || [];
          const visibleAgents = agents.slice(0, 2);
          const extraAgents = agents.length > 2 ? agents.length - 2 : 0;
          const strokeColor = project.efficiency && project.efficiency > 50 ? "text-electric-aura-start" : "text-emerald-pulse-start";
          const dashOffset = project.efficiency ? 88 - (88 * project.efficiency) / 100 : 88;

          return (
            <div key={project.id} className="glass-panel p-md rounded-2xl relative overflow-hidden group">
              <div className="absolute inset-0 border border-electric-aura-start rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              <div className="flex justify-between items-start mb-md">
                <h4 className="font-headline-sm text-headline-sm text-primary">{project.name}</h4>
                <div className="w-8 h-8 rounded-full border-2 border-surface-dim flex items-center justify-center relative">
                  <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 32 32">
                    <circle className="text-surface-dim" cx="16" cy="16" fill="none" r="14" stroke="currentColor" strokeWidth="2"></circle>
                    <circle className={`transition-all duration-1000 ${strokeColor}`} cx="16" cy="16" fill="none" r="14" stroke="currentColor" strokeDasharray="88" strokeDashoffset={dashOffset} strokeWidth="2"></circle>
                  </svg>
                  <span className="font-label-caps text-[10px] text-primary">{project.efficiency || 0}%</span>
                </div>
              </div>
              <div className="flex items-center gap-xs mt-auto pt-md border-t border-glass-border min-h-[48px]">
                {visibleAgents.map((agent, i) => (
                  <div key={i} className="w-6 h-6 rounded-full bg-surface-container-high border border-glass-border flex items-center justify-center -mr-2 z-20 shadow-sm" style={{ zIndex: 20 - i }}>
                    <span className="material-symbols-outlined text-[14px] text-on-surface-variant">
                      {agent}
                    </span>
                  </div>
                ))}
                {extraAgents > 0 && (
                  <div className="w-6 h-6 rounded-full bg-surface-container-high border border-glass-border flex items-center justify-center z-0 shadow-sm">
                    <span className="font-label-caps text-[10px] text-on-surface-variant">+{extraAgents}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
