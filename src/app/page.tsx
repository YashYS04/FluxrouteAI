"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { AlertTriangle, CheckCircle, Clock, Info, Zap, Navigation, Wind, Search } from "lucide-react";
import { Shipment } from "@/components/MapComponent";
import { motion, AnimatePresence } from "framer-motion";

const MapComponent = dynamic(() => import("@/components/MapComponent"), { ssr: false, loading: () => <div className="h-full w-full bg-card animate-pulse rounded-xl" /> });

const initialShipments: Shipment[] = [
  { id: "FLX-8922", name: "Freightline Delta-X", position: [34.0522, -118.2437], status: "normal", route: [[34.0522, -118.2437], [36.1699, -115.1398], [39.7392, -104.9903]], destination: "Denver, CO" },
  { id: "MED-401A", name: "BioPharma Transport Y-2", position: [41.8781, -87.6298], status: "normal", route: [[41.8781, -87.6298], [39.9612, -82.9988], [40.7128, -74.0060]], destination: "New York, NY" },
  { id: "AUTO-99Z", name: "Automotive Carrier 7", position: [29.7604, -95.3698], status: "normal", route: [[29.7604, -95.3698], [32.7767, -96.7970], [38.6270, -90.1994]], destination: "St. Louis, MO" },
  { id: "CTN-4144", name: "Container Vessel M-Class", position: [51.5074, -0.1278], status: "normal", route: [[51.5074, -0.1278], [48.8566, 2.3522], [41.9028, 12.4964]], destination: "Rome, Italy" },
  { id: "ELX-1011", name: "Silicon Freight Express", position: [35.6762, 139.6503], status: "normal", route: [[35.6762, 139.6503], [37.5665, 126.9780], [31.2304, 121.4737]], destination: "Shanghai, China" },
  { id: "MCH-00X3", name: "Heavy Machinery Transport", position: [-33.8688, 151.2093], status: "normal", route: [[-33.8688, 151.2093], [-37.8136, 144.9631]], destination: "Melbourne, AUS" },
  { id: "CG-8821", name: "Global Consumer Goods", position: [1.3521, 103.8198], status: "normal", route: [[1.3521, 103.8198], [13.7563, 100.5018], [22.3193, 114.1694]], destination: "Hong Kong" },
  { id: "RAW-119", name: "Bulk Raw Materials", position: [-23.5505, -46.6333], status: "normal", route: [[-23.5505, -46.6333], [-34.6037, -58.3816]], destination: "Buenos Aires, AR" },
  { id: "AERO-01", name: "Aero Parts Logistics", position: [47.6062, -122.3321], status: "normal", route: [[47.6062, -122.3321], [45.5152, -122.6784], [37.7749, -122.4194]], destination: "San Francisco, CA" },
  { id: "FOOD-77", name: "Cold Chain Express", position: [52.3676, 4.9041], status: "normal", route: [[52.3676, 4.9041], [50.8503, 4.3517], [48.8566, 2.3522]], destination: "Paris, France" },
  { id: "MIN-302", name: "Mineral Transport V", position: [-26.2041, 28.0473], status: "normal", route: [[-26.2041, 28.0473], [-33.9249, 18.4241]], destination: "Cape Town, SA" },
  { id: "TECH-11X", name: "NextGen Electronics", position: [25.0330, 121.5654], status: "normal", route: [[25.0330, 121.5654], [35.6762, 139.6503]], destination: "Tokyo, Japan" },
  { id: "AGRI-9", name: "Agricultural Bulk", position: [-34.6037, -58.3816], status: "normal", route: [[-34.6037, -58.3816], [-23.5505, -46.6333], [40.7128, -74.0060]], destination: "New York, NY" },
  { id: "OIL-110", name: "PetroTanker Omega", position: [25.2048, 55.2708], status: "normal", route: [[25.2048, 55.2708], [19.0760, 72.8777]], destination: "Mumbai, India" },
  { id: "IND-X7", name: "Industrial Steel", position: [55.7558, 37.6173], status: "normal", route: [[55.7558, 37.6173], [52.5200, 13.4050]], destination: "Berlin, Germany" },
  { id: "LUM-22A", name: "Timber Transport", position: [49.2827, -123.1207], status: "normal", route: [[49.2827, -123.1207], [34.0522, -118.2437]], destination: "Los Angeles, CA" },
  { id: "CHM-50", name: "Chemical Freight", position: [39.9042, 116.4074], status: "normal", route: [[39.9042, 116.4074], [22.3193, 114.1694]], destination: "Hong Kong" },
  { id: "MED-009", name: "Vaccine Distribution", position: [1.2903, 103.8520], status: "normal", route: [[1.2903, 103.8520], [-6.2088, 106.8456]], destination: "Jakarta, Indonesia" },
  { id: "AUTO-5X", name: "Electric Vehicle Carrier", position: [48.1351, 11.5820], status: "normal", route: [[48.1351, 11.5820], [45.4642, 9.1900], [41.9028, 12.4964]], destination: "Rome, Italy" },
  { id: "TEX-991", name: "Global Garments", position: [23.8103, 90.4125], status: "normal", route: [[23.8103, 90.4125], [25.2048, 55.2708], [51.5074, -0.1278]], destination: "London, UK" }
];

export default function Dashboard() {
  const [shipments, setShipments] = useState<Shipment[]>(initialShipments);
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null);
  const [aiInsight, setAiInsight] = useState<{ explanation?: string, recommendation?: string, impact?: string, error?: string, details?: string } | null>(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [weatherData, setWeatherData] = useState<any>(null);

  // Simulation loop
  useEffect(() => {
    const interval = setInterval(() => {
      setShipments(current => current.map(shipment => {
        if (shipment.status === "delayed") return shipment;

        const pos = shipment.position;
        const newPos: [number, number] = [pos[0] + (Math.random() - 0.5) * 0.8, pos[1] + (Math.random() - 0.5) * 0.8];
        
        let newStatus = shipment.status;
        let newDisruption = shipment.disruption;

        if (shipment.status === "normal" && Math.random() < 0.08) {
          const disruptions = ["Storm detected", "Traffic spike", "Port congestion", "Customs delay"];
          newStatus = "delayed";
          newDisruption = disruptions[Math.floor(Math.random() * disruptions.length)];
        }

        return { ...shipment, position: newPos, status: newStatus, disruption: newDisruption };
      }));
    }, 4000); 

    return () => clearInterval(interval);
  }, []);

  // Update selectedShipment ref when it moves
  useEffect(() => {
    if (selectedShipment) {
      const updated = shipments.find(s => s.id === selectedShipment.id);
      if (updated && updated.position !== selectedShipment.position) {
        setSelectedShipment(updated);
      }
    }
  }, [shipments, selectedShipment]);

  useEffect(() => {
    if (selectedShipment) {
      fetch(`/api/weather?lat=${selectedShipment.position[0]}&lon=${selectedShipment.position[1]}`)
        .then(res => res.json())
        .then(data => setWeatherData(data))
        .catch(err => console.error("Weather err", err));
    }
  }, [selectedShipment?.id]); // Only refetch if different shipment is selected, not on move

  const handleOptimizeRoute = async () => {
    if (!selectedShipment || selectedShipment.status !== "delayed") return;
    
    setIsOptimizing(true);
    setAiInsight(null);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          shipment: selectedShipment,
          disruption: selectedShipment.disruption,
          weatherContext: weatherData ? `${weatherData.weather?.[0]?.description}, Temp: ${weatherData.main?.temp}°C` : "Unknown"
        })
      });

      const insight = await res.json();
      setAiInsight(insight);

      setShipments(current => current.map(s => {
        if (s.id === selectedShipment.id) {
          return {
            ...s,
            status: "warning",
            disruption: "Rerouted by AI",
            route: [s.position, [s.position[0] + 3, s.position[1] + 3], s.route[s.route.length - 1]]
          };
        }
        return s;
      }));

    } catch (err) {
      console.error(err);
    } finally {
      setIsOptimizing(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ duration: 0.5 }}
      className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 w-full min-h-[600px]"
    >
      {/* Left Column - Map */}
      <motion.div 
        className="col-span-1 lg:col-span-2 flex flex-col gap-4 h-[50vh] lg:h-full"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="flex-1 bg-card rounded-2xl shadow-sm border border-border overflow-hidden relative transition-all duration-300 hover:shadow-md">
          <MapComponent shipments={shipments} onShipmentSelect={setSelectedShipment} />
        </div>
      </motion.div>

      {/* Right Column - Insights & Actions */}
      <div className="col-span-1 flex flex-col gap-6 overflow-y-auto pb-6 custom-scrollbar pr-2">
        
        {/* Status Overview */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-3 gap-4"
        >
          <motion.div variants={itemVariants} className="bg-card p-4 rounded-2xl shadow-sm border border-border text-center hover:border-primary/50 transition-colors duration-300">
            <CheckCircle className="h-6 w-6 text-success mx-auto mb-2" />
            <div className="text-2xl font-bold">{shipments.filter(s => s.status === "normal").length}</div>
            <div className="text-xs text-card-foreground/70">On Time</div>
          </motion.div>
          <motion.div variants={itemVariants} className="bg-card p-4 rounded-2xl shadow-sm border border-border text-center hover:border-warning/50 transition-colors duration-300">
            <Clock className="h-6 w-6 text-warning mx-auto mb-2" />
            <div className="text-2xl font-bold">{shipments.filter(s => s.status === "warning").length}</div>
            <div className="text-xs text-card-foreground/70">Rerouted</div>
          </motion.div>
          <motion.div variants={itemVariants} className="bg-card p-4 rounded-2xl shadow-sm border border-border text-center hover:border-destructive/50 transition-colors duration-300">
            <AlertTriangle className="h-6 w-6 text-destructive mx-auto mb-2" />
            <div className="text-2xl font-bold">{shipments.filter(s => s.status === "delayed").length}</div>
            <div className="text-xs text-card-foreground/70">Delayed</div>
          </motion.div>
        </motion.div>

        {/* Selected Shipment Details */}
        <AnimatePresence mode="wait">
          {selectedShipment ? (
            <motion.div 
              key="selected-shipment"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="bg-card rounded-2xl shadow-sm border border-border p-5 flex flex-col gap-4 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                <Navigation className="w-32 h-32" />
              </div>
              
              <div className="relative z-10">
                <h3 className="text-xl font-bold tracking-tight">{selectedShipment.name}</h3>
                <p className="text-sm text-card-foreground/60 font-mono mt-1">ID: {selectedShipment.id}</p>
              </div>

              <div className="flex items-center gap-2 relative z-10">
                <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase transition-colors duration-300 ${
                  selectedShipment.status === 'delayed' ? 'bg-destructive/15 text-destructive border border-destructive/30' :
                  selectedShipment.status === 'warning' ? 'bg-warning/15 text-warning border border-warning/30' :
                  'bg-success/15 text-success border border-success/30'
                }`}>
                  {selectedShipment.status}
                </span>
                {selectedShipment.disruption && (
                  <span className="text-sm font-semibold text-destructive flex items-center gap-1.5 bg-destructive/10 px-3 py-1 rounded-full border border-destructive/20">
                    <AlertTriangle className="h-4 w-4" /> {selectedShipment.disruption}
                  </span>
                )}
              </div>

              {weatherData && weatherData.weather && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 text-sm bg-background/50 p-3.5 rounded-xl border border-border backdrop-blur-sm relative z-10"
                >
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <Wind className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold">{weatherData.weather[0].main}</div>
                    <div className="text-card-foreground/60 text-xs mt-0.5 capitalize">{weatherData.weather[0].description} • {weatherData.main?.temp}°C</div>
                  </div>
                </motion.div>
              )}

              {selectedShipment.status === "delayed" && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleOptimizeRoute}
                  disabled={isOptimizing}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 font-semibold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-70 disabled:shadow-none relative z-10 mt-2"
                >
                  {isOptimizing ? (
                    <span className="animate-pulse flex items-center gap-2">
                      <Zap className="h-5 w-5" /> Analyzing Options...
                    </span>
                  ) : (
                    <>
                      <Zap className="h-5 w-5" /> Optimize Route with AI
                    </>
                  )}
                </motion.button>
              )}

              {/* AI Explanations */}
              <AnimatePresence>
                {aiInsight && !aiInsight.error && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-2 flex flex-col gap-3 relative z-10"
                  >
                    <div className="bg-background/80 rounded-xl p-4 border border-border relative overflow-hidden group hover:border-primary/30 transition-colors">
                      <div className="absolute top-0 left-0 w-1 h-full bg-primary group-hover:w-1.5 transition-all" />
                      <h4 className="flex items-center gap-2 text-sm font-bold mb-2">
                        <Info className="h-4 w-4 text-primary" /> AI Risk Analysis
                      </h4>
                      <div className="max-h-48 overflow-y-auto custom-scrollbar pr-2">
                        <p className="text-sm text-card-foreground/80 leading-relaxed">
                          {aiInsight.explanation}
                        </p>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-primary/10 to-transparent rounded-xl p-4 border border-primary/20 relative overflow-hidden group">
                      <div className="absolute top-0 left-0 w-1 h-full bg-success group-hover:w-1.5 transition-all" />
                      <h4 className="flex items-center gap-2 text-sm font-bold mb-2 text-primary">
                        <CheckCircle className="h-4 w-4 text-success" /> Recommended Action
                      </h4>
                      <p className="text-sm font-medium mb-3">
                        {aiInsight.recommendation}
                      </p>
                      <div className="inline-flex items-center gap-2 text-xs font-semibold bg-background p-2 rounded-lg border border-border text-primary shadow-sm">
                        <Zap className="h-3.5 w-3.5" /> Expected Impact: {aiInsight.impact}
                      </div>
                    </div>
                  </motion.div>
                )}
                {aiInsight && aiInsight.error && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-2 bg-destructive/10 rounded-xl p-4 border border-destructive/20 relative z-10"
                  >
                    <h4 className="flex items-center gap-2 text-sm font-bold mb-2 text-destructive">
                      <AlertTriangle className="h-4 w-4" /> AI Engine Error
                    </h4>
                    <p className="text-sm font-medium text-destructive/80 mb-1">{aiInsight.error}</p>
                    {aiInsight.details && <p className="text-xs text-destructive/60 font-mono bg-background/50 p-2 rounded">{aiInsight.details}</p>}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div 
              key="empty-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-card rounded-2xl shadow-sm border border-border p-8 text-center flex flex-col items-center justify-center h-56"
            >
              <div className="p-4 bg-primary/5 rounded-full mb-4">
                <Search className="h-8 w-8 text-primary/60" />
              </div>
              <h3 className="font-semibold text-lg mb-1">No Shipment Selected</h3>
              <p className="text-card-foreground/50 text-sm max-w-[200px] leading-relaxed">Click any marker on the live map to analyze disruptions and route health.</p>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  );
}
