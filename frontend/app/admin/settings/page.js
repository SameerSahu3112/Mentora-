"use client";

export default function AdminSettings() {
  return (
    <main className="min-h-screen bg-[#001719] p-6">
      <div className="max-w-4xl mx-auto">
        <nav className="mb-6"><a href="/admin/dashboard" className="text-[#E0C19D] hover:text-[#E0C19D] text-sm font-medium">← Back to Dashboard</a></nav>
        <h1 className="text-2xl font-bold text-[#E0C19D] mb-6">Settings</h1>
        <div className="bg-[#082326] p-6 rounded-lg shadow-sm border border-[#8A9294]/20">
          <h2 className="text-lg font-bold text-[#E0C19D] mb-4">Application Settings</h2>
          <p className="text-secondary mb-4">Configuration options for the Mentora platform.</p>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-[#8A9294]/20 rounded">
              <div>
                <h3 className="text-sm font-medium text-[#E0C19D]">Site Name</h3>
                <p className="text-xs text-secondary">Mentora</p>
              </div>
              <input className="w-48 px-3 py-2 border border-[#8A9294]/20 rounded-md text-sm" value="Mentora" />
            </div>
            <div className="flex items-center justify-between p-4 border border-[#8A9294]/20 rounded">
              <div>
                <h3 className="text-sm font-medium text-[#E0C19D]">Environment</h3>
                <p className="text-xs text-secondary">Production</p>
              </div>
              <span className="px-2 py-1 text-xs font-semibold bg-[#E0C19D]/20 text-[#E0C19D] border border-[#E0C19D]/20 rounded">
                Active
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
