import React from 'react';
import Image from 'next/image';

export function LandingHero() {
  return (
    <section className="max-w-container-max mx-auto px-lg pt-xl pb-24 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-electric-aura-start/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
      <div className="text-center max-w-4xl mx-auto mb-xl">
        <h1 className="font-display text-display font-extrabold tracking-tighter mb-sm leading-tight">
          Autonomous Creativity <br/> <span className="text-gradient-electric">for the Modern Era</span>
        </h1>
        <p className="font-body-lg text-body-lg text-landing-secondary max-w-2xl mx-auto mb-lg">
          Orchestrate intelligent agents to design, write, and build. Elevate your creative workflow with effortless capability and precision.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-md">
          <button className="bg-gradient-electric text-white px-8 py-4 rounded-full font-body-md text-body-md font-semibold hover:opacity-90 transition-opacity shadow-[0_8px_32px_-8px_rgba(42,129,255,0.4)]">
            Start Creating
          </button>
          <button className="glass-card px-8 py-4 rounded-full font-body-md text-body-md font-semibold text-landing-primary hover:bg-white/50 transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined">play_circle</span>
            Watch Demo
          </button>
        </div>
      </div>
      
      <div className="relative w-full max-w-5xl mx-auto">
        <div className="absolute -inset-1 bg-gradient-to-r from-electric-aura-start to-electric-aura-end opacity-20 blur-xl rounded-[2.5rem]"></div>
        <div className="glass-card rounded-4xl p-2 relative overflow-hidden aspect-video">
          <Image alt="Abstract digital dashboard interface showing creative workflows" className="w-full h-full object-cover rounded-3xl" src="/images/zephflow_desktop_workspace.png" width={1024} height={576} />
        </div>
      </div>
    </section>
  );
}
