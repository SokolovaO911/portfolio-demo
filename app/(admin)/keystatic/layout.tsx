import { notFound } from "next/navigation";
import KeystaticApp from "./keystatic";

export default function Layout() {
  // Адмінка поки лише локальна.
  if (process.env.NODE_ENV !== "development") notFound();
  return <KeystaticApp />;
}
