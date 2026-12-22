import Image from "next/image";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import { EraseReveal } from "./EraseReveal";

export type WorkCardProps = {
  /** Назва роботи. */
  title: string;
  /** Короткий опис: для кого продукт і що він дає. */
  description: string;
  /** Обкладинка, імпортована з теки assets. */
  image: StaticImageData;
  /** Опис обкладинки для скрінрідера. */
  imageAlt: string;
  /** Яку частину обкладинки лишати при обрізанні: верх або центр. */
  imagePosition?: "top" | "center";
  /** Адреса сторінки кейсу. */
  href: string;
  /** Фон, на якому лежить картка: на жовтому (accent) фокус показується темним контуром. */
  surface?: "canvas" | "accent";
  /** Показувати назву текстом. Якщо обкладинка вже містить назву (логотип), вимкніть: назва лишається для скрінрідера. */
  showTitle?: boolean;
  /** Превʼю роботи (необовʼязково): проявляється, коли курсор «стирає» обкладинку. */
  preview?: StaticImageData;
  /** Опис превʼю для скрінрідера. */
  previewAlt?: string;
  /** Збільшення превʼю від верхнього або нижнього краю. */
  previewZoom?: "top" | "bottom";
  /** Рядок навичок під описом, наприклад «User Research · UI Design». */
  tags?: string;
  /** Підпис посилання під описом, наприклад «View case study». Якщо задано, стрілка біля опису не показується. */
  linkLabel?: string;
  /** Рядок над описом: тип і термін, наприклад «Mobile app · 1 month». */
  meta?: string;
  /** Твоя роль у проєкті, наприклад «UI/UX design». */
  role?: string;
  /** Для ряду карток: назва, дані, опис і навички стоять на одній висоті в сусідніх картках (від 768 px). */
  aligned?: boolean;
  /** Додаткові класи для розміщення (ширина, відступи зовні). */
  className?: string;
};

const card =
  "group flex flex-col gap-4 rounded-card border border-accent bg-accent p-4 text-canvas font-sans " +
  "hover:bg-canvas hover:text-ink " +
  "transition duration-200 ease-out motion-safe:hover:-translate-y-2 motion-safe:active:translate-y-0 " +
  "focus-visible:outline-focus";

const focusBySurface = {
  canvas: "outline-accent focus-visible:outline-accent",
  accent: "outline-canvas focus-visible:outline-canvas",
};

/**
 * Клікабельна картка роботи: обкладинка, назва, короткий опис.
 * Уся картка є одним посиланням на сторінку кейсу.
 */
export function WorkCard({
  title,
  description,
  image,
  imageAlt,
  imagePosition = "center",
  surface = "canvas",
  showTitle = true,
  meta,
  role,
  aligned = false,
  preview,
  previewAlt = "",
  previewZoom,
  tags,
  linkLabel,
  href,
  className = "",
}: WorkCardProps) {
  return (
    <Link href={href} className={[card, aligned && "md:row-span-7 md:grid md:grid-rows-subgrid md:gap-y-2", focusBySurface[surface], className].filter(Boolean).join(" ")}>
      <span className="block overflow-hidden">
        <span className="block transition duration-300 ease-out motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105">
          {preview ? (
            <EraseReveal front={image} back={preview} backAlt={previewAlt} zoom={previewZoom} />
          ) : (
            <Image
              src={image}
              alt={imageAlt}
              sizes="(min-width: 48em) 33vw, 100vw"
              className={`aspect-cover w-full object-cover ${imagePosition === "top" ? "object-top" : "object-center"}`}
            />
          )}
        </span>
      </span>
      <span className={aligned ? "flex flex-1 flex-col gap-2 md:contents" : "flex flex-1 flex-col gap-2"}>
        <span className={showTitle ? "block text-lead" : "sr-only"}>{title}</span>
        {meta ? (
          <span className="block text-caption uppercase">{meta}</span>
        ) : null}
        {role ? <span className="block text-note">{role}</span> : null}
        {linkLabel ? (
          <>
            <span className="block text-body">{description}</span>
            {tags ? <span className="block text-note">{tags}</span> : null}
            <span className="mt-auto block pt-2 text-body font-semibold">
              {linkLabel} <span aria-hidden="true">→</span>
            </span>
          </>
        ) : (
          <span className="block text-small">
            {description} <span aria-hidden="true">→</span>
          </span>
        )}
      </span>
    </Link>
  );
}
