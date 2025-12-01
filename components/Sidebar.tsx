import React from 'react';
import { LayoutDashboard, Users, PieChart, Database, MessageSquare, Zap, Settings, ChevronDown, HelpCircle, Moon, ChevronUp, Command } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onNavigate }) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'leads', icon: Users, label: 'Leads' },
    { id: 'analytics', icon: PieChart, label: 'Analytics' },
    { id: 'sources', icon: Database, label: 'Sources' },
    { id: 'messages', icon: MessageSquare, label: 'Messages' },
    { id: 'automations', icon: Zap, label: 'Automations' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-white border-r border-slate-100 flex flex-col z-20 font-sans">
      {/* Brand / Workspace Switcher */}
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center shadow-lg shadow-slate-200">
            <Command className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl text-slate-900 tracking-tight">SCRAFT</span>
        </div>

        <button className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 border border-transparent hover:border-slate-200 rounded-xl transition-all group">
          <div className="flex flex-col items-start">
             <span className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-0.5">Workspace</span>
             <span className="text-sm font-bold text-slate-900">Chawla Architects</span>
          </div>
          <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-transform group-hover:rotate-180" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto no-scrollbar">
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-4 mb-2 mt-2">Menu</div>
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group relative ${
              activeTab === item.id
                ? 'text-white bg-slate-900 shadow-lg shadow-slate-200'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'} transition-colors`} />
            {item.label}
            {activeTab === item.id && (
                <div className="absolute right-3 w-1.5 h-1.5 bg-white rounded-full"></div>
            )}
          </button>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="p-6 border-t border-slate-50 space-y-4">
        {/* Onboarding Widget */}
        <div className="bg-slate-50 rounded-2xl p-4">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-bold text-slate-900">Setup Progress</span>
            <span className="text-xs font-medium text-slate-500">3/5</span>
          </div>
          <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden mb-2">
             <div className="h-full w-3/5 bg-slate-900 rounded-full"></div>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-500">Finish onboarding</span>
            <ChevronUp className="w-3 h-3 text-slate-400" />
          </div>
        </div>

        {/* Footer Icons */}
        <div className="flex items-center justify-between pt-2">
           <div className="flex gap-1">
             <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
               <HelpCircle className="w-5 h-5" />
             </button>
             <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
               <Moon className="w-5 h-5" />
             </button>
           </div>
           
           <div className="flex items-center gap-3 px-2 py-1 bg-white border border-slate-100 rounded-full shadow-sm">
              <div className="w-6 h-6 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full text-white text-[10px] flex items-center justify-center font-bold">
                AM
              </div>
              <span className="text-xs font-medium text-slate-700 pr-1">Alex M.</span>
           </div>
        </div>
      </div>
    </aside>
  );
};