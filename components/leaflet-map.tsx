"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import { MapLocation, location } from "@/data/location";

interface LeafletMapProps {
  locations: MapLocation[];
  activeLocation: MapLocation | null;
  onSelectLocation: (loc: MapLocation) => void;
}

export default function LeafletMap({ locations, activeLocation, onSelectLocation }: LeafletMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    // Standard center coordinates around Desa Pujon Kidul
    const defaultCenter: [number, number] = [location.latitude, location.longitude];
    
    // Initialize the Leaflet Map
    const map = L.map(mapContainerRef.current, {
      center: defaultCenter,
      zoom: 15,
      zoomControl: true,
    });

    // Dark-themed tiles to align with premium startup look
    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: "abcd",
      maxZoom: 20,
    }).addTo(map);

    mapRef.current = map;

    // Define icons for different location types using modern divIcons styled with tailwind
    const createCustomIcon = (type: string) => {
      let bgStyle = "bg-gold text-slate-950 border-cream";
      let initials = "L";

      if (type === "Posko") {
        bgStyle = "bg-primary-navy text-gold border-gold";
        initials = "P";
      } else if (type === "Balai Desa") {
        bgStyle = "bg-dark-green text-cream border-cream";
        initials = "B";
      }

      return L.divIcon({
        className: "custom-leaflet-icon",
        html: `<div class="w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-heading font-extrabold shadow-lg shadow-black/50 transition-all duration-300 hover:scale-125 ${bgStyle}">
                ${initials}
               </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });
    };

    // Add markers
    locations.forEach((loc) => {
      const marker = L.marker(loc.coordinates, {
        icon: createCustomIcon(loc.type),
      })
        .addTo(map)
        .on("click", () => {
          onSelectLocation(loc);
        });

      // Simple Leaflet popup
      marker.bindPopup(`
        <div class="p-1 font-sans">
          <strong class="text-white block text-sm font-semibold">${loc.name}</strong>
          <span class="text-[10px] uppercase font-bold text-gold tracking-wider">${loc.type}</span>
        </div>
      `);

      markersRef.current.push(marker);
    });

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      markersRef.current = [];
    };
  }, [locations, onSelectLocation]);

  // Handle flying to active location
  useEffect(() => {
    if (mapRef.current && activeLocation) {
      mapRef.current.flyTo(activeLocation.coordinates, 16, {
        animate: true,
        duration: 1.5,
      });

      // Find and open popup of the active location
      const idx = locations.findIndex((l) => l.id === activeLocation.id);
      if (idx !== -1 && markersRef.current[idx]) {
        markersRef.current[idx].openPopup();
      }
    }
  }, [activeLocation, locations]);

  return <div ref={mapContainerRef} className="w-full h-full rounded-[24px] overflow-hidden border border-white/10 shadow-inner" />;
}
