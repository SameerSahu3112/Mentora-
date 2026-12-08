"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function MentorshipPage() {
  const [sessions, setSessions] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_URL = '/api/v1';

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const [enrollmentRes, bookingRes] = await Promise.all([
          fetch(`${API_URL}/enrollments/student/enrollments`, { credentials: 'include' }),
          fetch(`${API_URL}/mentorship/bookings`, { credentials: 'include' }),
        ]);

        const enrollments = enrollmentRes.ok ? await enrollmentRes.json() : [];
        const bookings = bookingRes.ok ? await bookingRes.json() : [];
        if (cancelled) return;

        setBookings(Array.isArray(bookings) ? bookings : []);

        const list = Array.isArray(enrollments) ? enrollments : [];
        const active = list.find((item) => item.status === 'active') || list[0];
        if (active?.batch_id) {
          const sessionRes = await fetch(`${API_URL}/mentorship/sessions/upcoming/${active.batch_id}`, {
            credentials: 'include',
          });
          const sessions = sessionRes.ok ? await sessionRes.json() : [];
          if (!cancelled) setSessions(Array.isArray(sessions) ? sessions : []);
        }
      } catch {
        if (!cancelled) {
          setSessions([]);
          setBookings([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#001719] p-6">
        <div className="max-w-4xl mx-auto"><div className="animate-pulse h-32 bg-[#082326] rounded" /></div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#001719] p-6">
      <div className="max-w-4xl mx-auto">
        <nav className="mb-6"><a href="/student/dashboard" className="text-[#E0C19D] hover:text-[#E0C19D] text-sm font-medium">← Back to Dashboard</a></nav>

        <h1 className="text-2xl font-bold text-[#E0C19D] mb-6">Mentorship</h1>

        <div className="mb-8">
          <h2 className="text-xl font-semibold text-[#E0C19D] mb-4">Weekly Batch Sessions</h2>
          {sessions.length === 0 ? (
            <p className="text-on-surface-variant">No upcoming weekly sessions.</p>
          ) : (
            <div className="space-y-3">
              {sessions.map((session) => (
                <div key={session.id} className="bg-[#082326] p-3 rounded-lg shadow-sm border border-[#8A9294]/20">
                  <p className="text-sm font-medium text-[#E0C19D]">
                    {session.session_date} at {new Date(session.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                  <span className="text-xs font-semibold px-2 py-1 bg-secondary-container/40 text-secondary border border-secondary/40 rounded">
                    {session.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#E0C19D] mb-4">One-to-One Bookings</h2>
          {bookings.length === 0 ? (
            <p className="text-on-surface-variant">No bookings yet.</p>
          ) : (
            <div className="space-y-3">
              {bookings.map((booking) => (
                <div key={booking.id} className="bg-[#082326] p-3 rounded-lg shadow-sm border border-[#8A9294]/20">
                  <h3 className="text-sm font-medium text-on-surface-variant">Booking #{booking.id.slice(-6)}</h3>
                  <p className="text-secondary text-sm mt-1">Status: {booking.status}</p>
                  {booking.confirmed_time && (
                    <p className="text-secondary text-sm">Confirmed: {new Date(booking.confirmed_time).toLocaleDateString()}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
