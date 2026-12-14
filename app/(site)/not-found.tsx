import { Button } from "@/components/Button/Button";

export const metadata = { title: "Page not found — Olha Sokolova" };

export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-6 py-8 text-center">
      <h1 className="text-heading text-ink">404</h1>
      <p className="text-body text-ink">This page could not be found.</p>
      <div className="flex w-full flex-col gap-4 md:w-auto md:flex-row">
        <Button href="/" size="lg">
          Back to home
        </Button>
        <Button href="/projects" variant="secondary" size="lg">
          See projects
        </Button>
      </div>
    </div>
  );
}
