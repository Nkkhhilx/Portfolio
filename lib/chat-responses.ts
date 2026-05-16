import { profile, resumeProfile } from "@/data/portfolio";

export type ResponseType =
  | "contact"
  | "certifications"
  | "projects"
  | "skills"
  | "education"
  | "about"
  | "goals"
  | "soft-skills"
  | "fallback";

export type ResponseComposition =
  | "editorial"
  | "modular"
  | "showcase"
  | "metadata"
  | "dossier"
  | "mission"
  | "attributes"
  | "fallback";

export type ResponseData = {
  type: ResponseType;
  composition: ResponseComposition;
  title: string;
  subtitle?: string;
  displayTitle: [string, string];
  statusLine: string;
  sections: ResponseSection[];
};

export type ResponseSection = {
  label?: string;
  content: string;
  meta?: string;
  items?: ResponseItem[];
};

export type ResponseItem = {
  primary: string;
  label?: string;
  secondary?: string;
  meta?: string;
};

const accentMap: Record<ResponseType, string> = {
  contact: "text-emerald-300",
  certifications: "text-amber-300",
  projects: "text-sky-200",
  skills: "text-violet-300",
  education: "text-indigo-300",
  about: "text-sky-200",
  goals: "text-emerald-300",
  "soft-skills": "text-rose-300",
  fallback: "text-zinc-400",
};

export function getAccentColor(type: ResponseType): string {
  return accentMap[type] || accentMap.fallback;
}

type ResponseRule = {
  keywords: string[];
  build: () => ResponseData;
};

const responseRules: ResponseRule[] = [
  {
    keywords: ["project", "projects", "work", "portfolio", "strongest"],
    build: () => ({
      type: "projects",
      composition: "showcase",
      title: "Projects",
      subtitle: `${resumeProfile.projects.length} project${resumeProfile.projects.length !== 1 ? "s" : ""} on record`,
      displayTitle: ["MY", "WORK."],
      statusLine: "BUILDING PRACTICAL WEB APPLICATIONS",
      sections: [
        {
          label: "Portfolio",
          items: resumeProfile.projects.map((project) => ({
            primary: project.name,
            label: "Project",
            secondary: project.summary,
            meta: project.period,
          })),
          content: "",
        },
      ],
    }),
  },
  {
    keywords: ["objective", "goal", "role", "job", "career", "remote"],
    build: () => ({
      type: "goals",
      composition: "mission",
      title: "Career Objective",
      subtitle: "Current focus and availability",
      displayTitle: ["CAREER", "FOCUS."],
      statusLine: "OPEN TO REMOTE FULL-STACK ROLES",
      sections: [
        {
          content: resumeProfile.objective,
        },
      ],
    }),
  },
  {
    keywords: ["skill", "skills", "technical", "strength", "stack"],
    build: () => ({
      type: "skills",
      composition: "modular",
      title: "Technical Stack",
      subtitle: `${resumeProfile.hardSkills.length} competencies`,
      displayTitle: ["TECH", "STACK."],
      statusLine: "FULL-STACK DEVELOPMENT FOCUS",
      sections: [
        {
          label: "Core",
          content: "",
          items: resumeProfile.hardSkills.map((skill) => ({
            primary: skill,
            label: "Skill",
          })),
        },
        {
          label: "Primary Stack",
          content: "React.js · Node.js · Express.js · JavaScript · HTML · CSS · Git · GitHub · VS Code",
        },
      ],
    }),
  },
  {
    keywords: ["education", "college", "university", "school", "degree"],
    build: () => ({
      type: "education",
      composition: "dossier",
      title: "Education",
      subtitle: `${resumeProfile.education.length} institutions`,
      displayTitle: ["ACADEMIC", "RECORD."],
      statusLine: "CHANDIGARH UNIVERSITY · 2024-2028",
      sections: [
        {
          label: "Academic Record",
          items: resumeProfile.education.map((edu) => ({
            primary: edu.degree,
            label: "Degree",
            secondary: edu.school,
            meta: edu.period,
          })),
          content: "",
        },
      ],
    }),
  },
  {
    keywords: ["certificate", "certification", "certifications", "course"],
    build: () => ({
      type: "certifications",
      composition: "dossier",
      title: "Certifications",
      subtitle: `${resumeProfile.certifications.length} credentials`,
      displayTitle: ["CREDENTIALS", "EARNED."],
      statusLine: "VERIFIED CREDENTIALS ON RECORD",
      sections: [
        {
          label: "Achievements",
          items: resumeProfile.certifications.map((cert) => ({
            primary: cert,
            label: "Certificate",
          })),
          content: "",
        },
      ],
    }),
  },
  {
    keywords: ["soft", "communication", "leadership", "team", "teamwork"],
    build: () => ({
      type: "soft-skills",
      composition: "attributes",
      title: "Interpersonal Skills",
      subtitle: `${resumeProfile.softSkills.length} attributes`,
      displayTitle: ["INTERPERSONAL", "SKILLS."],
      statusLine: "TEAM COLLABORATION · LEADERSHIP",
      sections: [
        {
          label: "Attributes",
          items: resumeProfile.softSkills.map((skill) => ({
            primary: skill,
            label: "Attribute",
          })),
          content: "",
        },
        {
          content:
            "These support him in team collaboration, problem-solving, and communication-heavy development work.",
        },
      ],
    }),
  },
  {
    keywords: ["contact", "hire", "available", "collaborate", "email", "phone"],
    build: () => ({
      type: "contact",
      composition: "metadata",
      title: "Contact",
      subtitle: "Available for collaboration",
      displayTitle: ["GET IN", "TOUCH."],
      statusLine: "SEEKING INTERNSHIPS · OPEN TO COLLABORATIONS",
      sections: [
        {
          label: "Direct",
          items: [
            { primary: profile.email, label: "Email" },
            { primary: profile.phone, label: "Phone" },
            { primary: profile.location, label: "Location" },
          ],
          content: "",
        },
        {
          content:
            "Open to remote full-stack developer roles and fast-moving teams.",
        },
      ],
    }),
  },
  {
    keywords: ["who", "about", "nikhil", "intro", "bio"],
    build: () => ({
      type: "about",
      composition: "editorial",
      title: "Profile",
      subtitle: "AI-generated analysis",
      displayTitle: ["PROFILE", "ANALYSIS."],
      statusLine: "AI-GENERATED PROFILE ANALYSIS",
      sections: [
        {
          content: `Nikhil Dhiman is a software developer focused on full-stack web development.`,
        },
        {
          content: `He builds web applications using React, Node.js, and Express, and has experience with REST APIs, responsive portfolio websites, CRUD operations, authentication, protected routes, and dashboard interfaces.`,
        },
      ],
    }),
  },
];

const fallbackResponses: ResponseData = {
  type: "fallback",
  composition: "fallback",
  title: "Response",
  subtitle: undefined,
  displayTitle: ["RESPONSE", "—"],
  statusLine: "",
  sections: [
    {
      content:
        "I can answer from Nikhil's resume information. Try asking about his projects, technical skills, education, certifications, career objective, or contact details.",
    },
  ],
};

export function getPortfolioResponse(message: string): ResponseData {
  const normalizedMessage = message.toLowerCase();

  const matchedRule = responseRules.find((rule) =>
    rule.keywords.some((keyword) => normalizedMessage.includes(keyword)),
  );

  if (matchedRule) {
    return matchedRule.build();
  }

  return fallbackResponses;
}
