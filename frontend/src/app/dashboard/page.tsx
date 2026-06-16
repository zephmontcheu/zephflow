import React from "react";
import { createClient } from "@/utils/supabase/server";
import StatsOverview from "./StatsOverview";
import ActiveProjects from "./ActiveProjects";
import LiveStream from "./LiveStream";

export default async function DashboardPage() {
  const supabase = await createClient();
  
  // Fetch user for Welcome Header
  const { data: { user } } = await supabase.auth.getUser();
  const userName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || "User";

  // Fetch active projects
  const { data: projects, error: projectsError } = await supabase
    .from("projects")
    .select("*")
    .order("last_modified", { ascending: false })
    .limit(4);

  // Fetch initial workflow events
  const { data: events, error: eventsError } = await supabase
    .from("workflow_events")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(10);

  const activeProjects = projects || [];
  const initialEvents = events || [];

  return (
    <main className="flex-1 p-md md:p-xl flex flex-col gap-lg max-w-container-max mx-auto w-full">
      {/* Welcome Header */}
      <div className="glass-panel p-lg rounded-3xl">
        <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight mb-sm">
          Good morning, {userName}.
        </h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          Your agents are currently handling <span className="font-semibold text-primary">12 active tasks</span>.
        </p>
      </div>

      {/* Stats Overview */}
      <StatsOverview activeProjectsCount={activeProjects.length} />

      {/* Main Content Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-lg">
        {/* Active Projects */}
        <ActiveProjects projects={activeProjects} />

        {/* Live Workflow Stream */}
        <LiveStream initialEvents={initialEvents} />
      </div>

      {/* Quick Actions Mobile (Hidden on Desktop) */}
      <div className="flex md:hidden gap-sm mt-md">
        <button className="flex-1 gradient-bg-electric text-on-primary font-label-caps text-label-caps py-sm px-md rounded-full shadow-sm text-center">
          Launch Task
        </button>
        <button className="flex-1 glass-panel text-primary font-label-caps text-label-caps py-sm px-md rounded-full text-center">
          Create Agent
        </button>
      </div>

      {/* Floating Actions Desktop (Hidden on Mobile) */}
      <div className="hidden md:flex fixed bottom-xl right-xl gap-sm z-50">
        <button className="glass-panel text-primary font-label-caps text-label-caps py-sm px-lg rounded-full shadow-sm hover:bg-surface-container-low transition-colors duration-200">
          Create Agent
        </button>
        <button className="gradient-bg-electric text-on-primary font-label-caps text-label-caps py-sm px-lg rounded-full shadow-[0_8px_24px_rgba(42,129,255,0.4)] hover:scale-[0.98] transition-transform duration-200 flex items-center gap-xs">
          <span className="material-symbols-outlined text-[18px]">bolt</span>
          Launch New Task
        </button>
      </div>
    </main>
  );
}
