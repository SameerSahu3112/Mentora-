"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { studentAPI } from "@/app/lib/api";

export default function StudentDashboard() {
  const [enrollment, setEnrollment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentAPI.getMyEnrollments().catch(() => []).then((enrollments) => {
      const active = Array.isArray(enrollments) ? enrollments.find((e) => e.status === "active") : null;
      setEnrollment(active);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <>
        <div className="flex items-center justify-center h-96">
          <div className="animate-pulse h-8 w-48 bg-surface-container rounded" />
        </div>
      </>
    );
  }

  return (
    <>
            <section className="bg-surface-container-lowest py-12">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow">Student portal · Cohort ’26</p>
          <h1 className="mt-4 font-display text-[46px] leading-none text-on-surface">
            Student Dashboard
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-on-surface-variant">
            Your personalised learning space. Data populates from your enrolled batches.
          </p>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            <div className="panel p-6">
              <p className="eyebrow">Active enrollment</p>
              <p className="mt-5 font-display text-[26px] leading-tight text-on-surface">
                {enrollment?.course_name || 'No active enrollment'}
              </p>
            </div>
            <div className="panel p-6">
              <p className="eyebrow">Resources</p>
              <p className="mt-4 font-display text-[46px] leading-none text-secondary">0</p>
            </div>
            <div className="panel p-6">
              <p className="eyebrow">Mentorship bookings</p>
              <p className="mt-4 font-display text-[46px] leading-none text-secondary">0</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
