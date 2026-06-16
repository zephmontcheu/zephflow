import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="font-body-md text-body-md bg-background min-h-screen text-on-surface antialiased flex overflow-hidden">
      <Sidebar />
      {/* Main Content Area */}
      <div className="md:pl-[280px] flex flex-col min-h-screen w-full">
        <Header />
        
        {/* Scrollable Content Canvas */}
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
