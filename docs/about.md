# Страница «About» (`/about`)

Шапка и футер описаны в `docs/layout.md`. Страница открывается из меню («About Me»). Блок «About» на главной (`/#about`) остаётся прежним, коротким вариантом с другим текстом.

Метаданные: заголовок вкладки «About — Olha Sokolova». Тексты ниже дословные.

1. Вступление (id: `about-intro`).
   Содержимое: заголовок первого уровня «Hi, I’m Olha Sokolova, a junior UI/UX designer.»; два абзаца био:
   «I have one year of studies in UI/UX and graphic design and work in Figma, Photoshop, Illustrator and AI design tools.»
   «I’m most inspired by projects that help people and animals. I have volunteered myself, and it taught me that the wish to help is not enough: helping has to be easy to understand.» (слова «easy to understand» акцентным цветом) и «An interface is the path from that wish to a real action, and I make it short.»; портрет с наклоном и скрепкой.
   375: текст, затем фото на всю ширину, одна колонка.
   768: фото справа, текст обтекает его.
   896: сетка из 8 колонок: заголовок на всю ширину, текст (5) и фото (3).
   1024: заголовок, под ним текст слева и портрет справа.
   1440: как 1024 с ограничением ширины контента (`max-w-content`).

2. Опыт (id: `about-experience`).
   Содержимое: заголовок «Experience»; абзац «I come from marketing: before design I worked as a marketing specialist in advertising. During my studies I designed three projects on my own: FosterLink, a mobile app that connects animal shelters with people willing to foster (about a month); MindfullMood, a responsive website for taking care of your emotional state (about two months); and a redesign of an adventure-games company’s website (about two weeks). The third shows that the same approach works in any field.»; кнопка «Resume (PDF)» (скачивает `/Olha_Okulevych_Resume.pdf`).
   375: текст на всю ширину, кнопка на всю ширину.
   768: ширина текста не больше колонки `prose`, кнопка по ширине текста.
   896, 1024 и 1440: текст занимает 5 из 8 колонок, как текст био, и заканчивается до портрета; на 1440 справа отступ `section`.

3. Факты (id: `about-facts`).
   Содержимое: заголовок «A few facts»; список: «I was born in Ukraine and live in Germany.», «In my free time I draw weird pictures.», «I live with a cat named Zen.»
   Все ширины: одна колонка, междустрочный интервал как в абзацах (без дополнительных промежутков между пунктами).

4. Призыв (id: `about-cta`).
   Содержимое: «I’m looking for a full-time job in UI/UX design in Freiburg and the surrounding area: remote, on-site or hybrid.»; заголовок «Tell me about your project»; кнопка «Write to me» → `/contact#contact-form`.
   375: кнопка на всю ширину.
   768, 1024 и 1440: кнопка по ширине текста.

Блоки 2–4 на 896, 1024 и 1440 стоят в тех же пяти колонках, что и текст био. Ссылки: `/Olha_Okulevych_Resume.pdf` (старая фамилия в имени файла остаётся) и `/contact#contact-form`.
