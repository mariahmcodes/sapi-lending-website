"use client";

import parse, {
  domToReact,
  HTMLReactParserOptions,
  Element,
  DOMNode,
} from "html-react-parser";
import Image from "next/image";
import Link from "next/link";
import { Disclosure } from "@headlessui/react";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

const ListItemCheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    className="w-6 h-6 text-emerald-600 mt-1 flex-shrink-0"
    aria-hidden="true"
  >
    <path
      d="M22 11.08V12a10 10 0 1 1-5.93-9.14"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    />
    <polyline
      points="22 4 12 14.01 9 11.01"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    />
  </svg>
);

const parserOptions: HTMLReactParserOptions = {
  replace: (domNode) => {
    if (!(domNode instanceof Element)) return;

    const { name, children, attribs } = domNode;
    const cssClass = attribs?.class || "";
    const reactChildren = children
      ? domToReact(children as DOMNode[], parserOptions)
      : null;

    /* ===== Seção escura ===== */
    if (cssClass.includes("secao-escura")) {
      return (
        <section
          className="bg-neutral-800 text-white p-8 md:p-12 rounded-2xl my-12 prose-invert"
          data-aos="fade-up"
        >
          <div className="max-w-4xl mx-auto">{reactChildren}</div>
        </section>
      );
    }

    /* ===== Card destaque ===== */
    if (cssClass.includes("card-destaque")) {
      return (
        <Card className="my-10 shadow-lg prose" data-aos="fade-up">
          {reactChildren}
        </Card>
      );
    }

    /* ===== Botão WP ===== */
    if (name === "a" && cssClass.includes("wp-button")) {
      const size = cssClass.match(/size-(\w+)/)?.[1] || "md";
      return (
        <Button href={attribs.href} size={size as any}>
          {reactChildren}
        </Button>
      );
    }

    /* ===== Lista com ícone ===== */
    if (name === "li" && domNode.parent instanceof Element) {
      return (
        <li className="flex items-start gap-3" data-aos="fade-left">
          <ListItemCheckIcon />
          <span>{reactChildren}</span>
        </li>
      );
    }

    /* ===== Links internos ===== */
    if (name === "a" && attribs?.href && !cssClass.includes("wp-button")) {
      const isInternal =
        attribs.href.startsWith("/") ||
        attribs.href.startsWith(process.env.NEXT_PUBLIC_SITE_URL || "");

      if (isInternal) {
        return (
          <Link
            href={attribs.href.replace(
              process.env.NEXT_PUBLIC_SITE_URL || "",
              ""
            )}
          >
            {reactChildren}
          </Link>
        );
      }
    }

    /* ===== Imagens ===== */
    if (name === "img") {
      return (
        <figure className="my-10" data-aos="fade-up">
          <Image
            src={attribs.src}
            alt={attribs.alt || "Imagem ilustrativa do conteúdo"}
            width={Number(attribs.width) || 800}
            height={Number(attribs.height) || 600}
            className="rounded-2xl shadow-xl w-full h-auto"
          />
        </figure>
      );
    }

    /* ===== FAQ ===== */
    if (cssClass.includes("faq-item")) {
      return (
        <Disclosure>
          {({ open }) => (
            <>
              <Disclosure.Button className="w-full text-left font-semibold p-4 bg-neutral-100 rounded-2xl focus-visible:ring-2 focus-visible:ring-emerald-600">
                {reactChildren}
              </Disclosure.Button>
              <Disclosure.Panel className="p-4 text-neutral-700">
                {reactChildren}
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
      );
    }
  },
};

interface PageRendererProps {
  content: string;
}

export default function PageRenderer({ content }: PageRendererProps) {
  if (!content) return null;

  const processedContent = content.replace(
    /<h2([^>]*)>(.*?)<\/h2>/gi,
    (_, attrs, text) => {
      const id = text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      return `<h2${attrs} id="${id}">${text}</h2>`;
    }
  );

  return (
    <article className="prose prose-lg max-w-none">
      {parse(processedContent, parserOptions)}
    </article>
  );
}
