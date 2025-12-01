import React from 'react';
import { KPI } from '../types';
import { DollarSign, Users, Activity, BarChart3, TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  kpi: KPI;
}

const getIcon = (name: string) => {
  switch (name) {
    case 'dollar': return <DollarSign className="w-5 h-5" />;
    case 'users': return <Users className="w-5 h-5" />;
    case 'activity': return <Activity className="w-5 h-5" />;
    case 'chart': return <BarChart3 className="w-5 h-5" />;
    default: return <Activity className="w-5 h-5" />;
  }
};

export const StatCard: React.FC<StatCardProps> = ({ kpi }) => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-[0_2px_20px_-5px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col justify-between h-[160px] hover:-translate-y-1 transition-transform duration-300">
      <div className="flex justify-between items-start">
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">{kpi.label}</h3>
        <div className="p-2 bg-slate-50 rounded-xl text-slate-900">
            {getIcon(kpi.iconName)}
        </div>
      </div>
      
      <div className="mt-auto">
        <div className="flex items-end gap-3">
            <div className="text-4xl font-bold text-slate-900 tracking-tighter">{kpi.value}</div>
            
            <div className={`flex items-center mb-1.5 px-2 py-0.5 rounded-full text-xs font-bold ${
              kpi.trend === 'up' ? 'bg-emerald-50 text-emerald-600' :
              kpi.trend === 'down' ? 'bg-rose-50 text-rose-600' :
              'bg-slate-50 text-slate-500'
            }`}>
              {kpi.trend === 'up' && <TrendingUp className="w-3 h-3 mr-1" />}
              {kpi.trend === 'down' && <TrendingDown className="w-3 h-3 mr-1" />}
              {kpi.change > 0 && '+'}
              {kpi.change}% 
            </div>
        </div>
        <div className="text-xs text-slate-400 font-medium mt-1">
            vs last month
        </div>
      </div>
    </div>
  );
};