"use client";

import { Moon, Sun, Bell, Settings } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-card px-6">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-bold tracking-tight text-card-foreground">
          Global Overview
        </h2>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative rounded-full p-2 hover:bg-border transition-colors">
          <Bell className="h-5 w-5 text-card-foreground" />
          <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-destructive"></span>
        </button>
        <button className="rounded-full p-2 hover:bg-border transition-colors">
          <Settings className="h-5 w-5 text-card-foreground" />
        </button>
        {mounted && (
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-full p-2 hover:bg-border transition-colors"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5 text-card-foreground" />
            ) : (
              <Moon className="h-5 w-5 text-card-foreground" />
            )}
          </button>
        )}
      </div>
    </header>
  );
}
