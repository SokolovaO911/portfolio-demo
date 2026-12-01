import Link from "next/link";

const linkStyle =
  "underline underline-offset-link hover:no-underline " +
  "focus-visible:outline-focus focus-visible:outline-canvas";

export function SiteFooter() {
  return (
    <footer className="bg-accent text-canvas">
      <div className="mx-auto flex w-full max-w-content flex-col gap-6 px-8 py-8 md:flex-row md:items-center md:justify-between md:px-6">
        <Link
          href="/"
          aria-label="Olha Sokolova, home"
          className="text-display hover:underline underline-offset-link focus-visible:outline-focus focus-visible:outline-canvas"
        >
          <span className="text-ink">S</span>D
        </Link>
        <p className="text-small">© {new Date().getFullYear()} Olha Sokolova</p>
        <ul className="flex flex-col gap-2 text-small md:flex-row md:gap-6">
          <li>
            <a href="mailto:okulevycholha@gmail.com" className={linkStyle}>
              Email
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/olha-okulevych/"
              target="_blank"
              rel="noopener"
              className={linkStyle}
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href="https://www.behance.net/olhaokulevych"
              target="_blank"
              rel="noopener"
              className={linkStyle}
            >
              Behance
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
