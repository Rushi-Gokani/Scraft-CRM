
export interface Lead {
  id: string;
  name: string;
  company: string;
  status: 'New' | 'Contacted' | 'Qualified' | 'Proposal' | 'Won';
  value: number;
  avatar: string;
  lastContact: string;
}

export interface KPI {
  label: string;
  value: string;
  change: number; // percentage
  trend: 'up' | 'down' | 'neutral';
  iconName: string;
}

export interface SalesData {
  month: string;
  revenue: number;
  leads: number;
}

export interface AiInsightResponse {
  summary: string;
  actionItems: string[];
}

export interface Source {
  id: string;
  name: string;
  type: string; // Changed to string to support various app names
  status: 'Active' | 'Inactive' | 'Error';
  label: string;
  connectionDetail: string; // e.g. Webhook URL or Connection ID
  lastActivity: string;
}
