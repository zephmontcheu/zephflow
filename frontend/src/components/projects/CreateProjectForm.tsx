'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createProject } from '@/app/projects/actions';

export default function CreateProjectForm() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [taskDefinition, setTaskDefinition] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isFormValid = name.trim().length > 0 && taskDefinition.trim().length > 0;

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!isFormValid) return;

    setIsLoading(true);
    setError(null);

    try {
      await createProject(name.trim(), description.trim(), taskDefinition.trim());
      router.push(`/projects`);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to create project');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl glass-panel-1 rounded-4xl p-lg flex flex-col gap-xl">
      <div className="flex flex-col gap-sm">
        <h2 className="font-headline-md text-headline-md text-primary">Create Project</h2>
        <p className="font-body-md text-body-md text-muted-slate">Define your next intelligent workflow.</p>
      </div>

      {error && (
        <div className="p-sm rounded-xl bg-error/10 text-error font-body-md border border-error/20">
          {error}
        </div>
      )}

      {/* Section 1: Project Identity */}
      <div className="flex flex-col gap-md">
        <div className="flex flex-col gap-xs">
          <label className="font-label-caps text-label-caps text-on-surface-variant">Project Name</label>
          <input 
            type="text" 
            className="w-full rounded-2xl p-sm input-glass font-body-lg text-body-lg text-primary placeholder:text-muted-slate/50" 
            placeholder="e.g. Data Pipeline Refactor" 
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-xs">
          <label className="font-label-caps text-label-caps text-on-surface-variant">Description (Optional)</label>
          <input 
            type="text" 
            className="w-full rounded-2xl p-sm input-glass font-body-md text-body-md text-primary placeholder:text-muted-slate/50" 
            placeholder="Briefly describe the goal..." 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
      </div>

      {/* Section 2: Task Editor */}
      <div className="flex flex-col gap-sm">
        <label className="font-label-caps text-label-caps text-on-surface-variant">Task Definition</label>
        <div className="glass-panel-2 rounded-3xl p-sm flex flex-col focus-within:ring-2 focus-within:ring-electric-aura-start/30 transition-all">
          <textarea 
            className="w-full h-32 bg-transparent border-none resize-none font-body-md text-body-md text-primary placeholder:text-muted-slate/50 p-sm focus:ring-0" 
            placeholder="Describe your task details..."
            value={taskDefinition}
            onChange={(e) => setTaskDefinition(e.target.value)}
          />
          <div className="flex items-center justify-between mt-sm p-xs border-t border-glass-border pt-sm">
            <div className="flex items-center gap-sm">
              <button type="button" className="p-xs rounded-full hover:bg-surface-variant/50 transition-colors text-muted-slate hover:text-primary">
                <span className="material-symbols-outlined">attach_file</span>
              </button>
              <div className="relative group">
                <button type="button" className="flex items-center gap-xs px-sm py-[6px] rounded-full border border-outline-variant bg-white/50 hover:bg-white/80 transition-colors text-sm font-medium text-on-surface-variant dark:bg-surface-container-high/50 dark:hover:bg-surface-container-high/80">
                  GPT-4o
                  <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>expand_more</span>
                </button>
              </div>
            </div>
            <button 
              type="button" 
              onClick={handleSubmit} 
              disabled={!isFormValid || isLoading}
              className="btn-gradient px-md py-[8px] rounded-full text-white font-label-caps text-label-caps flex items-center gap-xs hover:opacity-90 transition-opacity active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Starting...' : 'Start'}
              {!isLoading && <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>arrow_forward</span>}
            </button>
          </div>
        </div>
      </div>

      {/* Section 3: Predefined Workflows */}
      <div className="flex flex-col gap-md">
        <label className="font-label-caps text-label-caps text-on-surface-variant">Pick a workflow</label>
        <div className="flex flex-wrap gap-sm">
          <button type="button" className="flex items-center gap-xs px-sm py-[8px] rounded-full font-caption text-caption transition-all hover:brightness-95 bg-electric-aura-start/10 border border-electric-aura-start/30 text-electric-aura-start">
            <span className="material-symbols-outlined text-electric-aura-start" style={{ fontSize: '18px', fontVariationSettings: '"FILL" 1' }}>auto_awesome</span>
            Auto
          </button>
          <button type="button" className="flex items-center gap-xs px-sm py-[8px] rounded-full font-caption text-caption transition-all hover:brightness-95 bg-sunset-vibe-start/10 border border-sunset-vibe-start/30 text-sunset-vibe-start">
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>bug_report</span>
            Fix a bug
          </button>
          <button type="button" className="flex items-center gap-xs px-sm py-[8px] rounded-full font-caption text-caption transition-all hover:brightness-95 bg-electric-aura-end/10 border border-electric-aura-end/30 text-electric-aura-end">
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>description</span>
            Spec first
          </button>
          <button type="button" className="flex items-center gap-xs px-sm py-[8px] rounded-full font-caption text-caption transition-all hover:brightness-95 bg-emerald-pulse-start/10 border border-emerald-pulse-start/30 text-emerald-pulse-start">
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>format_list_bulleted</span>
            Requirements first
          </button>
          <button type="button" className="flex items-center gap-xs px-sm py-[8px] rounded-full font-caption text-caption transition-all hover:brightness-95 bg-primary/10 border border-primary/30 text-primary dark:text-primary-fixed relative pr-md">
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>layers</span>
            Multi-model
            <span className="absolute -top-1 -right-1 bg-gradient-to-r from-sunset-vibe-start to-sunset-vibe-end text-[8px] font-bold text-white px-1 py-[2px] rounded-sm">BETA</span>
          </button>
        </div>
      </div>
    </div>
  );
}
