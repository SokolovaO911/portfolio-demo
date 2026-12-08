"use client";

import { useState } from "react";
import { Button } from "@/components/Button/Button";

/** Кнопка копіює адресу пошти і показує, чи вдалося. */
export function CopyEmailButton({ email }: { email: string }) {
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
      <Button variant="secondary" onClick={copy}>
        Copy email
      </Button>
      <p role="status" aria-live="polite" className="text-small text-ink">
        {status === "copied" && "Copied"}
        {status === "failed" && "Could not copy. Select the address and copy it."}
      </p>
    </div>
  );
}
