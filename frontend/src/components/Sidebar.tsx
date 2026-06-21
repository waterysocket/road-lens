"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home,
  LayoutDashboard, 
  UploadCloud, 
  ShieldAlert, 
  CheckSquare, 
  BarChart3,
  Settings
} from 'lucide-react';

const navItems = [
  { name: 'System Overview', href: '/', icon: Home },
  { name: 'Command Center', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Upload & Analysis', href: '/upload', icon: UploadCloud },
  { name: 'Evidence Verification', href: '/evidence', icon: ShieldAlert },
  { name: 'Officer Review', href: '/review', icon: CheckSquare },
  { name: 'Analytics & Insights', href: '/analytics', icon: BarChart3 },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-screen border-r border-panel-border bg-panel flex flex-col glass-panel flex-shrink-0">
      <div className="h-16 flex items-center px-6 border-b border-panel-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-blue-600 flex items-center justify-center cyber-glow">
            <span className="font-bold text-white tracking-tighter">RL</span>
          </div>
          <span className="font-bold text-lg tracking-wider text-white">Road<span className="text-neon">Lens</span></span>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto py-6 px-3">
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-3">
          AI Modules
        </div>
        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            const Icon = item.icon;
            
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-200 ${
                  isActive 
                    ? 'bg-blue-900/40 text-neon border border-blue-500/30 shadow-[inset_0_0_10px_rgba(0,240,255,0.1)]' 
                    : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
                }`}
              >
                <Icon size={18} className={isActive ? 'text-neon' : 'text-slate-400'} />
                <span className="font-medium text-sm">{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-panel-border">
        <div className="flex items-center gap-3 px-3 py-2 text-sm text-slate-400 hover:text-white cursor-pointer rounded-md hover:bg-slate-800/50 transition-colors">
          <Settings size={18} />
          <span>System Settings</span>
        </div>
        <div className="mt-4 px-3 py-2 bg-slate-900/60 rounded-md border border-slate-700/50">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs text-slate-400">System Status</span>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
          </div>
          <div className="text-xs font-medium text-green-400">All Agents Online</div>
        </div>
      </div>
    </aside>
  );
}
