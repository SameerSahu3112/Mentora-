"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function AdminCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://mentora-1-gkgq.onrender.com/api/v1';

  useEffect(() => {
    fetch(`${API_URL}/courses/`, {
      credentials: 'include',
    })
      .then((res) => res.json())
      .then((data) => setCourses(Array.isArray(data) ? data : []))
      .catch(() => setCourses([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#001719] p-6">
        <div className="max-w-7xl mx-auto"><div className="animate-pulse h-32 bg-[#082326] rounded" /></div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#001719] p-6">
      <div className="max-w-7xl mx-auto">
        <nav className="mb-6"><a href="/admin/dashboard" className="text-[#E0C19D] hover:text-[#E0C19D] text-sm font-medium">← Back to Dashboard</a></nav>
        <h1 className="text-2xl font-bold text-[#E0C19D] mb-6">Courses</h1>
        <div className="bg-[#082326] rounded-lg shadow-sm border border-[#8A9294]/20 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#082326]/50 border-b border-[#8A9294]/20">
                <th className="px-4 py-3 text-xs font-semibold text-[#E0C19D] uppercase">Course Name</th>
                <th className="px-4 py-3 text-xs font-semibold text-abyss-teal uppercase">Exam Target</th>
                <th className="px-4 py-3 text-xs font-semibold text-abyss-teal uppercase">Price</th>
                <th className="px-4 py-3 text-xs font-semibold text-abyss-teal uppercase">Exam Date</th>
                <th className="px-4 py-3 text-xs font-semibold text-abyss-teal uppercase">Status</th>
                <th className="px-4 py-3 text-xs font-semibold text-abyss-teal uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.length === 0 ? (
                <tr><td colSpan="6" className="px-4 py-6 text-center text-secondary">No courses found.</td></tr>
              ) : null}
              {courses.map((course) => (
                <tr key={course.id} className="border-b border-[#8A9294]/20 hover:bg-[#082326]/50">
                  <td className="px-4 py-3 text-sm text-secondary">{course.name}</td>
                  <td className="px-4 py-3 text-sm text-secondary">{course.exam_target || 'N/A'}</td>
                  <td className="px-4 py-3 text-sm text-secondary">₹{course.price}</td>
                  <td className="px-4 py-3 text-sm text-secondary">{course.exam_date || 'N/A'}</td>
                  <td className="px-4 py-3 text-sm"><span className={`px-2 py-1 text-xs font-semibold rounded ${course.is_active ? 'bg-[#E0C19D]/20 text-[#E0C19D]' : 'bg-[#8A9294]/20 text-[#8A9294]'}`}>{course.is_active ? 'Active' : 'Inactive'}</span></td>
                  <td className="px-4 py-3 text-sm text-secondary">
                    <button className="text-[#E0C19D] font-medium text-sm hover:text-[#8A9294] underline">Edit</button>
                    <button className="text-[#E0C19D] font-medium text-sm hover:text-[#E0C19D]/80">Edit Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
