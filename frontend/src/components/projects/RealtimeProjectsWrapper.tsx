"use client";

import React, { useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectList from "./ProjectList";
import { Database as DBType } from "@/types/supabase";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";

type Project = DBType["public"]["Tables"]["projects"]["Row"];

export default function RealtimeProjectsWrapper({ initialProjects }: { initialProjects: Project[] }) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    const channel = supabase
      .channel("realtime-projects")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "projects",
        },
        (payload) => {
          if (payload.eventType === "INSERT") {
            setProjects((prev) => [payload.new as Project, ...prev].sort((a, b) => new Date(b.last_modified).getTime() - new Date(a.last_modified).getTime()));
          } else if (payload.eventType === "UPDATE") {
            setProjects((prev) =>
              prev.map((p) => (p.id === payload.new.id ? (payload.new as Project) : p))
                .sort((a, b) => new Date(b.last_modified).getTime() - new Date(a.last_modified).getTime())
            );
          } else if (payload.eventType === "DELETE") {
            setProjects((prev) => prev.filter((p) => p.id !== payload.old.id));
          }
          
          router.refresh(); // Optional: to trigger server actions or revalidation if necessary
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase, router]);

  return (
    <>
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-primary mb-6">Recent Projects</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.slice(0, 3).map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
          {projects.length === 0 && (
            <div className="text-muted-slate">No recent projects.</div>
          )}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-primary mb-6">All Projects</h2>
        <ProjectList projects={projects} />
      </section>
    </>
  );
}
