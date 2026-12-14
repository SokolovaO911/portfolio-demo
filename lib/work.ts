import fs from "node:fs";
import path from "node:path";
import { createReader } from "@keystatic/core/reader";
import { imageSize } from "image-size";
import type { StaticImageData } from "next/image";
import config from "../keystatic.config";

// Кейси з Keystatic. Чернетки сайт не бачить ніде.
const reader = createReader(process.cwd(), config);

/** Картинка з public/ разом зі справжніми шириною й висотою з файлу. */
export function publicImage(src: string): StaticImageData {
  const file = path.join(process.cwd(), "public", decodeURIComponent(src));
  const { width, height } = imageSize(fs.readFileSync(file));
  return { src, width, height };
}

export async function getPublishedWork() {
  const all = await reader.collections.work.all();
  return all
    .filter(({ entry }) => !entry.draft)
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0));
}

export type Work = Awaited<ReturnType<typeof getPublishedWork>>[number];
