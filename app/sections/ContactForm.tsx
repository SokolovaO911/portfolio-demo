"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@/components/Button/Button";
import { FormField } from "@/components/FormField/FormField";
import { MESSAGE_MAX, validateContact } from "./contactValidation";
import type { ContactErrors } from "./contactValidation";

const EMAIL = "okulevycholha@gmail.com";

const FIELD_IDS = {
  name: "contact-name",
  email: "contact-email",
  message: "contact-message",
} as const;

export function ContactForm() {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const summaryRef = useRef<HTMLDivElement>(null);
  const errorList = (Object.keys(FIELD_IDS) as (keyof ContactErrors)[])
    .filter((key) => errors[key])
    .map((key) => ({ key, text: errors[key] as string }));

  // Після невдалої перевірки фокус переходить до зведення помилок.
  useEffect(() => {
    if (errorList.length > 0) summaryRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [errors]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next = validateContact({ name, email, message });
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setStatus("idle");
      return;
    }

    const refCode = String(data.get("ref_code") ?? "");

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, ref_code: refCode }),
      });
      if (response.status === 400) {
        const body = await response.json().catch(() => null);
        if (body?.errors) {
          setErrors(body.errors);
          setStatus("idle");
          return;
        }
      }
      if (!response.ok) throw new Error("send failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const failed = status === "error";

  return (
    <div className="flex flex-col gap-6">
      <div role="status" aria-live="polite" className={`${failed ? "text-small text-danger" : "text-heading text-ink"}`}>
        {status === "success" && "Thank you, I received your message. I will reply to your e-mail within 1–2 working days."}
        {failed && (
          <>
            Your message was not sent. Try again or write to me at{" "}
            <a href={`mailto:${EMAIL}`} className="underline underline-offset-link">
              {EMAIL}
            </a>
            .
          </>
        )}
      </div>
      {status === "success" ? null : (
        <form noValidate onSubmit={onSubmit} className="flex flex-col gap-6">
          {errorList.length > 0 ? (
            <div
              ref={summaryRef}
              tabIndex={-1}
              aria-labelledby="contact-summary-title"
              className="flex flex-col gap-2 border border-danger p-4 text-small text-danger outline-none focus-visible:outline-focus focus-visible:outline-accent"
            >
              <p id="contact-summary-title" className="text-caption uppercase">
                Check the form
              </p>
              <ul className="list-disc pl-6">
                {errorList.map(({ key, text }) => (
                  <li key={key}>
                    <a
                      href={`#${FIELD_IDS[key]}`}
                      className="underline underline-offset-link"
                      onClick={(event) => {
                        event.preventDefault();
                        document.getElementById(FIELD_IDS[key])?.focus();
                      }}
                    >
                      {text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <p className="text-small text-ink-muted">* Required fields.</p>
          <div aria-hidden="true" className="sr-only">
            <label>
              Do not fill in this field
              <input type="text" name="ref_code" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <FormField
            id={FIELD_IDS.name}
            label="Your name"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            required
            error={Boolean(errors.name)}
            errorMessage={errors.name}
          />
          <FormField
            id={FIELD_IDS.email}
            label="E-mail address"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            required
            error={Boolean(errors.email)}
            errorMessage={errors.email}
          />
          <FormField
            id={FIELD_IDS.message}
            label="Your message"
            name="message"
            multiline
            rows={6}
            placeholder="Text here.."
            hint={`Up to ${MESSAGE_MAX} characters.`}
            required
            error={Boolean(errors.message)}
            errorMessage={errors.message}
          />
          <div className="flex flex-col items-stretch gap-4 md:items-start">
            <Button type="submit" size="lg" disabled={status === "sending"} className="w-full md:w-auto">
              {status === "sending" ? "Sending…" : "Send message"}
            </Button>
            <p className="text-small text-ink">I usually reply within 1–2 working days.</p>
          </div>
        </form>
      )}
    </div>
  );
}
