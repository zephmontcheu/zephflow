"use client";

import React, { useState, useEffect } from "react";
import { Sun, Moon, Monitor } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-10 h-10 rounded-full bg-surface border border-outline-variant/30 animate-pulse"></div>
    );
  }

  const toggleOpen = () => setIsOpen(!isOpen);

  return (
    <div className="relative">
      <button 
        onClick={toggleOpen}
        className="w-10 h-10 rounded-full flex items-center justify-center bg-surface border border-outline-variant/30 text-primary hover:bg-surface-container transition-colors"
        aria-label="Toggle theme"
      >
        {resolvedTheme === "dark" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          ></div>
          <div className="absolute right-0 mt-2 w-36 bg-surface border border-outline-variant/50 rounded-xl shadow-ambient z-20 overflow-hidden">
            <button 
              onClick={() => { setTheme("light"); setIsOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-surface-container transition-colors ${theme === 'light' ? 'text-blue-500 font-medium' : 'text-primary'}`}
            >
              <Sun className="w-4 h-4" /> Light
            </button>
            <button 
              onClick={() => { setTheme("dark"); setIsOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-surface-container transition-colors ${theme === 'dark' ? 'text-blue-500 font-medium' : 'text-primary'}`}
            >
              <Moon className="w-4 h-4" /> Dark
            </button>
            <button 
              onClick={() => { setTheme("system"); setIsOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-surface-container transition-colors ${theme === 'system' ? 'text-blue-500 font-medium' : 'text-primary'}`}
            >
              <Monitor className="w-4 h-4" /> System
            </button>
          </div>
        </>
      )}
    </div>
  );
}
