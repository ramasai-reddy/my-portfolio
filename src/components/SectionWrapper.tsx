import { ReactNode } from "react";

type SectionWrapperProps = {
  id: string;
  children: ReactNode;
  className?: string;
};

export default function SectionWrapper({
  id,
  children,
  className = "",
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12 ${className}`}
    >
      {children}
    </section>
  );
}