import React from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="text-on-surface antialiased h-screen flex overflow-hidden bg-background">
      <Sidebar />
      <main className="flex-1 h-full flex flex-col overflow-hidden relative">
        {/* Decorative Background Elements */}
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-electric-aura-start/5 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[20%] w-[30%] h-[30%] rounded-full bg-sunset-vibe-start/5 blur-[100px] pointer-events-none" />

        <Header 
          title="Dashboard"
          subtitle="Overview of your autonomous workflows."
          showNewProjectButton={false}
        />

        {/* Scrollable Content Canvas */}
        <div className="flex-1 overflow-y-auto px-10 py-10 scrollbar-thin scrollbar-thumb-white/10">
          {children}
        </div>
      </main>
    </div>
  );
}
