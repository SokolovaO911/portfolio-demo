import { PageTransition } from "@/app/(site)/motion/PageTransition";
import { PageMotion } from "@/app/(site)/motion/PageMotion";
import { Button } from "@/components/Button/Button";

export const metadata = { title: "Page not found — Olha Sokolova" };

export default function NotFound() {
  return (
    <PageTransition>
      <PageMotion>
        <div className="flex flex-col items-center gap-6 py-8 text-center">
          <h1 data-intro="words" data-step="0" className="text-heading text-ink">404</h1>
          <p data-intro="fade" data-step="1" className="text-body text-ink">This page could not be found.</p>
          <div data-intro="fade" data-step="2" className="flex w-full flex-col gap-4 md:w-auto md:flex-row">
            <Button href="/" size="lg">
              Back to home
            </Button>
            <Button href="/work" variant="secondary" size="lg">
              See projects
            </Button>
          </div>
        </div>
      </PageMotion>
    </PageTransition>
  );
}
