"use client";

import { useState } from "react";

/** Адреса пошти посиланням і поруч іконка «скопіювати»; результат видно в тексті поруч. */
export function CopyEmailButton({
  email,
  linkClassName,
}: {
  email: string;
  linkClassName: string;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <a href={`mailto:${email}`} className={`text-body ${linkClassName}`}>
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email"
        title="Copy email"
        className="inline-flex items-center justify-center border border-ink-muted p-2 text-ink hover:border-accent hover:text-accent transition duration-200 outline-accent motion-safe:active:scale-95 focus-visible:outline-focus focus-visible:outline-accent"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="size-6"
        >
          {status === "copied" ? (
            <path d="M5 12l5 5 9-10" />
          ) : (
            <>
              <rect x="9" y="9" width="11" height="11" />
              <path d="M5 15V4h11" />
            </>
          )}
        </svg>
      </button>
      <p role="status" aria-live="polite" className="text-small text-ink">
        {status === "copied" && "Copied"}
        {status === "failed" && "Could not copy. Select the address and copy it."}
      </p>
    </div>
  );
}
