"use client";

import React from "react";
import { createBrowserClient } from '@supabase/ssr'
import { useRouter } from 'next/navigation'

export default function Header() {
  const router = useRouter()
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <header className="hidden md:flex justify-between items-center px-xl w-full h-16 bg-glass-surface backdrop-blur-[30px] border-b border-glass-border shadow-sm sticky top-0 z-40">
      <div className="flex items-center gap-md">
        <div className="relative">
          <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant">
            search
          </span>
          <input
            className="bg-surface-container-low border-none rounded-full pl-lg pr-md py-sm font-body-md text-body-md focus:ring-1 focus:ring-electric-aura-start outline-none"
            placeholder="Search..."
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-md">
        <button className="text-on-surface-variant hover:opacity-80 transition-opacity">
          <span className="material-symbols-outlined" data-icon="notifications">
            notifications
          </span>
        </button>
        <button className="text-on-surface-variant hover:opacity-80 transition-opacity">
          <span className="material-symbols-outlined" data-icon="apps">
            apps
          </span>
        </button>
        <button onClick={handleSignOut} className="ml-sm focus:outline-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="User Profile"
            className="w-10 h-10 rounded-full border border-glass-border object-cover hover:translate-y-[-1px] transition-transform"
            src="https://lh3.googleusercontent.com/aida/AP1WRLvLAWOY5ry3lhq7HC21GTxroYJ42ZMuG9yOcIwkU5Qk7JkO19puYGazC3rYr-7XAz-eHWhOdX3M_boFTAb2Hf3l6FJgIkPwVhlOjGltPLnzLm5IAESyUs9uhw-eUlRL_R2v-s0YkqQhG8r2LgWqTfIEetzirulBexTnOLGxxK2R9yKwq6d_829RzREzlahL33yyQWizsSnw-hYkLYwOiVnw-mg-b4134GOZi8NuAEf4-NE3s1dxt7FdPag"
          />
        </button>
      </div>
    </header>
  );
}
