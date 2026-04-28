"use client";

import { motion } from "framer-motion";
import { Route, Zap, TrendingDown, ArrowRight } from "lucide-react";

const scenarios = [
  { id: "OPT-091", route: "LAX → JFK", trigger: "Severe Snowstorm", aiAction: "Diverted via Dallas hub", savedTime: "14 hours", savedCost: "$4,200", status: "Executed" },
  { id: "OPT-092", route: "Shanghai → LAX", trigger: "Port Congestion", aiAction: "Switched to Long Beach", savedTime: "3 days", savedCost: "$12,000", status: "Executed" },
  { id: "OPT-093", route: "Berlin → Rome", trigger: "Rail Strike", aiAction: "Shifted to Road Freight", savedTime: "24 hours", savedCost: "-$500 (Premium)", status: "Pending Approval" },
];

export default function OptimizationsPage() {
  return (
    <div className="flex flex-col flex-1 w-full min-h-[600px] animate-in fade-in duration-500">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold mb-1">Optimization Scenarios</h1>
          <p className="text-card-foreground/60">Review AI-driven rerouting history and pending approvals.</p>
        </div>
        <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg font-semibold flex items-center gap-2 shadow-lg shadow-primary/20 transition-all">
          <Zap className="h-4 w-4" /> Run Network Simulation
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-card p-5 rounded-2xl border border-border shadow-sm flex items-center gap-4">
          <div className="p-3 bg-success/10 rounded-xl"><TrendingDown className="h-6 w-6 text-success" /></div>
          <div>
            <div className="text-sm text-card-foreground/60 font-medium">Monthly Cost Savings</div>
            <div className="text-2xl font-bold text-success">$142,500</div>
          </div>
        </div>
        <div className="bg-card p-5 rounded-2xl border border-border shadow-sm flex items-center gap-4">
          <div className="p-3 bg-primary/10 rounded-xl"><Route className="h-6 w-6 text-primary" /></div>
          <div>
            <div className="text-sm text-card-foreground/60 font-medium">Automated Reroutes</div>
            <div className="text-2xl font-bold text-primary">847</div>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden flex-1">
        <div className="p-4 border-b border-border bg-background/50 font-semibold text-sm grid grid-cols-6 gap-4 text-card-foreground/70">
          <div>ID</div>
          <div className="col-span-2">Scenario</div>
          <div>Action</div>
          <div>Impact</div>
          <div className="text-right">Status</div>
        </div>
        <div className="divide-y divide-border overflow-y-auto">
          {scenarios.map((s, i) => (
            <motion.div 
              initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
              key={s.id} 
              className="p-4 grid grid-cols-6 gap-4 items-center hover:bg-background/50 transition-colors"
            >
              <div className="font-mono text-sm">{s.id}</div>
              <div className="col-span-2">
                <div className="font-medium flex items-center gap-2">
                  {s.route.split('→')[0]} <ArrowRight className="h-3 w-3 text-card-foreground/50" /> {s.route.split('→')[1]}
                </div>
                <div className="text-xs text-destructive mt-0.5">{s.trigger}</div>
              </div>
              <div className="text-sm text-card-foreground/80">{s.aiAction}</div>
              <div className="text-sm font-medium">
                <span className="text-success">{s.savedTime}</span> • <span className={s.savedCost.startsWith('-') ? "text-warning" : "text-success"}>{s.savedCost}</span>
              </div>
              <div className="text-right">
                <span className={`px-2 py-1 rounded-md text-xs font-semibold ${s.status === 'Executed' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>
                  {s.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
