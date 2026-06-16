import React from "react";
import { Rocket, Megaphone, Database, AlertCircle, BarChart, Search, FileEdit } from "lucide-react";
import { Database as DBType } from "@/types/supabase";

type Project = DBType["public"]["Tables"]["projects"]["Row"];

export default function ProjectCard({ project }: { project: Project }) {
  // Determine icon based on status or name (mocking slightly)
  let StatusIcon = Database;
  let statusColorClass = "bg-outline-variant/20 text-muted-slate";
  const statusText = project.status;
  
  if (project.status === "Active") {
    StatusIcon = Rocket;
    statusColorClass = "bg-emerald-pulse-start/10 text-[#10B981]";
  } else if (project.status === "Blocked") {
    StatusIcon = Megaphone;
    statusColorClass = "bg-sunset-vibe-start/10 text-[#F97316]";
  }

  // Generate generic avatars based on agent names
  const renderAgentIcon = (agent: string, index: number) => {
    let AgentIcon = Database;
    if (agent.toLowerCase().includes("analytics")) AgentIcon = BarChart;
    else if (agent.toLowerCase().includes("search")) AgentIcon = Search;
    else if (agent.toLowerCase().includes("doc") || agent.toLowerCase().includes("edit")) AgentIcon = FileEdit;
    
    return (
      <div key={index} className="w-8 h-8 rounded-full border-2 border-surface bg-surface-container flex items-center justify-center shadow-sm">
        <AgentIcon className="w-4 h-4 text-primary" />
      </div>
    );
  };

  return (
    <article className="bg-glass-modal rounded-3xl p-10 flex flex-col group relative overflow-hidden transition-all duration-300 hover:shadow-ambient hover:-translate-y-1">
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-3 bg-surface-container p-3 rounded-xl">
          <StatusIcon className={`w-6 h-6 ${project.status === 'Active' ? 'text-[#2A81FF]' : project.status === 'Blocked' ? 'text-[#F97316]' : 'text-muted-slate'}`} />
        </div>
        <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase ${statusColorClass}`}>
          {project.status === "Active" && <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse"></span>}
          {project.status === "Blocked" && <AlertCircle className="w-3 h-3" />}
          {statusText}
        </div>
      </div>
      
      <h3 className="text-2xl font-bold tracking-tight text-primary mb-1">{project.name}</h3>
      <p className="text-base text-muted-slate line-clamp-2 mb-6">Autonomous pipeline execution.</p>
      
      <div className="mt-auto flex items-end justify-between border-t border-outline-variant/20 pt-6">
        <div className="flex -space-x-2">
          {project.agents_assigned?.map((agent, i) => renderAgentIcon(agent, i))}
          {(!project.agents_assigned || project.agents_assigned.length === 0) && (
             <div className="text-xs text-muted-slate">No agents</div>
          )}
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-primary">{project.efficiency ?? 0}%</span>
        </div>
      </div>
    </article>
  );
}
