import React from "react";

interface CardProps {
  title?: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}

export default function Card({
  title,
  description,
  children,
  className = "",
}: CardProps) {
  const titleId = title ? `card-title-${Math.random().toString(36).slice(2)}` : undefined;

  return (
    <article
      aria-labelledby={titleId}
      className={`
        bg-neutral-50
        rounded-2xl
        border border-neutral-200/70
        p-6
        transition-all duration-300
        hover:border-emerald-600
        hover:shadow-lg
        hover:-translate-y-1
        ${className}
      `}
    >
      {title && (
        <h3
          id={titleId}
          className="text-lg font-semibold text-neutral-900 mb-2"
        >
          {title}
        </h3>
      )}

      {description && (
        <p className="text-sm text-neutral-600 leading-relaxed mb-4">
          {description}
        </p>
      )}

      {children}
    </article>
  );
}