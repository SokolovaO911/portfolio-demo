"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

/*
  Рух усередині сторінки. Сторінка лишається серверною і лише позначає елементи:
  - data-intro="fade|words|photo" і data-step="0…4": перший екран, по черзі;
  - data-reveal="fade|words|photo|line|items": поява при скролі, один раз
    (items: по черзі виходять прямі нащадки);
  - data-parallax: легкий рух за скролом.
  Приховування до старту описане в app/globals.css.
*/

const DURATION = 0.7;
const STEP = 0.2; // пауза між кроками першого екрана: увесь вихід до 1,5 с
const STAGGER = 0.1; // пауза між сусідніми елементами при скролі
const AFTER_INTRO = 0.5; // затримка для того, що видно одразу під першим екраном

function play(el: HTMLElement, kind: string, delay: number, reduce: boolean) {
  const to = { opacity: 1, duration: DURATION, delay, ease: "power2.out" };

  if (reduce) {
    // Зменшений рух: лише проявлення на місці.
    gsap.fromTo(el, { opacity: 0 }, to);
  } else if (kind === "words") {
    const split = SplitText.create(el, { type: "words" });
    gsap.set(el, { opacity: 1 });
    gsap.fromTo(
      split.words,
      { opacity: 0, y: "0.6em" },
      { ...to, y: 0, duration: 0.6, stagger: { amount: 0.3 }, onComplete: () => split.revert() },
    );
  } else if (kind === "photo") {
    gsap.set(el, { opacity: 1 });
    gsap.fromTo(
      el,
      { clipPath: "inset(0% 0% 100% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, delay, ease: "power2.out", clearProps: "clipPath" },
    );
  } else if (kind === "line") {
    gsap.set(el, { opacity: 1 });
    gsap.fromTo(el, { scaleX: 0 }, { ...to, scaleX: 1, clearProps: "transform" });
  } else {
    gsap.fromTo(el, { opacity: 0, y: 40 }, { ...to, y: 0, clearProps: "transform" });
  }
}

export function PageMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const scope = root.current;
      if (!scope || !contextSafe) return;
      // Скасовує запобіжник з globals.css: скрипт завантажився, рух керований.
      document.documentElement.dataset.motionReady = "";

      const mm = gsap.matchMedia(scope);
      mm.add(
        { all: "all", reduce: "(prefers-reduced-motion: reduce)" },
        (context) => {
          const reduce = Boolean(context.conditions?.reduce);

          scope.querySelectorAll<HTMLElement>("[data-intro]").forEach((el) => {
            play(el, el.dataset.intro!, Number(el.dataset.step ?? 0) * STEP, reduce);
          });

          const kinds = new Map<HTMLElement, string>();
          scope.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
            const kind = el.dataset.reveal!;
            if (kind !== "items") kinds.set(el, kind);
            else Array.from(el.children).forEach((child) => kinds.set(child as HTMLElement, "fade"));
          });

          const shown = new Set<HTMLElement>();
          const openedAt = performance.now();
          let frame = 0;

          // Після переходу Next прокручує сторінку вгору трохи пізніше за монтування,
          // тому тригери створюються з наступного кадру.
          const createTriggers = contextSafe(() => {
            ScrollTrigger.batch([...kinds.keys()], {
              start: "top 92%",
              once: true,
              onEnter: contextSafe((batch: Element[]) => {
                const base = performance.now() - openedAt < 300 ? AFTER_INTRO : 0;
                (batch as HTMLElement[])
                  .filter((el) => !shown.has(el))
                  .forEach((el, i) => {
                    shown.add(el);
                    play(el, kinds.get(el)!, base + Math.min(i, 5) * STAGGER, reduce);
                  });
              }) as (elements: Element[]) => void,
            });

            if (!reduce) {
              scope.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
                gsap.fromTo(
                  el,
                  { y: 24 },
                  {
                    y: -24,
                    ease: "none",
                    scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
                  },
                );
              });
            }
          });
          frame = requestAnimationFrame(() => {
            frame = requestAnimationFrame(createTriggers);
          });

          // Фокус з клавіатури не чекає скролу: елемент видно одразу.
          const onFocus = (event: FocusEvent) => {
            for (const el of kinds.keys()) {
              if (!shown.has(el) && el.contains(event.target as Node)) {
                shown.add(el);
                gsap.set(el, { opacity: 1 });
              }
            }
          };
          scope.addEventListener("focusin", onFocus);

          return () => {
            cancelAnimationFrame(frame);
            scope.removeEventListener("focusin", onFocus);
          };
        },
      );
    },
    { scope: root },
  );

  return (
    <div ref={root} className="flex flex-col gap-section">
      {children}
    </div>
  );
}
