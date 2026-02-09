"use client";

import { useState } from "react";
import type { SiteConfig } from "@/lib/types";
import { MotionSection } from "@/components/motion-section";

const initialState = {
  name: "",
  email: "",
  company: "",
  message: "",
  budget: ""
};

export function Contact({ config }: { config: SiteConfig }) {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("loading");
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        const data = await response.json();
        setError(data.error || config.sections.contact.messages.error);
        setStatus("error");
        return;
      }

      setStatus("success");
      setForm(initialState);
    } catch (err) {
      setError(config.sections.contact.messages.error);
      setStatus("error");
    }
  };

  return (
    <MotionSection className="cm-container py-20" id="contact">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.3em] text-cm-muted">
            {config.sections.labels.contact}
          </p>
          <h2 className="section-title">{config.sections.contact.title}</h2>
          <p className="section-subtitle">{config.sections.contact.subtitle}</p>
          <div className="glass-card p-6">
            <p className="text-sm text-cm-muted">
              {config.sections.contact.emailLabel}
            </p>
            <p className="mt-2 text-lg font-semibold">
              {config.sections.contact.email}
            </p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="glass-card space-y-4 p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <input
              name="name"
              placeholder={config.sections.contact.placeholders.name}
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-xl border border-cm-border bg-transparent px-4 py-3 text-sm"
              required
            />
            <input
              name="email"
              type="email"
              placeholder={config.sections.contact.placeholders.email}
              value={form.email}
              onChange={handleChange}
              className="w-full rounded-xl border border-cm-border bg-transparent px-4 py-3 text-sm"
              required
            />
          </div>
          <input
            name="company"
            placeholder={config.sections.contact.placeholders.company}
            value={form.company}
            onChange={handleChange}
            className="w-full rounded-xl border border-cm-border bg-transparent px-4 py-3 text-sm"
          />
          <textarea
            name="message"
            placeholder={config.sections.contact.placeholders.message}
            rows={4}
            value={form.message}
            onChange={handleChange}
            className="w-full rounded-xl border border-cm-border bg-transparent px-4 py-3 text-sm"
            required
          />
          <input
            name="budget"
            placeholder={config.sections.contact.placeholders.budget}
            value={form.budget}
            onChange={handleChange}
            className="w-full rounded-xl border border-cm-border bg-transparent px-4 py-3 text-sm"
          />
          <button
            type="submit"
            className="ripple-btn w-full bg-cm-accent"
            disabled={status === "loading"}
          >
            {status === "loading"
              ? config.sections.contact.messages.sending
              : config.sections.contact.submitLabel}
            <span />
          </button>
          {status === "success" && (
            <p className="text-sm text-emerald-500">
              {config.sections.contact.messages.success}
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-500">
              {error || config.sections.contact.messages.error}
            </p>
          )}
        </form>
      </div>
    </MotionSection>
  );
}
