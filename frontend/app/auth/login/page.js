'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SiteHeader, SiteFooter } from '@/app/components/SiteChrome';

export default function LoginPage() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/v1/auth/login`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ identifier, password }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        window.location.href =
          data.user.role === 'admin'
            ? '/admin/dashboard'
            : data.user.role === 'teacher'
              ? '/teacher/dashboard'
              : '/student/dashboard';
      } else {
        const data = await response.json().catch(() => ({}));
        setError(data.detail || 'Login failed');
      }
    } catch (err) {
      setError('Unable to reach the server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-surface">
      <SiteHeader />

      <section className="px-6 pb-24 pt-16 sm:pt-24 lg:px-10">
        <div className="mx-auto max-w-[460px]">
          <p className="eyebrow text-center">Member access · Cohort ’26</p>
          <h1 className="mt-5 text-center font-display text-[46px] font-light leading-[1.03] text-on-surface sm:text-[56px]">
            Welcome <span className="gold-italic">back</span>.
          </h1>
          <p className="mt-4 text-center text-sm leading-relaxed text-on-surface-variant">
            Sign in to your portal for batch sessions, resources, and mentor calls.
          </p>

          <div className="panel mt-10 p-7 shadow-panel sm:p-9">
            {error && (
              <div className="mb-6 rounded-xl border border-error/40 bg-error-container/30 px-4 py-3 text-sm text-on-error-container">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <label className="block">
                <span className="field-label">Student ID or email</span>
                <input
                  type="text"
                  className="field"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="MT-2026-0001"
                  autoComplete="username"
                  required
                />
              </label>

              <label className="block">
                <span className="field-label">Password</span>
                <input
                  type="password"
                  className="field"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                />
              </label>

              <button type="submit" disabled={submitting} className="btn-ivory w-full disabled:opacity-60">
                {submitting ? 'Signing in…' : 'Enter Portal'}
                {!submitting && (
                  <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                )}
              </button>
            </form>

            <div className="hairline my-7" />

            <p className="text-center text-sm text-on-surface-variant">
              New here?{' '}
              <Link
                href="/auth/signup"
                className="text-secondary underline decoration-secondary/30 underline-offset-4 transition-colors hover:decoration-secondary"
              >
                Begin your application
              </Link>
            </p>
          </div>

          <div className="mt-8 grid gap-3 text-center sm:grid-cols-2">
            <Link
              href="/student/dashboard"
              className="rounded-2xl border border-outline-variant/60 px-4 py-3 font-mono text-[9px] uppercase tracking-[0.18em] text-on-surface-variant transition-colors hover:border-secondary/50 hover:text-secondary"
            >
              Student portal
            </Link>
            <Link
              href="/contact"
              className="rounded-2xl border border-outline-variant/60 px-4 py-3 font-mono text-[9px] uppercase tracking-[0.18em] text-on-surface-variant transition-colors hover:border-secondary/50 hover:text-secondary"
            >
              Need help?
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
