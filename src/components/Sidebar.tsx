"use client";

import { Activity, BarChart2, Globe, LayoutDashboard, Route } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Globe, label: "Live Map", href: "/map" },
  { icon: Route, label: "Optimizations", href: "/optimizations" },
  { icon: Activity, label: "Disruptions", href: "/disruptions" },
  { icon: BarChart2, label: "Analytics", href: "/analytics" },
];

export function Sidebar() {
  const pathname = usePathname();
  const [activeRoutes, setActiveRoutes] = useState(124);
  const [riskScore, setRiskScore] = useState(94);
  const [pendingAlerts, setPendingAlerts] = useState(3);

  // Simulate changing data in the sidebar
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.5) {
        setActiveRoutes(prev => prev + (Math.random() > 0.5 ? 1 : -1));
      }
      if (Math.random() > 0.7) {
        setRiskScore(prev => Math.min(100, Math.max(80, prev + (Math.random() > 0.5 ? 1 : -1))));
      }
      if (Math.random() > 0.8) {
        setPendingAlerts(prev => Math.max(0, prev + (Math.random() > 0.5 ? 1 : -1)));
      }
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <aside className="w-64 border-r border-border bg-card hidden md:flex flex-col">
      <div className="flex h-16 items-center px-6 border-b border-border">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
          FluxRoute AI
        </h1>
      </div>
      <nav className="flex-1 py-4 flex flex-col gap-1">
        <ul className="space-y-1 px-3">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.label} className="relative">
                {isActive && (
                  <motion.div
                    layoutId="active-nav-bg"
                    className="absolute inset-0 bg-primary/10 rounded-lg"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <Link
                  href={item.href}
                  className={`relative flex items-center gap-3 rounded-lg px-3 py-2 transition-colors ${
                    isActive
                      ? "text-primary font-medium"
                      : "text-card-foreground/70 hover:bg-border hover:text-card-foreground"
                  }`}
                >
                  <item.icon className={`h-5 w-5 ${isActive ? "text-primary" : ""}`} />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Live Sidebar Data */}
        <div className="mt-8 px-5 flex flex-col gap-4">
          <h3 className="text-xs font-semibold text-card-foreground/50 uppercase tracking-wider">Network Status</h3>
          
          <div className="flex justify-between items-center bg-background rounded-lg p-3 border border-border">
            <span className="text-sm font-medium text-card-foreground/80">Active Routes</span>
            <AnimatePresence mode="popLayout">
              <motion.span 
                key={activeRoutes}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="text-sm font-bold text-primary"
              >
                {activeRoutes}
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="flex justify-between items-center bg-background rounded-lg p-3 border border-border">
            <span className="text-sm font-medium text-card-foreground/80">Pending Alerts</span>
            <AnimatePresence mode="popLayout">
              <motion.span 
                key={pendingAlerts}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`text-sm font-bold px-2 py-0.5 rounded-full ${pendingAlerts > 0 ? 'bg-destructive/10 text-destructive' : 'bg-success/10 text-success'}`}
              >
                {pendingAlerts}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </nav>

      <div className="p-4 border-t border-border">
        <div className="rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 p-4 border border-primary/20">
          <h4 className="text-sm font-semibold text-primary mb-1 flex justify-between items-center">
            System Health
            <motion.div 
              animate={{ opacity: [1, 0.5, 1] }} 
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-2 h-2 rounded-full bg-success"
            />
          </h4>
          <div className="flex items-center justify-between text-xs text-card-foreground/70 mb-2 mt-2">
            <span>Resilience Score</span>
            <AnimatePresence mode="popLayout">
              <motion.span 
                key={riskScore}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-bold text-success"
              >
                {riskScore}%
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="h-1.5 w-full bg-border rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-success rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${riskScore}%` }}
              transition={{ type: "spring" }}
            />
          </div>
        </div>
      </div>
    </aside>
  );
}
