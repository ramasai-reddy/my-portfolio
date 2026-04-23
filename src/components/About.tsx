import SectionHeading from "./SectionHeading";
import { portfolioData } from "@/data/portfolio";

export default function About() {
  return (
    <section
      id="about"
      className="section-shell mx-auto max-w-6xl px-6 py-24 sm:px-8 lg:px-12"
    >
      <SectionHeading
        eyebrow="About Me"
        title="Production-focused AI engineer with strong software foundations"
        description="I build AI systems that combine machine learning, retrieval, orchestration, cloud deployment, and software engineering into practical solutions."
      />

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="glass-card rounded-3xl p-8">
          <div className="space-y-5 text-base leading-8 text-slate-300">
            {portfolioData.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div className="glass-card rounded-3xl p-6">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
              Core Strengths
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {[
                "Generative AI",
                "RAG",
                "Multi-Agent Systems",
                "Vector Search",
                "MLOps",
                "Cloud AI",
                "Production APIs",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-100"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
              What I Build
            </p>
            <p className="mt-4 leading-7 text-slate-300">
              Intelligent assistants, document AI workflows, anomaly detection
              platforms, healthcare validation systems, ML pipelines, and
              enterprise-grade AI applications that balance engineering
              reliability with model-driven intelligence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}