import { ViewTransition, type ReactNode } from "react";

/** Crossfade між сторінками. Тривалість у app/globals.css (клас page). */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}
