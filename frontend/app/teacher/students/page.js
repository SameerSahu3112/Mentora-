"use client";

export default function TeacherStudents() {
  return (
    <main className="min-h-screen bg-[#001719] p-6">
      <div className="max-w-4xl mx-auto">
        <nav className="mb-6"><a href="/teacher/dashboard" className="text-[#E0C19D] hover:text-[#E0C19D] text-sm font-medium">← Back to Dashboard</a></nav>
        <h1 className="text-2xl font-bold text-[#E0C19D] mb-6">Students</h1>
        <div className="bg-[#082326] p-6 rounded-lg shadow-sm border border-[#8A9294]/20">
          <p className="text-secondary">Student lists appear through your assigned batches. For privacy, student contact details are not visible to teachers.</p>
        </div>
      </div>
    </main>
  );
}
