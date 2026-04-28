"use client";

import dynamic from "next/dynamic";
import { Shipment } from "@/components/MapComponent";

const MapComponent = dynamic(() => import("@/components/MapComponent"), { ssr: false, loading: () => <div className="h-full w-full bg-card animate-pulse" /> });

const mockShipments: Shipment[] = [
  { id: "FLX-8922", name: "Freightline Delta-X", position: [34.0522, -118.2437], status: "normal", route: [], destination: "Denver, CO" },
  { id: "MED-401A", name: "BioPharma Transport Y-2", position: [41.8781, -87.6298], status: "warning", route: [], destination: "New York, NY", disruption: "Rerouted" },
  { id: "CTN-4144", name: "Container Vessel M-Class", position: [51.5074, -0.1278], status: "delayed", route: [], destination: "Rome, Italy", disruption: "Port congestion" },
];

export default function MapPage() {
  return (
    <div className="flex-1 w-full relative flex flex-col min-h-[600px]">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Global Live Map</h1>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-success/10 text-success rounded-full text-xs font-bold">Normal</span>
          <span className="px-3 py-1 bg-warning/10 text-warning rounded-full text-xs font-bold">Warning</span>
          <span className="px-3 py-1 bg-destructive/10 text-destructive rounded-full text-xs font-bold">Delayed</span>
        </div>
      </div>
      <div className="flex-1 bg-card rounded-2xl shadow-sm border border-border overflow-hidden relative min-h-[500px]">
        <MapComponent shipments={mockShipments} onShipmentSelect={() => {}} />
        <div className="absolute top-4 left-4 z-[400] bg-background/90 backdrop-blur-sm p-4 rounded-xl border border-border shadow-lg w-64">
          <h3 className="font-bold mb-2 text-sm uppercase tracking-wider text-card-foreground/70">Fleet Status</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm"><span className="text-success font-medium">Active</span><span className="font-bold">124</span></div>
            <div className="flex justify-between text-sm"><span className="text-warning font-medium">Rerouted</span><span className="font-bold">12</span></div>
            <div className="flex justify-between text-sm"><span className="text-destructive font-medium">Critical</span><span className="font-bold">3</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
