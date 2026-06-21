"use client";

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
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

const mockViolations = [
  { id: 1, lat: 28.6139, lng: 77.2090, type: 'Helmet Non-Compliance', severity: 'high', vehicle: 'DL 4C AB 1234' },
  { id: 2, lat: 28.6239, lng: 77.2190, type: 'Triple Riding', severity: 'critical', vehicle: 'DL 8S XY 9876' },
  { id: 3, lat: 28.6039, lng: 77.2290, type: 'Red Light Jumping', severity: 'critical', vehicle: 'HR 26 BC 5555' },
  { id: 4, lat: 28.6189, lng: 77.1990, type: 'Wrong Side Driving', severity: 'high', vehicle: 'UP 16 ZZ 0001' },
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
        center={[28.6139, 77.2090]} 
        zoom={13} 
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        {/* Dark map tiles suitable for cyber aesthetic */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        
        {mockViolations.map((v) => (
          <div key={v.id}>
            <Circle 
              center={[v.lat, v.lng]} 
              pathOptions={{ fillColor: v.severity === 'critical' ? '#ef4444' : '#f59e0b', color: 'transparent', fillOpacity: 0.4 }} 
              radius={250} 
            />
            <Marker position={[v.lat, v.lng]} icon={customMarker}>
              <Popup className="cyber-popup">
                <div className="bg-slate-900 text-white p-2 rounded-md border border-slate-700 min-w-[200px]">
                  <div className="font-bold text-neon mb-1 flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${v.severity === 'critical' ? 'bg-red-500 animate-pulse' : 'bg-amber-500'}`}></div>
                    {v.type}
                  </div>
                  <div className="text-sm text-slate-300">Vehicle: {v.vehicle}</div>
                  <div className="text-xs text-slate-500 mt-2">ID: #{v.id} • AI Confidence: 94%</div>
                </div>
              </Popup>
            </Marker>
          </div>
        ))}
      </MapContainer>
    </div>
  );
}
