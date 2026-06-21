import React from 'react';
import { FileText, CheckCircle, XCircle, FileSignature } from 'lucide-react';

interface TicketDraftProps {
  violation: any;
  onApprove: () => void;
  onReject: () => void;
}

export default function TicketDraft({ violation, onApprove, onReject }: TicketDraftProps) {
  if (!violation) return null;

  const penaltyAmount = violation.violations[0]?.type === 'Helmet Non-Compliance' ? '₹1,000' : '₹2,500';

  return (
    <div className="glass-panel p-6 rounded-lg border border-blue-500/50 relative overflow-hidden mt-6">
      <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
        <FileSignature size={120} />
      </div>
      
      <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-4">
        <div className="p-2 bg-blue-500/20 rounded-md text-blue-400 border border-blue-500/30">
          <FileText size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide">Auto-Challan Draft Generated</h2>
          <p className="text-slate-400 text-xs uppercase tracking-widest mt-1">Pending Officer Approval</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 relative z-10">
        <div className="space-y-4">
          <div className="bg-slate-900/80 p-3 rounded border border-slate-700">
            <div className="text-xs text-slate-500 uppercase">Violation</div>
            <div className="text-lg font-bold text-red-400">{violation.violations[0]?.type}</div>
          </div>
          
          <div className="bg-slate-900/80 p-3 rounded border border-slate-700">
            <div className="text-xs text-slate-500 uppercase">Extracted Plate</div>
            <div className="text-lg font-mono text-white">UNKNOWN (Simulated)</div>
          </div>
          
          <div className="bg-slate-900/80 p-3 rounded border border-slate-700">
            <div className="text-xs text-slate-500 uppercase">AI Reasoning</div>
            <div className="text-sm text-slate-300 italic">"{violation.reasoning}"</div>
          </div>
        </div>

        <div className="flex flex-col justify-between">
          <div className="bg-slate-900/80 p-4 rounded border border-amber-500/30 flex-1 flex flex-col justify-center items-center text-center">
            <div className="text-xs text-amber-500 uppercase tracking-widest mb-2">Suggested Penalty</div>
            <div className="text-4xl font-bold text-white tracking-tighter">{penaltyAmount}</div>
            <div className="text-xs text-slate-400 mt-2">Under Motor Vehicles Act</div>
          </div>

          <div className="flex gap-3 mt-4">
            <button 
              onClick={onReject}
              className="flex-1 bg-red-900/30 hover:bg-red-900/60 text-red-400 border border-red-500/30 py-3 rounded flex items-center justify-center gap-2 transition-colors"
            >
              <XCircle size={18} /> Reject Draft
            </button>
            <button 
              onClick={onApprove}
              className="flex-1 bg-green-600 hover:bg-green-500 text-white border border-green-400 py-3 rounded flex items-center justify-center gap-2 transition-colors cyber-glow shadow-[0_0_15px_rgba(34,197,94,0.4)]"
            >
              <CheckCircle size={18} /> Approve Issue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
