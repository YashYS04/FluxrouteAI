"use client";

import { Activity, AlertCircle, AlertTriangle, Clock, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const disruptions = [
  { id: 1, type: "critical", title: "Typhoon Warning: South China Sea", time: "10 mins ago", desc: "Category 4 typhoon approaching active maritime routes. 12 shipments affected.", location: "South China Sea" },
  { id: 2, type: "warning", title: "Border Crossing Delay", time: "45 mins ago", desc: "Unexpected customs strike causing 8-hour delays at the border.", location: "El Paso, TX" },
  { id: 3, type: "info", title: "Route Clear", time: "2 hours ago", desc: "Previous traffic accident cleared. Speed returning to normal.", location: "I-95 North" },
  { id: 4, type: "critical", title: "Port Closure", time: "5 hours ago", desc: "Port of Long Beach suspending operations due to severe fog.", location: "Long Beach, CA" },
  { id: 5, type: "warning", title: "Supply Chain Chokepoint", time: "1 day ago", desc: "Rail capacity constraints causing minor backlog.", location: "Chicago, IL" },
];

export default function DisruptionsPage() {
  return (
    <div className="flex flex-col flex-1 w-full min-h-[600px] animate-in fade-in duration-500">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold mb-1">Live Disruptions Feed</h1>
          <p className="text-card-foreground/60">Real-time alerts and logistical chokepoints affecting the network.</p>
        </div>
      </div>

      <div className="flex-1 bg-card rounded-2xl border border-border shadow-sm p-6 overflow-y-auto">
        <div className="relative border-l-2 border-border ml-3 space-y-8">
          {disruptions.map((d, i) => (
            <motion.div 
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
              key={d.id} 
              className="relative pl-8"
            >
              <div className={`absolute -left-[11px] top-1 h-5 w-5 rounded-full border-4 border-card flex items-center justify-center ${
                d.type === 'critical' ? 'bg-destructive' : d.type === 'warning' ? 'bg-warning' : 'bg-success'
              }`} />
              
              <div className="bg-background border border-border rounded-xl p-4 shadow-sm hover:border-primary/30 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    {d.type === 'critical' ? <AlertCircle className="h-4 w-4 text-destructive" /> : 
                     d.type === 'warning' ? <AlertTriangle className="h-4 w-4 text-warning" /> : 
                     <Activity className="h-4 w-4 text-success" />}
                    <h3 className="font-bold text-base">{d.title}</h3>
                  </div>
                  <span className="text-xs text-card-foreground/50 font-medium flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {d.time}
                  </span>
                </div>
                <p className="text-sm text-card-foreground/70 mb-3">{d.desc}</p>
                <div className="flex items-center gap-1 text-xs font-semibold text-primary/80 bg-primary/10 w-fit px-2 py-1 rounded-md">
                  <MapPin className="h-3 w-3" /> {d.location}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
