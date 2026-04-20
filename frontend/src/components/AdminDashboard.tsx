import { ArrowLeft, RefreshCw, Save, Search, SlidersHorizontal } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { getLeads, updateLead } from '../api';
import { adminStats, statusLabels } from '../data';
import type { Lead, LeadStatus } from '../types';
import { Button } from './Button';
import { StatusBadge } from './StatusBadge';

const statusOptions: Array<LeadStatus | 'all'> = ['all', 'new', 'contacted', 'qualified', 'closed'];

export function AdminDashboard({ onBackToSite }: { onBackToSite: () => void }) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLeadId, setSelectedLeadId] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<LeadStatus | 'all'>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notesDraft, setNotesDraft] = useState('');
  const [statusDraft, setStatusDraft] = useState<LeadStatus>('new');

  const selectedLead = useMemo(
    () => leads.find((lead) => lead.id === selectedLeadId) ?? leads[0] ?? null,
    [leads, selectedLeadId],
  );

  const loadLeads = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await getLeads({ search, status });
      setLeads(response.items);
      setSelectedLeadId((current) => {
        if (response.items.length === 0) return null;
        if (current && response.items.some((lead) => lead.id === current)) return current;
        return response.items[0].id;
      });
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Unable to load leads.');
    } finally {
      setIsLoading(false);
    }
  }, [search, status]);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      void loadLeads();
    }, 250);

    return () => window.clearTimeout(timeout);
  }, [loadLeads]);

  useEffect(() => {
    if (!selectedLead) return;
    setNotesDraft(selectedLead.notes ?? '');
    setStatusDraft(selectedLead.status);
  }, [selectedLead]);

  async function handleSave() {
    if (!selectedLead) return;
    setIsSaving(true);
    setError(null);

    try {
      const updated = await updateLead(selectedLead.id, {
        status: statusDraft,
        notes: notesDraft,
      });
      setLeads((current) => current.map((lead) => (lead.id === updated.id ? updated : lead)));
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Unable to save lead.');
    } finally {
      setIsSaving(false);
    }
  }

  const statusCounts = useMemo(() => {
    return leads.reduce<Record<LeadStatus, number>>(
      (counts, lead) => {
        counts[lead.status] += 1;
        return counts;
      },
      { new: 0, contacted: 0, qualified: 0, closed: 0 },
    );
  }, [leads]);

  return (
    <div className="min-h-screen bg-[#f4f7f6] text-ink">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-5 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <button
              type="button"
              onClick={onBackToSite}
              className="mb-3 inline-flex items-center gap-2 text-sm font-bold text-steel hover:text-ink"
            >
              <ArrowLeft size={16} /> Public site
            </button>
            <h1 className="text-3xl font-black tracking-tight">Lead operations dashboard</h1>
            <p className="mt-1 text-steel">Review website requests, prioritize follow-ups, and keep internal notes current.</p>
          </div>
          <Button variant="secondary" onClick={() => void loadLeads()}>
            <RefreshCw className="mr-2" size={17} />
            Refresh
          </Button>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-6 px-5 py-8 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <section className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            {adminStats.map((stat) => (
              <div key={stat.label} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm font-semibold text-steel">{stat.label}</p>
                <p className="mt-2 text-3xl font-black">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 p-5">
              <div className="flex flex-col gap-3 sm:flex-row">
                <label className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search by name, company, email, service..."
                    className="min-h-11 w-full rounded-md border border-slate-300 bg-white py-2 pl-10 pr-3 text-sm outline-none focus:border-copper focus:ring-2 focus:ring-copper/20"
                  />
                </label>
                <label className="relative min-w-44">
                  <SlidersHorizontal
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    size={18}
                  />
                  <select
                    value={status}
                    onChange={(event) => setStatus(event.target.value as LeadStatus | 'all')}
                    className="min-h-11 w-full rounded-md border border-slate-300 bg-white py-2 pl-10 pr-3 text-sm font-semibold outline-none focus:border-copper focus:ring-2 focus:ring-copper/20"
                  >
                    {statusOptions.map((option) => (
                      <option key={option} value={option}>
                        {option === 'all' ? 'All statuses' : statusLabels[option]}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {(['new', 'contacted', 'qualified', 'closed'] as LeadStatus[]).map((item) => (
                  <span key={item} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-steel">
                    {statusLabels[item]}: {statusCounts[item]}
                  </span>
                ))}
              </div>
            </div>

            {isLoading ? (
              <StatePanel title="Loading leads" body="Fetching the latest requests from the API." />
            ) : error ? (
              <StatePanel title="Unable to load dashboard" body={error} tone="error" />
            ) : leads.length === 0 ? (
              <StatePanel
                title="No matching leads"
                body="Try a different search term or status filter, or submit a request from the contact form."
              />
            ) : (
              <div className="divide-y divide-slate-200">
                {leads.map((lead) => (
                  <button
                    key={lead.id}
                    type="button"
                    onClick={() => setSelectedLeadId(lead.id)}
                    className={`grid w-full gap-3 p-5 text-left transition hover:bg-field ${
                      selectedLead?.id === lead.id ? 'bg-field' : 'bg-white'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-bold">{lead.name}</p>
                        <p className="text-sm text-steel">{lead.company || 'Independent request'}</p>
                      </div>
                      <StatusBadge status={lead.status} />
                    </div>
                    <p className="line-clamp-2 text-sm leading-6 text-steel">{lead.message}</p>
                    <div className="flex flex-wrap gap-3 text-xs font-semibold text-slate-500">
                      <span>{lead.service}</span>
                      <span>{formatDate(lead.created_at)}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        <aside className="rounded-lg border border-slate-200 bg-white shadow-sm">
          {!selectedLead ? (
            <StatePanel
              title="Select a lead"
              body="Submitted website requests will appear here with contact details, status, and internal notes."
            />
          ) : (
            <div>
              <div className="border-b border-slate-200 p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold uppercase tracking-[0.16em] text-copper">Lead detail</p>
                    <h2 className="mt-2 text-3xl font-black">{selectedLead.name}</h2>
                    <p className="mt-1 text-steel">{selectedLead.company || 'No company provided'}</p>
                  </div>
                  <StatusBadge status={selectedLead.status} />
                </div>
              </div>

              <div className="grid gap-6 p-6">
                <dl className="grid gap-4 sm:grid-cols-2">
                  <Detail label="Email" value={selectedLead.email} />
                  <Detail label="Phone" value={selectedLead.phone || 'Not provided'} />
                  <Detail label="Service" value={selectedLead.service} />
                  <Detail label="Created" value={formatDate(selectedLead.created_at)} />
                </dl>

                <div>
                  <p className="text-sm font-bold text-ink">Request message</p>
                  <p className="mt-2 rounded-md bg-field p-4 leading-7 text-steel">{selectedLead.message}</p>
                </div>

                <label className="grid gap-2 text-sm font-bold text-ink">
                  Status
                  <select
                    value={statusDraft}
                    onChange={(event) => setStatusDraft(event.target.value as LeadStatus)}
                    className="min-h-11 rounded-md border border-slate-300 bg-white px-3 py-2 font-normal outline-none focus:border-copper focus:ring-2 focus:ring-copper/20"
                  >
                    {(['new', 'contacted', 'qualified', 'closed'] as LeadStatus[]).map((option) => (
                      <option key={option} value={option}>
                        {statusLabels[option]}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="grid gap-2 text-sm font-bold text-ink">
                  Internal notes
                  <textarea
                    rows={8}
                    value={notesDraft}
                    onChange={(event) => setNotesDraft(event.target.value)}
                    placeholder="Add call notes, qualification details, next steps, or owner handoff."
                    className="rounded-md border border-slate-300 bg-white px-3 py-2 font-normal leading-7 outline-none focus:border-copper focus:ring-2 focus:ring-copper/20"
                  />
                </label>

                {error && <p className="rounded-md bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p>}

                <Button type="button" onClick={() => void handleSave()} disabled={isSaving}>
                  <Save className="mr-2" size={17} />
                  {isSaving ? 'Saving...' : 'Save updates'}
                </Button>
              </div>
            </div>
          )}
        </aside>
      </main>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-field p-4">
      <dt className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{label}</dt>
      <dd className="mt-2 break-words font-semibold text-ink">{value}</dd>
    </div>
  );
}

function StatePanel({ title, body, tone = 'neutral' }: { title: string; body: string; tone?: 'neutral' | 'error' }) {
  return (
    <div className="grid min-h-64 place-items-center p-8 text-center">
      <div>
        <p className={`text-lg font-black ${tone === 'error' ? 'text-red-700' : 'text-ink'}`}>{title}</p>
        <p className="mt-2 max-w-md leading-7 text-steel">{body}</p>
      </div>
    </div>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(value));
}
