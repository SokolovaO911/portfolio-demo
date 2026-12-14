import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import { cookies, draftMode } from "next/headers";
import { createReader } from "@keystatic/core/reader";
import { createGitHubReader } from "@keystatic/core/reader/github";
import { imageSize } from "image-size";
import type { StaticImageData } from "next/image";
import config from "../keystatic.config";

// Кейси з Keystatic. Відвідувачі чернеток не бачать; у режимі превʼю кейси читаються з GitHub.
const REPO = "SokolovaO911/portfolio-demo";
const localReader = createReader(process.cwd(), config);

/** Останній коміт і вхід GitHub для превʼю. null: звичайний режим або входу немає. */
const previewSource = cache(async () => {
  if (!(await draftMode()).isEnabled) return null;
  const token = (await cookies()).get("keystatic-gh-access-token")?.value;
  if (!token) return null;
  const response = await fetch(`https://api.github.com/repos/${REPO}/commits/main`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github.sha" },
    cache: "no-store",
  });
  if (!response.ok) return null;
  return { token, ref: await response.text() };
});

/** Картинка зі справжніми шириною й висотою: з public/, а в превʼю з GitHub. */
export async function publicImage(src: string): Promise<StaticImageData> {
  const preview = await previewSource();
  if (preview) {
    const url = `https://raw.githubusercontent.com/${REPO}/${preview.ref}/public${src}`;
    const response = await fetch(url);
    if (response.ok) {
      const { width, height } = imageSize(new Uint8Array(await response.arrayBuffer()));
      return { src: url, width, height };
    }
  }
  const file = path.join(process.cwd(), "public", decodeURIComponent(src));
  const { width, height } = imageSize(fs.readFileSync(file));
  return { src, width, height };
}

const byOrder = <T extends { entry: { order: number | null } }>(items: T[]) =>
  [...items].sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0));

/** Опубліковані кейси з файлів збірки (для списку адрес під час збірки). */
export async function getBuiltWork() {
  const all = await localReader.collections.work.all();
  return byOrder(all.filter(({ entry }) => !entry.draft));
}

/** Кейси для сторінок. У превʼю разом із чернетками. */
export async function getPublishedWork() {
  const preview = await previewSource();
  if (!preview) return getBuiltWork();
  const reader = createGitHubReader(config, { repo: REPO, ...preview });
  return byOrder(await reader.collections.work.all());
}

export type Work = Awaited<ReturnType<typeof getBuiltWork>>[number];
