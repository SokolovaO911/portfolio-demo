import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/work-cover-example.jpg";
import logoCover from "@/assets/cover-mindfullmood.jpg";
import { WorkCard } from "./WorkCard";

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  decorators: [
    (Story, context) => (
      <div
        className={`max-w-content p-6 ${
          context.args.surface === "accent" ? "bg-accent" : "bg-canvas"
        }`}
      >
        <Story />
      </div>
    ),
  ],
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    imageAlt: { control: "text" },
    href: { control: "text" },
    image: { control: false },
    imagePosition: {
      control: "select",
      options: ["center", "top"],
      description: "Яку частину обкладинки лишати при обрізанні",
    },
    showTitle: {
      control: "boolean",
      description: "Вимкни, якщо назва вже є на обкладинці (логотип)",
    },
    meta: {
      control: "text",
      description: "Рядок над описом: тип і термін (порожньо: не показується)",
    },
    surface: {
      control: "select",
      options: ["canvas", "accent"],
      description: "Фон, на якому лежить картка",
    },
    preview: { control: false },
    previewAlt: { control: "text", description: "Опис превʼю для скрінрідера" },
    previewZoom: {
      control: "select",
      options: [undefined, "top", "bottom"],
      description: "Збільшення превʼю від верхнього краю (ховає низ) або нижнього (ховає верх)",
    },
    aligned: { control: "boolean", description: "Вирівнювання рядків між сусідніми картками в сітці" },
    role: { control: "text", description: "Роль у проєкті (порожньо: не показується)" },
    tags: { control: "text", description: "Рядок навичок під описом" },
    linkLabel: {
      control: "text",
      description: "Підпис посилання під описом; стрілка біля опису тоді не показується",
    },
  },
  args: {
    title: "Website Redesign",
    description:
      "Redesign of a website for a company that brings people together through adventure games.",
    image: cover,
    imageAlt: "Redesigned website shown on a desktop screen",
    href: "/projects/website-redesign",
    imagePosition: "center",
    showTitle: true,
    surface: "canvas",
  },
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Картка як на головній: логотип стирається курсором, під ним превʼю; опис, навички і посилання. */
export const WithPreview: Story = {
  args: {
    title: "MindfullMood",
    image: logoCover,
    imageAlt: "MindfullMood logo",
    preview: cover,
    previewAlt: "MindfullMood case study preview",
    previewZoom: undefined,
    surface: "accent",
    meta: "Responsive website · 2 months · 2025",
    role: "UI/UX design (solo project)",
    description:
      "A self-care platform for wellbeing through mindfulness, meditation, and journaling.",
    tags: "UX Research · UI Kit · Responsive Design",
    linkLabel: "View case study",
  },
};
