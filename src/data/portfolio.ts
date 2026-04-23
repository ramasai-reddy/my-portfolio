export const portfolioData = {
  name: "Ramasai Reddy Chinthamreddy",
  shortName: "Ramasai",
  title: "Software Engineer AI | Generative AI | RAG | Agentic Systems",
  email: "cramasaireddy@gmail.com",
  phone: "+1 7039108886",
  location: "Fairfax, Virginia, USA",
  github: "https://github.com/ramasai-reddy",
  linkedin: "https://www.linkedin.com/in/ramasai-ch/",
  resume: "/resume.pdf",

  intro:
    "I build production-oriented AI systems using LLMs, RAG pipelines, agentic workflows, machine learning, and cloud-native tooling across finance, healthcare, and retail domains.",

  heroDescription:
    "AI Engineer with 5+ years of experience designing scalable machine learning and Generative AI solutions using LangChain, LangGraph, vector search, AWS, Azure, and end-to-end MLOps practices.",

  about: [
    "AI Engineer with 5+ years of experience building machine learning and Generative AI systems across finance, healthcare, and retail domains.",
    "My core strengths include Retrieval-Augmented Generation, LangChain and LangGraph-based workflows, vector search, LLM application development, and production-grade AI pipeline design.",
    "I enjoy building end-to-end systems that combine data engineering, machine learning, explainable AI, cloud deployment, and real business impact.",
  ],

  stats: [
    { label: "Years Experience", value: "5+" },
    { label: "AI Domains", value: "3" },
    { label: "Core Focus", value: "Gen AI + ML" },
  ],

    navLinks: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "GitHub", href: "#github" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ],
  
  skillGroups: [
    {
      title: "Programming",
      items: ["Python", "SQL", "PySpark", "JavaScript", "Scala"],
    },
    {
      title: "Generative AI",
      items: [
        "LLMs",
        "RAG Pipelines",
        "Prompt Engineering",
        "LangChain",
        "LangGraph",
        "Hugging Face",
        "Agentic AI",
      ],
    },
    {
      title: "Machine Learning & NLP",
      items: [
        "Scikit-learn",
        "TensorFlow",
        "PyTorch",
        "Transformers",
        "BERT",
        "Anomaly Detection",
        "Text Classification",
        "Feature Engineering",
      ],
    },
    {
      title: "Vector Search",
      items: ["FAISS", "Chroma", "Embeddings", "Semantic Retrieval"],
    },
    {
      title: "Cloud & MLOps",
      items: [
        "AWS Bedrock",
        "SageMaker",
        "Lambda",
        "S3",
        "Azure ML",
        "Docker",
        "MLflow",
        "CI/CD",
      ],
    },
  ],

  experiences: [
    {
      company: "Argano",
      role: "Software Developer AI",
      duration: "July 2024 – Present",
      points: [
        "Designed and implemented LLM-driven applications using Retrieval-Augmented Generation for enterprise knowledge querying with high contextual accuracy.",
        "Built agentic AI workflows using LangGraph for multi-step reasoning, query routing, context enrichment, and response generation.",
        "Developed embedding pipelines and vector search systems using FAISS and Chroma for semantic retrieval and context grounding.",
        "Deployed Generative AI pipelines using AWS Bedrock and SageMaker for scalable enterprise inference workflows.",
        "Implemented OCR and document intelligence pipelines that reduced human verification costs by 60%.",
      ],
    },
    {
      company: "TGH-USF People Development Institute",
      role: "AI Developer Student Assistant",
      duration: "July 2023 – June 2024",
      points: [
        "Built LLM-powered internal assistants using RAG for training material and policy retrieval.",
        "Developed Python-based automation pipelines that reduced manual reporting effort by 50%.",
        "Created NLP-based text classification models to categorize employee feedback and training responses.",
        "Designed data preprocessing and ETL workflows to structure HR and learning datasets for analytics and AI use cases.",
      ],
    },
    {
      company: "American Express (via Infosys)",
      role: "Software Engineer",
      duration: "January 2019 – August 2022",
      points: [
        "Built a fraud risk scoring system using machine learning, improving detection accuracy by 27%.",
        "Created scalable feature engineering pipelines with AWS Glue and PySpark to process large-scale transactional data.",
        "Applied classification and anomaly detection techniques to support real-time fraud decisioning workflows.",
        "Built ML pipelines on Azure ML and Databricks with automated retraining and model versioning using MLflow.",
      ],
    },
  ],

  projects: [
    {
      title: "Agentic Transaction Risk Investigator",

      description:
        "AI-powered transaction investigation system combining anomaly detection, rule-based scoring, and LLM explanations.",

      gif: "/projects/transaction.gif",

      github:
        "https://github.com/ramasai-reddy/Agentic-Transaction-Risk-Investigator",

      tech: [
        "FastAPI",
        "LangGraph",
        "Ollama",
        "Isolation Forest",
        "Scikit-learn",
        "SQLite",
      ],

      details: {
        problem:
          "Traditional fraud systems only provide scores without explanations, making investigation difficult for analysts.",

        overview:
          "Built an end-to-end AI system that combines anomaly detection, rule-based scoring, and LangGraph workflows to generate explainable fraud investigation cases.",

        features: [
          "Isolation Forest anomaly detection",
          "Behavioral feature engineering",
          "Weighted risk scoring system",
          "LangGraph workflow orchestration",
          "LLM-generated explanations",
          "Case persistence and dashboard analytics",
        ],

        mlConcepts: [
          "Anomaly Detection",
          "Feature Engineering",
          "Explainable AI",
          "Agentic workflows",
        ],

        workflow: [
          "Transaction ingestion",
          "Feature engineering",
          "Anomaly detection",
          "Risk scoring",
          "Workflow reasoning",
          "LLM explanation generation",
        ],
      },
    },

    {
      title: "AI Clinical Note Validator",

      description:
        "Healthcare AI system that validates clinical documentation using NLP, RAG, and LLM reasoning.",

      demoType: "html",
      demo: "/projects/clinical.html",

      github:
        "https://github.com/ramasai-reddy/AI-Clinical-Note-Validator",

      tech: [
        "FastAPI",
        "Streamlit",
        "RAG",
        "Chroma",
        "Sentence Transformers",
        "FLAN-T5",
      ],

      details: {
        problem:
          "Clinical notes are often incomplete or inconsistent, leading to claim denials, compliance risks, and poor healthcare analytics.",

        overview:
          "Built a hybrid AI system that validates clinical documentation using NLP parsing, rule-based validation, RAG retrieval, and LLM reasoning to generate structured feedback, risk scores, and recommendations.",

        features: [
          "Clinical section extraction (symptoms, diagnosis, treatment)",
          "Rule-based validation engine",
          "RAG pipeline with guideline retrieval",
          "LLM-powered contextual reasoning",
          "Completeness, risk, and confidence scoring",
          "Batch processing and validation history",
        ],

        mlConcepts: [
          "Natural Language Processing",
          "Retrieval-Augmented Generation (RAG)",
          "Semantic Search using embeddings",
          "LLM reasoning with prompt engineering",
          "Hybrid AI systems (rules + LLM)",
        ],

        algorithms: [
          "Sentence Transformers (Embeddings)",
          "FLAN-T5 (LLM)",
          "Cosine similarity search",
          "Rule-based scoring system",
        ],

        workflow: [
          "Clinical note input",
          "Section parsing (NLP)",
          "Rule-based validation",
          "Guideline retrieval (RAG)",
          "LLM reasoning with context",
          "Score generation (risk, completeness, confidence)",
          "Final validation report",
        ],

        challenges: [
          "Handling inconsistent LLM output",
          "Parsing unstructured clinical text",
          "Balancing rules vs LLM reasoning",
        ],

        improvements: [
          "Use stronger LLM models",
          "Integrate medical ontologies (ICD, SNOMED)",
          "Deploy on cloud with monitoring",
        ],
      },
    },

    {
      title: "Multi-Agent Defect Intelligence System",

      description:
        "Retail defect analysis system using ML classification and agent-based reasoning.",

      gif: "/projects/defect.gif",

      github:
        "https://github.com/ramasai-reddy/multi-agent-defect-intelligence",

      tech: [
        "Python",
        "TF-IDF",
        "Logistic Regression",
        "RAG-like retrieval",
      ],

      details: {
        problem:
          "Retail defect analysis is manual, inconsistent, and slow due to scattered data sources.",

        overview:
          "Designed a multi-agent AI system that automates defect classification, root-cause analysis, and action recommendation using ML and RAG-like retrieval.",

        features: [
          "Multi-agent architecture",
          "ML classification (TF-IDF + Logistic Regression)",
          "RAG-style knowledge retrieval",
          "Severity scoring system",
          "Root-cause reasoning",
          "Feedback loop for retraining",
        ],

        mlConcepts: [
          "Text Classification",
          "TF-IDF Feature Engineering",
          "Logistic Regression",
          "Retrieval-based reasoning",
          "Weak supervision",
        ],

        workflow: [
          "Defect ingestion",
          "Validation and enrichment",
          "Classification (ML)",
          "Severity scoring",
          "Knowledge retrieval",
          "Root cause analysis",
          "Action recommendation",
        ],
      },
    },

    {
      title: "ML Algorithm Chooser (AutoML Assistant)",

      description:
        "Streamlit-based ML assistant that recommends algorithms, performs EDA, and trains models.",

      gif: "/projects/ml-chooser.gif",

      github:
        "https://github.com/ramasai-reddy/Automated-ML-Algorithm-Recommender",

      tech: [
        "Streamlit",
        "Scikit-learn",
        "EDA",
        "AutoML Logic",
        "Clustering",
        "Model Evaluation",
      ],

      details: {
        problem:
          "Selecting the right machine learning algorithm is challenging, especially for beginners who lack experience with dataset characteristics and evaluation metrics.",

        overview:
          "Built an explainable AutoML assistant that analyzes datasets, determines problem type (supervised/unsupervised), recommends algorithms, and evaluates models using appropriate metrics.",

        features: [
          "Automated Exploratory Data Analysis (EDA)",
          "Problem type detection (classification / regression / clustering)",
          "Algorithm recommendation system",
          "Model training and comparison",
          "Automatic clustering parameter selection",
        ],

        mlConcepts: [
          "Supervised Learning",
          "Unsupervised Learning",
          "Model Evaluation Metrics",
          "Class Imbalance Detection",
          "Outlier Detection",
        ],

        algorithms: [
          "Logistic Regression",
          "Random Forest",
          "SVM",
          "XGBoost / LightGBM",
          "Linear / Ridge / Lasso",
          "KMeans",
          "DBSCAN",
        ],

        workflow: [
          "User uploads dataset",
          "EDA is performed (missing values, outliers, distributions)",
          "User selects target or unsupervised mode",
          "System detects problem type",
          "Algorithms are recommended",
          "Models are trained and evaluated",
          "Best model or clusters are presented",
        ],
      },
    },
  ],

  certifications: [
    {
      title: "IBM AI Engineering Professional Certificate",
      issuer: "IBM",
      category: "AI / Machine Learning",
    },
    {
      title: "AWS Certified Machine Learning – Specialty",
      issuer: "Amazon Web Services",
      category: "Cloud / Machine Learning",
    },
    {
      title: "IBM Generative AI Engineering with LLMs",
      issuer: "IBM",
      category: "Generative AI",
    },
    {
      title: "Microsoft Azure Developer Associate",
      issuer: "Microsoft",
      category: "Cloud / Development",
    },
    {
      title: "Google Associate Cloud Engineer Certification",
      issuer: "Google Cloud",
      category: "Cloud Engineering",
    },
  ],

  achievements: [
    "Improved fraud detection accuracy by 27% through machine learning-based risk scoring.",
    "Reduced human verification costs by 60% by implementing OCR and document intelligence workflows.",
    "Reduced manual reporting effort by 50% using Python automation pipelines.",
    "Built end-to-end AI systems across finance, healthcare, and retail domains.",
    "Designed production-oriented RAG, vector search, and agentic AI workflows for enterprise use cases.",
  ],

  contactText:
    "I’m open to AI Engineer, Generative AI, Machine Learning, and applied AI platform opportunities. Feel free to connect with me for roles, collaborations, or project discussions.",
};