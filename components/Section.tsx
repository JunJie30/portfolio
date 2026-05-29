import { ReactNode } from "react";

interface SectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

export default function Section({
  id,
  className = "",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-24 px-6 md:px-12 max-w-5xl mx-auto ${className}`}
    >
      {children}
    </section>
  );
}
