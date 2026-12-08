'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SiteHeader, SiteFooter } from '@/app/components/SiteChrome';

const STEP_LABELS = ['Class', 'Profile', 'Academics', 'Review'];

const CLASS_OPTIONS = [
  { value: '9', label: 'Class 9', note: 'Foundations · early edge' },
  { value: '10', label: 'Class 10', note: 'Foundations · board + JEE' },
  { value: '11', label: 'Class 11', note: 'JEE Main & Advanced core' },
  { value: '12', label: 'Class 12', note: 'Full syllabus · exam year' },
];

const INITIAL_FORM = {
  full_name: '',
  class_level: '',
  email: '',
  phone: '',
  school_name: '',
  coaching_institute_name: '',
  password: '',
};

function Field({ label, hint, ...props }) {
  return (
    <label className="block">
      <span className="field-label">
        {label}
        {hint && <span className="ml-2 normal-case tracking-normal text-outline/70">({hint})</span>}
      </span>
      <input {...props} className="field" />
    </label>
  );
}

export default function SignupPage() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const update = (key) => (e) => {
    setFormData((prev) => ({ ...prev, [key]: e.target.value }));
    setError('');
  };

  const stepIsValid = () => {
    if (step === 0) return Boolean(formData.class_level);
    if (step === 1) {
      return (
        formData.full_name.trim().length > 0 &&
        /.+@.+\..+/.test(formData.email) &&
        formData.phone.trim().length >= 6
      );
    }
    if (step === 2) return formData.password.length >= 8;
    return true;
  };

  const goNext = () => {
    if (!stepIsValid()) {
      setError(
        step === 0
          ? 'Select a class to continue.'
          : step === 1
            ? 'Add your name, a valid email, and a phone number.'
            : 'Use a password of at least 8 characters.'
      );
      return;
    }
    setError('');
    setStep((s) => Math.min(s + 1, STEP_LABELS.length - 1));
  };

  const goBack = () => {
    setError('');
    setStep((s) => Math.max(s - 1, 0));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError('');

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/v1/auth/signup`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        const data = await response.json();
        setSuccess(data);
        setFormData(INITIAL_FORM);
      } else {
        const data = await response.json().catch(() => ({}));
        setError(data.detail || 'Registration failed. Please check your details.');
      }
    } catch (err) {
      setError('Unable to reach the admissions service. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const selectedClass = CLASS_OPTIONS.find((c) => c.value === formData.class_level);

  return (
    <main className="min-h-screen bg-surface">
      <SiteHeader />

      <section className="px-6 pb-24 pt-14 sm:pt-20 lg:px-10">
        <div className="mx-auto max-w-[980px]">
          <p className="eyebrow">Registration · 1st Edition</p>

          <h1 className="mt-6 max-w-3xl font-display text-[46px] font-light leading-[1.02] tracking-[-0.02em] text-on-surface sm:text-[62px] lg:text-[74px]">
            Register for <span className="gold-italic">Mentora</span> ’26
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-on-surface-variant">
            Complete the 4-step application to reserve your programme and your mentor. It takes
            about five minutes.
          </p>

          {/* Stepper */}
          <div className="mt-11 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 sm:gap-x-5">
            {STEP_LABELS.map((label, i) => {
              const state = i < step ? 'done' : i === step ? 'current' : 'todo';
              return (
                <div key={label}>
                  <div
                    className={`h-[3px] rounded-full ${
                      state === 'done'
                        ? 'bg-secondary'
                        : state === 'current'
                          ? 'bg-primary'
                          : 'bg-outline-variant/70'
                    }`}
                  />
                  <p
                    className={`mt-3 font-mono text-[9px] uppercase tracking-[0.16em] sm:text-[10px] ${
                      state === 'current'
                        ? 'text-on-surface'
                        : state === 'done'
                          ? 'text-secondary'
                          : 'text-outline/80'
                    }`}
                  >
                    {i + 1}. {label}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Panel */}
          <div className="panel mt-10 p-6 shadow-panel sm:p-10">
            {success ? (
              <div className="py-8 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-secondary/40 text-secondary">
                  <span className="material-symbols-outlined text-[26px]">check</span>
                </span>
                <h2 className="mt-7 font-display text-[40px] leading-tight text-on-surface">
                  You’re <span className="gold-italic">in</span>.
                </h2>
                <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-on-surface-variant">
                  {success.message || 'Registration successful.'} Your student ID is{' '}
                  <span className="font-mono text-[11px] tracking-[0.12em] text-secondary">
                    {success.student_id || 'allocated'}
                  </span>
                  . Sign in to open your portal.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Link href="/auth/login" className="btn-gold">
                    Sign in
                    <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                  </Link>
                  <Link href="/" className="btn-outline">
                    Back to home
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h2 className="font-display text-[30px] leading-tight text-on-surface sm:text-[34px]">
                      {step === 0 && 'Participation Format'}
                      {step === 1 && 'Student Profile'}
                      {step === 2 && 'Academic Details'}
                      {step === 3 && 'Review Application'}
                    </h2>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-on-surface-variant">
                      {step === 0 &&
                        'Choose the class you are currently in. Every track pairs self-paced modules with weekly mentorship.'}
                      {step === 1 &&
                        'These details create your student record and student ID. Use an email you check often.'}
                      {step === 2 &&
                        'Optional context helps your mentor calibrate the first plan. Your password secures the portal.'}
                      {step === 3 &&
                        'Check everything once. You can go back if something needs correcting.'}
                    </p>
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-outline">
                    Step {step + 1} / {STEP_LABELS.length}
                  </span>
                </div>

                <div className="hairline my-7" />

                {error && (
                  <div className="mb-6 rounded-xl border border-error/40 bg-error-container/30 px-4 py-3 text-sm text-on-error-container">
                    {error}
                  </div>
                )}

                {step === 0 && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {CLASS_OPTIONS.map((option) => {
                      const selected = formData.class_level === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => {
                            setFormData((prev) => ({ ...prev, class_level: option.value }));
                            setError('');
                          }}
                          className={`rounded-[1.25rem] border p-6 text-left transition-all ${
                            selected
                              ? 'border-secondary/60 bg-surface-container shadow-glow'
                              : 'border-outline-variant/70 bg-surface-container-low hover:border-outline'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className={`flex h-10 w-10 items-center justify-center rounded-full border ${
                                selected
                                  ? 'border-secondary/50 text-secondary'
                                  : 'border-outline-variant text-on-surface-variant'
                              }`}
                            >
                              <span className="material-symbols-outlined text-[20px]">school</span>
                            </span>
                            <span
                              className={`font-mono text-[9px] uppercase tracking-[0.2em] ${
                                selected ? 'text-secondary' : 'text-outline/60'
                              }`}
                            >
                              {selected ? 'Selected' : 'Choose'}
                            </span>
                          </div>
                          <p className="mt-6 font-display text-[27px] leading-none text-on-surface">
                            {option.label}
                          </p>
                          <p className="mt-2 text-[13px] text-on-surface-variant">{option.note}</p>
                        </button>
                      );
                    })}
                  </div>
                )}

                {step === 1 && (
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Full name"
                      value={formData.full_name}
                      onChange={update('full_name')}
                      placeholder="Aarav Sharma"
                      autoComplete="name"
                      required
                    />
                    <Field
                      label="Phone number"
                      type="tel"
                      value={formData.phone}
                      onChange={update('phone')}
                      placeholder="+91 98765 43210"
                      autoComplete="tel"
                      required
                    />
                    <div className="sm:col-span-2">
                      <Field
                        label="Email address"
                        type="email"
                        value={formData.email}
                        onChange={update('email')}
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                      />
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="School"
                      hint="optional"
                      value={formData.school_name}
                      onChange={update('school_name')}
                      placeholder="Delhi Public School"
                    />
                    <Field
                      label="Coaching institute"
                      hint="optional"
                      value={formData.coaching_institute_name}
                      onChange={update('coaching_institute_name')}
                      placeholder="FIITJEE / Allen / self-study"
                    />
                    <div className="sm:col-span-2">
                      <Field
                        label="Portal password"
                        hint="min. 8 characters"
                        type="password"
                        value={formData.password}
                        onChange={update('password')}
                        placeholder="••••••••"
                        autoComplete="new-password"
                        minLength={8}
                        required
                      />
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="overflow-hidden rounded-[1.25rem] border border-outline-variant/70">
                    {[
                      ['Class', selectedClass?.label || '—'],
                      ['Full name', formData.full_name || '—'],
                      ['Email', formData.email || '—'],
                      ['Phone', formData.phone || '—'],
                      ['School', formData.school_name || 'Not provided'],
                      ['Coaching', formData.coaching_institute_name || 'Not provided'],
                      ['Programme fee', '₹100 · one-time application'],
                    ].map(([label, value], i) => (
                      <div
                        key={label}
                        className={`flex flex-wrap items-center justify-between gap-3 bg-surface-container-low px-5 py-4 ${
                          i !== 0 ? 'border-t border-outline-variant/60' : ''
                        }`}
                      >
                        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-outline">
                          {label}
                        </span>
                        <span className="text-sm text-on-surface">{value}</span>
                      </div>
                    ))}
                  </div>
                )}

                {step === 3 && (
                  <p className="mt-5 text-[12px] leading-relaxed text-outline">
                    By submitting you agree to be contacted by the Mentora admissions team. No
                    payment is collected on this page.
                  </p>
                )}

                <div className="mt-9 flex flex-wrap items-center justify-between gap-3">
                  {step === 0 ? (
                    <Link
                      href="/auth/login"
                      className="font-mono text-[10px] uppercase tracking-[0.18em] text-on-surface-variant transition-colors hover:text-secondary"
                    >
                      Already have an account? Sign in
                    </Link>
                  ) : (
                    <button type="button" onClick={goBack} className="btn-outline px-5 py-2.5">
                      <span className="material-symbols-outlined text-[15px]">arrow_back</span>
                      Back
                    </button>
                  )}

                  {step < STEP_LABELS.length - 1 ? (
                    <button type="button" onClick={goNext} className="btn-ivory">
                      Continue
                      <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                    </button>
                  ) : (
                    <button type="submit" disabled={submitting} className="btn-gold disabled:opacity-60">
                      {submitting ? 'Submitting…' : 'Submit Application'}
                      {!submitting && (
                        <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                      )}
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>

          <p className="mt-6 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-outline">
            Your details are stored securely · No payment on this page
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
