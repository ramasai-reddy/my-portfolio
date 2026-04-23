import SectionHeading from "./SectionHeading";
import { portfolioData } from "@/data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12"
    >
      <SectionHeading
        eyebrow="Experience"
        title="Professional journey"
        description="My background spans enterprise AI, healthcare automation, and machine learning systems in financial services."
      />

      <div className="space-y-8">
        {portfolioData.experiences.map((experience) => (
          <article
            key={`${experience.company}-${experience.role}`}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur"
          >
            <div className="flex flex-col gap-3 border-b border-white/10 pb-6 md:flex-row md:items-start md:justify-between">
              <div>
                <h3 className="text-2xl font-semibold text-white">
                  {experience.role}
                </h3>
                <p className="mt-1 text-lg text-blue-200">
                  {experience.company}
                </p>
              </div>

              <p className="text-sm font-medium text-slate-400">
                {experience.duration}
              </p>
            </div>

            <ul className="mt-6 space-y-4">
              {experience.points.map((point) => (
                <li
                  key={point}
                  className="flex gap-3 text-base leading-7 text-slate-300"
                >
                  <span className="mt-2 h-2 w-2 rounded-full bg-blue-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}