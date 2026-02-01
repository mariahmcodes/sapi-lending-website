import { ReactNode } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  animate?: boolean;
  role?: React.AriaRole;
  ariaLabel?: string;
}

export default function SectionWrapper({
  children,
  className = "",
  animate = false,
  role,
  ariaLabel,
}: SectionWrapperProps) {
  return (
    <section
      {...(role ? { role } : {})}
      {...(ariaLabel ? { "aria-label": ariaLabel } : {})}
      className={`w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 ${className}`}
    >
      <div
        className={`mx-auto max-w-7xl ${
          animate ? "animate-fadeup" : ""
        }`}
      >
        {children}
      </div>
    </section>
  );
}
