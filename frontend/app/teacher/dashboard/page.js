"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { teacherAPI } from "@/app/lib/api";

export default function TeacherDashboard() {
  const [stats, setStats] = useState({
    assigned_batches: 0,
    published_assets: 0,
    pending_1on1: 0,
    attendance_rate: "0%",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      teacherAPI.getMyBatches().catch(() => []),
      teacherAPI.getMyResources().catch(() => []),
      teacherAPI.getPendingMentorship().catch(() => []),
      teacherAPI.getAttendanceStats().catch(() => ({ rate: "0%" })),
    ]).then(([batches, resources, mentorship, attendance]) => {
      setStats({
        assigned_batches: Array.isArray(batches) ? batches.length : 0,
        published_assets: Array.isArray(resources)
          ? resources.filter((r) => r.status === "published").length
          : 0,
        pending_1on1: Array.isArray(mentorship)
          ? mentorship.filter((m) => m.status === "pending").length
          : 0,
        attendance_rate: attendance.rate || "0%",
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
          <p className="eyebrow">Faculty desk · Cohort ’26</p>
          <h1 className="mt-4 font-display text-[46px] leading-none text-on-surface">
            Teacher Dashboard
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-on-surface-variant">
            Your teaching desk. Data populates from your assigned batches.
          </p>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="panel p-6">
              <p className="eyebrow">My batches</p>
              <p className="mt-4 font-display text-[46px] leading-none text-secondary">{stats.assigned_batches}</p>
            </div>
            <div className="panel p-6">
              <p className="eyebrow">Published resources</p>
              <p className="mt-4 font-display text-[46px] leading-none text-secondary">{stats.published_assets}</p>
            </div>
            <div className="panel p-6">
              <p className="eyebrow">1-on-1 pending</p>
              <p className="mt-4 font-display text-[46px] leading-none text-secondary">{stats.pending_1on1}</p>
            </div>
            <div className="panel p-6">
              <p className="eyebrow">Attendance rate</p>
              <p className="mt-4 font-display text-[46px] leading-none text-secondary">{stats.attendance_rate}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
