import { portfolioData } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12"
    >
      <SectionHeading
        eyebrow="Contact"
        title="Let’s connect"
        description={portfolioData.contactText}
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
          <h3 className="text-2xl font-semibold text-white">
            Open for opportunities
          </h3>

          <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300">
            I’m interested in roles involving Generative AI, LLM applications,
            RAG systems, machine learning platforms, and end-to-end AI product
            development.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={`mailto:${portfolioData.email}`}
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
            >
              Email Me
            </a>

            <a
              href={portfolioData.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              LinkedIn
            </a>

            <a
              href={portfolioData.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-blue-400/20 bg-blue-500/10 px-6 py-3 text-sm font-semibold text-blue-100 transition hover:bg-blue-500/20"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-8">
          <div className="space-y-6">
            <div>
              <p className="text-sm uppercase tracking-[0.16em] text-slate-500">
                Email
              </p>
              <a
                href={`mailto:${portfolioData.email}`}
                className="mt-2 inline-block text-lg font-medium text-white hover:text-blue-200"
              >
                {portfolioData.email}
              </a>
            </div>

            <div>
              <p className="text-sm uppercase tracking-[0.16em] text-slate-500">
                Phone
              </p>
              <p className="mt-2 text-lg font-medium text-white">
                {portfolioData.phone}
              </p>
            </div>

            <div>
              <p className="text-sm uppercase tracking-[0.16em] text-slate-500">
                Location
              </p>
              <p className="mt-2 text-lg font-medium text-white">
                {portfolioData.location}
              </p>
            </div>

           
          </div>
        </div>
      </div>
    </section>
  );
}