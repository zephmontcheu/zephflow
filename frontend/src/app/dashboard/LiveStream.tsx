"use client";

import React, { useEffect, useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { Database } from "@/types/supabase";

type WorkflowEvent = Database["public"]["Tables"]["workflow_events"]["Row"];

export default function LiveStream({ initialEvents }: { initialEvents: WorkflowEvent[] }) {
  const [events, setEvents] = useState<WorkflowEvent[]>(initialEvents);

  useEffect(() => {
    const supabase = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const channel = supabase
      .channel("workflow_events_changes")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "workflow_events" },
        (payload) => {
          setEvents((prev) => [payload.new as WorkflowEvent, ...prev].slice(0, 10)); // Keep latest 10
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div className="lg:w-1/3 flex flex-col gap-md">
      <h3 className="font-headline-md text-headline-md text-primary">Live Stream</h3>
      <div className="glass-panel p-md rounded-2xl flex-1 flex flex-col gap-md overflow-hidden relative min-h-[300px]">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-glass-surface z-10 pointer-events-none"></div>
        {events.length === 0 && (
          <p className="text-on-surface-variant text-sm">No recent events.</p>
        )}
        {events.map((event, index) => {
          const isLast = index === events.length - 1;
          const timeAgo = new Date(event.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          return (
            <div key={event.id} className="flex gap-sm items-start relative z-0">
              <div className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center flex-shrink-0 z-10">
                <span className={`material-symbols-outlined text-[16px] text-${event.icon_color}`}>
                  {event.icon}
                </span>
              </div>
              {!isLast && (
                <div className="absolute left-4 top-8 bottom-[-24px] w-[1px] bg-glass-border z-0"></div>
              )}
              <div>
                <p className="font-body-md text-body-md text-primary">
                  {event.agent_name} {event.action}
                </p>
                <p className="font-caption text-caption text-on-surface-variant">
                  {timeAgo}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
