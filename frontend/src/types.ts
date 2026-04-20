export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'closed';

export type Lead = {
  id: number;
  name: string;
  email: string;
  company: string | null;
  phone: string | null;
  service: string;
  message: string;
  status: LeadStatus;
  notes: string;
  created_at: string;
  updated_at: string;
};

export type LeadPayload = {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  service: string;
  message: string;
};

export type LeadListResponse = {
  items: Lead[];
  total: number;
};
