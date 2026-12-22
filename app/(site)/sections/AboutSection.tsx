import Image from "next/image";
import Link from "next/link";
import decorHand from "@/assets/decor-hand.png";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative mt-section flex flex-col gap-6 tablet:flex-row tablet:gap-0">
      <div aria-hidden="true" className="hidden tablet:block tablet:w-about-offset tablet:shrink-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-screen -translate-x-1/2 tablet:block"
      >
        <Image
          src={decorHand}
          alt=""
          sizes="33vw"
          className="absolute -left-1/24 top-0 w-5/16 -translate-y-1/3 -rotate-12"
        />
      </div>
      <Image
        src={decorHand}
        alt=""
        aria-hidden="true"
        sizes="50vw"
        className="pointer-events-none -mr-8 ml-auto w-2/3 -scale-x-100 md:-mt-6 md:w-1/3 tablet:hidden"
      />
      <div className="flex flex-col gap-6 tablet:flex-1">
      <h2 data-reveal="words" id="about-title" className="text-heading text-ink">
        Hi, I’m Olha Sokolova, a junior UI/UX designer.
      </h2>
      <div data-reveal="items" className="flex flex-col gap-6 text-justify text-body text-ink">
        <p>
          I have one year of experience from my studies in UI/UX and graphic
          design. I make interfaces{" "}
          <em className="not-italic text-accent">simple, clear and accessible</em>
          , so the path from the wish to help to a real action stays short.
        </p>
        <p>
          I’m now looking for a full-time job in UI/UX design in Freiburg and
          the surrounding area.
        </p>
        <p className="text-left">
          <Link
            href="/about"
            className="text-accent underline underline-offset-link hover:text-ink transition-colors duration-200 outline-accent focus-visible:outline-focus focus-visible:outline-accent"
          >
            More about me
          </Link>
        </p>
      </div>
      </div>
    </section>
  );
}
