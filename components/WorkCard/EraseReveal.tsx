"use client";

import Image from "next/image";
import type { StaticImageData } from "next/image";
import { useEffect, useRef } from "react";

type EraseRevealProps = {
  /** Верхній шар: логотип, який «стирається». */
  front: StaticImageData;
  /** Нижній шар: превʼю, яке проявляється. */
  back: StaticImageData;
  /** Опис превʼю для скрінрідера. */
  backAlt: string;
  /** Збільшити превʼю від верхнього краю (ховає низ) або від нижнього (ховає верх). */
  zoom?: "top" | "bottom";
};

/** Товщина «гумки» як частка ширини зображення. */
const BRUSH = 0.3;

/**
 * Обкладинка-логотип, яку курсор стирає, як гумка, і під нею проявляється превʼю.
 * Без JS, на touch-пристроях і за prefers-reduced-motion одразу видно превʼю.
 * Стерте лишається стертим: логотип не повертається, поки не перезавантажити сторінку.
 * Клавіатурний фокус на картці стирає логотип повністю.
 */
export function EraseReveal({ front, back, backAlt, zoom }: EraseRevealProps) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = box.current;
    const el = canvas.current;
    if (!wrap || !el) return;
    if (window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) return;
    const ctx = el.getContext("2d");
    if (!ctx) return;

    const logo = new window.Image();
    logo.src = front.src;
    let ready = false;
    let last: { x: number; y: number } | null = null;

    const drawFront = (alpha = 1) => {
      if (!ready) return;
      ctx.save();
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = alpha;
      const scale = Math.max(el.width / logo.width, el.height / logo.height);
      const w = logo.width * scale;
      const h = logo.height * scale;
      ctx.drawImage(logo, (el.width - w) / 2, (el.height - h) / 2, w, h);
      ctx.restore();
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      el.width = Math.round(rect.width * dpr);
      el.height = Math.round(rect.height * dpr);
      drawFront();
    };

    const point = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const k = el.width / rect.width;
      return { x: (event.clientX - rect.left) * k, y: (event.clientY - rect.top) * k };
    };

    const onLeave = () => {
      last = null;
    };

    const onEnter = (event: PointerEvent) => {
      last = point(event);
    };

    const onMove = (event: PointerEvent) => {
      const p = point(event);
      const from = last ?? p;
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = el.width * BRUSH;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      ctx.restore();
      last = p;
    };

    const onFocus = () => {
      ctx.clearRect(0, 0, el.width, el.height);
    };

    logo.onload = () => {
      ready = true;
      resize();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(wrap);

    const card = el.closest("a") ?? wrap;
    card.addEventListener("pointerenter", onEnter as EventListener);
    card.addEventListener("pointermove", onMove as EventListener);
    card.addEventListener("pointerleave", onLeave);
    card.addEventListener("focus", onFocus);
    
    return () => {
      observer.disconnect();
      card.removeEventListener("pointerenter", onEnter as EventListener);
      card.removeEventListener("pointermove", onMove as EventListener);
      card.removeEventListener("pointerleave", onLeave);
      card.removeEventListener("focus", onFocus);
    };
  }, [front.src]);

  return (
    <div ref={box} className="relative aspect-cover w-full overflow-hidden">
      <Image
        src={back}
        alt={backAlt}
        sizes="(min-width: 48em) 33vw, 100vw"
        className={`absolute inset-0 size-full object-cover object-top ${
          zoom === "top" ? "origin-top scale-110" : zoom === "bottom" ? "origin-bottom scale-110" : ""
        }`}
      />
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />
    </div>
  );
}
