"use client";

import { useState } from "react";

export default function ChangePasswordForm() {
  const [form, setForm] = useState({
    current_password: "",
    new_password: "",
    confirm_password: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const update = (key) => (event) =>
    setForm((prev) => ({ ...prev, [key]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: "", message: "" });

    if (form.new_password.length < 8) {
      setStatus({ type: "error", message: "New password must be at least 8 characters." });
      return;
    }
    if (form.new_password !== form.confirm_password) {
      setStatus({ type: "error", message: "New passwords do not match." });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/v1/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          current_password: form.current_password,
          new_password: form.new_password,
        }),
      });
      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        setStatus({ type: "success", message: "Password updated successfully." });
        setForm({ current_password: "", new_password: "", confirm_password: "" });
      } else {
        setStatus({
          type: "error",
          message: data.detail || "Could not update your password. Please try again.",
        });
      }
    } catch {
      setStatus({ type: "error", message: "Unable to reach the server. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {status.message && (
        <div
          className={
            status.type === "success"
              ? "rounded-xl border border-primary/40 bg-primary-container/30 px-4 py-3 text-sm text-primary"
              : "rounded-xl border border-error/40 bg-error-container/30 px-4 py-3 text-sm text-on-error-container"
          }
        >
          {status.message}
        </div>
      )}

      <label className="block">
        <span className="field-label">Current password</span>
        <input
          type="password"
          className="field"
          value={form.current_password}
          onChange={update("current_password")}
          autoComplete="current-password"
          required
        />
      </label>

      <label className="block">
        <span className="field-label">New password</span>
        <input
          type="password"
          className="field"
          value={form.new_password}
          onChange={update("new_password")}
          autoComplete="new-password"
          minLength={8}
          required
        />
      </label>

      <label className="block">
        <span className="field-label">Confirm new password</span>
        <input
          type="password"
          className="field"
          value={form.confirm_password}
          onChange={update("confirm_password")}
          autoComplete="new-password"
          minLength={8}
          required
        />
      </label>

      <button type="submit" disabled={submitting} className="btn-ivory w-full disabled:opacity-60">
        {submitting ? "Updating…" : "Update password"}
      </button>
    </form>
  );
}
