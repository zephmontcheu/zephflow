"use client";

import React, { useState } from "react";
import { Paperclip, ChevronDown, ArrowRight, Sparkles, Bug, FileText, List, Layers } from "lucide-react";
import { useRouter } from "next/navigation";
import { createProject } from "../actions";

export default function CreateProjectPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [taskDefinition, setTaskDefinition] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleStart = async () => {
    if (!name || !taskDefinition) return;
    setIsSubmitting(true);
    try {
      await createProject(name, description, taskDefinition);
      router.push("/dashboard"); 
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto w-full flex items-start justify-center">
      <div className="w-full bg-glass-modal shadow-ambient rounded-3xl p-10 flex flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-3xl font-bold text-primary">Create Project</h2>
          <p className="text-muted-slate text-base">Define your next intelligent workflow.</p>
        </div>

        {/* Section 1: Project Identity */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold tracking-wider uppercase text-on-surface-variant">Project Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-2xl p-3 bg-surface-container border border-glass-border input-focus-glow text-lg text-primary placeholder:text-muted-slate/50 focus:outline-none" 
              placeholder="e.g. Data Pipeline Refactor" 
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold tracking-wider uppercase text-on-surface-variant">Description (Optional)</label>
            <input 
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-2xl p-3 bg-surface-container border border-glass-border input-focus-glow text-base text-primary placeholder:text-muted-slate/50 focus:outline-none" 
              placeholder="Briefly describe the goal..." 
            />
          </div>
        </div>

        {/* Section 2: Task Editor */}
        <div className="flex flex-col gap-3">
          <label className="text-xs font-semibold tracking-wider uppercase text-on-surface-variant">Task Definition</label>
          <div className="bg-surface-container rounded-2xl p-3 flex flex-col focus-within:ring-2 focus-within:ring-electric-aura-start/30 transition-all border border-glass-border">
            <textarea 
              value={taskDefinition}
              onChange={(e) => setTaskDefinition(e.target.value)}
              className="w-full h-32 bg-transparent border-none resize-none text-base text-primary placeholder:text-muted-slate/50 p-3 focus:outline-none focus:ring-0" 
              placeholder="Describe your task details..."
            ></textarea>
            <div className="flex items-center justify-between mt-3 p-2 border-t border-glass-border pt-3">
              <div className="flex items-center gap-3">
                <button className="p-2 rounded-full hover:bg-white/5 transition-colors text-muted-slate hover:text-primary">
                  <Paperclip className="w-5 h-5" />
                </button>
                <div className="relative group">
                  <button className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-outline-variant bg-surface-container hover:bg-white/5 transition-colors text-sm font-medium text-on-surface-variant">
                    GPT-4o
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <button 
                onClick={handleStart}
                disabled={isSubmitting || !name || !taskDefinition}
                className="btn-gradient-aura px-6 py-2 rounded-full text-white text-xs font-semibold tracking-wider uppercase flex items-center gap-2 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Starting..." : "Start"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Section 3: Predefined Workflows */}
        <div className="flex flex-col gap-6">
          <label className="text-xs font-semibold tracking-wider uppercase text-on-surface-variant">Pick a workflow</label>
          <div className="flex flex-wrap gap-3">
            <button className="flex items-center gap-2 px-3 py-2 rounded-full text-xs font-medium transition-all hover:brightness-110 bg-electric-aura-start/10 border border-electric-aura-start/30 text-electric-aura-start">
              <Sparkles className="w-4 h-4" /> Auto
            </button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-full text-xs font-medium transition-all hover:brightness-110 bg-sunset-vibe-start/10 border border-sunset-vibe-start/30 text-sunset-vibe-start">
              <Bug className="w-4 h-4" /> Fix a bug
            </button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-full text-xs font-medium transition-all hover:brightness-110 bg-electric-aura-end/10 border border-electric-aura-end/30 text-electric-aura-end">
              <FileText className="w-4 h-4" /> Spec first
            </button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-full text-xs font-medium transition-all hover:brightness-110 bg-emerald-pulse-start/10 border border-emerald-pulse-start/30 text-emerald-pulse-start">
              <List className="w-4 h-4" /> Requirements first
            </button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-full text-xs font-medium transition-all hover:brightness-110 bg-primary/10 border border-primary/30 text-primary relative pr-6">
              <Layers className="w-4 h-4" /> Multi-model
              <span className="absolute -top-1 -right-1 bg-gradient-to-r from-sunset-vibe-start to-sunset-vibe-end text-[8px] font-bold text-white px-1 py-[2px] rounded-sm">BETA</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
