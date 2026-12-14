import { notFound } from "next/navigation";

// Будь-яка невідома адреса показує 404 у стилі сайту (app/(site)/not-found.tsx).
export default function MissingPage() {
  notFound();
}
