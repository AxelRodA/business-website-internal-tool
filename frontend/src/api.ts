import type { Lead, LeadListResponse, LeadPayload, LeadStatus } from './types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    let message = 'Request failed. Please try again.';
    try {
      const body = await response.json();
      message = body.detail ?? message;
    } catch {
      // Keep default message when the API returns no JSON body.
    }
    throw new Error(typeof message === 'string' ? message : 'Please check the form fields.');
  }

  return response.json() as Promise<T>;
}

export function createLead(payload: LeadPayload): Promise<Lead> {
  return request<Lead>('/api/leads', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function getLeads(filters: { search?: string; status?: LeadStatus | 'all' }): Promise<LeadListResponse> {
  const params = new URLSearchParams();
  if (filters.search?.trim()) params.set('search', filters.search.trim());
  if (filters.status && filters.status !== 'all') params.set('status', filters.status);

  return request<LeadListResponse>(`/api/leads?${params.toString()}`);
}

export function updateLead(id: number, payload: { status?: LeadStatus; notes?: string }): Promise<Lead> {
  return request<Lead>(`/api/leads/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}
