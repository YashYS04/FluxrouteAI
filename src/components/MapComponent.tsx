"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useTheme } from "next-themes";

// Fix leaflet icon paths
const customIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export interface Shipment {
  id: string;
  name: string;
  position: [number, number];
  status: "normal" | "warning" | "delayed";
  route: [number, number][];
  destination: string;
  disruption?: string;
}

interface MapProps {
  shipments: Shipment[];
  onShipmentSelect: (s: Shipment) => void;
}

export default function MapComponent({ shipments, onShipmentSelect }: MapProps) {
  const { theme } = useTheme();

  return (
    <div className="h-full w-full rounded-xl overflow-hidden shadow-lg border border-border">
      <MapContainer
        center={[39.8283, -98.5795]} // Center of US
        zoom={4}
        style={{ height: "100%", width: "100%", zIndex: 0 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {shipments.map((shipment) => (
          <div key={shipment.id}>
            <Marker
              position={shipment.position}
              icon={customIcon}
              eventHandlers={{
                click: () => onShipmentSelect(shipment),
              }}
            >
              <Popup>
                <div className="font-sans">
                  <h3 className="font-bold">{shipment.name}</h3>
                  <p className="text-sm">Status: <span className={`font-semibold ${
                    shipment.status === 'delayed' ? 'text-destructive' : 
                    shipment.status === 'warning' ? 'text-warning' : 'text-success'
                  }`}>{shipment.status.toUpperCase()}</span></p>
                  {shipment.disruption && (
                    <p className="text-sm text-destructive mt-1 font-semibold">
                      {shipment.disruption}
                    </p>
                  )}
                </div>
              </Popup>
            </Marker>
            {shipment.route.length > 0 && (
              <Polyline
                positions={shipment.route}
                color={
                  shipment.status === "delayed" ? "#ef4444" :
                  shipment.status === "warning" ? "#eab308" : "#3b82f6"
                }
                weight={3}
                dashArray={shipment.status === "delayed" ? "5, 10" : undefined}
              />
            )}
          </div>
        ))}
      </MapContainer>
    </div>
  );
}
