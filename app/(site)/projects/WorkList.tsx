import { WorkCard } from "@/components/WorkCard/WorkCard";
import { publicImage, type Work } from "@/lib/work";

type Props = { items: Work[]; surface?: "canvas" | "accent" };

/** Ряд карток кейсів: головна, /projects і блок «Other projects». */
export function WorkList({ items, surface = "canvas" }: Props) {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {items.map(({ slug, entry }) => (
        <li key={slug} className="flex md:row-span-7 md:grid md:grid-rows-subgrid md:gap-y-2">
          <WorkCard
            aligned
            className="w-full"
            title={entry.title}
            meta={[entry.platform, entry.duration, entry.year].filter(Boolean).join(" · ")}
            role={entry.role}
            description={entry.description}
            tags={entry.tags.join(" · ")}
            linkLabel="View case study"
            image={publicImage(entry.cover)}
            imageAlt={entry.coverAlt}
            preview={entry.preview ? publicImage(entry.preview) : undefined}
            previewAlt={entry.previewAlt}
            surface={surface}
            href={`/projects/${slug}`}
          />
        </li>
      ))}
    </ul>
  );
}
