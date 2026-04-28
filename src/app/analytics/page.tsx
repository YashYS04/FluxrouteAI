"use client";

import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, Package, Clock, ShieldAlert } from "lucide-react";
import { useTheme } from 'next-themes';

const performanceData = [
  { name: 'Jan', rate: 82 },
  { name: 'Feb', rate: 85 },
  { name: 'Mar', rate: 88 },
  { name: 'Apr', rate: 84 },
  { name: 'May', rate: 91 },
  { name: 'Jun', rate: 95 },
  { name: 'Jul', rate: 94 },
];

const disruptionData = [
  { name: 'Weather', count: 42 },
  { name: 'Traffic', count: 85 },
  { name: 'Customs', count: 34 },
  { name: 'Port', count: 18 },
  { name: 'Rail', count: 22 },
];

export default function AnalyticsPage() {
  const { theme } = useTheme();
  const textColor = theme === 'dark' ? '#94a3b8' : '#64748b'; // slate-400 / slate-500
  const gridColor = theme === 'dark' ? '#334155' : '#e2e8f0'; // slate-700 / slate-200

  return (
    <div className="flex flex-col flex-1 w-full min-h-[600px] animate-in fade-in duration-500">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold mb-1">Performance Analytics</h1>
          <p className="text-card-foreground/60">Review network efficiency, cost savings, and historical reliability.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-card p-4 rounded-xl border border-border shadow-sm">
          <div className="flex items-center gap-2 text-card-foreground/60 text-sm font-medium mb-2">
            <TrendingUp className="h-4 w-4" /> Cost Saved (YTD)
          </div>
          <div className="text-2xl font-bold">$1.2M</div>
          <div className="text-xs text-success mt-1">+14% vs last year</div>
        </div>
        <div className="bg-card p-4 rounded-xl border border-border shadow-sm">
          <div className="flex items-center gap-2 text-card-foreground/60 text-sm font-medium mb-2">
            <Clock className="h-4 w-4" /> On-Time Delivery
          </div>
          <div className="text-2xl font-bold">94.2%</div>
          <div className="text-xs text-success mt-1">+2.4% vs last year</div>
        </div>
        <div className="bg-card p-4 rounded-xl border border-border shadow-sm">
          <div className="flex items-center gap-2 text-card-foreground/60 text-sm font-medium mb-2">
            <Package className="h-4 w-4" /> Total Shipments
          </div>
          <div className="text-2xl font-bold">12,482</div>
          <div className="text-xs text-card-foreground/50 mt-1">Global Network</div>
        </div>
        <div className="bg-card p-4 rounded-xl border border-border shadow-sm">
          <div className="flex items-center gap-2 text-card-foreground/60 text-sm font-medium mb-2">
            <ShieldAlert className="h-4 w-4" /> Avoided Disruptions
          </div>
          <div className="text-2xl font-bold text-primary">847</div>
          <div className="text-xs text-primary/70 mt-1">Via AI Optimization</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-[300px]">
        {/* Line Chart */}
        <div className="bg-card rounded-2xl border border-border shadow-sm p-5 flex flex-col">
          <h3 className="font-bold mb-4">On-Time Delivery Rate Trend</h3>
          <div className="flex-1 w-full min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="name" stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
                <YAxis domain={['dataMin - 5', 'dataMax + 5']} stroke={textColor} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}%`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--foreground)' }}
                />
                <Area type="monotone" dataKey="rate" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorRate)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="bg-card rounded-2xl border border-border shadow-sm p-5 flex flex-col">
          <h3 className="font-bold mb-4">Disruptions by Root Cause</h3>
          <div className="flex-1 w-full min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={disruptionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="name" stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: theme === 'dark' ? '#334155' : '#f1f5f9'}}
                  contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', borderRadius: '8px' }}
                />
                <Bar dataKey="count" fill="#eab308" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
