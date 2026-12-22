import { PageTransition } from "@/app/(site)/motion/PageTransition";
import { PageMotion } from "@/app/(site)/motion/PageMotion";
import { pageMeta } from "@/lib/seo";
import { getPublishedWork } from "@/lib/work";
import { WorkList } from "./WorkList";

export const metadata = pageMeta(
  "Projects — Olha Sokolova",
  "UI/UX design case studies by Olha Sokolova.",
);

export default async function ProjectsPage() {
  const items = await getPublishedWork();
  return (
    <PageTransition>
      <PageMotion>
          <h1 data-intro="words" data-step="0" className="text-heading text-ink">Projects</h1>
          <WorkList items={items} />
    
      </PageMotion>
    </PageTransition>
  );
}
