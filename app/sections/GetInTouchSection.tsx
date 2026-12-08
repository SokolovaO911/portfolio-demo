import Image from "next/image";
import Link from "next/link";
import aboutPhoto from "@/assets/about-photo.jpg";
import decorPaperclip from "@/assets/decor-paperclip.png";
import { ContactForm } from "./ContactForm";

export function GetInTouchSection() {
  return (
    <section id="get-in-touch" aria-labelledby="get-in-touch-title" className="grid gap-8 md:grid-cols-3 md:grid-rows-title-fill md:gap-x-8">
      <h2 id="get-in-touch-title" className="text-heading text-ink md:col-span-2 md:col-start-2 md:row-start-1">
        Have a question or a project in mind?
      </h2>
      <div className="relative md:col-span-1 md:col-start-1 md:row-span-2 md:row-start-1">
        <Image
          src={decorPaperclip}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 left-3/4 z-10 w-1/5"
        />
        <Image
          src={aboutPhoto}
          alt="Portrait of Olha Sokolova with the Eiffel Tower behind her"
          sizes="(min-width: 48em) 33vw, 100vw"
          className="aspect-portrait w-full origin-top rotate-2 object-cover md:h-full md:aspect-auto md:object-portrait"
        />
      </div>
      <div className="md:col-span-2 md:col-start-2 md:row-start-2">
        <div className="flex flex-col gap-8">
          <ContactForm />
          <p className="text-small text-ink">
            More ways to get in touch are on the{" "}
            <Link
              href="/contact"
              className="text-accent underline underline-offset-link hover:text-ink focus-visible:outline-focus focus-visible:outline-accent"
            >
              Contact page
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
