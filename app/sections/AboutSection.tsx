import Image from "next/image";
import decorHand from "@/assets/decor-hand.png";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative flex flex-col gap-6 tablet:flex-row tablet:gap-0">
      <div aria-hidden="true" className="hidden tablet:block tablet:w-about-offset tablet:shrink-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-screen -translate-x-1/2 tablet:block"
      >
        <Image
          src={decorHand}
          alt=""
          sizes="33vw"
          className="absolute -left-1/24 top-0 w-5/16 -rotate-12"
        />
      </div>
      <Image
        src={decorHand}
        alt=""
        aria-hidden="true"
        sizes="50vw"
        className="pointer-events-none -mr-8 ml-auto w-1/2 -scale-x-100 tablet:hidden"
      />
      <div className="flex flex-col gap-6 tablet:flex-1">
      <h2 id="about-title" className="text-heading text-ink">
        Hi, I’m Olha, a junior UI/UX designer.
      </h2>
      <div className="flex flex-col gap-4 hyphens-auto text-justify text-body text-ink">
        <p>
          I work in Figma, Photoshop and Illustrator. I have one year of
          experience from my studies in UI/UX and graphic design.
        </p>
        <p>
          What inspires me most are projects that help people and animals. I
          know this field not only from the outside: I have volunteered
          myself.
        </p>
        <p>
          That showed me that the wish to help is not enough: the process of
          helping has to be{" "}
          <em className="not-italic text-accent">simple, clear and accessible</em>
          . People get involved more willingly when they understand what is
          asked of them, and this is where my work begins: an interface is the
          path from the wish to help to a real action, and I try to make that
          path short and clear.
        </p>
        <p>
          Despite my love for social projects, I don’t limit myself to them.
          My third project, a redesign of the website of a company that runs
          adventure games, shows that the same approach works in any field.
        </p>
        <p>
          I’m now looking for a full-time job in UI/UX design in Freiburg and
          the surrounding area: remote, on-site or hybrid.
        </p>
      </div>
      </div>
    </section>
  );
}
