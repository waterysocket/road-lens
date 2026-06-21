"use client";

import dynamic from 'next/dynamic';
import { ShieldAlert, Users, Car, AlertTriangle } from 'lucide-react';

// Dynamically import the map to prevent SSR issues with Leaflet
const CyberMap = dynamic(() => import('@/components/Map'), { ssr: false });

export default function Dashboard() {
  return (
    <div className="flex-1 flex flex-col h-full bg-background p-6 overflow-y-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-wide">Command Center</h1>
          <p className="text-slate-400 text-sm mt-1">Real-time Traffic Intelligence & AI Violation Detection</p>
        </div>
        <div className="flex gap-4">
          <div className="glass-panel px-4 py-2 rounded-md flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-sm font-medium text-slate-300">Live Feed Active</span>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Active Violations (24h)', value: '1,492', icon: ShieldAlert, color: 'text-red-500', bg: 'bg-red-500/10' },
          { label: 'Vehicles Scanned', value: '45.2k', icon: Car, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'AI Jury Confidence', value: '94.8%', icon: Users, color: 'text-neon', bg: 'bg-cyan-500/10' },
          { label: 'High Risk Zones', value: '12', icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-500/10' },
        ].map((stat, i) => (
          <div key={i} className="glass-panel p-4 rounded-lg flex items-center gap-4">
            <div className={`p-3 rounded-md ${stat.bg}`}>
              <stat.icon className={stat.color} size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Map Area */}
      <div className="flex-1 min-h-[400px] glass-panel rounded-lg overflow-hidden relative border border-panel-border">
        <div className="absolute top-4 left-4 z-10 glass-panel px-3 py-1.5 rounded bg-slate-900/80 border border-slate-700">
          <span className="text-xs font-semibold text-neon tracking-widest uppercase">Digital Twin Live Map</span>
        </div>
        <CyberMap />
      </div>
    </div>
  );
}
