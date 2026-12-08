"use client";

import Link from 'next/link';
import ChangePasswordForm from '@/app/components/ChangePasswordForm';
import { useEffect, useState } from 'react';

export default function TeacherProfile() {
  const [teacher, setTeacher] = useState(null);
  const [loading, setLoading] = useState(true);
  const API_URL = '/api/v1';

  useEffect(() => {
    fetch(`${API_URL}/auth/me`, {
      credentials: 'include',
    })
      .then((res) => res.json())
      .then((data) => {
        setTeacher(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#001719] p-6">
        <div className="max-w-2xl mx-auto"><div className="animate-pulse h-32 bg-[#082326] rounded" /></div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#001719] p-6">
      <div className="max-w-2xl mx-auto">
        <nav className="mb-6"><a href="/teacher/dashboard" className="text-[#E0C19D] hover:text-[#E0C19D] text-sm font-medium">← Back to Dashboard</a></nav>
        <h1 className="text-2xl font-bold text-[#E0C19D] mb-6">Teacher Profile</h1>

        <div className="bg-[#082326] rounded-lg shadow-sm border border-[#8A9294]/20 p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-[#E0C19D]/20 rounded-full flex items-center justify-center text-[#E0C19D] text-xl font-bold">{teacher?.full_name ? teacher.full_name.charAt(0) : 'T'}</div>
            <div>
              <h2 className="text-xl font-bold text-[#E0C19D]">{teacher?.full_name || 'Teacher'}</h2>
              <p className="text-secondary font-medium">Teacher</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-medium text-secondary mb-1">Email</p>
              <p className="text-secondary">{teacher?.email || 'N/A'}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-secondary mb-1">Role</p>
              <p className="text-secondary capitalize">{teacher?.role || 'teacher'}</p>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-xs font-medium text-secondary mb-2">Note:</p>
            <p className="text-secondary text-sm">Your phone number is not displayed to students for privacy. Students can contact you through mentorship bookings.</p>
          </div>
        </div>

        <section className="mt-6 rounded-[1.5rem] border border-[#8A9294]/20 bg-[#082326] p-6">
          <h2 className="text-lg font-bold text-[#E0C19D] mb-1">Change password</h2>
          <p className="text-secondary text-sm mb-5">Rotate the password you use to sign in.</p>
          <ChangePasswordForm />
        </section>
      </div>
    </main>
  );
}
