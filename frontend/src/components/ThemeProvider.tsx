"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import Cookies from "js-cookie";

type Theme = "light" | "dark" | "system";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  resolvedTheme: "light" | "dark";
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ 
  children, 
  initialTheme = "system" 
}: { 
  children: React.ReactNode; 
  initialTheme?: string;
}) {
  const [theme, setThemeState] = useState<Theme>(initialTheme as Theme);
  const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">(
    initialTheme === "system" ? "dark" : (initialTheme as "light" | "dark")
  );

  // Apply theme class to HTML root
  useEffect(() => {
    const root = window.document.documentElement;
    
    // Determine actual theme
    let currentTheme: "light" | "dark";
    if (theme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      currentTheme = systemTheme;
    } else {
      currentTheme = theme;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setResolvedTheme(currentTheme);

    root.classList.remove("light", "dark");
    if (currentTheme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.add("light");
    }

    // Update cookie
    Cookies.set("theme", theme, { expires: 365, path: "/" });
  }, [theme]);

  // Listen for system preference changes
  useEffect(() => {
    if (theme !== "system") return;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e: MediaQueryListEvent) => {
      const newSystemTheme = e.matches ? "dark" : "light";
      setResolvedTheme(newSystemTheme);
      
      const root = window.document.documentElement;
      root.classList.remove("light", "dark");
      root.classList.add(newSystemTheme);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [theme]);

  // Inject a script to prevent FOUC for system theme on load
  // If the server read "system", it didn't add a class. This script runs immediately before hydration.
  useEffect(() => {
    if (initialTheme === "system" && !window.document.documentElement.classList.contains("dark") && !window.document.documentElement.classList.contains("light")) {
      const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      window.document.documentElement.classList.add(isDark ? "dark" : "light");
    }
  }, [initialTheme]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, resolvedTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
