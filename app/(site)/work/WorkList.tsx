import { WorkCard } from "@/components/WorkCard/WorkCard";
import { publicImage, type Work } from "@/lib/work";

type Props = { items: Work[]; surface?: "canvas" | "accent" };

/** Ряд карток кейсів: головна, /work і блок «Other projects». */
export async function WorkList({ items, surface = "canvas" }: Props) {
  const cards = await Promise.all(
    items.map(async ({ slug, entry }) => ({
      slug,
      entry,
      image: await publicImage(entry.cover),
      preview: entry.preview ? await publicImage(entry.preview) : undefined,
    })),
  );
  return (
    <ul data-reveal="items" className="grid gap-6 md:grid-cols-3">
      {cards.map(({ slug, entry, image, preview }) => (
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
            image={image}
            imageAlt={entry.coverAlt}
            preview={preview}
            previewAlt={entry.previewAlt}
            surface={surface}
            href={`/work/${slug}`}
          />
        </li>
      ))}
    </ul>
  );
}
