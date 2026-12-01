import Link from "next/link";
import { Button } from "@/components/Button/Button";
import { Navigation } from "@/components/Navigation/Navigation";

const items = [
  { label: "About Me", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contacts" },
];

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-content flex-wrap items-center justify-between gap-6 px-8 pt-6 md:px-6 md:pt-8 lg:grid lg:grid-cols-4 lg:gap-0">
      <Link
        href="/"
        aria-label="Olha Sokolova, home"
        className="text-display text-ink hover:underline underline-offset-link focus-visible:outline-focus focus-visible:outline-accent"
      >
        <span className="text-accent">S</span>D
      </Link>
      <Navigation items={items} className="w-menu md:w-auto md:flex-1 md:pl-6 md:pr-6 lg:col-span-2 lg:pl-0 lg:pr-section" />
      <div className="w-full shrink-0 md:w-auto">
        <Button href="/#get-in-touch" size="lg" variant="secondary" className="w-full">
          Get in touch
        </Button>
      </div>
    </header>
  );
}
