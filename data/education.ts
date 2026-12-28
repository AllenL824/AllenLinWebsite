export interface EducationEntry {
  university: string
  degree: string
  gpa: string
  graduationYear: string
  coursework: string[]
}

export const education: EducationEntry = {
  university: "West Virginia University",
  degree: "Bachelor of Science in Computer Science — AI Emphasis & Statistics Minor",
  gpa: "4.00 — President's List",
  graduationYear: "Expected May 2028",
  coursework: [
    "Application of Neural Networks (Graduate-Level)",
    "Applied Machine Learning",
    "Analysis of Algorithms",
    "Data Structures & Algorithms",
    "Intermediate Statistical Methods",
    "Probability & Statistics",
    "Discrete Mathematics",
    "Calculus III",
    "Conversation & Agentic AI (Graduate-Level, Spring 2027)",
    "Linear Algebra (Spring 2027)",
  ],
}
