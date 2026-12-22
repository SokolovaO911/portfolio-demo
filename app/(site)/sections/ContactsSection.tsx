import Link from "next/link";
import { CopyEmailButton } from "./CopyEmailButton";

const linkStyle =
  "text-accent underline underline-offset-link hover:text-ink transition-colors duration-200 outline-accent " +
  "focus-visible:outline-focus focus-visible:outline-accent";

export function ContactsSection() {
  return (
    <section id="contacts" aria-labelledby="contacts-title" className="flex flex-col gap-section py-section">
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <h2 data-reveal="words" id="contacts-title" className="text-heading text-accent">Let’s connect</h2>
        <p data-reveal="fade" className="max-w-prose hyphens-auto text-justify text-body text-ink">
          I’d be glad to tell you about my projects and learn more about your
          team.
        </p>
      </div>

      <div data-reveal="items" className="flex flex-col gap-4 text-body text-ink">
        <CopyEmailButton email="okulevycholha@gmail.com" linkClassName={linkStyle} />
        <p>
          <Link href="/contact" className={linkStyle}>
            More ways to get in touch
          </Link>
        </p>
      </div>
    </div>
    </section>
  );
}
