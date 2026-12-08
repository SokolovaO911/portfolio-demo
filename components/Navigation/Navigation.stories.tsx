import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  parameters: {
    docs: { story: { inline: false, height: "20rem" } },
    nextjs: { appDirectory: true },
  },
  decorators: [
    (Story) => (
      <div className="bg-canvas p-6">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    activeHref: {
      control: "select",
      options: ["/#projects", "/about", "/contact", ""],
      description: "Активний пункт (порожнє значення: жоден не активний)",
    },
    items: { control: false },
  },
  args: {
    items: [
      { label: "Projects", href: "/#projects" },
      { label: "About Me", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
    activeHref: "/#projects",
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AboutActive: Story = { args: { activeHref: "/about" } };

export const ContactActive: Story = { args: { activeHref: "/contact" } };

export const NoActive: Story = { args: { activeHref: "" } };
