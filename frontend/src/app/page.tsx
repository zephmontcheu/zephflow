import React from 'react';
import { LandingHeader } from '@/components/LandingHeader';
import { LandingHero } from '@/components/LandingHero';
import { LandingFeatures } from '@/components/LandingFeatures';
import { LandingShowcase } from '@/components/LandingShowcase';
import { LandingFooter } from '@/components/LandingFooter';
import './landing.css';

export default function Home() {
  return (
    <div className="bg-warm-ivory text-landing-primary font-body-md antialiased min-h-screen flex flex-col selection:bg-electric-aura-start selection:text-white">
      <LandingHeader />
      <main className="flex-grow pt-32 pb-24">
        <LandingHero />
        <section className="max-w-container-max mx-auto px-lg py-xl border-t border-glass-border">
          <p className="text-center font-caption text-caption text-landing-secondary mb-lg uppercase tracking-wider">Used by 50,000+ top creators</p>
          <div className="flex flex-wrap justify-center items-center gap-xl opacity-60 grayscale hover:grayscale-0 transition-all duration-500 text-landing-primary">
            <div className="font-headline-sm font-bold">Acme Corp</div>
            <div className="font-headline-sm font-bold">Globex</div>
            <div className="font-headline-sm font-bold">Soylent</div>
            <div className="font-headline-sm font-bold">Initech</div>
            <div className="font-headline-sm font-bold">Umbrella</div>
          </div>
        </section>
        <LandingFeatures />
        <LandingShowcase />
      </main>
      <LandingFooter />
    </div>
  );
}
