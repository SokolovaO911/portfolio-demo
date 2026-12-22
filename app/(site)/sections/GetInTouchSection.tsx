import Image from "next/image";
import Link from "next/link";
import decorHand from "@/assets/decor-hand-contact.png";
import { ContactForm } from "./ContactForm";

export function GetInTouchSection() {
  return (
    <section id="get-in-touch" aria-labelledby="get-in-touch-title" className="relative flex flex-col gap-8">
      <h2 data-reveal="words" id="get-in-touch-title" className="text-heading text-ink">
        Have a question or a project in mind?
      </h2>
      <div data-reveal="items" className="flex max-w-prose flex-col gap-8">
        <ContactForm />
        <p className="text-small text-ink">
          More ways to get in touch are on the{" "}
          <Link
            href="/contact"
            className="text-accent underline underline-offset-link hover:text-ink transition-colors duration-200 outline-accent focus-visible:outline-focus focus-visible:outline-accent"
          >
            Contact page
          </Link>
          .
        </p>
      </div>
      <Image
        src={decorHand}
        alt=""
        aria-hidden="true"
        sizes="100vw"
        className="pointer-events-none -mr-8 ml-auto w-full translate-x-1/6 md:-mr-6 md:w-1/2 lg:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-screen -translate-x-1/2 lg:block"
      >
        <Image
          src={decorHand}
          alt=""
          sizes="52vw"
          className="absolute bottom-0 right-0 w-1/2 translate-x-1/8 translate-y-1/4"
        />
      </div>
    </section>
  );
}
