'use client';

import { useSearchParams } from 'next/navigation';
import { useState } from 'react';

type SubmissionState = 'idle' | 'sending' | 'success' | 'error';

export default function EnquiryForm() {
  const params = useSearchParams();
  const product = params.get('product') || '';
  const [state, setState] = useState<SubmissionState>('idle');
  const [error, setError] = useState('');

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || state === 'sending') return;

    setState('sending');
    setError('');

    const values = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) {
        setError(result?.error || 'We could not send your enquiry. Please try again or call us directly.');
        setState('error');
        return;
      }
      form.reset();
      setState('success');
    } catch {
      setError('We could not reach the server. Check your connection and try again, or call us directly.');
      setState('error');
    }
  }

  return (
    <form className="form-card" onSubmit={submit}>
      <h2 style={{ fontSize: '1.5rem' }}>Send an enquiry</h2>
      <p>Complete the fields below and our team will get back to you.</p>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Name *</label>
          <input id="name" name="name" required autoComplete="name" maxLength={100} />
        </div>
        <div className="field">
          <label htmlFor="company">Company name</label>
          <input id="company" name="company" autoComplete="organization" maxLength={120} />
        </div>
        <div className="field">
          <label htmlFor="phone">Phone number *</label>
          <input id="phone" name="phone" required type="tel" autoComplete="tel" minLength={7} maxLength={20} pattern="[+()0-9.\s-]{7,20}" title="Enter a valid phone number." />
        </div>
        <div className="field">
          <label htmlFor="email">Email address *</label>
          <input id="email" name="email" required type="email" autoComplete="email" maxLength={254} />
        </div>
        <div className="field">
          <label htmlFor="requirement">Product requirement *</label>
          <input id="requirement" name="requirement" required defaultValue={product} maxLength={160} placeholder="Plain PVC heat-shrink sleeves" />
        </div>
        <div className="field">
          <label htmlFor="quantity">Required quantity</label>
          <input id="quantity" name="quantity" maxLength={80} placeholder="Add an estimate if known" />
        </div>
        <div className="field field-full">
          <label htmlFor="message">Inquiry details *</label>
          <textarea id="message" name="message" required minLength={10} maxLength={3000} placeholder="Tell us about your application or packaging dimensions." />
        </div>
        <div className="field-full" aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
          <label htmlFor="website">Leave this field empty</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <div className="field field-full">
          <button className="btn" type="submit" disabled={state === 'sending'}>
            {state === 'sending' ? 'Sending…' : 'Send enquiry'}
          </button>
          {state === 'success' && <p role="status" style={{ color: '#17653a', fontWeight: 700, marginTop: 12 }}>Thank you. Your enquiry has been sent successfully. Our team will be in touch.</p>}
          {state === 'error' && <p role="alert" style={{ color: '#a12622', fontWeight: 700, marginTop: 12 }}>{error}</p>}
        </div>
      </div>
    </form>
  );
}
