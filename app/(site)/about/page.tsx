import { PageTransition } from "@/app/(site)/motion/PageTransition";
import { PageMotion } from "@/app/(site)/motion/PageMotion";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { Button } from "@/components/Button/Button";
import aboutPhoto from "@/assets/about-photo.jpg";
import decorPaperclip from "@/assets/decor-paperclip.png";

export const metadata = pageMeta(
  "About — Olha Sokolova",
  "About Olha Sokolova, a junior UI/UX designer looking for a full-time job in Freiburg and the surrounding area.",
);

function Portrait({ className, intro }: { className: string; intro?: boolean }) {
  const photo = intro ? { "data-intro": "photo", "data-step": 2 } : { "data-reveal": "photo" };
  return (
    <div data-parallax className={`relative ${className}`}>
      <Image
        src={decorPaperclip}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 left-3/4 z-10 w-1/5"
      />
      <Image
        src={aboutPhoto}
        {...photo}
        alt="Portrait of Olha Sokolova with the Eiffel Tower behind her"
        sizes="(min-width: 48em) 33vw, 100vw"
        className="aspect-portrait w-full origin-top rotate-2 object-cover"
      />
    </div>
  );
}

export default function AboutPage() {
  return (
    <PageTransition>
      <PageMotion>
        <div className="flex flex-col gap-6 md:grid md:grid-cols-8 md:items-start md:gap-x-8 md:gap-y-6">
          <h1 data-intro="words" data-step="0" id="about-intro-title" className="text-heading text-ink md:col-span-8">
            Hi, I’m Olha Sokolova, a junior UI/UX designer.
          </h1>
          <div className="flex flex-col gap-section md:contents">
            <section data-intro="fade" data-step="1" id="about-intro" aria-labelledby="about-intro-title" className="flex flex-col gap-4 text-pretty text-body text-ink md:col-span-5 md:col-start-1 md:row-start-2 xl:pr-section">
              <p>
                I have one year of studies in UI/UX and graphic design and work
                in Figma, Photoshop, Illustrator and AI design tools.
              </p>
              <p>
                I’m most inspired by projects that help people and animals. I
                have volunteered myself, and it taught me that the wish to help
                is not enough: helping has to be{" "}
                <em className="not-italic text-accent">easy to understand</em>.
              </p>
              <p>
                An interface is the path from that wish to a real action, and I
                make it short.
              </p>
            </section>

            <Portrait className="md:hidden" />

    <section id="about-experience" aria-labelledby="about-experience-title" className="flex max-w-prose flex-col gap-6 md:col-span-5 md:col-start-1 md:row-start-3 md:mt-8 xl:pr-section">
            <h2 data-reveal="words" id="about-experience-title" className="text-lead text-ink">
              Experience
            </h2>
            <p data-reveal="fade" className="text-pretty text-body text-ink">
              I come from marketing: before design I worked as a marketing
              specialist in advertising. During my studies I designed three
              projects on my own: FosterLink, a mobile app that connects animal
              shelters with people willing to foster; MindfullMood, a responsive
              website for taking care of your emotional state; and a redesign of
              an adventure-games company’s website. The third shows that the same
              approach works in any field.
            </p>
            <div data-reveal="fade">
              <Button
                href="/Olha_Okulevych_Resume.pdf"
                variant="secondary"
                size="lg"
                className="w-full md:w-auto"
                download
              >
                Resume (PDF)
              </Button>
            </div>
          </section>

          <section id="about-facts" aria-labelledby="about-facts-title" className="flex max-w-prose flex-col gap-6 md:col-span-5 md:col-start-1 md:row-start-4 md:mt-8 xl:pr-section">
            <h2 data-reveal="words" id="about-facts-title" className="text-lead text-ink">
              A few facts
            </h2>
            <ul data-reveal="items" className="list-disc pl-6 text-body text-ink">
              <li>I was born in Ukraine and live in Germany.</li>
              <li>In my free time I draw weird pictures.</li>
              <li>I live with a cat named Zen.</li>
            </ul>
          </section>

          <section id="about-cta" aria-labelledby="about-cta-title" className="flex flex-col gap-6 md:col-span-8 md:col-start-1 md:row-start-5 md:mt-8">
            <p data-reveal="fade" className="text-pretty text-body text-ink">
              I’m looking for a full-time job in UI/UX design in Freiburg and the
              surrounding area: remote, on-site or hybrid.
            </p>
            <h2 data-reveal="words" id="about-cta-title" className="text-lead text-ink">
              Tell me about your project
            </h2>
            <div data-reveal="fade">
              <Button href="/contact#contact-form" size="lg" className="w-full md:w-auto">
                Write to me
              </Button>
            </div>
          </section>
          </div>
          <Portrait intro className="hidden md:col-span-3 md:col-start-6 md:row-span-2 md:row-start-2 md:mt-6 md:block" />
        </div>
      </PageMotion>
    </PageTransition>
  );
}
