import { PageTransition } from "@/app/(site)/motion/PageTransition";
import { PageMotion } from "@/app/(site)/motion/PageMotion";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button/Button";
import { pageMeta } from "@/lib/seo";
import { getBuiltWork, getPublishedWork } from "@/lib/work";
import { WorkList } from "../WorkList";
import { CaseContent } from "./CaseContent";

type Params = { slug: string };

// Адреси, яких немає в списку (зокрема чернетки без превʼю), показують «не знайдено».
export async function generateStaticParams(): Promise<Params[]> {
  return (await getBuiltWork()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const item = (await getPublishedWork()).find((work) => work.slug === slug);
  if (!item) return {};
  const { title, description, ogImage } = item.entry;
  return pageMeta(`${title} — Olha Sokolova`, description, ogImage ?? undefined);
}

const linkStyle =
  "text-lead text-accent underline underline-offset-link hover:text-ink transition-colors duration-200 outline-accent " +
  "focus-visible:outline-focus focus-visible:outline-accent";

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const items = await getPublishedWork();
  const index = items.findIndex((work) => work.slug === slug);
  if (index === -1) notFound();

  const { entry } = items[index];
  const others = items.filter((work) => work.slug !== slug);
  const next = items.length > 1 ? items[(index + 1) % items.length] : null;
  const { node } = await entry.content();

  const meta = [
    { label: "Type", value: entry.type },
    { label: "Role", value: entry.role },
    { label: "Year", value: String(entry.year) },
    { label: "Duration", value: entry.duration },
    { label: "Tools", value: entry.tools },
  ].filter((item) => item.value);

  return (
    <PageTransition>
      <PageMotion key={slug}>
          <div className="flex flex-col gap-6">
            <div data-intro="fade" data-step="0" className="flex flex-col">
              <Link href="/work" className={`${linkStyle} text-center md:self-start md:text-left`}>
                ← All projects
              </Link>
            </div>
            <h1 data-intro="words" data-step="1" className="text-heading text-ink">{entry.title}</h1>
            <span data-reveal="line" aria-hidden="true" className="block origin-left border-t border-line" />
            <dl data-reveal="items" className="grid gap-6 md:grid-cols-3">
              {meta.map((item) => (
                <div key={item.label} className="flex flex-col gap-2">
                  <dt className="text-caption uppercase text-accent">{item.label}</dt>
                  <dd className="text-small text-ink">{item.value}</dd>
                </div>
              ))}
            </dl>
            <span data-reveal="line" aria-hidden="true" className="block origin-left border-t border-line" />
          </div>

          <CaseContent node={node} />

          {others.length > 0 ? (
            <section aria-labelledby="other-projects" className="flex flex-col gap-6">
              <h2 data-reveal="words" id="other-projects" className="text-lead text-ink">
                Other projects
              </h2>
              <WorkList items={others} />
            </section>
          ) : null}

          <div data-reveal="fade" className="flex flex-col gap-6 md:flex-row md:flex-wrap md:items-center md:justify-center">
            <Button href="/" variant="secondary" size="lg" className="w-full md:w-auto">
              Back to home
            </Button>
            {next ? (
              <Link href={`/work/${next.slug}`} className={`text-center ${linkStyle}`}>
                Next project<span className="sr-only">: {next.entry.title}</span> →
              </Link>
            ) : null}
          </div>
    
      </PageMotion>
    </PageTransition>
  );
}
