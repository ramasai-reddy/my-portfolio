import SectionHeading from "./SectionHeading";
import { portfolioData } from "@/data/portfolio";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12"
    >
      <SectionHeading
        eyebrow="Certifications"
        title="Professional certifications"
        description="Certifications that strengthen my background in AI engineering, machine learning, cloud platforms, and Generative AI."
      />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {portfolioData.certifications.map((certification) => (
          <article
            key={certification.title}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur"
          >
            <div className="inline-flex rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-200">
              {certification.category}
            </div>

            <h3 className="mt-4 text-xl font-semibold leading-8 text-white">
              {certification.title}
            </h3>

            <p className="mt-3 text-sm text-slate-400">
              Issued by {certification.issuer}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}