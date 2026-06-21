"use client";

import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, Tooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon in Next.js
const customMarker = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Bengaluru mock violations
const mockViolations = [
  { id: 1, lat: 12.9352, lng: 77.6245, type: 'Helmet Non-Compliance', severity: 'high', vehicle: 'KA 01 AB 1234', area: 'Koramangala' },
  { id: 2, lat: 12.9784, lng: 77.6408, type: 'Triple Riding', severity: 'critical', vehicle: 'KA 03 XY 9876', area: 'Indiranagar' },
  { id: 3, lat: 12.9698, lng: 77.7500, type: 'Red Light Jumping', severity: 'critical', vehicle: 'KA 53 BC 5555', area: 'Whitefield' },
  { id: 4, lat: 12.9250, lng: 77.5938, type: 'Wrong Side Driving', severity: 'high', vehicle: 'KA 05 ZZ 0001', area: 'Jayanagar' },
  { id: 5, lat: 13.0285, lng: 77.5895, type: 'Illegal Parking', severity: 'medium', vehicle: 'KA 04 MM 4433', area: 'Hebbal' },
];

export default function CyberMap() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="h-full w-full bg-slate-900 animate-pulse flex items-center justify-center text-slate-500">Initializing Tracking Grid...</div>;

  return (
    <div className="h-full w-full relative z-0">
      <MapContainer 
        center={[12.9716, 77.5946]} // Bengaluru coordinates
        zoom={12} 
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        {/* Dark map tiles suitable for cyber aesthetic */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        
        {mockViolations.map((v) => (
          <React.Fragment key={v.id}>
            {/* Area Label */}
            <Circle 
              center={[v.lat, v.lng]} 
              pathOptions={{ fillColor: v.severity === 'critical' ? '#ef4444' : v.severity === 'high' ? '#f59e0b' : '#3b82f6', color: 'transparent', fillOpacity: 0.3 }} 
              radius={800} 
            >
              <Tooltip direction="center" permanent className="bg-transparent border-none shadow-none text-slate-300 font-bold text-xs uppercase tracking-widest drop-shadow-[0_0_5px_rgba(0,0,0,0.8)]">
                {v.area}
              </Tooltip>
            </Circle>
            
            <Marker position={[v.lat, v.lng]} icon={customMarker}>
              <Popup className="cyber-popup">
                <div className="bg-slate-900 text-white p-2 rounded-md border border-slate-700 min-w-[200px]">
                  <div className="font-bold text-neon mb-1 flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${v.severity === 'critical' ? 'bg-red-500 animate-pulse' : v.severity === 'high' ? 'bg-amber-500' : 'bg-blue-500'}`}></div>
                    {v.type}
                  </div>
                  <div className="text-sm text-slate-300">Vehicle: {v.vehicle}</div>
                  <div className="text-xs text-slate-500 mt-2">ID: #{v.id} • AI Confidence: 94%</div>
                </div>
              </Popup>
            </Marker>
          </React.Fragment>
        ))}
      </MapContainer>
    </div>
  );
}
