import React from 'react';
import Image from 'next/image';

export function LandingShowcase() {
  return (
    <section className="max-w-container-max mx-auto px-lg py-xl">
      <div className="glass-card rounded-4xl p-lg bg-white/90 backdrop-blur-xl border border-glass-border shadow-[0_20px_40px_-10px_rgba(29,29,31,0.08)] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-sunset-vibe-start/5 via-transparent to-transparent pointer-events-none"></div>
        <div className="grid md:grid-cols-2 gap-xl items-center">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-sunset-vibe-start/10 text-sunset-vibe-start font-label-caps text-label-caps mb-md">Showcase</span>
            <h2 className="font-headline-lg text-headline-lg font-bold mb-md leading-tight text-landing-primary">Masterpieces, generated in minutes.</h2>
            <p className="font-body-lg text-body-lg text-landing-secondary mb-lg">
              See how leading agencies use Zephflow to rapidly prototype complex campaigns, design systems, and narrative structures before finalizing their vision.
            </p>
            <ul className="space-y-sm mb-lg">
              <li className="flex items-center gap-sm font-body-md text-body-md text-landing-primary"><span className="material-symbols-outlined text-emerald-pulse-start">check_circle</span> Auto-layout optimization</li>
              <li className="flex items-center gap-sm font-body-md text-body-md text-landing-primary"><span className="material-symbols-outlined text-emerald-pulse-start">check_circle</span> Context-aware asset generation</li>
              <li className="flex items-center gap-sm font-body-md text-body-md text-landing-primary"><span className="material-symbols-outlined text-emerald-pulse-start">check_circle</span> Version history &amp; branching</li>
            </ul>
            <button className="font-body-md text-body-md font-semibold text-landing-primary flex items-center gap-2 hover:text-electric-aura-start transition-colors">
              Explore Gallery <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
          <div className="relative rounded-3xl overflow-hidden aspect-square shadow-lg">
            <Image alt="Colorful 3D abstract art" className="w-full h-full object-cover" src="/images/zephflow_landing_page_with_demo.png" width={500} height={500} />
          </div>
        </div>
      </div>
      
      <div className="py-24 text-center">
        <h2 className="font-headline-lg text-headline-lg font-bold mb-sm text-landing-primary">Ready to elevate your craft?</h2>
        <p className="font-body-lg text-body-lg text-landing-secondary mb-xl max-w-2xl mx-auto">Join the new wave of autonomous creators building the future.</p>
        <button className="bg-gradient-electric text-white px-10 py-5 rounded-full font-headline-sm text-headline-sm font-semibold hover:opacity-90 transition-opacity shadow-[0_8px_32px_-8px_rgba(42,129,255,0.4)]">
          Start for free
        </button>
      </div>
    </section>
  );
}
