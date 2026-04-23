import { portfolioData } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-6 pb-24 pt-16 sm:px-8 lg:px-12 lg:pb-32 lg:pt-24"
    >
      <div className="hero-orb hero-orb-blue left-[-40px] top-16 h-44 w-44" />
      <div className="hero-orb hero-orb-violet right-0 top-10 h-52 w-52" />
      <div className="hero-orb hero-orb-cyan bottom-8 left-1/3 h-40 w-40" />

      <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="inline-flex rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-1.5 text-sm font-medium text-blue-100">
            Open to AI Engineer / GenAI / ML roles
          </div>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Ramasai Reddy
            <span className="block bg-gradient-to-r from-blue-300 via-violet-300 to-cyan-200 bg-clip-text text-transparent">
              Building intelligent systems that ship
            </span>
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
            AI Engineer with 5+ years of experience designing machine learning,
            Generative AI, RAG, and agentic systems across finance, healthcare,
            and retail. Focused on production-ready AI applications, cloud
            deployment, retrieval systems, and end-to-end engineering.{" "}
            <span className="text-blue-200">
              LangChain, LangGraph, FAISS, Chroma, AWS, Azure, MLOps, and full-stack AI delivery.
            </span>
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={portfolioData.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-slate-200"
            >
              View GitHub
            </a>

            <a
              href={portfolioData.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              LinkedIn
            </a>

            <a
              href={portfolioData.resume}
              className="rounded-full border border-blue-400/20 bg-blue-500/10 px-6 py-3 text-sm font-semibold text-blue-100 transition hover:-translate-y-0.5 hover:bg-blue-500/20"
            >
              Download Resume
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="glass-card rounded-2xl p-5">
              <p className="text-2xl font-bold text-white">5+</p>
              <p className="mt-1 text-sm text-slate-400">Years Experience</p>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <p className="text-2xl font-bold text-white">3</p>
              <p className="mt-1 text-sm text-slate-400">Domains: Finance / Healthcare / Retail</p>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <p className="text-2xl font-bold text-white">AI + ML</p>
              <p className="mt-1 text-sm text-slate-400">RAG, Agents, NLP, MLOps</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="glow-border glass-card float-soft rounded-[28px] p-7">
            <div className="rounded-[22px] border border-white/10 bg-slate-950/50 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                AI Engineer Snapshot
              </p>

              <h2 className="mt-4 text-2xl font-semibold text-white">
                Enterprise AI, GenAI, and ML systems
              </h2>

              <p className="mt-4 leading-7 text-slate-300">
                I build retrieval-augmented systems, multi-step reasoning
                workflows, anomaly detection pipelines, intelligent document
                processing, and production-grade AI platforms with strong
                engineering foundations.
              </p>

              <div className="mt-7 space-y-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Core AI Stack</p>
                  <p className="mt-1 font-medium text-white">
                    LLMs, RAG, LangChain, LangGraph, Vector Search
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-400">ML / NLP</p>
                  <p className="mt-1 font-medium text-white">
                    Scikit-learn, PyTorch, TensorFlow, Transformers
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Cloud / MLOps</p>
                  <p className="mt-1 font-medium text-white">
                    AWS Bedrock, SageMaker, Azure ML, Docker, MLflow
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Engineering</p>
                  <p className="mt-1 font-medium text-white">
                    APIs, automation, pipelines, scalable backend systems
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}