'use client';

import { useEffect, useState } from 'react';

interface TocItem {
  id: string;
  text: string;
}

interface TableOfContentsProps {
  html: string;
}

export default function TableOfContents({ html }: TableOfContentsProps) {
  const [items, setItems] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const headings = doc.querySelectorAll('h2');

    const tocItems: TocItem[] = [];
    headings.forEach((h, i) => {
      const id = h.id || `section-${i + 1}`;
      tocItems.push({ id, text: h.textContent?.trim() || '' });
    });

    setItems(tocItems);
  }, [html]);

  useEffect(() => {
    if (items.length === 0) return;

    const selectors = [
      'article .prose h2',
      '.prose h2',
      '.page-content h2',
      'main h2',
    ];

    let liveHeadings: Element[] = [];
    for (const sel of selectors) {
      const found = Array.from(document.querySelectorAll(sel));
      if (found.length) {
        liveHeadings = found;
        break;
      }
    }

    if (!liveHeadings.length) {
      liveHeadings = Array.from(document.querySelectorAll('h2'));
    }

    liveHeadings.forEach((el, idx) => {
      if (!el.id) el.id = `section-${idx + 1}`;
    });

    items.forEach((it, idx) => {
      if (!document.getElementById(it.id)) {
        const el = liveHeadings[idx];
        if (el) el.id = it.id;
      }
    });
  }, [items]);

  useEffect(() => {
    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0% -60% 0%', threshold: 0.1 }
    );

    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) {
      window.location.hash = `#${id}`;
      return;
    }

    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    history.pushState(null, '', `#${id}`);
  };

  if (!items.length) return null;

  return (
    <nav
      className="hidden lg:block sticky top-24 self-start"
      aria-labelledby="toc-title"
    >
      <h2
        id="toc-title"
        className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-4"
      >
        Nesta página
      </h2>

      <ul className="space-y-2 border-l-2 border-neutral-200">
        {items.map(({ id, text }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={(e) => handleClick(e, id)}
              aria-current={activeId === id ? 'true' : undefined}
              className={`block pl-4 py-1 text-sm transition-colors border-l-2 -ml-[2px] ${
                activeId === id
                  ? 'border-emerald-600 text-emerald-700 font-medium'
                  : 'border-transparent text-neutral-600 hover:text-emerald-700 hover:border-neutral-400'
              }`}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
