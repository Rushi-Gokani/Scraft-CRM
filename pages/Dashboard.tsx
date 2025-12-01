import React, { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import { StatCard } from '../components/StatCard';
import { RevenueChart } from '../components/RevenueChart';
import { RecentLeads } from '../components/RecentLeads';
import { AiInsightWidget } from '../components/AiInsightWidget';
import { SourcesView } from '../components/SourcesView';
import { KPI, SalesData, Lead } from '../types';

// Mock Data
const MOCK_KPIS: KPI[] = [
  { label: 'Total Revenue', value: '$124,500', change: 12.5, trend: 'up', iconName: 'dollar' },
  { label: 'Active Leads', value: '45', change: -2.4, trend: 'down', iconName: 'users' },
  { label: 'Conversion Rate', value: '2.4%', change: 0.8, trend: 'up', iconName: 'activity' },
  { label: 'Deals Closed', value: '84', change: 5.1, trend: 'up', iconName: 'chart' },
];

const MOCK_SALES_DATA: SalesData[] = [
  { month: 'May', revenue: 65000, leads: 40 },
  { month: 'Jun', revenue: 59000, leads: 35 },
  { month: 'Jul', revenue: 80000, leads: 50 },
  { month: 'Aug', revenue: 81000, leads: 55 },
  { month: 'Sep', revenue: 95000, leads: 60 },
  { month: 'Oct', revenue: 124500, leads: 85 },
];

const MOCK_LEADS: Lead[] = [
  { id: '1', name: 'Sarah Connor', company: 'Cyberdyne Systems', status: 'New', value: 15000, avatar: 'https://picsum.photos/id/101/200/200', lastContact: '2h ago' },
  { id: '2', name: 'James Howlett', company: 'X-Corp', status: 'Qualified', value: 34000, avatar: 'https://picsum.photos/id/102/200/200', lastContact: '1d ago' },
  { id: '3', name: 'Diana Prince', company: 'Themyscira Inc', status: 'Won', value: 120000, avatar: 'https://picsum.photos/id/103/200/200', lastContact: '3d ago' },
  { id: '4', name: 'Tony Stark', company: 'Stark Industries', status: 'Proposal', value: 850000, avatar: 'https://picsum.photos/id/104/200/200', lastContact: '5h ago' },
];

export const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'sources':
        return <SourcesView />;
      case 'dashboard':
      default:
        return (
          <div className="max-w-[1600px] mx-auto space-y-8 px-2">
            
            {/* Greeting Section */}
            <div className="py-2">
                <h2 className="text-4xl font-bold text-slate-900 mb-3 tracking-tight">Good Morning, Alex! ☀️</h2>
                <p className="text-slate-500 max-w-2xl text-lg font-medium leading-relaxed">
                    Here's what's happening at <span className="text-slate-900 font-bold">Scraft</span> today. 
                    You have <span className="text-indigo-600 font-bold">4 new leads</span> waiting for review.
                </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {MOCK_KPIS.map((kpi, index) => (
                <StatCard key={index} kpi={kpi} />
              ))}
            </div>

            {/* Main Content Split: Chart + AI/Leads */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <RevenueChart data={MOCK_SALES_DATA} />
                <RecentLeads leads={MOCK_LEADS} />
              </div>
              <div className="lg:col-span-1">
                 {/* AI Widget placed here for better layout balance */}
                <AiInsightWidget kpis={MOCK_KPIS} salesData={MOCK_SALES_DATA} />
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] flex font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
      <Sidebar activeTab={activeTab} onNavigate={setActiveTab} />
      
      <div className="flex-1 ml-72 flex flex-col min-w-0">
        <Header title={activeTab} />
        
        <main className="flex-1 px-10 pb-12 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};
