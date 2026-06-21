"use client";

import { useState } from 'react';
import { Check, X, Edit3, MessageSquare, History, BrainCircuit, Activity } from 'lucide-react';

export default function OfficerReview() {
  const [status, setStatus] = useState<'pending' | 'accepted' | 'rejected' | 'modified'>('pending');

  return (
    <div className="flex-1 flex flex-col h-full bg-background p-6 overflow-y-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-wide">Officer Review Panel</h1>
          <p className="text-slate-400 text-sm mt-1">Human-in-the-loop feedback for the Self-Learning Engine</p>
        </div>
        <div className="glass-panel px-4 py-2 rounded-md flex items-center gap-2 border border-blue-500/30">
          <BrainCircuit size={18} className="text-neon" />
          <span className="text-sm font-medium text-slate-300">Model Retraining queued in 4 days</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left Column: Review Queue Item */}
        <div className="col-span-2 glass-panel rounded-lg p-5 border border-panel-border">
          <div className="flex justify-between items-start mb-4 border-b border-slate-700 pb-4">
            <div>
              <div className="text-xs text-slate-400 font-mono mb-1">Violation ID: #V-89422-A</div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                Triple Riding
                <span className="bg-red-500/20 text-red-400 border border-red-500/30 text-xs px-2 py-0.5 rounded uppercase tracking-wider">Critical</span>
              </h2>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-400 mb-1">AI Confidence</div>
              <div className="text-xl font-mono text-cyan-400 font-bold">88.5%</div>
            </div>
          </div>

          <div className="aspect-video bg-slate-900 rounded-md relative overflow-hidden border border-slate-700 mb-6">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1470&auto=format&fit=crop')] bg-cover bg-center opacity-50 mix-blend-luminosity"></div>
            
            {/* Mock Bounding Box */}
            <div className="absolute top-1/3 left-1/4 w-1/3 h-1/3 border-2 border-amber-500 bg-amber-500/10 rounded">
              <div className="absolute -top-6 left-0 bg-amber-500 text-black text-xs px-2 py-0.5 rounded-sm font-bold">
                3 Persons Detected
              </div>
            </div>
          </div>

          <div className="bg-slate-900/50 p-4 rounded-md border border-slate-700 mb-6">
            <div className="text-xs text-slate-500 uppercase tracking-widest mb-2">Extracted Data</div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-slate-400 mb-1">License Plate</div>
                <div className="text-lg font-mono text-white">KA 01 XY 1234</div>
              </div>
              <div>
                <div className="text-sm text-slate-400 mb-1">Location</div>
                <div className="text-lg text-white">Junction 12, Ring Road</div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          {status === 'pending' ? (
            <div className="flex gap-4">
              <button onClick={() => setStatus('accepted')} className="flex-1 bg-green-600/20 hover:bg-green-600/40 text-green-400 border border-green-500/50 p-3 rounded-md flex justify-center items-center gap-2 transition-colors">
                <Check size={18} />
                <span className="font-semibold">Accept AI Decision</span>
              </button>
              <button onClick={() => setStatus('rejected')} className="flex-1 bg-red-600/20 hover:bg-red-600/40 text-red-400 border border-red-500/50 p-3 rounded-md flex justify-center items-center gap-2 transition-colors">
                <X size={18} />
                <span className="font-semibold">Reject (False Positive)</span>
              </button>
              <button onClick={() => setStatus('modified')} className="flex-1 bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 border border-blue-500/50 p-3 rounded-md flex justify-center items-center gap-2 transition-colors">
                <Edit3 size={18} />
                <span className="font-semibold">Modify Violation</span>
              </button>
            </div>
          ) : (
            <div className={`p-4 rounded-md border text-center ${
              status === 'accepted' ? 'bg-green-900/20 border-green-500/50 text-green-400' :
              status === 'rejected' ? 'bg-red-900/20 border-red-500/50 text-red-400' :
              'bg-blue-900/20 border-blue-500/50 text-blue-400'
            }`}>
              <div className="font-bold flex items-center justify-center gap-2">
                {status === 'accepted' && <Check size={20} />}
                {status === 'rejected' && <X size={20} />}
                {status === 'modified' && <Edit3 size={20} />}
                Decision {status.charAt(0).toUpperCase() + status.slice(1)}
              </div>
              <div className="text-sm mt-1 opacity-80">Feedback logged to the Continuous Learning Engine.</div>
              <button onClick={() => setStatus('pending')} className="mt-3 text-xs underline hover:text-white">Review next violation</button>
            </div>
          )}
        </div>

        {/* Right Column: Learning Engine Stats */}
        <div className="col-span-1 flex flex-col gap-6">
          <div className="glass-panel rounded-lg p-5 border border-panel-border">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider border-b border-slate-700 pb-3 mb-4 flex items-center gap-2">
              <Activity size={18} className="text-neon" /> Continuous Learning
            </h3>
            
            <div className="space-y-4">
              <div className="bg-slate-900 border border-slate-700 p-3 rounded-md">
                <div className="text-xs text-slate-400 uppercase">Officer Corrections This Week</div>
                <div className="text-2xl font-bold text-white mt-1">142</div>
                <div className="text-xs text-green-400 mt-1 flex items-center gap-1">
                  <span>↓ 12% False Positive rate</span>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-700 p-3 rounded-md">
                <div className="text-xs text-slate-400 uppercase">Custom Model Accuracy</div>
                <div className="text-2xl font-bold text-white mt-1">94.2%</div>
                <div className="text-xs text-green-400 mt-1 flex items-center gap-1">
                  <span>↑ 0.4% since last retrain</span>
                </div>
              </div>
            </div>

            <h3 className="text-sm font-semibold text-white uppercase tracking-wider border-b border-slate-700 pb-3 mt-8 mb-4 flex items-center gap-2">
              <History size={18} className="text-slate-400" /> Recent Corrections
            </h3>
            
            <div className="space-y-3">
              {[
                { id: '#V-89421', was: 'Helmet', now: 'False Positive', time: '10m ago' },
                { id: '#V-89415', was: 'Stop Line', now: 'Modified to Zebra', time: '1h ago' },
                { id: '#V-89392', was: 'Plate OCR: XY', now: 'Corrected to XX', time: '3h ago' },
              ].map((log, i) => (
                <div key={i} className="text-sm border-l-2 border-slate-700 pl-3 py-1">
                  <div className="text-slate-300 font-medium">{log.id}</div>
                  <div className="text-slate-500 text-xs mt-1">AI: {log.was} <span className="text-blue-400">→</span> {log.now}</div>
                  <div className="text-slate-600 text-xs mt-1">{log.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
