"use client";

import { ShieldCheck, Download, MapPin, Calendar, FileText, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function EvidenceVerification() {
  return (
    <div className="flex-1 flex flex-col h-full bg-background p-6 overflow-y-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-wide">Evidence Verification</h1>
          <p className="text-slate-400 text-sm mt-1">Review AI-generated legal-grade evidence</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-md transition-colors text-sm font-medium cyber-glow">
          <Download size={16} />
          Download Court Report
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left Column: Image & OCR */}
        <div className="col-span-2 flex flex-col gap-6">
          <div className="glass-panel rounded-lg p-4 border border-panel-border relative">
            <div className="absolute top-6 left-6 z-10 glass-panel px-3 py-1.5 rounded bg-slate-900/80 border border-slate-700">
              <span className="text-xs font-semibold text-neon tracking-widest uppercase">Annotated View</span>
            </div>
            
            <div className="aspect-video bg-slate-900 rounded-md relative overflow-hidden border border-slate-700">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1470&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-luminosity"></div>
              
              {/* Mock Bounding Boxes */}
              <div className="absolute top-1/4 left-1/3 w-1/4 h-1/2 border-2 border-red-500 bg-red-500/10 rounded">
                <div className="absolute -top-6 left-0 bg-red-500 text-white text-xs px-2 py-0.5 rounded-sm font-mono">
                  No Helmet 96%
                </div>
              </div>

              <div className="absolute bottom-1/4 left-[40%] w-[15%] h-[10%] border-2 border-green-500 bg-green-500/10 rounded">
                <div className="absolute -top-6 left-0 bg-green-500 text-white text-xs px-2 py-0.5 rounded-sm font-mono">
                  Plate 99%
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="glass-panel rounded-lg p-5 border border-panel-border">
              <div className="flex items-center gap-2 mb-4">
                <FileText size={18} className="text-cyan-400" />
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider">LPR / OCR Extraction</h3>
              </div>
              <div className="bg-slate-900 border border-slate-700 rounded-md p-4 text-center mb-4">
                <span className="text-3xl font-mono font-bold text-white tracking-widest">MH 12 AB 3456</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Confidence Score</span>
                <span className="text-green-400 font-mono">99.2%</span>
              </div>
            </div>

            <div className="glass-panel rounded-lg p-5 border border-panel-border">
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck size={18} className="text-green-400" />
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Integrity Verification</h3>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-300">AI Manipulation Check</span>
                  <span className="text-green-400 flex items-center gap-1"><CheckCircle2 size={14} /> Passed</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-300">Metadata Tampering</span>
                  <span className="text-green-400 flex items-center gap-1"><CheckCircle2 size={14} /> Passed</span>
                </div>
                <div className="mt-2 pt-3 border-t border-slate-700 flex justify-between items-center">
                  <span className="text-slate-400 text-xs uppercase">Overall Integrity</span>
                  <span className="text-neon font-bold text-lg">98% Authentic</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Explainable AI & Metadata */}
        <div className="col-span-1 flex flex-col gap-6">
          <div className="glass-panel rounded-lg p-5 border border-panel-border flex-1">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider border-b border-slate-700 pb-3 mb-4">
              Violation Details
            </h3>
            
            <div className="space-y-4">
              <div>
                <div className="text-xs text-slate-500 mb-1">Violation Type</div>
                <div className="text-lg font-bold text-red-400 flex items-center gap-2">
                  <ShieldAlert size={20} /> Helmet Non-Compliance
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-slate-500 mb-1 flex items-center gap-1"><Calendar size={12} /> Timestamp</div>
                  <div className="text-sm font-medium text-slate-200">2026-06-21 14:32:10</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-1 flex items-center gap-1"><MapPin size={12} /> Location</div>
                  <div className="text-sm font-medium text-slate-200">Cam_42, Main St.</div>
                </div>
              </div>
            </div>

            <h3 className="text-sm font-semibold text-white uppercase tracking-wider border-b border-slate-700 pb-3 mt-8 mb-4">
              Explainable AI Reasoning (VLM)
            </h3>
            
            <div className="bg-slate-900/80 p-4 rounded-md border border-slate-700/50">
              <p className="text-sm text-slate-300 leading-relaxed font-mono">
                <span className="text-neon">{'> '}</span>
                Motorcycle detected (Confidence: 99.8%). 
                <br /><br />
                <span className="text-neon">{'> '}</span>
                Two riders identified. Driver head region analyzed. Protective helmet is absent.
                <br /><br />
                <span className="text-neon">{'> '}</span>
                Conclusion: Traffic regulation Section 129 violated. Helmet Non-Compliance confirmed.
              </p>
            </div>
            
            <div className="mt-6">
              <div className="text-xs text-slate-500 mb-1">AI Jury Final Confidence</div>
              <div className="w-full bg-slate-800 rounded-full h-2.5 border border-slate-700">
                <div className="bg-red-500 h-2.5 rounded-full cyber-glow" style={{ width: '96.2%' }}></div>
              </div>
              <div className="text-right text-xs text-red-400 mt-1 font-mono">96.2%</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
