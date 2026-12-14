# portfolio-demo

Сайт-портфолио Olha Sokolova, junior UI/UX дизайнера. Одна сторінка з блоками Hero, About, Projects, Contacts і Get in touch, плюс сторінки кейсів. Next.js (App Router), TypeScript, Tailwind CSS v4, Storybook.

## Посилання

- Сайт: <https://portfolio-demo-beta-eight.vercel.app/>
- Storybook (дизайн-система): <https://portfolio-demo-beta-eight.vercel.app/storybook/>
- Репозиторій: <https://github.com/SokolovaO911/portfolio-demo>
- План сайту: [docs/site-plan.md](docs/site-plan.md)

## Запуск

```bash
npm install
npm run dev          # сайт на http://localhost:3000
npm run storybook    # Storybook на http://localhost:6006
npm run build        # збирає Storybook у public/storybook і сайт
npm run lint
```

## Дизайн-система

Усі кольори, розміри тексту, відступи, радіуси та ширини задані токенами в `app/globals.css` (блок `@theme`). У компонентах і сторінках немає hex-кольорів, стандартних кольорів Tailwind, значень у квадратних дужках та px. Правила описані в `CLAUDE.md` (`AGENTS.md`) і в скілі `.claude/skills/storybook`. Огляд токенів є в Storybook, сторінка Tokens.

Основні токени:

- кольори: `canvas`, `surface`, `line`, `accent`, `ink`, `ink-muted`, `danger`;
- текст: `text-display`, `text-heading`, `text-lead`, `text-body`, `text-small`, `text-caption`;
- відступи: кроки 2, 3, 4, 6, 8 і `section`;
- радіуси: `rounded-control`, `rounded-card`;
- брейкпоінти: `md` і `tablet` (56rem), ширини контейнера `content` і `prose`.

### Компоненти

Усі компоненти лежать у `components/`, кожен має сторінку з описом (`.mdx`) і stories.

| Компонент | Призначення |
| --- | --- |
| `Button` | Кнопка або посилання. Варіанти primary і secondary, розміри md і lg, стан disabled з поясненням. |
| `FormField` | Поле форми: input або textarea з підписом, станом помилки і текстом помилки. |
| `Navigation` | Меню сайту з якорними посиланнями на блоки сторінки, на малих екранах випадає як меню. |
| `WorkCard` | Картка проєкту: обкладинка, назва, короткий опис і посилання на кейс. Поверхні canvas і accent. |

## Структура

- `app/`: сторінка, `SiteHeader`, `SiteFooter`, блоки в `app/(site)/sections/`, кейси в `app/(site)/projects/`;
- `components/`: компоненти дизайн-системи;
- `stories/`: сторінка з токенами;
- `assets/`: зображення і декор;
- `docs/`: план сайту.

## Форма заявки

Форма відправляє заявку на `/api/contact` (`app/api/contact/route.ts`), звідти лист іде через Resend. Потрібні змінні середовища:

- `RESEND_API_KEY`: ключ Resend (локально в `.env.local`, на Vercel в Settings, Environment Variables);
- `CONTACT_TO_EMAIL`: куди приходять заявки (необов’язково, за замовчуванням адреса з контактів).

Ключі не потрапляють у репозиторій: `.env*` у `.gitignore`.

## Публікація

Сайт і Storybook деплоїться на Vercel з гілки `main`. Storybook збирається в `public/storybook` командою `npm run build` і відкривається за адресою `/storybook/`.
