import React, { useState } from 'react';
import { Source } from '../types';
import { 
  Plus, Webhook, Globe, Database, Copy, Check, Tag, MoreVertical, 
  AlertCircle, X, FileSpreadsheet, Hash, Zap, FileText, Share2, 
  Mail, Link2, Loader2, Activity, Clock
} from 'lucide-react';

const MOCK_SOURCES: Source[] = [
  {
    id: '1',
    name: 'Website Contact Form',
    type: 'Form',
    status: 'Active',
    label: 'Inbound',
    connectionDetail: 'https://api.scraft.com/wh/v1/form-submission',
    lastActivity: '2 mins ago'
  },
  {
    id: '2',
    name: 'Facebook Lead Ads',
    type: 'Facebook',
    status: 'Active',
    label: 'Marketing',
    connectionDetail: 'ID: 882930192',
    lastActivity: '1 hour ago'
  },
  {
    id: '3',
    name: 'Legacy Import API',
    type: 'API',
    status: 'Inactive',
    label: 'Migration',
    connectionDetail: 'API Key: sk_live_...',
    lastActivity: '2 weeks ago'
  }
];

interface IntegrationOption {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: React.ElementType;
  color: string;
  textColor: string;
}

const AVAILABLE_INTEGRATIONS: IntegrationOption[] = [
  { id: 'google-sheets', name: 'Google Sheets', category: 'Storage', description: 'Sync new leads directly to a spreadsheet row.', icon: FileSpreadsheet, color: 'bg-emerald-50', textColor: 'text-emerald-600' },
  { id: 'typeform', name: 'Typeform', category: 'Forms', description: 'Import survey responses as new opportunities.', icon: FileText, color: 'bg-slate-100', textColor: 'text-slate-800' },
  { id: 'facebook', name: 'Facebook Ads', category: 'Marketing', description: 'Connect Lead Forms from your campaigns.', icon: Share2, color: 'bg-blue-50', textColor: 'text-blue-600' },
  { id: 'slack', name: 'Slack', category: 'Communication', description: 'Get real-time notifications for high-value leads.', icon: Hash, color: 'bg-purple-50', textColor: 'text-purple-600' },
  { id: 'mailchimp', name: 'Mailchimp', category: 'Marketing', description: 'Add new leads to your email audiences automatically.', icon: Mail, color: 'bg-amber-50', textColor: 'text-amber-600' },
  { id: 'zapier', name: 'Zapier', category: 'Automation', description: 'Connect with 5000+ other apps via Zapier.', icon: Zap, color: 'bg-orange-50', textColor: 'text-orange-600' },
  { id: 'custom', name: 'Custom Webhook', category: 'Developer', description: 'Receive JSON data from any external source.', icon: Webhook, color: 'bg-pink-50', textColor: 'text-pink-600' },
];

export const SourcesView: React.FC = () => {
  const [sources, setSources] = useState<Source[]>(MOCK_SOURCES);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [connectingId, setConnectingId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleConnect = (integration: IntegrationOption) => {
    setConnectingId(integration.id);
    
    // Simulate API connection delay
    setTimeout(() => {
        const newSource: Source = {
            id: Date.now().toString(),
            name: integration.name,
            type: integration.name, // Using name as type for this demo
            status: 'Active',
            label: integration.category,
            connectionDetail: integration.id === 'custom' ? `https://api.scraft.com/wh/v1/${Date.now()}` : 'Connected via OAuth',
            lastActivity: 'Just now'
        };
        
        setSources([newSource, ...sources]);
        setConnectingId(null);
        setIsModalOpen(false);
    }, 1500);
  };

  const getIconForType = (type: string) => {
    if (type.includes('Sheet')) return <FileSpreadsheet className="w-5 h-5" />;
    if (type.includes('Facebook')) return <Share2 className="w-5 h-5" />;
    if (type.includes('Slack')) return <Hash className="w-5 h-5" />;
    if (type.includes('Mailchimp')) return <Mail className="w-5 h-5" />;
    if (type.includes('Zapier')) return <Zap className="w-5 h-5" />;
    if (type.includes('Typeform')) return <FileText className="w-5 h-5" />;
    if (type === 'API') return <Database className="w-5 h-5" />;
    if (type === 'Form') return <Globe className="w-5 h-5" />;
    return <Webhook className="w-5 h-5" />;
  };

  const getColorForType = (type: string) => {
    if (type.includes('Sheet')) return 'bg-emerald-50 text-emerald-600';
    if (type.includes('Facebook')) return 'bg-blue-50 text-blue-600';
    if (type.includes('Slack')) return 'bg-purple-50 text-purple-600';
    if (type.includes('Mailchimp')) return 'bg-amber-50 text-amber-600';
    if (type.includes('Zapier')) return 'bg-orange-50 text-orange-600';
    if (type.includes('Typeform')) return 'bg-slate-100 text-slate-800';
    if (type === 'API') return 'bg-amber-50 text-amber-600';
    if (type === 'Form') return 'bg-blue-50 text-blue-600';
    return 'bg-pink-50 text-pink-600';
  };

  const getRecencyStyles = (time: string) => {
    if (time === 'Just now' || time.includes('min') || time.includes('sec')) {
        return 'bg-emerald-50 border-emerald-100 text-emerald-700';
    }
    if (time.includes('hour')) {
        return 'bg-amber-50 border-amber-100 text-amber-700';
    }
    return 'bg-slate-50 border-slate-100 text-slate-500';
  };

  return (
    <div className="max-w-7xl mx-auto relative px-2">
      {/* Header */}
      <div className="flex justify-between items-end mb-10">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Sources</h2>
          <p className="text-slate-500 mt-2 font-medium">Manage inbound webhooks and connected applications</p>
        </div>
        <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-3 rounded-xl text-sm font-bold transition-all shadow-lg shadow-slate-200"
        >
          <Plus className="w-4 h-4" />
          Add Source
        </button>
      </div>

      {/* Source List */}
      <div className="grid grid-cols-1 gap-6">
        {sources.map((source) => {
           const recencyStyle = getRecencyStyles(source.lastActivity);
           const isRecent = source.lastActivity === 'Just now' || source.lastActivity.includes('min');

           return (
            <div key={source.id} className="bg-white rounded-3xl border border-slate-100 p-8 shadow-[0_2px_20px_-5px_rgba(0,0,0,0.05)] hover:shadow-lg transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-center gap-8">
                {/* Icon Section */}
                <div className="flex-shrink-0">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${getColorForType(source.type)}`}>
                    {getIconForType(source.type)}
                    </div>
                </div>

                {/* Main Info */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-4 mb-3">
                    <h3 className="text-lg font-bold text-slate-900">{source.name}</h3>
                    <span className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                        source.status === 'Active' ? 'bg-emerald-50 text-emerald-600' :
                        source.status === 'Inactive' ? 'bg-slate-50 text-slate-500' :
                        'bg-rose-50 text-rose-600'
                    }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                            source.status === 'Active' ? 'bg-emerald-500' :
                            source.status === 'Inactive' ? 'bg-slate-400' :
                            'bg-rose-500'
                        }`}></span>
                        {source.status}
                    </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm font-medium">
                        <span className="flex items-center gap-2 text-slate-500 bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-lg text-xs font-bold">
                            <Tag className="w-3.5 h-3.5 text-slate-400" />
                            {source.label}
                        </span>
                        
                        {/* Prominent Last Active Indicator */}
                        <div className={`flex items-center gap-2 px-2.5 py-1 rounded-lg text-xs font-bold border ${recencyStyle}`}>
                            {isRecent ? (
                                <Activity className="w-3.5 h-3.5 animate-pulse" />
                            ) : (
                                <Clock className="w-3.5 h-3.5 opacity-70" />
                            )}
                            {source.lastActivity}
                        </div>
                    </div>
                </div>

                {/* Connection Details */}
                <div className="flex-1 md:max-w-md w-full">
                    <div className="relative group">
                        <label className="block text-[10px] font-bold text-slate-400 mb-2 uppercase tracking-wider">
                            Connection Hook
                        </label>
                        <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 rounded-xl p-2 pl-4 group-hover:bg-white group-hover:border-slate-200 transition-colors">
                            {source.status === 'Active' ? <Link2 className="w-4 h-4 text-slate-400" /> : <AlertCircle className="w-4 h-4 text-rose-400" />}
                            <code className="flex-1 text-xs text-slate-600 font-mono truncate select-all">
                                {source.connectionDetail}
                            </code>
                            <button 
                                onClick={() => handleCopy(source.connectionDetail, source.id)}
                                className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-indigo-600 transition-all"
                                title="Copy"
                            >
                                {copiedId === source.id ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex-shrink-0 pl-4 border-l border-slate-50">
                    <button className="p-3 text-slate-300 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-colors">
                        <MoreVertical className="w-5 h-5" />
                    </button>
                </div>
                </div>
                
                {/* Error State */}
                {source.status === 'Error' && (
                    <div className="mt-6 flex items-start gap-3 text-sm text-rose-600 bg-rose-50 p-4 rounded-xl">
                        <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" />
                        <span className="font-medium">Connection failed. Last attempt received 403 Forbidden. Check your credentials.</span>
                    </div>
                )}
            </div>
           );
        })}

        {/* Empty State Helper */}
        {sources.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Database className="w-8 h-8 text-slate-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">No sources connected</h3>
                <p className="text-slate-500 max-w-md mx-auto mt-2 mb-8 font-medium">Connect your first lead source to start gathering data in your CRM.</p>
                <button 
                    onClick={() => setIsModalOpen(true)}
                    className="text-slate-900 font-bold hover:underline"
                >
                    Connect Source &rarr;
                </button>
            </div>
        )}
      </div>

      {/* Integration Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={() => setIsModalOpen(false)}></div>
            
            <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
                {/* Modal Header */}
                <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-white">
                    <div>
                        <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Add Integration</h3>
                        <p className="text-sm text-slate-500 font-medium mt-1">Choose an app to connect with Scraft</p>
                    </div>
                    <button 
                        onClick={() => setIsModalOpen(false)}
                        className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-full transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Modal Body - Scrollable */}
                <div className="overflow-y-auto p-8 bg-slate-50/50">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {AVAILABLE_INTEGRATIONS.map((app) => (
                            <div 
                                key={app.id}
                                className="group relative flex flex-col bg-white border border-slate-100 rounded-2xl p-6 hover:border-slate-300 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer duration-300"
                                onClick={() => handleConnect(app)}
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <div className={`p-4 rounded-xl ${app.color} ${app.textColor}`}>
                                        <app.icon className="w-6 h-6" />
                                    </div>
                                    {connectingId === app.id ? (
                                        <Loader2 className="w-5 h-5 text-slate-900 animate-spin" />
                                    ) : (
                                        <div className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Plus className="w-4 h-4 text-slate-400" />
                                        </div>
                                    )}
                                </div>
                                
                                <div className="mt-auto">
                                    <h4 className="font-bold text-slate-900 text-lg mb-1">{app.name}</h4>
                                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-3">{app.category}</p>
                                    <p className="text-sm text-slate-500 leading-relaxed line-clamp-2">{app.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Modal Footer */}
                <div className="p-6 bg-white border-t border-slate-50 text-center">
                    <button className="text-sm text-slate-500 font-medium hover:text-slate-900 transition-colors">
                        Can't find an app? <span className="underline decoration-slate-300 underline-offset-4">Request an integration</span>
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};