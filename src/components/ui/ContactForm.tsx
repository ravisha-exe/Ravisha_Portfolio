"use client";

import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateClient(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.subject.trim().length > 140) {
    errors.subject = "Subject must be 140 characters or fewer.";
  }
  if (values.message.trim().length < 15) {
    errors.message = "Please write a message of at least 15 characters.";
  }
  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string>("");
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback("");

    const clientErrors = validateClient(values);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setStatus("error");
      setFeedback("Please review the highlighted fields before sending.");
      return;
    }

    setStatus("submitting");
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          startedAt: startedAtRef.current,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: FormErrors;
      };

      if (!response.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatus("error");
        setFeedback(
          data.error ||
            "Your message could not be delivered right now. Please use Email, LinkedIn, or WhatsApp directly.",
        );
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Thank you — your message has been sent.");
      setValues(INITIAL_VALUES);
      startedAtRef.current = Date.now();
    } catch {
      setStatus("error");
      setFeedback(
        "A network error prevented submission. Please reach out directly via email or WhatsApp.",
      );
    }
  };

  return (
    <div className="contact-form-panel">
      <h3 className="contact-form-panel__title">Send a note</h3>
      <p className="contact-form-panel__sub">
        Validated server-side with spam protection. For urgent inquiries, Email or WhatsApp are
        fastest.
      </p>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="honeypot" aria-hidden="true">
          <label htmlFor="contact-website">Leave this field blank</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => handleChange("website", e.target.value)}
          />
        </div>

        <div className={`form-field${fieldErrors.name ? " form-field--error" : ""}`}>
          <label htmlFor="contact-name">Name *</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "error-name" : undefined}
            value={values.name}
            onChange={(e) => handleChange("name", e.target.value)}
          />
          {fieldErrors.name ? (
            <p className="field-error" id="error-name" role="alert">
              {fieldErrors.name}
            </p>
          ) : null}
        </div>

        <div className={`form-field${fieldErrors.email ? " form-field--error" : ""}`}>
          <label htmlFor="contact-email">Email *</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "error-email" : undefined}
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
          />
          {fieldErrors.email ? (
            <p className="field-error" id="error-email" role="alert">
              {fieldErrors.email}
            </p>
          ) : null}
        </div>

        <div className={`form-field${fieldErrors.subject ? " form-field--error" : ""}`}>
          <label htmlFor="contact-subject">Subject</label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            placeholder="Internship, collaboration, or project inquiry"
            aria-invalid={Boolean(fieldErrors.subject)}
            aria-describedby={fieldErrors.subject ? "error-subject" : undefined}
            value={values.subject}
            onChange={(e) => handleChange("subject", e.target.value)}
          />
          {fieldErrors.subject ? (
            <p className="field-error" id="error-subject" role="alert">
              {fieldErrors.subject}
            </p>
          ) : null}
        </div>

        <div className={`form-field${fieldErrors.message ? " form-field--error" : ""}`}>
          <label htmlFor="contact-message">Message *</label>
          <textarea
            id="contact-message"
            name="message"
            required
            placeholder="Tell me a little about the role, project, or idea..."
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={fieldErrors.message ? "error-message" : undefined}
            value={values.message}
            onChange={(e) => handleChange("message", e.target.value)}
          />
          {fieldErrors.message ? (
            <p className="field-error" id="error-message" role="alert">
              {fieldErrors.message}
            </p>
          ) : null}
        </div>

        {feedback ? (
          <div
            className={`form-status ${status === "success" ? "form-status--success" : "form-status--error"}`}
            role={status === "success" ? "status" : "alert"}
          >
            {status === "success" ? (
              <CheckCircle2 size={17} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} />
            ) : (
              <AlertCircle size={17} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} />
            )}
            <span>{feedback}</span>
          </div>
        ) : null}

        <Button type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 size={15} className="animate-spin" aria-hidden="true" />
              Sending...
            </>
          ) : (
            <>
              Send Message <Send size={14} aria-hidden="true" />
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
