import React from "react";
import { Search, Filter, ArrowUpDown } from "lucide-react";
import { Database as DBType } from "@/types/supabase";
import { createClient } from "@/utils/supabase/server";
import RealtimeProjectsWrapper from "@/components/projects/RealtimeProjectsWrapper";

type Project = DBType["public"]["Tables"]["projects"]["Row"];

export default async function ProjectsPage() {
  const supabase = await createClient();
  const { data: projects, error } = await supabase
    .from("projects")
    .select("*")
    .order("last_modified", { ascending: false });

  if (error) {
    console.error("Error fetching projects:", error);
  }

  const projectList: Project[] = projects || [];

  return (
    <>
      {/* Toolbar (Search & Filters) */}
      <div className="flex items-center justify-between mb-10">
        <div className="relative w-[320px]">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="w-5 h-5 text-muted-slate" />
          </div>
          <input
            type="text"
            className="w-full bg-surface-container/50 border border-outline-variant/30 text-primary text-base rounded-xl py-3 pl-10 pr-3 focus:outline-none input-focus-glow transition-all bg-glass-modal"
            placeholder="Search projects..."
          />
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-3 rounded-xl border border-outline-variant/30 bg-surface/50 hover:bg-surface-container transition-colors text-base text-primary">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-3 rounded-xl border border-outline-variant/30 bg-surface/50 hover:bg-surface-container transition-colors text-base text-primary">
            <ArrowUpDown className="w-4 h-4" /> Sort by: Recent
          </button>
        </div>
      </div>

      <RealtimeProjectsWrapper initialProjects={projectList} />
    </>
  );
}
