"use client";

import SectionHeading from "./SectionHeading";

const skillGroups = [
  {
    title: "AI / Generative AI",
    items: [
      "LLMs",
      "RAG Pipelines",
      "Prompt Engineering",
      "LangChain",
      "LangGraph",
      "Hugging Face",
      "Multi-Agent Systems",
      "Tool Calling",
      "Workflow Orchestration",
      "Semantic Retrieval",
      "Context Grounding",
      "Cursor",
    ],
  },
  {
    title: "Machine Learning",
    items: [
      "Scikit-learn",
      "XGBoost",
      "Random Forest",
      "Logistic Regression",
      "K-Means",
      "AutoML",
      "Anomaly Detection",
      "Feature Engineering",
      "Model Evaluation",
      "Fraud Risk Scoring",
    ],
  },
  {
    title: "NLP / Deep Learning",
    items: [
      "PyTorch",
      "TensorFlow",
      "Transformers",
      "BERT",
      "NLTK",
      "Text Classification",
      "Sentiment Analysis",
      "CNNs",
      "RNNs",
      "OpenCV",
    ],
  },
  {
    title: "Vector Search / Retrieval",
    items: [
      "FAISS",
      "Chroma",
      "Sentence Transformers",
      "OpenAI Embeddings",
      "Similarity Search",
      "Knowledge Retrieval",
      "Vector Indexing",
      "RAG Architecture",
    ],
  },
  {
    title: "Cloud / MLOps / Engineering",
    items: [
      "AWS Bedrock",
      "SageMaker",
      "Lambda",
      "S3",
      "EC2",
      "EMR",
      "Azure ML",
      "ADF",
      "Synapse",
      "Key Vault",
      "GCP",
      "Docker",
      "Kubeflow",
      "Airflow",
      "Jenkins",
      "MLflow",
      "CI/CD",
      "Git",
      "PySpark",
      "SQL",
      "JavaScript",
      "Scala",
    ],
  },
];

const marqueeSkills = [
  "Python",
  "GenAI",
  "LLMs",
  "RAG",
  "LangChain",
  "LangGraph",
  "Multi-Agent Systems",
  "Prompt Engineering",
  "FAISS",
  "Chroma",
  "Scikit-learn",
  "PyTorch",
  "TensorFlow",
  "Anomaly Detection",
  "Transformers",
  "BERT",
  "AWS Bedrock",
  "SageMaker",
  "Azure ML",
  "Docker",
  "MLflow",
  "PySpark",
  "NLP",
  "Tool Calling",
];

function SkillPill({ label }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 backdrop-blur transition hover:border-blue-400/30 hover:bg-blue-500/10 hover:text-white">
      {label}
    </span>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-shell relative mx-auto max-w-6xl px-6 py-24 sm:px-8 lg:px-12"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-8 top-10 h-40 w-40 rounded-full bg-blue-500/15 blur-3xl" />
        <div className="absolute right-8 top-20 h-40 w-40 rounded-full bg-violet-500/15 blur-3xl" />
        <div className="absolute bottom-8 left-1/3 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />
      </div>

      <SectionHeading
        eyebrow="Skills & Technologies"
        title="AI, GenAI, ML, MLOps, and software engineering stack"
        description="Built around production AI systems, retrieval-augmented pipelines, agentic orchestration, machine learning, cloud platforms, and scalable software delivery."
      />

      <div className="relative mb-12 overflow-hidden rounded-3xl border border-white/10 bg-white/5 py-5 backdrop-blur">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#060816] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#060816] to-transparent" />

        <div className="marquee flex min-w-max gap-4 px-4">
          {[...marqueeSkills, ...marqueeSkills].map((skill, index) => (
            <span
              key={`${skill}-${index}`}
              className="whitespace-nowrap rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-100"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="glass-card rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/20 hover:bg-white/10"
          >
            <div className="mb-4 inline-flex rounded-full border border-white/10 bg-slate-900/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
              {group.title}
            </div>

            <div className="flex flex-wrap gap-3">
              {group.items.map((item) => (
                <SkillPill key={item} label={item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}