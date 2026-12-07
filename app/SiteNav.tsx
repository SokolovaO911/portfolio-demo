"use client";

import { usePathname } from "next/navigation";
import { Navigation } from "@/components/Navigation/Navigation";
import type { NavigationProps } from "@/components/Navigation/Navigation";

/** Меню шапки: подсвечивает пункт текущей страницы. */
export function SiteNav(props: Omit<NavigationProps, "activeHref">) {
  const pathname = usePathname();
  const activeHref = pathname.startsWith("/projects") ? "/#projects" : pathname;
  return <Navigation {...props} activeHref={activeHref} />;
}
