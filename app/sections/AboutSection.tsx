import Image from "next/image";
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
          className="absolute -left-1/24 top-0 w-5/16 -translate-y-1/4 -rotate-12"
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
      <h2 id="about-title" className="text-heading text-ink">
        Hi, I’m Olha, a junior UI/UX designer.
      </h2>
      <div className="flex max-w-prose flex-col gap-6 hyphens-auto text-justify text-body text-ink">
        <p>
          I have one year of experience from my studies in UI/UX and graphic
          design.
        </p>
        <p>
          I’m most inspired by projects that help people and animals. I have
          volunteered myself, and it showed me that the wish to help is not
          enough: the process has to be{" "}
          <em className="not-italic text-accent">simple, clear and accessible</em>
          . An interface is the path from the wish to a real action, and I make
          that path short.
        </p>
        <p>
          My third project, a redesign for an adventure-games company, shows
          that the same approach works in any field.
        </p>
        <p>
          I’m now looking for a full-time job in UI/UX design in Freiburg and
          the surrounding area: remote, on-site or hybrid.
        </p>
        <p className="text-left">
          <span className="text-caption uppercase text-ink-muted">Tools</span>
          <br />
          Figma, Photoshop, Illustrator
        </p>
      </div>
      </div>
    </section>
  );
}
