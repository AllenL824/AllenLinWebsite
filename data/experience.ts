export interface ExperienceProject {
  name: string
  bullets: string[]
}

export interface Experience {
  company: string
  role: string
  dateRange: string
  location: string
  bullets: string[]
  projects?: ExperienceProject[]
}

export const experiences: Experience[] = [
  {
    company: "WVU Machine Intelligence Lab",
    role: "Undergraduate Researcher",
    dateRange: "Aug. 2025 – Present",
    location: "Morgantown, WV",
    bullets: [],
    projects: [
      {
        name: "Conformal Risk Control for LLM Sycophancy",
        bullets: [
          "Extended SycEval, an open sycophancy benchmark, into an end-to-end pipeline evaluating 6 LLMs (Llama, Gemma, Phi) on two medical QA datasets using HPC clusters",
          "Designed a training-free pipeline that filters claims, scores sycophancy risk, and calibrates an acceptance threshold with conformal risk control, without seeing reference answers at test time",
          "Found that only 2 of 6 models met a 10% risk target, and that the largest reductions came mostly from withheld answers, showing conformal calibration works better as an audit than a fix",
          "Conducted large-scale experiments (1,000 questions per dataset, 12 parallel SLURM jobs) across MedQuAD and HealthSearchQA datasets on a GPU cluster",
        ],
      },
      {
        name: "Alzheimer's Disease Prediction from Blood Biomarkers",
        bullets: [
          "Built machine learning models that predict Alzheimer's disease status from ADNI blood biomarker data, reaching 86% accuracy with age-stratified cross-validation, and analyzed which biomarkers were the strongest predictors",
        ],
      },
    ],
  },
  {
    company: "WVU Medicine",
    role: "Artificial Intelligence Intern",
    dateRange: "May 2026 – Aug. 2026",
    location: "Morgantown, WV",
    bullets: [
      "Engineered an automated pharmacy denial analytics system processing 1M+ pharmacy claims, using statistical analysis and association rule mining to surface common denial patterns, quantify denial rates, and prioritize financial risk for future predictive modeling",
      "Developed an MCP-based AI analytics skill that lets LLM-powered assistants ingest user-uploaded datasets, generate dynamic dashboards, and create interactive visualizations through automated data-analysis workflows",
      "Prototyped a full-stack ambient AI assistant (React, FastAPI) that records meetings, clinical rounding, and interviews, transcribes long recordings in parallel with Whisper, and uses an LLM to turn them into structured notes",
      "Built a retrieval-augmented (RAG) AI policy expert that delivers context-aware answers to employee inquiries about organizational AI policy documentation",
    ],
  },
  {
    company: "WV Department of Transportation",
    role: "Software Engineering Intern",
    dateRange: "May 2025 – Aug. 2025",
    location: "Charleston, WV",
    bullets: [
      "Migrated a legacy ASP.NET Web Forms application to a modern ASP.NET Core MVC architecture, enhancing maintainability and extending the system's usable lifecycle by 5+ years",
      "Connected the upgraded application to an existing SQL Server database, integrating schema relationships through Entity Framework",
      "Refactored features into Models, Views, and Controllers, and implemented dynamic routing and form validation for a responsive UI",
      "Collaborated with internal departments to gather requirements, test features, and deliver iterative improvements using Git and Agile practices",
    ],
  },
  {
    company: "WVU IDEMIA Biometrics Lab",
    role: "Lab Technician",
    dateRange: "Feb. 2025 – Aug. 2025",
    location: "Morgantown, WV",
    bullets: [
      "Processed and annotated hundreds of biometric data points—including iris scans, fingerprint scans, and scripted/unscripted audio—for machine learning model training",
      "Structured large multimodal datasets to support research on biometric authentication, fraud detection, and forensic analysis",
      "Conducted quality checks and preprocessing to ensure clean, consistent inputs for machine learning pipelines",
    ],
  },
]
