"use client";

import TableOfContents from "./TableOfContents";

export default function InstitutionalTOC({ html }: { html: string }) {
  if (!html) return null;
  return <TableOfContents html={html} />;
}
