import { draftMode } from "next/headers";
import { Button } from "@/components/Button/Button";

/** Плашка режиму превʼю: видно лише тому, хто відкрив превʼю з адмінки. */
export async function PreviewBanner() {
  if (!(await draftMode()).isEnabled) return null;
  return (
    <div className="flex flex-col items-center gap-3 bg-surface px-8 py-3 md:flex-row md:justify-center">
      <p className="text-small text-ink">Preview mode: drafts are visible only to you.</p>
      <form action="/preview/end" method="POST">
        <Button type="submit" variant="secondary">
          Exit preview
        </Button>
      </form>
    </div>
  );
}
