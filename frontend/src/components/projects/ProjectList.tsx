import React from "react";
import { Database as DBType } from "@/types/supabase";
import { BarChart, Search, FileEdit, Database } from "lucide-react";

type Project = DBType["public"]["Tables"]["projects"]["Row"];

export default function ProjectList({ projects }: { projects: Project[] }) {
  const renderAgentIcon = (agent: string, index: number) => {
    let AgentIcon = Database;
    if (agent.toLowerCase().includes("analytics")) AgentIcon = BarChart;
    else if (agent.toLowerCase().includes("search")) AgentIcon = Search;
    else if (agent.toLowerCase().includes("doc") || agent.toLowerCase().includes("edit")) AgentIcon = FileEdit;
    
    return (
      <div key={index} className="w-6 h-6 rounded-full bg-surface border border-outline-variant/30 flex items-center justify-center">
        <AgentIcon className="w-3 h-3 text-primary" />
      </div>
    );
  };

  const formatDate = (dateString: string) => {
    const d = new Date(dateString);
    return d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="bg-glass-modal rounded-2xl overflow-hidden border border-outline-variant/20">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-surface-container/50 border-b border-outline-variant/20">
            <th className="px-6 py-3 text-sm font-semibold text-muted-slate uppercase tracking-wider">Project Name</th>
            <th className="px-6 py-3 text-sm font-semibold text-muted-slate uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-sm font-semibold text-muted-slate uppercase tracking-wider">Agents</th>
            <th className="px-6 py-3 text-sm font-semibold text-muted-slate uppercase tracking-wider">Efficiency</th>
            <th className="px-6 py-3 text-sm font-semibold text-muted-slate uppercase tracking-wider">Last Modified</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-variant/10">
          {projects.map((project) => {
             let statusColorClass = "bg-outline-variant/20 text-muted-slate";
             if (project.status === "Active") statusColorClass = "bg-emerald-pulse-start/10 text-[#10B981]";
             if (project.status === "Blocked") statusColorClass = "bg-sunset-vibe-start/10 text-[#F97316]";
             
             return (
               <tr key={project.id} className="hover:bg-surface-container/30 transition-colors">
                 <td className="px-6 py-4 text-base font-medium text-primary">{project.name}</td>
                 <td className="px-6 py-4">
                   <span className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase ${statusColorClass}`}>
                     {project.status}
                   </span>
                 </td>
                 <td className="px-6 py-4">
                   <div className="flex -space-x-1">
                     {project.agents_assigned?.map((agent, i) => renderAgentIcon(agent, i))}
                     {(!project.agents_assigned || project.agents_assigned.length === 0) && (
                        <div className="text-xs text-muted-slate">--</div>
                     )}
                   </div>
                 </td>
                 <td className="px-6 py-4 text-base font-bold text-primary">{project.efficiency ?? 0}%</td>
                 <td className="px-6 py-4 text-sm text-muted-slate">{formatDate(project.last_modified)}</td>
               </tr>
             );
          })}
          {projects.length === 0 && (
             <tr>
               <td colSpan={5} className="px-6 py-10 text-center text-muted-slate">
                 No projects found.
               </td>
             </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
