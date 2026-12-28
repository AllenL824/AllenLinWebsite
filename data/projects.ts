export interface Project {
  name: string
  description: string
  tech: string[]
  github?: string
  demo?: string
}

export const projects: Project[] = [
  {
    name: "SpeakR: AI Speech Coach",
    description:
      "Read-aloud practice app that pinpoints where a reader stumbles and shows the measurements behind each flag. Code measures timing and voicing, Claude classifies each moment, and a tool-using coach agent answers questions with its quoted measurements checked by code.",
    tech: ["Python", "Claude API", "Deepgram", "NumPy", "Gradio"],
    github: "https://github.com/AllenL824/SpeakR",
  },
  {
    name: "Steering LLMs Toward Truthful Answers",
    description:
      "Tested Inference-Time Intervention on Pythia-1.4B across five training checkpoints. At matched side effects, adjusting probe-selected attention heads beat random heads by 2.6 points on TruthfulQA (95% CI 1.1–4.2), but a readable signal didn't always mean a useful gain.",
    tech: ["Python", "PyTorch", "Transformers", "NumPy"],
  },
  {
    name: "Alzheimer's Disease Prediction",
    description:
      "ML models built at the WVU Machine Intelligence Lab to predict Alzheimer's disease status from ADNI blood biomarker data, achieving 86% accuracy with age-stratified cross-validation and biomarker importance analysis.",
    tech: ["Python", "scikit-learn", "PyTorch", "NumPy", "pandas"],
    github: "https://github.com/AllenL824/alzheimers-prediction",
  },
  {
    name: "BudgetFlow",
    description:
      "Full-stack financial tracking platform built at CMU TartanHacks with an AI advisor powered by Anthropic Claude, D3.js Sankey diagram visualizations, and real-time budget analytics.",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "D3.js"],
    github: "https://github.com/AllenL824/budgetflow",
  },
  {
    name: "Peak Planner",
    description:
      "Full-stack web app for planning and tracking hikes across U.S. state and national parks, featuring interactive maps, park APIs, user authentication, and wish lists.",
    tech: ["React", "Node.js", "PostgreSQL", "REST APIs"],
    github: "https://github.com/AllenL824/peak-planner",
  },
]
