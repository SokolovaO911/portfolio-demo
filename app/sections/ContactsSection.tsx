import Image from "next/image";
import Link from "next/link";
import { CopyEmailButton } from "./CopyEmailButton";
import decorHand from "@/assets/decor-hand-contact.png";

const linkStyle =
  "text-accent underline underline-offset-link hover:text-ink " +
  "focus-visible:outline-focus focus-visible:outline-accent";

export function ContactsSection() {
  return (
    <section id="contacts" aria-labelledby="contacts-title" className="relative flex flex-col gap-section py-section">
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <h2 id="contacts-title" className="text-heading text-accent">Let’s connect</h2>
        <p className="max-w-prose hyphens-auto lg:max-w-1/2 xl:max-w-prose text-justify text-body text-ink">
          I’d be glad to tell you about my projects and learn more about your
          team.
        </p>
      </div>

      <div className="flex flex-col gap-4 text-body text-ink">
        <CopyEmailButton email="okulevycholha@gmail.com" linkClassName={linkStyle} />
        <Link href="/contact" className={linkStyle}>
          More ways to get in touch
        </Link>
      </div>
    </div>
    <Image
      src={decorHand}
      alt=""
      aria-hidden="true"
      sizes="100vw"
      className="pointer-events-none -mr-8 ml-auto w-full translate-x-1/6 md:hidden"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-screen -translate-x-1/2 md:block"
    >
      <Image
        src={decorHand}
        alt=""
        sizes="52vw"
        className="absolute bottom-0 right-0 w-1/2 translate-x-1/5 translate-y-1/3"
      />
    </div>
    </section>
  );
}
