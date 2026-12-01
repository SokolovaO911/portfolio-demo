import Image from "next/image";
import { Button } from "@/components/Button/Button";
import { WorkCard } from "@/components/WorkCard/WorkCard";
import heroPhoto from "@/assets/hero-photo.jpg";
import decorSquiggle from "@/assets/decor-squiggle.png";
import { projects } from "./projects/data";
import { AboutSection } from "./sections/AboutSection";
import { ContactsSection } from "./sections/ContactsSection";
import { GetInTouchSection } from "./sections/GetInTouchSection";

export default function Home() {
  return (
    <>
      <section id="hero" className="flex flex-col gap-8 md:grid md:grid-cols-8 md:gap-x-0 md:pb-section tablet:flex tablet:flex-row tablet:items-start tablet:gap-0 lg:items-stretch">
        <div className="flex md:col-span-3 tablet:w-hero-photo tablet:shrink-0 tablet:self-center lg:self-start">
          <div aria-hidden="true" className="w-8 shrink-0 tablet:w-3/19">
            <Image
              src={decorSquiggle}
              alt=""
              className="pointer-events-none h-full w-full object-fill tablet:object-contain tablet:object-left"
            />
          </div>
          <Image
            src={heroPhoto}
            alt="Portrait of Olha Sokolova"
            priority
            sizes="(min-width: 48em) 27vw, 100vw"
            className="aspect-portrait w-full min-w-0 flex-1 object-cover md:w-auto"
          />
        </div>
        <div aria-hidden="true" className="hidden tablet:block tablet:w-hero-gap tablet:shrink-0" />
        <div className="flex flex-col gap-8 md:contents tablet:flex tablet:flex-1 tablet:gap-6 lg:justify-between lg:py-8">
          <div className="flex flex-col gap-8 md:col-span-5 md:self-start md:pl-8 tablet:contents">
            <p className="text-lead text-ink">
              Olha Sokolova
              <br />
              Junior UI/UX Designer
            </p>
            <h1 className="text-heading text-ink">
              I design apps and platforms with{" "}
              <em className="not-italic text-accent">social impact</em>
            </h1>
          </div>
          <p className="text-lead text-ink md:col-span-8">
            I design apps for non-profits and socially responsible businesses. Fewer steps between the wish to help and a real action.
          </p>
        </div>
      </section>

      <section
        id="projects"
        aria-labelledby="home-projects"
        className="relative flex flex-col gap-6 py-section md:px-6"
      >
        <h2 id="home-projects" className="sr-only">
          Projects
        </h2>
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-1/2 top-0 w-screen -translate-x-1/2 bg-accent md:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 top-0 hidden w-screen -translate-x-1/2 md:block"
        >
          <div className="absolute inset-0 bg-accent" />
        </div>
        <div className="relative md:left-1/2 md:flex md:w-screen md:-translate-x-1/2">
        <div aria-hidden="true" className="hidden w-cards-offset shrink-0 md:block" />
        <ul className="grid gap-6 md:w-cards md:grid-cols-3">
          {projects.map((project) => (
            <li key={project.slug} className="flex">
              <WorkCard
                className="w-full"
                title={project.title}
                meta={project.cardMeta}
                description={project.cardDescription}
                tags={project.cardTags}
                linkLabel="View case study"
                image={project.cover}
                imageAlt={project.coverAlt}
                imagePosition={project.coverPosition}
                preview={project.caseImage}
                previewAlt={project.caseImageAlt}
                previewZoom={project.previewZoom}
                surface="accent"
                href={`/projects/${project.slug}`}
              />
            </li>
          ))}
        </ul>
        </div>
        <div className="relative grid gap-6 md:mt-section md:grid-cols-2 md:justify-center md:gap-8 md:self-center">
          <Button href="/#get-in-touch" size="lg" surface="accent" className="w-full">
            Write to me
          </Button>
          <Button href="/#about" size="lg" variant="secondary" surface="accent" className="w-full">
            About me
          </Button>
        </div>
      </section>
      <AboutSection />
      <ContactsSection />
      <GetInTouchSection />
    </>
  );
}
