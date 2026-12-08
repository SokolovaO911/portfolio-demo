import Link from "next/link";
import { Button } from "@/components/Button/Button";
import { SiteNav } from "./SiteNav";

const items = [
  { label: "Projects", href: "/#projects" },
  { label: "About Me", href: "/about" },
];

export function SiteHeader() {
  return (
    <header id="nav" className="mx-auto flex w-full max-w-content flex-wrap items-center justify-between gap-6 px-8 pt-6 md:flex-nowrap md:justify-start md:gap-8 md:px-6 md:pt-8">
      <Link
        href="/"
        aria-label="Olha Sokolova, home"
        className="text-display text-ink hover:underline underline-offset-link focus-visible:outline-focus focus-visible:outline-accent"
      >
        <span className="text-accent">S</span>D
      </Link>
      <SiteNav items={items} className="w-menu md:ml-auto md:w-auto" />
      <div className="w-full shrink-0 md:w-auto">
        <Button href="/contact" size="lg" className="w-full">
          Contact
        </Button>
      </div>
    </header>
  );
}
