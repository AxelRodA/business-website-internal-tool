import { ArrowRight, CheckCircle2, ExternalLink, Gauge, PhoneCall } from 'lucide-react';
import { FormEvent, SetStateAction, useState } from 'react';

import { createLead } from '../api';
import { contactServices, processSteps, proofPoints, services } from '../data';
import type { LeadPayload } from '../types';
import { Button } from './Button';
import { PublicNav } from './PublicNav';
import { SectionHeader } from './SectionHeader';

const initialForm: LeadPayload = {
  name: '',
  email: '',
  company: '',
  phone: '',
  service: contactServices[0],
  message: '',
};

export function PublicSite({ onAdminClick }: { onAdminClick: () => void }) {
  const [form, setForm] = useState<LeadPayload>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formState, setFormState] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setFormState(null);

    try {
      await createLead(form);
      setForm(initialForm);
      setFormState({
        type: 'success',
        message: 'Request received. Our operations team will review it and follow up shortly.',
      });
    } catch (error) {
      setFormState({
        type: 'error',
        message: error instanceof Error ? error.message : 'Unable to submit the request.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-field text-ink">
      <PublicNav onAdminClick={onAdminClick} />

      <main>
        <section id="home" className="relative overflow-hidden bg-ink text-white">
          <div className="absolute inset-0 opacity-30">
            <div className="grid h-full grid-cols-6">
              {Array.from({ length: 24 }).map((_, index) => (
                <div key={index} className="border border-white/10" />
              ))}
            </div>
          </div>
          <div className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
            <div>
              <p className="mb-5 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-slate-200 ring-1 ring-white/15">
                Business systems for service teams that have outgrown spreadsheets
              </p>
              <h1 className="max-w-4xl text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl">
                Northstar Operations Group
              </h1>
              <p className="mt-6 max-w-2xl text-xl leading-9 text-slate-300">
                We build polished business websites, structured lead capture, and internal workflow tools for B2B
                service companies that need cleaner operations without enterprise complexity.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex min-h-12 items-center justify-center rounded-md bg-copper px-6 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-[#9e5c2b]"
                >
                  Start an operations review <ArrowRight className="ml-2" size={18} />
                </a>
                <button
                  type="button"
                  onClick={onAdminClick}
                  className="inline-flex min-h-12 items-center justify-center rounded-md bg-white/10 px-6 py-3 text-sm font-bold text-white ring-1 ring-white/20 transition hover:bg-white/15"
                >
                  View internal dashboard <ExternalLink className="ml-2" size={18} />
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-lg border border-white/10 bg-white/10 p-5 shadow-soft backdrop-blur">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-sm text-slate-300">Live workflow snapshot</p>
                    <p className="text-2xl font-bold">Service intake</p>
                  </div>
                  <Gauge className="text-copper" size={32} />
                </div>
                <div className="mt-5 space-y-4">
                  {[
                    ['New requests', '12', 'Need triage today'],
                    ['Follow-ups due', '7', 'Sales owner assigned'],
                    ['Qualified projects', '5', 'Proposal stage'],
                  ].map(([label, value, detail]) => (
                    <div key={label} className="rounded-md bg-white p-4 text-ink">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold">{label}</p>
                        <p className="text-2xl font-black text-pine">{value}</p>
                      </div>
                      <p className="mt-1 text-sm text-steel">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white py-6">
          <div className="mx-auto grid max-w-7xl gap-4 px-5 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
            {proofPoints.map((point) => (
              <div key={point} className="flex items-center gap-3 text-sm font-semibold text-steel">
                <CheckCircle2 className="shrink-0 text-pine" size={18} />
                {point}
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
          <SectionHeader
            eyebrow="Services"
            title="Practical technology for the work behind the work"
            description="Northstar helps small and mid-sized service firms make their web presence sharper and their daily operations easier to manage."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <article key={service.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <service.icon className="text-copper" size={30} />
                <h3 className="mt-5 text-xl font-bold">{service.title}</h3>
                <p className="mt-3 leading-7 text-steel">{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="bg-white py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <SectionHeader
              eyebrow="About"
              title="Built for teams that need clarity more than another platform"
              description="We combine business website delivery, internal tool development, and workflow consulting so the customer-facing experience and back-office process support each other."
            />
            <div className="grid gap-5">
              {processSteps.map((step, index) => (
                <div key={step.title} className="flex gap-5 rounded-lg border border-slate-200 bg-field p-6">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-ink text-sm font-black text-white">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{step.title}</h3>
                    <p className="mt-2 leading-7 text-steel">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
          <div className="grid overflow-hidden rounded-lg bg-ink shadow-soft lg:grid-cols-[0.9fr_1.1fr]">
            <div className="p-8 text-white sm:p-12">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-copper">Contact</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight">Tell us where the workflow breaks.</h2>
              <p className="mt-5 text-lg leading-8 text-slate-300">
                Send a short request and the internal dashboard will track it as a lead. This demonstrates the full
                public-to-admin workflow in one portfolio project.
              </p>
              <div className="mt-8 flex items-center gap-4 rounded-md bg-white/10 p-4">
                <PhoneCall className="text-copper" size={24} />
                <div>
                  <p className="text-sm text-slate-300">Typical response window</p>
                  <p className="font-bold">Same business day for qualified B2B requests</p>
                </div>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="grid gap-5 bg-white p-8 sm:p-12">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" name="name" value={form.name} onChange={setForm} required />
                <Field label="Email" name="email" value={form.email} onChange={setForm} required type="email" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Company" name="company" value={form.company ?? ''} onChange={setForm} />
                <Field label="Phone" name="phone" value={form.phone ?? ''} onChange={setForm} />
              </div>
              <label className="grid gap-2 text-sm font-bold text-ink">
                Service interest
                <select
                  value={form.service}
                  onChange={(event) => setForm((current) => ({ ...current, service: event.target.value }))}
                  className="min-h-11 rounded-md border border-slate-300 bg-white px-3 py-2 font-normal text-ink outline-none focus:border-copper focus:ring-2 focus:ring-copper/20"
                >
                  {contactServices.map((service) => (
                    <option key={service}>{service}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-sm font-bold text-ink">
                Project or request details
                <textarea
                  required
                  minLength={10}
                  rows={5}
                  value={form.message}
                  onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                  className="rounded-md border border-slate-300 bg-white px-3 py-2 font-normal text-ink outline-none focus:border-copper focus:ring-2 focus:ring-copper/20"
                />
              </label>
              {formState && (
                <p
                  className={`rounded-md p-3 text-sm font-semibold ${
                    formState.type === 'success' ? 'bg-pine/10 text-pine' : 'bg-red-50 text-red-700'
                  }`}
                >
                  {formState.message}
                </p>
              )}
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending request...' : 'Submit request'}
              </Button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  type = 'text',
  required = false,
}: {
  label: string;
  name: keyof LeadPayload;
  value: string;
  onChange: (value: SetStateAction<LeadPayload>) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-2 text-sm font-bold text-ink">
      {label}
      <input
        required={required}
        minLength={required ? 2 : undefined}
        type={type}
        value={value}
        onChange={(event) => onChange((current) => ({ ...current, [name]: event.target.value }))}
        className="min-h-11 rounded-md border border-slate-300 bg-white px-3 py-2 font-normal text-ink outline-none focus:border-copper focus:ring-2 focus:ring-copper/20"
      />
    </label>
  );
}
