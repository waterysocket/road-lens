"use client";

import { 
  Scale, BrainCircuit, Flame, Clock, ShieldCheck, AlertTriangle, 
  Map, Activity, Search, Server, FileText, Cpu
} from 'lucide-react';

const features = [
  {
    icon: Scale, title: "AI Jury System (Consensus)",
    desc: "Multiple independent models (YOLO, Custom, Vision LLM) analyze evidence. A Consensus Engine votes to prevent single-model false positives, ensuring legal-grade accuracy."
  },
  {
    icon: BrainCircuit, title: "Continuous Learning Loop",
    desc: "Human-in-the-loop validation feeds a retraining pipeline. The system continuously adapts to local traffic behavior—evolving from general AI to road-specific AI."
  },
  {
    icon: Flame, title: "Evidence Confidence Heatmap",
    desc: "Provides visual explainability by highlighting the exact regions (driver face, missing seatbelt) that triggered the violation, rather than just raw bounding boxes."
  },
  {
    icon: Clock, title: "Violation Timeline Reconstruction",
    desc: "Tracks vehicles across multiple city cameras to generate a complete 'Violation Journey Report' instead of isolated, single-camera detections."
  },
  {
    icon: ShieldCheck, title: "Image Authenticity Verification",
    desc: "An evidence integrity module detects edited images, AI-generated tampering, or metadata manipulation, yielding a court-ready Integrity Score before processing."
  },
  {
    icon: AlertTriangle, title: "Violation Risk Scoring",
    desc: "Calculates an intelligent Risk Score = Severity × Context × Recurrence. Prioritizes dangerous multi-offenders over minor isolated infractions."
  },
  {
    icon: Activity, title: "Predictive Hotspots",
    desc: "Analyzes location, time, weather, and traffic density to forecast future violation zones, enabling proactive police deployment rather than just reactive ticketing."
  },
  {
    icon: Map, title: "Traffic Digital Twin",
    desc: "A live, interactive city map. Every violation updates heat zones in real-time, giving commanders a holistic view of the city's traffic enforcement health."
  },
  {
    icon: Search, title: "Specialized Enhancement AI",
    desc: "A Smart Router classifies image degradation (rain, fog, low-light) and dynamically applies specialized restoration models prior to violation analysis."
  },
  {
    icon: FileText, title: "Violation Explanation Engine",
    desc: "A Vision LLM translates bounding boxes into human-readable legal narratives (e.g., 'Driver head region analyzed. Helmet absent.'), satisfying judicial requirements."
  },
  {
    icon: FileText, title: "Auto-Challan Draft Generation",
    desc: "Automatically extracts OCR plate data, cross-references owner details, and drafts the penalty notice with attached evidence—ready for a single-click officer approval."
  },
  {
    icon: Server, title: "Edge + Cloud Hybrid Architecture",
    desc: "Heavy detection and OCR run on Edge cameras for zero-latency processing, while deep analytics, retraining, and reporting securely run on the Cloud."
  }
];

export default function SystemOverview() {
  return (
    <div className="flex-1 h-full bg-background overflow-y-auto">
      {/* Hero Section */}
      <div className="relative border-b border-panel-border bg-slate-900/50 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-luminosity"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background"></div>
        
        <div className="relative z-10 px-8 py-16 max-w-5xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-semibold tracking-widest uppercase mb-6">
            <Cpu size={14} /> Next-Gen Traffic Intelligence
          </div>
          <h1 className="text-5xl font-extrabold text-white tracking-tight mb-4 text-shadow-neon">
            Road<span className="text-neon">Lens</span> Trident AI
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl leading-relaxed">
            The world's first Self-Learning Multi-Agent Traffic Violation Intelligence Platform. 
            We do not just detect violations—we act as an <span className="text-white font-bold">AI Jury</span> to generate undeniable, court-ready evidence.
          </p>
        </div>
      </div>

      {/* 12 Core Features Grid */}
      <div className="p-8">
        <div className="flex items-center gap-3 mb-8">
          <h2 className="text-2xl font-bold text-white tracking-wider">System Capabilities</h2>
          <div className="h-px bg-panel-border flex-1 ml-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
          {features.map((feat, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-xl border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,240,255,0.1)] group">
              <div className="w-12 h-12 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center mb-5 group-hover:bg-cyan-950/30 group-hover:border-cyan-500/30 transition-colors">
                <feat.icon className="text-slate-400 group-hover:text-neon transition-colors" size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-3 group-hover:text-cyan-50 transition-colors">
                {idx + 1}. {feat.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
