"use client";

import { useState } from 'react';
import { UploadCloud, CheckCircle2, Bot, Scale, RefreshCw, FileImage } from 'lucide-react';

export default function UploadAnalysis() {
  const [uploaded, setUploaded] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);

  const handleUpload = () => {
    setUploaded(true);
    setAnalyzing(true);
    
    // Simulate AI analysis pipeline
    setTimeout(() => {
      setAnalyzing(false);
      setAnalysisComplete(true);
    }, 3000);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-background p-6 overflow-y-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white tracking-wide">Multi-Agent Analysis</h1>
        <p className="text-slate-400 text-sm mt-1">Upload evidence for AI Jury evaluation and consensus</p>
      </div>

      {!uploaded ? (
        <div 
          onClick={handleUpload}
          className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-panel-border rounded-lg glass-panel hover:bg-slate-800/50 hover:border-blue-500/50 transition-colors cursor-pointer"
        >
          <div className="p-6 rounded-full bg-slate-900 shadow-[0_0_20px_rgba(59,130,246,0.15)] mb-4">
            <UploadCloud size={48} className="text-neon" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Drag & Drop Evidence</h3>
          <p className="text-slate-400 text-sm max-w-sm text-center">
            Upload traffic surveillance images (JPG, PNG, WEBP) to initiate the multi-agent detection pipeline.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {/* Top Section: Uploaded Image & Preprocessing */}
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-1 glass-panel rounded-lg p-4 border border-panel-border">
              <div className="flex items-center gap-2 mb-3">
                <FileImage size={18} className="text-blue-400" />
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Source Image</h3>
              </div>
              <div className="aspect-video bg-slate-900 rounded-md flex items-center justify-center border border-slate-700 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/20 to-transparent"></div>
                <span className="text-slate-600 font-mono text-xs z-10">[MOCK IMAGE PREVIEW]</span>
              </div>
              <div className="mt-3 flex justify-between items-center text-xs">
                <span className="text-slate-400">cam_42_main_st.jpg</span>
                <span className="text-slate-500">2.4 MB</span>
              </div>
            </div>

            <div className="col-span-2 glass-panel rounded-lg p-4 border border-panel-border">
              <div className="flex items-center gap-2 mb-3">
                <RefreshCw size={18} className={`text-cyan-400 ${analyzing ? 'animate-spin' : ''}`} />
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Quality Enhancement Pipeline</h3>
              </div>
              <div className="grid grid-cols-3 gap-4 h-full">
                {[
                  { name: 'Deblurring', status: analyzing ? 'Processing...' : 'Optimized', icon: CheckCircle2 },
                  { name: 'Low-Light Enhance', status: analyzing ? 'Processing...' : 'Skipped (Lux Normal)', icon: CheckCircle2 },
                  { name: 'Noise Reduction', status: analyzing ? 'Processing...' : 'Applied (Medium)', icon: CheckCircle2 }
                ].map((step, i) => (
                  <div key={i} className="bg-slate-900/60 p-3 rounded-md border border-slate-700/50 flex flex-col justify-center">
                    <div className="text-xs text-slate-400 mb-1">{step.name}</div>
                    <div className={`text-sm font-medium ${analyzing ? 'text-amber-400' : 'text-green-400'} flex items-center gap-1`}>
                      {!analyzing && <step.icon size={14} />}
                      {step.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Middle Section: Multi-Agent Jury */}
          <div className="glass-panel rounded-lg p-4 border border-panel-border relative">
            <div className="flex items-center gap-2 mb-4">
              <Bot size={18} className="text-neon" />
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider">AI Jury Predictions</h3>
            </div>
            
            {analyzing ? (
              <div className="py-12 flex flex-col items-center justify-center">
                <div className="relative w-16 h-16 mb-4">
                  <div className="absolute inset-0 rounded-full border-t-2 border-neon animate-spin"></div>
                  <div className="absolute inset-2 rounded-full border-b-2 border-blue-500 animate-spin-slow"></div>
                </div>
                <div className="text-neon font-mono text-sm animate-pulse">Running Neural Networks...</div>
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-4">
                {[
                  { agent: 'Agent 1: YOLOv10', role: 'Object Det', vote: 'Helmet Violation', conf: '95%' },
                  { agent: 'Agent 2: Custom', role: 'Violation Class', vote: 'Helmet Violation', conf: '92%' },
                  { agent: 'Agent 3: LLaVA VLM', role: 'Reasoning', vote: 'Helmet Violation', conf: '89%' },
                  { agent: 'Agent 4: Self-Learning', role: 'Historical', vote: 'No Violation', conf: '55%' },
                ].map((agent, i) => (
                  <div key={i} className="bg-slate-900 p-3 rounded-md border border-slate-700 relative overflow-hidden">
                    {/* Background glow based on vote match */}
                    <div className={`absolute inset-0 opacity-10 ${agent.vote === 'Helmet Violation' ? 'bg-red-500' : 'bg-slate-500'}`}></div>
                    
                    <div className="text-xs text-slate-400 mb-1">{agent.role}</div>
                    <div className="text-sm font-bold text-white mb-2">{agent.agent}</div>
                    
                    <div className="flex justify-between items-end mt-4">
                      <div>
                        <div className="text-xs text-slate-500">Verdict</div>
                        <div className={`text-sm font-semibold ${agent.vote === 'Helmet Violation' ? 'text-red-400' : 'text-slate-300'}`}>
                          {agent.vote}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-slate-500">Conf</div>
                        <div className="text-sm font-mono text-cyan-400">{agent.conf}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bottom Section: Consensus Engine Output */}
          {analysisComplete && (
            <div className="glass-panel rounded-lg p-5 border border-red-500/30 bg-red-900/10 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-4 rounded-full bg-red-500/20 text-red-500 border border-red-500/30">
                  <Scale size={32} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-red-400">Jury Consensus Reached</h2>
                  <p className="text-slate-300 mt-1">Final Verdict: <span className="font-bold text-white">Helmet Non-Compliance</span></p>
                  <p className="text-xs text-slate-400 mt-1">3 out of 4 models agree. Evidence generated.</p>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-3xl font-bold text-neon font-mono mb-1 text-shadow-neon">94.0%</div>
                <div className="text-xs text-slate-400 uppercase tracking-widest">Weighted Confidence</div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
