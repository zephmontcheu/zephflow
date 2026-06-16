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


    </main>
  );
}
