import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbProps {
  items: { label: string; href?: string }[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex items-center gap-2 text-sm text-neutral-600"
    >
      <Link href="/" className="hover:text-emerald-700 transition-colors">
        <Home className="w-4 h-4" aria-hidden="true" />
      </Link>

      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-2">
          <ChevronRight className="w-4 h-4 text-neutral-400" aria-hidden="true" />
          {item.href ? (
            <Link
              href={item.href}
              className="hover:text-emerald-700 transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span
              className="text-emerald-700 font-medium"
              aria-current="page"
            >
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
