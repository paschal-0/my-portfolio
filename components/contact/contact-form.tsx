"use client";

import { ChangeEvent, FormEvent, useState } from "react";

type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
};

type FieldErrors = Partial<Record<keyof ContactFormData, string>>;

type ApiResponse = {
  success: boolean;
  message?: string;
  errors?: FieldErrors;
};

const subjectOptions = [
  "Architecture Consulting",
  "Product Development",
  "Technical Advisory",
  "Other"
];

const initialFormData: ContactFormData = {
  name: "",
  email: "",
  subject: subjectOptions[0],
  message: "",
  website: ""
};

export function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<{ type: "idle" | "success" | "error"; message: string }>({
    type: "idle",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleFieldChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });
    setErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const result = (await response.json()) as ApiResponse;

      if (!response.ok || !result.success) {
        setErrors(result.errors ?? {});
        setStatus({
          type: "error",
          message: result.message ?? "Unable to send message. Please try again."
        });
        return;
      }

      setStatus({
        type: "success",
        message: result.message ?? "Message sent successfully."
      });
      setFormData(initialFormData);
    } catch {
      setStatus({
        type: "error",
        message: "Network error. Please try again or email me directly."
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <input
        type="text"
        name="website"
        value={formData.website}
        onChange={handleFieldChange}
        autoComplete="off"
        tabIndex={-1}
        className="hidden"
      />

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-400" htmlFor="name">
          Full Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleFieldChange}
          placeholder="John Doe"
          className="w-full rounded-lg border-case-border-dark bg-case-background-dark px-4 py-3 text-slate-100 outline-none transition-all placeholder:text-slate-600 focus:border-primary focus:ring-1 focus:ring-primary"
        />
        {errors.name ? <p className="text-xs text-red-400">{errors.name}</p> : null}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-400" htmlFor="email">
          Work Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleFieldChange}
          placeholder="john@company.com"
          className="w-full rounded-lg border-case-border-dark bg-case-background-dark px-4 py-3 text-slate-100 outline-none transition-all placeholder:text-slate-600 focus:border-primary focus:ring-1 focus:ring-primary"
        />
        {errors.email ? <p className="text-xs text-red-400">{errors.email}</p> : null}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-400" htmlFor="subject">
          Subject
        </label>
        <select
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleFieldChange}
          className="w-full appearance-none rounded-lg border-case-border-dark bg-case-background-dark px-4 py-3 text-slate-100 outline-none transition-all focus:border-primary focus:ring-1 focus:ring-primary"
        >
          {subjectOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.subject ? <p className="text-xs text-red-400">{errors.subject}</p> : null}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-400" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleFieldChange}
          placeholder="Tell me about your vision..."
          className="w-full rounded-lg border-case-border-dark bg-case-background-dark px-4 py-3 text-slate-100 outline-none transition-all placeholder:text-slate-600 focus:border-primary focus:ring-1 focus:ring-primary"
        />
        {errors.message ? <p className="text-xs text-red-400">{errors.message}</p> : null}
      </div>

      {status.type !== "idle" ? (
        <p
          className={`text-sm ${status.type === "success" ? "text-emerald-400" : "text-red-400"}`}
          role="status"
          aria-live="polite"
        >
          {status.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="cta-motion w-full rounded-lg bg-primary py-4 font-bold text-background-dark shadow-lg shadow-primary/10 transition-all hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? "Sending..." : "Initialize Connection"}
      </button>
    </form>
  );
}
