import React from "react";
import Image from "next/image";
import Markdoc, { Tag, type Config, type Node, type RenderableTreeNode } from "@markdoc/markdoc";
import { publicImage } from "@/lib/work";

async function CaseImage({ src, alt }: { src: string; alt?: string }) {
  return (
    <Image
      data-reveal="photo"
      {...(await publicImage(src))}
      alt={alt ?? ""}
      sizes="(min-width: 70em) 67em, 100vw"
      className="h-auto w-full"
    />
  );
}

/** Підзаголовки тексту: рівні 1–6 з адмінки стають h2–h6 під заголовком кейсу. */
function Heading({ level, children }: { level: number; children: React.ReactNode }) {
  const Tag = `h${Math.min(Math.max(level - 1, 2), 6)}` as "h2";
  return <Tag data-reveal="words" className="text-lead text-ink">{children}</Tag>;
}

/** Абзац із самою картинкою не обмежується шириною тексту. */
function Paragraph({ children }: { children: React.ReactNode }) {
  const parts = React.Children.toArray(children);
  const onlyImages = parts.every((part) => React.isValidElement(part) && part.type === CaseImage);
  if (onlyImages) return <>{children}</>;
  return <p data-reveal="fade" className="text-body text-ink">{children}</p>;
}

function List({ ordered, children }: { ordered: boolean; children: React.ReactNode }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag data-reveal="items" className={`pl-6 text-body text-ink ${ordered ? "list-decimal" : "list-disc"}`}>
      {children}
    </Tag>
  );
}

/** Картинки, що йдуть поспіль, стоять впритул, без проміжку. */
function ImageGroup({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col">{children}</div>;
}

const isImageParagraph = (node: RenderableTreeNode) =>
  Tag.isTag(node) &&
  node.name === "Paragraph" &&
  node.children.every((child) => Tag.isTag(child) && child.name === "CaseImage");

function joinImages(nodes: RenderableTreeNode[]) {
  const result: RenderableTreeNode[] = [];
  let group: RenderableTreeNode[] | null = null;
  for (const node of nodes) {
    if (!isImageParagraph(node)) {
      group = null;
      result.push(node);
    } else if (group) {
      group.push(node);
    } else {
      group = [node];
      result.push(new Tag("ImageGroup", {}, group));
    }
  }
  return result;
}

const markdocConfig: Config = {
  nodes: {
    document: { ...Markdoc.nodes.document, render: undefined },
    heading: { render: "Heading", attributes: { level: { type: Number, required: true } } },
    paragraph: { render: "Paragraph" },
    image: { render: "CaseImage", attributes: { src: { type: String }, alt: { type: String } } },
    list: { render: "List", attributes: { ordered: { type: Boolean } } },
  },
};

export function CaseContent({ node }: { node: Node }) {
  const content = Markdoc.transform(node, markdocConfig);
  const tree = Tag.isTag(content)
    ? joinImages(content.children)
    : joinImages(Array.isArray(content) ? content : [content]);
  return (
    <div className="flex flex-col gap-6">
      {Markdoc.renderers.react(tree, React, {
        components: { Heading, Paragraph, CaseImage, List, ImageGroup },
      })}
    </div>
  );
}
