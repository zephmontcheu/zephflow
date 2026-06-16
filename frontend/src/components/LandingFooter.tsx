import React from 'react';
import Link from 'next/link';

export function LandingFooter() {
  return (
    <footer className="w-full py-xl px-lg border-t border-landing-surface-variant dark:border-landing-outline-variant bg-landing-surface dark:bg-landing-surface-container-lowest">
      <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 gap-md items-center">
        <div className="flex flex-col gap-sm">
          <span className="font-headline-sm text-headline-sm font-bold text-landing-primary dark:text-landing-primary-fixed">Zephflow</span>
          <span className="font-caption text-caption text-landing-secondary dark:text-landing-secondary-fixed-dim">© 2026 Zephflow. Built for the autonomous creative era.</span>
        </div>
        <div className="flex flex-wrap gap-md md:justify-end font-caption text-caption">
          <Link href="/privacy" className="text-landing-secondary dark:text-landing-secondary-fixed-dim hover:text-landing-primary dark:hover:text-landing-primary-fixed transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="text-landing-secondary dark:text-landing-secondary-fixed-dim hover:text-landing-primary dark:hover:text-landing-primary-fixed transition-colors">Terms of Service</Link>
          <Link href="https://twitter.com" className="text-landing-secondary dark:text-landing-secondary-fixed-dim hover:text-landing-primary dark:hover:text-landing-primary-fixed transition-colors">Twitter</Link>
          <Link href="https://github.com" className="text-landing-secondary dark:text-landing-secondary-fixed-dim hover:text-landing-primary dark:hover:text-landing-primary-fixed transition-colors">Github</Link>
          <Link href="https://discord.com" className="text-landing-secondary dark:text-landing-secondary-fixed-dim hover:text-landing-primary dark:hover:text-landing-primary-fixed transition-colors">Discord</Link>
        </div>
      </div>
    </footer>
  );
}
