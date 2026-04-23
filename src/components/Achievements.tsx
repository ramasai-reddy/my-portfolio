import SectionHeading from "./SectionHeading";
import { portfolioData } from "@/data/portfolio";

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12"
    >
      <SectionHeading
        eyebrow="Achievements"
        title="Impact highlights"
        description="A few measurable outcomes and portfolio strengths that reflect the kind of value I focus on delivering."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {portfolioData.achievements.map((achievement, index) => (
          <article
            key={achievement}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-500/15 text-sm font-bold text-blue-200">
                {index + 1}
              </div>

              <p className="text-base leading-7 text-slate-300">
                {achievement}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}