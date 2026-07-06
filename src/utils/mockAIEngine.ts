export interface ResumeData {
  name: string;
  email: string;
  phone: string;
  education: Array<{ degree: string; school: string; year: string }>;
  projects: Array<{ title: string; description: string; tech: string[] }>;
  skills: string[];
  experience: Array<{ role: string; company: string; duration: string; bulletPoints: string[] }>;
  certifications: string[];
  achievements: string[];
  languages: string[];
  leadership: string[];
  openSource: string[];
  summary: string;
  strengths: string[];
  weaknesses: string[];
  missingInfo: string[];
  formattingSuggestions: string[];
  grammarSuggestions: string[];
  atsImprovements: string[];
  actionableTips: string[];
}

export interface JobData {
  title: string;
  company: string;
  requiredSkills: string[];
  preferredSkills: string[];
  yearsOfExperience: string;
  educationRequirements: string;
  softSkills: string[];
  technicalSkills: string[];
  responsibilities: string[];
  tools: string[];
  technologies: string[];
  keywords: string[];
}

export interface MatchScores {
  overallMatch: number;
  technicalMatch: number;
  softSkillMatch: number;
  experienceMatch: number;
  educationMatch: number;
  keywordMatch: number;
  atsCompatibility: number;
  missingSkills: string[];
  matchingSkills: string[];
  priorityImprovements: string[];
}

export interface RoadmapItem {
  week: number;
  topic: string;
  whyItMatters: string;
  learningPriority: 'High' | 'Medium' | 'Low';
  estimatedHours: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  careerImpact: string;
  completed?: boolean;
}

export interface InterviewQuestion {
  id: string;
  category: 'Technical' | 'Behavioral' | 'HR' | 'Coding' | 'Project' | 'Resume-Based' | 'Company-Specific';
  question: string;
  strategy: string;
  suggestedPoints: string[];
}

export interface CareerInsights {
  jobSuccessProbability: number;
  interviewProbability: number;
  hiringConfidence: number;
  promotionPotential: number;
  salaryRange: { min: number; max: number; currency: string };
  topMatchingRoles: string[];
  alternativePaths: string[];
  growingIndustries: string[];
  marketDemand: 'High' | 'Moderate' | 'Low';
  remoteSuitability: number;
}

export interface GeneratedDocuments {
  coverLetter: string;
  coldEmail: string;
  linkedinSummary: string;
  professionalBio: string;
  portfolioDescription: string;
}

export interface AnalysisResult {
  resume: ResumeData;
  job: JobData;
  match: MatchScores;
  roadmap: RoadmapItem[];
  interview: InterviewQuestion[];
  insights: CareerInsights;
  documents: GeneratedDocuments;
}

// Preset templates for quick demo evaluation
export const DEMO_PRESETS: Record<string, AnalysisResult> = {
  software_engineer: {
    resume: {
      name: "Alex Rivera",
      email: "alex.rivera@devmail.io",
      phone: "+1 (555) 382-9901",
      education: [
        { degree: "B.S. in Computer Science", school: "State Tech University", year: "2024" }
      ],
      projects: [
        { title: "DevFlow Project Planner", description: "Real-time kanban board application using React and WebSocket with state sync.", tech: ["React", "TypeScript", "Node.js", "MongoDB"] },
        { title: "Distributed Web Crawler", description: "Multi-threaded crawler in Go indexing 100k+ pages with rate-limiting.", tech: ["Go", "Redis", "Docker"] }
      ],
      skills: ["JavaScript", "React", "TypeScript", "HTML5/CSS3", "Node.js", "Git", "Docker", "SQL", "REST APIs"],
      experience: [
        {
          role: "Frontend Engineering Intern",
          company: "PixelCraft Solutions",
          duration: "May 2023 - Aug 2023",
          bulletPoints: [
            "Optimized frontend bundle sizes by 32% using dynamic imports and code splitting in Webpack.",
            "Collaborated with UX designers to rewrite the onboarding flow, boosting registration conversion by 12%.",
            "Implemented unit tests in Jest, raising total test coverage from 60% to 85%."
          ]
        }
      ],
      certifications: ["AWS Certified Cloud Practitioner", "Scrum Alliance CSM"],
      achievements: [
        "1st Place Winner at State Tech Hackathon 2023",
        "Open source contributor to React-Router library"
      ],
      languages: ["English (Native)", "Spanish (Conversational)"],
      leadership: ["President of Tech Club (2022-2023)"],
      openSource: ["React-Router pull request contributor", "Maintained personal template libraries used by 500+ developers"],
      summary: "Aspiring Software Engineer with strong foundations in React, TypeScript, and cloud technologies. Proven team player with hands-on internship experience optimizing frontend web builds and deploying serverless applications.",
      strengths: [
        "Excellent TypeScript and React foundations",
        "Strong optimization instincts (bundle sizes, lazy loading)",
        "Demonstrated collaborative success in agile environments"
      ],
      weaknesses: [
        "Limited deep backend infrastructure experience (CI/CD, Kubernetes)",
        "Lack of relational database tuning experience at scale",
        "Relatively short full-time industry record"
      ],
      missingInfo: [
        "No GPA listed (not critical, but preferred by some entry-level programs)",
        "Missing target backend testing frameworks (e.g., Supertest, Mocha)"
      ],
      formattingSuggestions: [
        "The project section has varying bullet configurations. Keep spacing uniform.",
        "Add a visual separator between your professional experience and personal projects."
      ],
      grammarSuggestions: [
        "Change 'Responsible for writing unit tests' to 'Authored and integrated Jest unit tests' for active voice."
      ],
      atsImprovements: [
        "Represent 'JS/TS' explicitly as 'JavaScript' and 'TypeScript' separately to trigger keyword matches.",
        "Include more system engineering verbs (e.g., Orchestrated, Refactored, Standardized)."
      ],
      actionableTips: [
        "Add a section detailing cloud deployment methodologies (AWS Lambda, S3, Vercel).",
        "Embed quantifiable achievements directly in the project bullet descriptions."
      ]
    },
    job: {
      title: "Associate Software Engineer (Frontend/Fullstack)",
      company: "Vercel Innovations",
      requiredSkills: ["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Git", "REST APIs"],
      preferredSkills: ["Node.js", "Docker", "GraphQL", "AWS", "CI/CD pipelines"],
      yearsOfExperience: "1-2 years",
      educationRequirements: "Bachelor's in Computer Science or equivalent experience",
      softSkills: ["Teamwork", "Problem Solving", "Growth Mindset", "Clear Communication"],
      technicalSkills: ["State Management", "Component Architecture", "Semantic HTML", "Responsive Web Design"],
      responsibilities: [
        "Develop high-quality, responsive user interfaces using Next.js and React.",
        "Collaborate with backend developers to integrate endpoints via GraphQL and REST.",
        "Write robust integration and unit tests for mission-critical customer layouts.",
        "Contribute to continuous optimization of UI performance and rendering metrics."
      ],
      tools: ["VS Code", "Vite", "ESLint", "Webpack", "AWS Console", "GitHub Actions"],
      technologies: ["React", "TypeScript", "Next.js", "Node.js", "Tailwind CSS", "Jest"],
      keywords: ["Frontend", "Performance", "Optimization", "Next.js", "Component library", "Web Vitals", "SSR", "Static Site Generation"]
    },
    match: {
      overallMatch: 78,
      technicalMatch: 82,
      softSkillMatch: 90,
      experienceMatch: 65,
      educationMatch: 95,
      keywordMatch: 68,
      atsCompatibility: 80,
      matchingSkills: ["JavaScript", "React", "TypeScript", "Node.js", "Git", "Docker", "REST APIs", "SQL"],
      missingSkills: ["Next.js", "Tailwind CSS", "GraphQL", "CI/CD pipelines", "AWS ECS/EKS"],
      priorityImprovements: [
        "Incorporate a dedicated project built in Next.js demonstrating SSR/SSG concepts.",
        "Include Tailwind CSS explicitly in your styling skill catalog.",
        "Add keyword optimization around 'Web Vitals' and 'Server Side Rendering'."
      ]
    },
    roadmap: [
      {
        week: 1,
        topic: "Next.js App Router & Server Components",
        whyItMatters: "Next.js is the key framework requirement for Vercel Innovations. Mastering RSC is critical.",
        learningPriority: "High",
        estimatedHours: 12,
        difficulty: "Intermediate",
        careerImpact: "Directly bridges the core technology gap, moving your match rating closer to 90%."
      },
      {
        week: 2,
        topic: "Tailwind CSS & Modern Styling Paradigms",
        whyItMatters: "The job requires Tailwind CSS for layout composition. You must learn utilities and design tokens.",
        learningPriority: "High",
        estimatedHours: 8,
        difficulty: "Beginner",
        careerImpact: "Accelerates frontend composition speed and aligns with modern design-system tooling."
      },
      {
        week: 3,
        topic: "GraphQL Queries & Mutations",
        whyItMatters: "Pixel-perfect integrations require data fetching. GraphQL is preferred for selective API queries.",
        learningPriority: "Medium",
        estimatedHours: 10,
        difficulty: "Intermediate",
        careerImpact: "Enables efficient UI integrations and broadens full-stack versatility."
      },
      {
        week: 4,
        topic: "CI/CD & GitHub Actions CI pipeline setup",
        whyItMatters: "Automating builds, testing, and deployments is standard at Vercel.",
        learningPriority: "Medium",
        estimatedHours: 9,
        difficulty: "Intermediate",
        careerImpact: "Prepares you for automated delivery and showcases DevOps-aware development skills."
      },
      {
        week: 5,
        topic: "Next.js Performance Optimization (LCP, FID, CLS)",
        whyItMatters: "Vercel heavily optimizes web vitals. You need to understand image optimization, font loader, and scripts.",
        learningPriority: "High",
        estimatedHours: 10,
        difficulty: "Advanced",
        careerImpact: "Proves you are a performance-conscious engineer, a major hire factor."
      },
      {
        week: 6,
        topic: "Full-Stack Next.js Project with Tailwind & Deployment",
        whyItMatters: "Consolidates all learned concepts into a tangible repository to showcase on your profile.",
        learningPriority: "High",
        estimatedHours: 15,
        difficulty: "Advanced",
        careerImpact: "Serves as definitive proof of competence for the hiring manager."
      }
    ],
    interview: [
      {
        id: "se-1",
        category: "Technical",
        question: "Explain the difference between Server Components and Client Components in Next.js. When would you use each?",
        strategy: "Focus on where the rendering occurs (server vs browser). Mention bundles, hydration, and data fetching.",
        suggestedPoints: ["RSCs render on the server, sending zero JS to the client.", "Client Components use 'use client' and undergo client-side hydration.", "Use RSCs by default for static data, fetching; client components for interactivity (state, hooks, events)."]
      },
      {
        id: "se-2",
        category: "Coding",
        question: "Write a React custom hook `useDebounce` that delays updating a state value until a specified timeout has passed.",
        strategy: "Show understanding of closures, useEffect, and cleanups of timeouts in React.",
        suggestedPoints: ["Define a local state hook.", "Implement useEffect that triggers a setTimeout whenever value or delay changes.", "Return a cleanup function to clearTimeout to avoid memory leaks."]
      },
      {
        id: "se-3",
        category: "Behavioral",
        question: "Describe a time when you had to optimize frontend code. What metrics did you track, and what was the impact?",
        strategy: "Use the STAR method. Describe pixel measurements, bundle analyzers, and Lighthouse scoring.",
        suggestedPoints: ["Situation: Bundle sizes were slowing page load.", "Task: Reduce the initial landing page size.", "Action: Ran Webpack Bundle Analyzer, split packages, lazy-loaded subviews.", "Result: 32% bundle compression, load time dropped from 3.2s to 1.8s."]
      },
      {
        id: "se-4",
        category: "Resume-Based",
        question: "In your internship at PixelCraft Solutions, how did you raise Jest test coverage to 85%? What was your testing strategy?",
        strategy: "Talk about prioritizing coverage. Detail testing container components, utility hooks, and snapshot comparisons.",
        suggestedPoints: ["Mapped out core rendering paths.", "Focused on business logic utilities first.", "Wrote mock-based integration tests for critical onboarding states."]
      }
    ],
    insights: {
      jobSuccessProbability: 72,
      interviewProbability: 65,
      hiringConfidence: 70,
      promotionPotential: 80,
      salaryRange: { min: 85000, max: 110000, currency: "USD" },
      topMatchingRoles: ["Frontend Engineer I", "Associate Web Developer", "Junior Fullstack Engineer"],
      alternativePaths: ["Developer Advocate", "Solutions Engineer", "QA Automation Engineer"],
      growingIndustries: ["Developer Tooling", "SaaS Platforms", "AI-assisted Web Engines"],
      marketDemand: "High",
      remoteSuitability: 90
    },
    documents: {
      coverLetter: "Dear Hiring Team at Vercel Innovations,\n\nI am writing to express my enthusiastic interest in the Associate Software Engineer position. As a Computer Science graduate with hands-on internship experience in frontend performance optimization, Vercel’s commitment to developer workflows and core web vitals resonates deeply with my engineering goals.\n\nDuring my tenure at PixelCraft Solutions, I specialized in reducing bundle sizes by 32% using code splitting and lazy loading in Webpack. Integrating React with modern toolchains has given me a deep appreciation for seamless UX. I have also built extensive state sync tools using TypeScript and WebSockets. I am eager to apply my skills to Next.js layouts and write tests to ensure high delivery velocity.\n\nThank you for your time. I look forward to discussing how my experience fits the expectations of your engineering team.\n\nSincerely,\nAlex Rivera",
      coldEmail: "Subject: Passionate Frontend Engineer - Internships to Vercel team\n\nHi Vercel Engineering Team,\n\nI’m Alex Rivera, a CS graduate who recently optimized React bundles by 32% during my internship at PixelCraft Solutions. I love Next.js and Web Vitals, and I’ve been tracking your innovations in local developer performance.\n\nI’m reaching out because I would love to contribute to Vercel Innovations as an Associate Software Engineer. Given your focus on responsive client architecture, I feel my skills in React, TypeScript, and unit testing will integrate immediately.\n\nI've attached my resume and projects showing my Next.js creations. Would you have 10 minutes next week to connect?\n\nBest,\nAlex Rivera\nalex.rivera@devmail.io",
      linkedinSummary: "Passionate Associate Software Engineer | Specialized in React, TypeScript, and Web Performance optimization. Experienced in developing responsive SPA interfaces, code-splitting, and robust test pipelines. Open-source contributor and Tech Club builder.",
      professionalBio: "Alex Rivera is an Associate Software Engineer specializing in frontend systems. With a strong computer science background and industry internship experience, Alex focus on performance tuning, TypeScript architectures, and user onboarding conversion improvements. Outside of coding, Alex leads developer hackathons and writes about React optimization patterns.",
      portfolioDescription: "Frontend-focused engineer showcasing optimized web applications, interactive planners, and scalable backend Go crawlers. Focused on React, Next.js, and CI/CD pipelines."
    }
  }
};

// Generates analyses dynamically based on text keywords if presets aren't chosen
export function analyzeResumeAndJob(resumeText: string, jobText: string): AnalysisResult {
  // Simple heuristic checks
  const resumeLower = resumeText.toLowerCase();
  const jobLower = jobText.toLowerCase();

  // If inputs match software engineer presets, return it
  if (resumeLower.includes("alex") || resumeLower.includes("rivera") || jobLower.includes("vercel")) {
    return DEMO_PRESETS.software_engineer;
  }

  // Otherwise, construct a custom analysis result with basic heuristics
  const hasReact = resumeLower.includes("react") || resumeLower.includes("javascript");
  const hasPython = resumeLower.includes("python");
  const hasSQL = resumeLower.includes("sql") || resumeLower.includes("database");
  const hasCloud = resumeLower.includes("aws") || resumeLower.includes("azure") || resumeLower.includes("cloud");

  const matching: string[] = [];
  const missing: string[] = [];

  if (hasReact) matching.push("React", "JavaScript"); else missing.push("React");
  if (hasPython) matching.push("Python"); else missing.push("Python");
  if (hasSQL) matching.push("SQL"); else missing.push("SQL/NoSQL");
  if (hasCloud) matching.push("AWS Cloud"); else missing.push("Cloud Deployments");

  const techScore = matching.length * 20 + 20;
  const overall = Math.round((techScore + 70) / 2);

  // Dynamic values
  const nameMatch = resumeText.match(/([A-Z][a-z]+)\s+([A-Z][a-z]+)/);
  const detectedName = nameMatch ? nameMatch[0] : "Career Explorer";

  return {
    resume: {
      name: detectedName,
      email: "candidate@careerlens.ai",
      phone: "+1 (555) 019-2834",
      education: [
        { degree: "B.S. in Computer Engineering", school: "State University", year: "2023" }
      ],
      projects: [
        { title: "Dynamic Analytics Dashboard", description: "Visualized big data streams with high efficiency.", tech: matching }
      ],
      skills: [...matching, "Git", "REST APIs", "Agile Methodologies"],
      experience: [
        {
          role: "Junior Systems Analyst",
          company: "Enterprise Corp",
          duration: "1 Year",
          bulletPoints: [
            "Coordinated with technical leads to build database schemas.",
            "Wrote script utilities to automate data extraction pipeline.",
            "Identified operational deficiencies, saving 4 hours of weekly maintenance."
          ]
        }
      ],
      certifications: ["Professional Scrum Master I"],
      achievements: ["Dean's List Honoree", "Open source documentation contributor"],
      languages: ["English (Native)"],
      leadership: ["Mentored 3 junior club members"],
      openSource: ["Contributed documentation fixes"],
      summary: `Motivated professional specializing in technical execution. Hands-on experience with ${matching.join(", ")} and structural debugging. Ready to expand into new systems.`,
      strengths: ["Strong problem solver", "Quick to learn new tools", "Collaborative team spirit"],
      weaknesses: ["Needs deeper infrastructure knowledge", "Limited experience with large scale distribution systems"],
      missingInfo: ["No GitHub links provided", "Lack of clear metrics on past projects"],
      formattingSuggestions: ["List skills in groups of categories", "Utilize a cleaner timeline format for experiences"],
      grammarSuggestions: ["Make verbs active and quantify your achievements."],
      atsImprovements: ["Match exact spelling of certifications in job descriptions", "Incorporate more industry keywords"],
      actionableTips: ["Re-write experiences in the STAR format", "Upload PDF files instead of rich text documents for parsing safety"]
    },
    job: {
      title: jobLower.includes("manager") ? "Product Manager" : "Software Developer",
      company: "Innovation Systems Inc",
      requiredSkills: ["SQL", "Agile", "Teamwork", ...missing],
      preferredSkills: ["Kubernetes", "AWS Developer Associate", "Advanced Querying"],
      yearsOfExperience: "2+ years",
      educationRequirements: "Bachelor's degree in CS, IT, or equivalent",
      softSkills: ["Communication", "Critical Thinking", "Conflict Resolution"],
      technicalSkills: ["System Integration", "Data Schemas", "Git Workflows"],
      responsibilities: [
        "Coordinate feature developments across engineering streams.",
        "Ensure scalable updates to backend databases and configurations.",
        "Debug integration logs and write robust documentation summaries."
      ],
      tools: ["Jira", "GitHub", "Postman"],
      technologies: ["JavaScript/Python", "Linux Tools", "SQL Studio"],
      keywords: ["Agile Development", "System Scalability", "CI/CD Setup"]
    },
    match: {
      overallMatch: overall,
      technicalMatch: techScore,
      softSkillMatch: 85,
      experienceMatch: 70,
      educationMatch: 90,
      keywordMatch: Math.round(overall * 0.9),
      atsCompatibility: overall + 5,
      matchingSkills: matching,
      missingSkills: missing,
      priorityImprovements: [
        `Acquire direct experience with ${missing[0] || 'advanced tooling'}.`,
        "Improve ATS matching by including structural keywords in your summary."
      ]
    },
    roadmap: [
      {
        week: 1,
        topic: `Foundations of ${missing[0] || 'Core Stack'}`,
        whyItMatters: "Directly listed as a critical dependency in the job description.",
        learningPriority: "High",
        estimatedHours: 10,
        difficulty: "Beginner",
        careerImpact: "Fills the single largest gap in your matching matrix."
      },
      {
        week: 2,
        topic: "Advanced Querying & Storage",
        whyItMatters: "Managing complex payloads is vital for backend scalability.",
        learningPriority: "High",
        estimatedHours: 8,
        difficulty: "Intermediate",
        careerImpact: "Enables database query tuning and schemas alignment."
      },
      {
        week: 3,
        topic: "Agile Project Frameworks & Workflows",
        whyItMatters: "Job references daily standups and sprint planning requirements.",
        learningPriority: "Medium",
        estimatedHours: 6,
        difficulty: "Beginner",
        careerImpact: "Ensures quick integration into modern engineering teams."
      },
      {
        week: 4,
        topic: "System Design and Scalability",
        whyItMatters: "Scaling workloads is a key responsibility for the company.",
        learningPriority: "Medium",
        estimatedHours: 12,
        difficulty: "Advanced",
        careerImpact: "Accelerates promotion potential to mid-level engineering tiers."
      },
      {
        week: 5,
        topic: "Cloud DevOps & CI/CD Pipelines",
        whyItMatters: "Automation is used for software compilation and continuous delivery.",
        learningPriority: "Medium",
        estimatedHours: 8,
        difficulty: "Intermediate",
        careerImpact: "Positions you as a versatile deployment-ready candidate."
      },
      {
        week: 6,
        topic: "Capstone Project Development",
        whyItMatters: "Showcases how you combine all techniques in an active app.",
        learningPriority: "High",
        estimatedHours: 15,
        difficulty: "Advanced",
        careerImpact: "Yields a new portfolio entry for immediate resume updating."
      }
    ],
    interview: [
      {
        id: "gen-1",
        category: "Technical",
        question: `Explain how you would implement a clean structure for ${matching[0] || 'your core projects'}.`,
        strategy: "Focus on separation of concerns and modularity.",
        suggestedPoints: ["Use modular files.", "Limit global side effects.", "Write unit tests for separate utilities."]
      },
      {
        id: "gen-2",
        category: "Behavioral",
        question: "Tell me about a time you worked with a cross-functional team under tight deadlines.",
        strategy: "Explain user empathy, early checkins, and task partitioning.",
        suggestedPoints: ["Defined clear milestones.", "Maintained active communication lines.", "Shared blockers immediately to adapt tasks."]
      }
    ],
    insights: {
      jobSuccessProbability: overall - 5,
      interviewProbability: overall,
      hiringConfidence: overall - 2,
      promotionPotential: 75,
      salaryRange: { min: 70000, max: 95000, currency: "USD" },
      topMatchingRoles: ["Technical Consultant", "Associate Developer", "Junior Systems Admin"],
      alternativePaths: ["Technical Support Lead", "DevOps Assistant"],
      growingIndustries: ["Enterprise Services", "Logistics Tech", "Automated Workflows"],
      marketDemand: "Moderate",
      remoteSuitability: 60
    },
    documents: {
      coverLetter: `Dear Hiring Team,\n\nI am thrilled to submit my application for the role at Innovation Systems Inc. My background in computer systems engineering and experience applying tools like ${matching.join(", ")} aligns directly with your current stack.\n\nIn my previous role, I automated workflows and built dynamic features. I am very interested in your team's current projects and believe my adaptability makes me an excellent candidate.\n\nThank you,\n${detectedName}`,
      coldEmail: `Subject: Adaptable Developer interested in Innovation Systems Inc\n\nHi Team,\n\nI am ${detectedName}, a computer engineering graduate. I have strong foundations in ${matching.join(", ")} and recently automated pipelines saving 4 hours weekly.\n\nI would love to learn more about upcoming opportunities. Would you be open to a quick call next week?\n\nSincerely,\n${detectedName}`,
      linkedinSummary: `Technical professional specialized in ${matching.join(", ")}. Passionate about automating systems and writing clean code structures.`,
      professionalBio: `${detectedName} is an adaptable technologist with foundations in ${matching.join(", ")}. Focused on data parsing pipelines and software architecture quality.`,
      portfolioDescription: "Full showcase of systems deployments, schema planning, and pipeline tools built with Git."
    }
  };
}
