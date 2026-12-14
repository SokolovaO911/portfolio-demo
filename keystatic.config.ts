import { collection, config, fields } from "@keystatic/core";

// Картинки кейсів. Keystatic сам додає теку з адресою кейсу.
const images = { directory: "public/images/work", publicPath: "/images/work/" };

const line = (label: string, description: string) =>
  fields.text({ label, description, validation: { isRequired: true } });

export default config({
  // На живому сайті адмінка пише в репозиторій на GitHub. Локально пише в теку проєкту;
  // NEXT_PUBLIC_KEYSTATIC_GITHUB=1 вмикає режим GitHub і локально (щоб створити GitHub App).
  storage:
    process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1"
      ? { kind: "github", repo: "SokolovaO911/portfolio-demo" }
      : { kind: "local" },
  collections: {
    work: collection({
      label: "Work",
      slugField: "title",
      path: "content/work/*/",
      format: { contentField: "content" },
      entryLayout: "content",
      columns: ["order", "draft"],
      previewUrl: "/preview/start?to=/projects/{slug}",
      schema: {
        title: fields.slug({
          name: {
            label: "Title",
            description: "What was done, for example: FosterLink: a mobile app for pet foster care.",
          },
          slug: {
            label: "Page address",
            description: "Latin letters, digits and hyphens only, for example: food-delivery-redesign.",
            generate: () => "",
            validation: {
              length: { min: 1 },
              pattern: {
                regex: /^[a-z0-9-]+$/,
                message: "Use only lowercase latin letters, digits and hyphens.",
              },
            },
          },
        }),
        type: line("Type", "For example: Student project, mobile app."),
        platform: line("Platform", "Shown on the card, for example: Mobile app."),
        duration: fields.text({ label: "Duration", description: "Optional, for example: 1 month." }),
        role: line("Role", "What you did in the project."),
        tools: line("Tools", "For example: Figma."),
        year: fields.integer({
          label: "Year",
          description: "Year of the project, for example: 2025.",
          validation: { isRequired: true },
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          description: "One tag per row.",
          itemLabel: (item) => item.value,
        }),
        description: line("Short description", "One or two short sentences for the card and search."),
        cover: fields.image({
          label: "Cover image",
          description: "Shown on the card before erasing. WebP, 16:9.",
          ...images,
          validation: { isRequired: true },
        }),
        coverAlt: line("Cover description (alt text)", "What is in the cover image."),
        preview: fields.image({
          label: "Card preview",
          description: "Optional: appears when the cover is erased. WebP, 16:9.",
          ...images,
        }),
        previewAlt: fields.text({
          label: "Card preview description (alt text)",
          description: "What is in the card preview, for example: phone with the app home screen.",
        }),
        ogImage: fields.image({
          label: "Sharing image (OG)",
          description: "Shown in messengers with the link. JPG or PNG, 1200×630.",
          ...images,
        }),
        order: fields.integer({
          label: "Order on the site",
          description: "1 is shown first. Do not repeat numbers.",
          validation: { isRequired: true },
        }),
        draft: fields.checkbox({ label: "Draft (hide from the site)", defaultValue: false }),
        content: fields.markdoc({
          label: "Case text",
          description: "Text with headings and images. Images in WebP, at least 1440 px wide.",
          options: { image: images },
        }),
      },
    }),
  },
});
