import React, { useState, useEffect } from 'react';
import { Sparkles, RefreshCcw, ArrowRight } from 'lucide-react';
import { generateCrmInsights } from '../services/geminiService';
import { KPI, SalesData, AiInsightResponse } from '../types';

interface AiInsightWidgetProps {
  kpis: KPI[];
  salesData: SalesData[];
}

export const AiInsightWidget: React.FC<AiInsightWidgetProps> = ({ kpis, salesData }) => {
  const [insight, setInsight] = useState<AiInsightResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchInsight = async () => {
    setLoading(true);
    const result = await generateCrmInsights(kpis, salesData);
    setInsight(result);
    setLoading(false);
  };

  useEffect(() => {
    fetchInsight();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden h-full flex flex-col">
      {/* Abstract Shapes */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl -ml-24 -mb-24"></div>

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-xl backdrop-blur-md">
                <Sparkles className="w-5 h-5 text-indigo-300" />
            </div>
            <div>
                <h3 className="font-bold text-lg leading-tight">Scraft AI</h3>
                <p className="text-xs text-slate-400 font-medium">Daily Intelligence</p>
            </div>
          </div>
          <button 
            onClick={fetchInsight}
            disabled={loading}
            className={`p-2 rounded-lg hover:bg-white/10 transition-colors ${loading ? 'animate-spin' : ''}`}
          >
            <RefreshCcw className="w-4 h-4 text-slate-400" />
          </button>
        </div>

        <div className="flex-1">
            {loading ? (
                <div className="space-y-4 animate-pulse mt-4">
                    <div className="h-4 bg-white/10 rounded w-3/4"></div>
                    <div className="h-4 bg-white/10 rounded w-1/2"></div>
                    <div className="h-4 bg-white/10 rounded w-5/6"></div>
                </div>
            ) : insight ? (
                <div className="space-y-6">
                    <p className="text-sm text-slate-300 leading-relaxed font-light border-l-2 border-indigo-500 pl-4">
                        {insight.summary}
                    </p>
                    
                    <div className="space-y-3">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Suggested Actions</p>
                        {insight.actionItems.map((item, idx) => (
                            <div key={idx} className="group flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer border border-white/5 hover:border-white/10">
                                <span className="text-sm font-medium text-slate-200">{item}</span>
                                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors opacity-0 group-hover:opacity-100" />
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-40 text-center">
                    <p className="text-sm text-slate-400">Generate insights to optimize your sales strategy.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};