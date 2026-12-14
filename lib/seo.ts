import type { Metadata } from "next";

export const SITE_URL = "https://portfolio-demo-beta-eight.vercel.app";

/**
 * Заголовок, опис і картка посилання для сторінки.
 * openGraph сторінки повністю замінює загальний, тому картинка задається завжди.
 */
export function pageMeta(title: string, description: string, image = "/og-default.jpg"): Metadata {
  return {
    title,
    description,
    openGraph: { title, description, images: [image], type: "website" },
  };
}
