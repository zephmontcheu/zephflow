import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export function LandingHeader() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-glass-surface/70 dark:bg-landing-surface-container/70 backdrop-blur-md border-b border-glass-border dark:border-landing-outline-variant/20 shadow-sm">
      <div className="max-w-container-max mx-auto px-lg py-md flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image src="/images/zephflow_energy_core_logo.png" alt="Zephflow Energy Core Logo" width={32} height={32} className="object-contain" />
          <div className="font-headline-sm text-headline-sm font-bold tracking-tight text-landing-primary dark:text-landing-primary-fixed">
            Zephflow
          </div>
        </div>
        <div className="hidden md:flex items-center space-x-lg font-body-md text-body-md font-medium">
          <Link href="#features" className="text-landing-secondary dark:text-landing-secondary-fixed-dim hover:text-landing-primary dark:hover:text-landing-primary-fixed hover:opacity-80 transition-opacity duration-300">Features</Link>
          <Link href="#pricing" className="text-landing-secondary dark:text-landing-secondary-fixed-dim hover:text-landing-primary dark:hover:text-landing-primary-fixed hover:opacity-80 transition-opacity duration-300">Pricing</Link>
          <Link href="#community" className="text-landing-secondary dark:text-landing-secondary-fixed-dim hover:text-landing-primary dark:hover:text-landing-primary-fixed hover:opacity-80 transition-opacity duration-300">Community</Link>
        </div>
        <div className="flex items-center space-x-md">
          <button className="font-body-md text-body-md font-medium text-landing-primary dark:text-landing-primary-fixed hover:opacity-80 transition-opacity duration-300 active:scale-95 transition-transform duration-200 bg-landing-surface-container py-2 px-4 rounded-full border border-glass-border">
            Sign In
          </button>
        </div>
      </div>
    </nav>
  );
}
