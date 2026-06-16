import React from 'react';

export function LandingFeatures() {
  return (
    <section className="max-w-container-max mx-auto px-lg py-xl">
      <h2 className="font-headline-lg text-headline-lg font-bold mb-xl text-center text-landing-primary">Unleash your potential</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
        <div className="glass-card rounded-3xl p-lg md:col-span-2 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-electric-aura-start/10 rounded-full blur-3xl -z-10 group-hover:bg-electric-aura-start/20 transition-colors"></div>
          <div className="h-48 mb-md relative rounded-2xl overflow-hidden bg-landing-surface-container-low flex items-center justify-center">
            <span className="material-symbols-outlined text-6xl text-electric-aura-start">psychology</span>
          </div>
          <h3 className="font-headline-md text-headline-md font-bold mb-sm text-landing-primary">AI-Powered Workflows</h3>
          <p className="font-body-md text-body-md text-landing-secondary">Automate repetitive tasks and generate foundational concepts with our intelligent multi-agent orchestration.</p>
        </div>
        
        <div className="glass-card rounded-3xl p-lg relative overflow-hidden">
          <div className="h-48 mb-md relative rounded-2xl overflow-hidden bg-landing-surface-container-low flex items-center justify-center">
            <span className="material-symbols-outlined text-6xl text-emerald-pulse-start">group_work</span>
          </div>
          <h3 className="font-headline-md text-headline-md font-bold mb-sm text-landing-primary">Real-time Collab</h3>
          <p className="font-body-md text-body-md text-landing-secondary">Work seamlessly with your team and AI agents in a shared, synchronous workspace.</p>
        </div>
        
        <div className="glass-card rounded-3xl p-lg relative overflow-hidden">
          <div className="h-48 mb-md relative rounded-2xl overflow-hidden bg-landing-surface-container-low flex items-center justify-center">
            <span className="material-symbols-outlined text-6xl text-sunset-vibe-start">sync</span>
          </div>
          <h3 className="font-headline-md text-headline-md font-bold mb-sm text-landing-primary">Cross-platform</h3>
          <p className="font-body-md text-body-md text-landing-secondary">Your creative ecosystem syncs effortlessly across web, desktop, and mobile.</p>
        </div>
        
        <div className="glass-card rounded-3xl p-lg md:col-span-2 relative overflow-hidden">
          <div className="h-48 mb-md relative rounded-2xl overflow-hidden bg-landing-surface-container-low flex items-center justify-center">
            <span className="material-symbols-outlined text-6xl text-landing-primary">monitoring</span>
          </div>
          <h3 className="font-headline-md text-headline-md font-bold mb-sm text-landing-primary">Advanced Analytics</h3>
          <p className="font-body-md text-body-md text-landing-secondary">Gain deep insights into your creative output, agent efficiency, and project velocity.</p>
        </div>
      </div>
    </section>
  );
}
