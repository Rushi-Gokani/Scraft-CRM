import React from 'react';
import { Lead } from '../types';
import { MoreHorizontal, ArrowUpRight } from 'lucide-react';

interface RecentLeadsProps {
  leads: Lead[];
}

export const RecentLeads: React.FC<RecentLeadsProps> = ({ leads }) => {
  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_2px_20px_-5px_rgba(0,0,0,0.05)] overflow-hidden flex flex-col">
      <div className="p-8 pb-4 flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-900 tracking-tight">Active Leads</h3>
          <p className="text-sm text-slate-500 font-medium mt-1">Recent opportunities requiring attention</p>
        </div>
        <button className="flex items-center gap-1 text-sm font-bold text-slate-900 hover:text-slate-600 transition-colors">
            View All <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
      <div className="overflow-x-auto p-4">
        <table className="w-full text-left border-collapse">
          <tbody className="divide-y divide-slate-50">
            {leads.map((lead) => (
              <tr key={lead.id} className="group hover:bg-slate-50 transition-all rounded-xl">
                <td className="px-4 py-5 first:pl-6 last:pr-6 rounded-l-xl">
                  <div className="flex items-center gap-4">
                    <img src={lead.avatar} alt={lead.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-sm grayscale group-hover:grayscale-0 transition-all" />
                    <div>
                        <div className="text-sm font-bold text-slate-900">{lead.name}</div>
                        <div className="text-xs font-medium text-slate-400">{lead.company}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-5">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-wide
                    ${lead.status === 'Won' ? 'bg-emerald-100 text-emerald-700' : 
                      lead.status === 'New' ? 'bg-blue-50 text-blue-700' :
                      lead.status === 'Qualified' ? 'bg-violet-50 text-violet-700' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                    {lead.status}
                  </span>
                </td>
                <td className="px-4 py-5">
                  <div className="text-sm font-bold text-slate-900">
                    ${lead.value.toLocaleString()}
                  </div>
                </td>
                <td className="px-4 py-5 text-right rounded-r-xl">
                  <div className="text-xs text-slate-400 font-medium mb-1">{lead.lastContact}</div>
                </td>
                <td className="px-2 py-5 text-right">
                    <button className="text-slate-300 hover:text-slate-600 p-2 rounded-lg hover:bg-white transition-all">
                        <MoreHorizontal className="w-5 h-5" />
                    </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};