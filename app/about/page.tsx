import Image from "next/image";
import { Button } from "@/components/Button/Button";
import aboutPhoto from "@/assets/about-photo.jpg";
import decorPaperclip from "@/assets/decor-paperclip.png";

export const metadata = { title: "About — Olha Sokolova" };

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-section">
      <section id="about-intro" aria-labelledby="about-intro-title" className="grid gap-8 md:flow-root tablet:grid tablet:grid-cols-8 tablet:items-start tablet:gap-y-4">
        <div className="relative order-last mt-8 md:float-right md:order-none md:col-span-3 md:col-start-6 md:mb-4 md:ml-6 md:mt-0 md:w-about-photo tablet:float-none tablet:row-span-2 tablet:row-start-3 tablet:mb-8 tablet:ml-0 tablet:w-auto tablet:self-center lg:row-span-1 lg:row-start-2 lg:mb-0 xl:row-start-1 xl:self-center">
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
            className="aspect-portrait w-full origin-top rotate-2 object-cover"
          />
        </div>
        <div className="flex flex-col gap-6 md:contents xl:col-span-5 xl:flex xl:pr-section">
          <h1 id="about-intro-title" className="text-heading text-ink md:mb-6 tablet:col-span-8 tablet:mb-2 xl:col-auto">
            Hi, I’m Olha Sokolova, a junior UI/UX designer.
          </h1>
          <div className="flex flex-col gap-4 text-pretty text-body text-ink md:contents lg:col-span-5 lg:row-start-2 lg:flex xl:col-auto xl:row-auto">
            <p className="md:mb-4 tablet:col-span-5 tablet:mb-0 xl:col-auto">
              I have one year of studies in UI/UX and graphic design and work
              in Figma, Photoshop, Illustrator and AI design tools.
            </p>
            <div className="flex flex-col gap-4 md:contents tablet:flex tablet:col-span-5 lg:contents">
              <p className="md:mb-4 tablet:mb-0">
                I’m most inspired by projects that help people and animals. I
                have volunteered myself, and it taught me that the wish to help
                is not enough: helping has to be{" "}
                <em className="not-italic text-accent">easy to understand</em>.
              </p>
              <p className="md:mb-4 tablet:mb-0">
                An interface is the path from that wish to a real action, and I
                make it short.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="flex flex-col gap-section tablet:grid tablet:grid-cols-8 tablet:gap-x-8">
      <section id="about-experience" aria-labelledby="about-experience-title" className="flex max-w-prose flex-col gap-6 tablet:col-span-5 xl:pr-section">
        <h2 id="about-experience-title" className="text-lead text-ink">
          Experience
        </h2>
        <p className="text-pretty text-body text-ink">
          I come from marketing: before design I worked as a marketing
          specialist in advertising. During my studies I designed three
          projects on my own: FosterLink, a mobile app that connects animal
          shelters with people willing to foster (about a month); MindfullMood,
          a responsive website for taking care of your emotional state (about
          two months); and a redesign of an adventure-games company’s website
          (about two weeks). The third shows that the same approach works in
          any field.
        </p>
        <div>
          <Button
            href="/Olha_Okulevych_Resume.pdf"
            variant="secondary"
            className="w-full md:w-auto"
            download
          >
            Resume (PDF)
          </Button>
        </div>
      </section>

      <section id="about-facts" aria-labelledby="about-facts-title" className="flex max-w-prose flex-col gap-6 tablet:col-span-5 xl:pr-section">
        <h2 id="about-facts-title" className="text-lead text-ink">
          A few facts
        </h2>
        <ul className="list-disc pl-6 text-body text-ink">
          <li>I was born in Ukraine and live in Germany.</li>
          <li>In my free time I draw weird pictures.</li>
          <li>I live with a cat named Zen.</li>
        </ul>
      </section>

      <section id="about-cta" aria-labelledby="about-cta-title" className="flex max-w-prose flex-col gap-6 tablet:col-span-5 xl:pr-section">
        <p className="text-pretty text-body text-ink">
          I’m looking for a full-time job in UI/UX design in Freiburg and the
          surrounding area: remote, on-site or hybrid.
        </p>
        <h2 id="about-cta-title" className="text-heading text-ink">
          Tell me about your project
        </h2>
        <div>
          <Button href="/contact#contact-form" size="lg" className="w-full md:w-auto">
            Write to me
          </Button>
        </div>
      </section>
      </div>
    </div>
  );
}
