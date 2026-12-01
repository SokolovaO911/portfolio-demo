"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@/components/Button/Button";
import { FormField } from "@/components/FormField/FormField";
import { MESSAGE_MAX, validateContact } from "./contactValidation";
import type { ContactErrors } from "./contactValidation";

const EMAIL = "okulevycholha@gmail.com";

export function ContactForm() {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const errorList = Object.values(errors).filter(Boolean);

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

    const company = String(data.get("company") ?? "");

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, company }),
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
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-6">
      {errorList.length > 0 ? (
        <div role="alert" className="flex flex-col gap-2 border border-danger p-4 text-small text-danger">
          <p className="text-caption uppercase">Fix the following</p>
          <ul className="list-disc pl-6">
            {errorList.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </div>
      ) : null}
      <div aria-hidden="true" className="sr-only">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <FormField
        label="Your name"
        name="name"
        autoComplete="name"
        placeholder="Your name"
        required
        error={Boolean(errors.name)}
        errorMessage={errors.name}
      />
      <FormField
        label="E-mail address"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="name@example.com"
        required
        error={Boolean(errors.email)}
        errorMessage={errors.email}
      />
      <div className="flex flex-col gap-2">
      <FormField
        label="Your message"
        name="message"
        multiline
        rows={6}
        placeholder="Text here.."
        aria-describedby="message-hint"
        required
        error={Boolean(errors.message)}
        errorMessage={errors.message}
      />
      <p id="message-hint" className="text-small text-ink-muted">
        * Required fields. Message: up to {MESSAGE_MAX} characters.
      </p>
      </div>
      <div className="flex flex-col items-stretch gap-4 md:items-start">
        <Button type="submit" size="lg" disabled={status === "sending"} className="w-full md:w-auto">
          {status === "sending" ? "Sending…" : "Send message"}
        </Button>
        <p className="text-small text-ink">I usually reply within 1–2 working days.</p>
        <p
          role="status"
          aria-live="polite"
          className={`text-small ${status === "error" ? "text-danger" : "text-accent"}`}
        >
          {status === "success" && "Thank you, I received your message. I will reply to your e-mail within 1–2 working days."}
          {status === "error" && (
            <>
              Your message was not sent. Try again or write to me at{" "}
              <a href={`mailto:${EMAIL}`} className="underline underline-offset-link">
                {EMAIL}
              </a>
              .
            </>
          )}
        </p>
      </div>
    </form>
  );
}
