"use client";

import { usePathname } from "next/navigation";
import { Button } from "@/components/Button/Button";
import { Navigation } from "@/components/Navigation/Navigation";
import type { NavigationProps } from "@/components/Navigation/Navigation";

/** Меню шапки: подсвечивает пункт текущей страницы. */
export function SiteNav(props: Omit<NavigationProps, "activeHref">) {
  const pathname = usePathname();
  const activeHref = pathname.startsWith("/projects") ? "/#projects" : pathname;
  return <Navigation {...props} activeHref={activeHref} />;
}

/** Кнопка «Contact» у шапці: на сторінці /contact позначена aria-current. */
export function SiteContactButton() {
  const pathname = usePathname();
  return (
    <Button
      href="/contact"
      size="lg"
      className="w-full"
      aria-current={pathname === "/contact" ? "page" : undefined}
    >
      Contact
    </Button>
  );
}
