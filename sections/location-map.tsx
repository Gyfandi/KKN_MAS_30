"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { MapPin, Navigation, Sparkles, Home, Building2, Eye } from "lucide-react";
import { mapLocations, MapLocation, location } from "@/data/location";

// Dynamically import Leaflet Map to avoid SSR errors
const LeafletMap = dynamic(() => import("../components/leaflet-map"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[450px] bg-slate-900/50 backdrop-blur-md rounded-[24px] flex flex-col items-center justify-center text-slate-400 gap-3 border border-white/5 animate-pulse">
      <MapPin className="w-8 h-8 text-gold animate-bounce" />
      <span className="text-sm font-medium tracking-wide">Menginisialisasi Peta Interaktif...</span>
    </div>
  ),
});

export default function LocationMap() {
  const [activeLocation, setActiveLocation] = useState<MapLocation | null>(null);

  const getIcon = (type: string) => {
    switch (type) {
      case "Posko":
        return <Home className="w-5 h-5 text-gold" />;
      case "Balai Desa":
        return <Building2 className="w-5 h-5 text-cream" />;
      default:
        return <MapPin className="w-5 h-5 text-green" />;
    }
  };

  return (
    <section
      id="location"
      className="py-24 sm:py-32 bg-gradient-to-b from-primary-navy/20 to-bg-dark relative overflow-hidden"
    >
      {/* Background blur */}
      <div className="absolute top-1/3 right-1/10 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <div className="flex items-center gap-2 text-gold text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-4 h-4" />
            Pemetaan Wilayah
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
            Lokasi Posko & Program
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
            Peta interaktif sebaran lokasi pusat koordinasi KKN MAS Kelompok 30 dan implementasi program kerja unggulan di {location.village}.
          </p>
        </div>

        {/* Map Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* Location Sidebar List */}
          <div className="flex flex-col gap-4 lg:col-span-1 justify-between">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-wider text-cream/70 font-semibold block mb-2 px-1">
                Pilih Titik Lokasi:
              </span>
              {mapLocations.map((loc) => {
                const isActive = activeLocation?.id === loc.id;
                return (
                  <button
                    key={loc.id}
                    onClick={() => setActiveLocation(loc)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-start gap-4 cursor-pointer hover:shadow-md ${
                      isActive
                        ? "glassmorphism border-gold bg-gold/5 shadow-[0_0_20px_rgba(217,156,22,0.08)]"
                        : "bg-white/5 border-white/5 hover:border-white/20"
                    }`}
                  >
                    <div className={`p-3 rounded-xl shrink-0 ${
                      isActive ? "bg-gold/20" : "bg-white/5"
                    }`}>
                      {getIcon(loc.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] uppercase font-bold text-gold tracking-widest block mb-1">
                        {loc.type}
                      </span>
                      <h4 className="font-heading font-bold text-base text-white truncate">
                        {loc.name}
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed font-light mt-1.5 line-clamp-2">
                        {loc.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quick Action Navigation */}
            {activeLocation && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glassmorphism p-5 rounded-2xl border border-gold/20 bg-gold/5 mt-6 lg:mt-0"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-gold uppercase tracking-widest">Detail Terpilih</span>
                  <Navigation className="w-4 h-4 text-gold animate-bounce" />
                </div>
                <h5 className="font-heading font-bold text-sm text-white">{activeLocation.name}</h5>
                <p className="text-xs text-slate-300 font-light mt-1 leading-relaxed">
                  {activeLocation.description}
                </p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${activeLocation.coordinates[0]},${activeLocation.coordinates[1]}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-gold hover:text-white transition-colors duration-300"
                >
                  <Eye className="w-3.5 h-3.5" /> Buka di Google Maps
                </a>
              </motion.div>
            )}
          </div>

          {/* Interactive Map Component Container */}
          <div className="lg:col-span-2 min-h-[450px] relative">
            <LeafletMap
              locations={mapLocations}
              activeLocation={activeLocation}
              onSelectLocation={setActiveLocation}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
