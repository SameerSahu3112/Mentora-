"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { adminAPI } from "@/app/lib/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    total_students: 0,
    active_enrollments: 0,
    pending_applications: 0,
    pending_payments: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      adminAPI.getStudents().catch(() => []),
      adminAPI.getEnrollments().catch(() => []),
      adminAPI.getApplications().catch(() => []),
      adminAPI.getPayments().catch(() => []),
    ]).then(([students, enrollments, applications, payments]) => {
      setStats({
        total_students: Array.isArray(students) ? students.length : 0,
        active_enrollments: Array.isArray(enrollments)
          ? enrollments.filter((e) => e.status === "active").length
          : 0,
        pending_applications: Array.isArray(applications)
          ? applications.filter((a) => a.status === "pending").length
          : 0,
        pending_payments: Array.isArray(payments)
          ? payments.filter((p) => p.status === "pending_payment").length
          : 0,
      });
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
          <p className="eyebrow">Administration · Cohort ’26</p>
          <h1 className="mt-4 font-display text-[46px] leading-none text-on-surface">
            Admin Dashboard
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-on-surface-variant">
            Administrative console. All data populates from the system.
          </p>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            <div className="panel p-6">
              <p className="eyebrow">Total students</p>
              <p className="mt-4 font-display text-[46px] leading-none text-secondary">{stats.total_students}</p>
            </div>
            <div className="panel p-6">
              <p className="eyebrow">Active enrollments</p>
              <p className="mt-4 font-display text-[46px] leading-none text-secondary">{stats.active_enrollments}</p>
            </div>
            <div className="panel p-6">
              <p className="eyebrow">Pending applications</p>
              <p className="mt-4 font-display text-[46px] leading-none text-secondary">{stats.pending_applications}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
