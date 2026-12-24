'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import { programs, site, whatsappLink } from '@/lib/site';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const times = ['Early morning', 'Morning', 'Afternoon', 'Evening', 'Late evening'];

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [interest, setInterest] = useState('');
  // When the form was opened; the API uses it to catch bots that post instantly.
  const openedAtRef = useRef(Date.now());

  // Preselect the interest when arriving from a "Enquire about…" button.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('interest');
    if (q) setInterest(q);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data: Record<string, string> = {};
    new FormData(form).forEach((v, k) => {
      data[k] = String(v);
    });
    data.elapsedMs = String(Date.now() - openedAtRef.current);
    setStatus('sending');
    setError('');
    setFieldErrors({});
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFieldErrors(json.fields || {});
        setError(json.error || 'Something went wrong. Please try again.');
        setStatus('error');
        return;
      }
      form.reset();
      setInterest('');
      setStatus('sent');
    } catch {
      setError('Network error. Please check your connection and try again.');
      setStatus('error');
    }
  }

  const wa = whatsappLink();

  if (status === 'sent') {
    return (
      <div className="card p-8 md:p-12" role="status">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-blood text-2xl text-white">✓</div>
        <h2 className="display mt-6 text-5xl">Message sent.</h2>
        <p className="mt-4 text-lg text-bone/70">
          Thanks for reaching out. {site.owner} will get back to you soon.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-blood">
              Chat on WhatsApp
            </a>
          )}
          <button type="button" onClick={() => setStatus('idle')} className="btn-ghost">
            Send another
          </button>
        </div>
      </div>
    );
  }

  const label = 'mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-bone/60';
  const err = (k: string) =>
    fieldErrors[k] ? (
      <p id={`${k}-error`} className="mt-2 text-sm text-red-400">
        {fieldErrors[k]}
      </p>
    ) : null;
  const aria = (k: string) =>
    fieldErrors[k] ? { 'aria-invalid': true as const, 'aria-describedby': `${k}-error` } : {};

  return (
    <form onSubmit={onSubmit} className="card space-y-6 p-6 md:p-10" noValidate>
      <div>
        <h2 className="display text-4xl md:text-5xl">Send us a message</h2>
        <p className="mt-2 text-bone/60">Tell us what you are looking for and we will get back to you.</p>
      </div>

      {/* Honeypot (hidden from people, catches bots) */}
      <div className="hidden" aria-hidden="true">
        <label>
          Company <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Name *
          </label>
          <input id="name" name="name" required autoComplete="name" className="field" placeholder="Your full name" {...aria('name')} />
          {err('name')}
        </div>
        <div>
          <label htmlFor="phone" className={label}>
            Mobile *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            required
            autoComplete="tel"
            className="field"
            placeholder="10-digit mobile number"
            {...aria('phone')}
          />
          {err('phone')}
        </div>
      </div>

      <div>
        <label htmlFor="email" className={label}>
          Email (optional)
        </label>
        <input id="email" name="email" type="email" autoComplete="email" className="field" placeholder="you@example.com" {...aria('email')} />
        {err('email')}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="interest" className={label}>
            Interested in *
          </label>
          <select
            id="interest"
            name="interest"
            required
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="field appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2212%22%20height%3D%228%22%3E%3Cpath%20d%3D%22M1%201l5%205%205-5%22%20stroke%3D%22%23E8323A%22%20stroke-width%3D%222%22%20fill%3D%22none%22/%3E%3C/svg%3E')] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10"
            {...aria('interest')}
          >
            <option value="" disabled>
              Choose one
            </option>
            <option value="membership">Gym membership (₹{site.monthlyFee.toLocaleString('en-IN')}/month)</option>
            <optgroup label="Personal training">
              {programs.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.title}
                </option>
              ))}
              <option value="pt">Not sure yet</option>
            </optgroup>
          </select>
          {err('interest')}
        </div>
        <div>
          <label htmlFor="preferredTime" className={label}>
            Best time to train
          </label>
          <select
            id="preferredTime"
            name="preferredTime"
            defaultValue=""
            className="field appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2212%22%20height%3D%228%22%3E%3Cpath%20d%3D%22M1%201l5%205%205-5%22%20stroke%3D%22%23E8323A%22%20stroke-width%3D%222%22%20fill%3D%22none%22/%3E%3C/svg%3E')] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10"
          >
            <option value="">No preference</option>
            {times.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className={label}>
          Your goal
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          maxLength={2000}
          className="field resize-y"
          placeholder="e.g. I want to gain 5 kg of muscle, I'm a beginner, I can train 4 days a week…"
        />
      </div>

      {status === 'error' && error && (
        <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300" role="alert">
          {error}
        </p>
      )}

      <button type="submit" disabled={status === 'sending'} className="btn-blood w-full disabled:cursor-wait disabled:opacity-60 sm:w-auto">
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
