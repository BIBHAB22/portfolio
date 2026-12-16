// All site copy lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Bibhab Mukhopadhyay",
  title: "Backend Developer | Full Stack Developer",
  tagline: "Building reliable backend systems, scalable APIs, and practical software solutions.",
  intro:
    "I’m a Backend Developer at Pyro AI in Hyderabad. I build APIs, manage databases, develop CRM systems and work with cloud infrastructure.",
  github: "https://github.com/BIBHAB22",
  linkedin: "https://www.linkedin.com/in/bibhab-mukhopadhyay-898303241/",
  resume: `${import.meta.env.BASE_URL}assets/Resume-Bibhab.pdf`,
  email: "bibhabindia@gmail.com",
};

export const navigation = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const about = [
  "I work on the backend of business applications at Pyro AI: the APIs, business rules and data access behind a CRM platform. That includes Python-based services, PostgreSQL and integrations with third-party APIs.",
  "I also took part in moving the company’s database infrastructure from Supabase to AWS, which gave me hands-on experience with cloud configuration, connectivity and the practical problems a migration brings up.",
  "I also work across the stack with React and JavaScript. I’m interested in backend and full stack engineering, and in building AI-powered applications that hold up as they grow.",
];

export const experience = {
  role: "Backend Developer",
  company: "Pyro AI",
  period: "August 2025 – Present",
  location: "Hyderabad, India",
  summary:
    "I develop and maintain backend functionality for business applications, with a focus on CRM, data and third-party integrations.",
  areas: [
    {
      title: "Backend development",
      points: [
        "Build and integrate REST APIs with Python-based backend technologies.",
        "Implement business logic, request validation and error handling.",
        "Debug backend issues and improve existing codebases.",
      ],
    },
    {
      title: "CRM development",
      points: [
        "Develop lead management and lead assignment workflows for relationship managers.",
        "Implement role-based access and user-specific data access.",
        "Contribute to the functionality and reliability of the platform.",
      ],
    },
    {
      title: "Databases",
      points: [
        "Manage PostgreSQL databases, including queries, constraints and data workflows.",
        "Work with Supabase and its database security policies.",
        "Work with both relational and NoSQL databases.",
      ],
    },
    {
      title: "Cloud and integrations",
      points: [
        "Took part in migrating database infrastructure from Supabase to AWS.",
        "Integrated AfterShip for shipment tracking.",
        "Worked with ScrapingBee for web data extraction.",
      ],
    },
  ],
};

export const internship = {
  role: "Backend Developer Intern",
  company: "Pyro AI",
  period: "May 2025 – July 2025",
  location: "Remote",
  points: [
    "Built and tested REST API endpoints in Django for core CRM and ERP modules, working with the frontend team on data contracts.",
    "Helped design the first Supabase (PostgreSQL) schemas and queries for the CRM.",
    "Moved into a full-time role after the internship.",
  ],
};

export const caseStudies = [
  {
    title: "CRM platform development",
    description:
      "Contributed to a CRM platform that manages leads, relationship managers, user roles and the workflows that assign leads to people.",
    visual: "assignment" as const,
    contributions: [
      "Backend business logic and lead assignment workflows",
      "Database queries and filtering",
      "Role-based access control",
      "API integration",
      "Data management and application reliability",
    ],
    technologies: ["React", "Python", "PostgreSQL", "Supabase", "REST APIs"],
  },
  {
    title: "Database migration to AWS",
    description: "Took part in migrating the company’s database infrastructure from Supabase to AWS.",
    visual: "migration" as const,
    contributions: [
      "Database migration",
      "Cloud infrastructure configuration",
      "Database connectivity",
      "Migration troubleshooting",
      "Cloud deployment considerations",
    ],
    technologies: ["Supabase", "AWS", "PostgreSQL"],
  },
  {
    title: "Shipment tracking integration",
    description:
      "Worked on connecting external shipment tracking and web data extraction services to an application.",
    visual: "tracking" as const,
    contributions: [
      "Third-party API integration",
      "Shipment tracking data processing",
      "Turning carrier updates into structured application data",
      "Handling responses from external services",
    ],
    technologies: ["Python", "AfterShip API", "ScrapingBee API"],
  },
];

export const personalProjects: {
  title: string;
  description: string;
  media: "booking" | "leads" | "yumyard" | "skillverse";
  technologies: string[];
  source: string;
  live?: string;
}[] = [
  {
    title: "Railway booking API",
    description:
      "A train booking backend that stays correct when people book at the same time. Transactions and row locks stop a train from being overbooked, and JWT login with admin roles protects the routes.",
    media: "booking",
    technologies: ["Node.js", "Express.js", "MySQL", "JWT"],
    source: "https://github.com/BIBHAB22/Railway-reservaation",
  },
  {
    title: "Leads management API",
    description:
      "A REST API to create, read, update and delete leads. It validates emails and phone numbers, and rejects duplicates before they reach the database.",
    media: "leads",
    technologies: ["Python", "Flask", "Supabase"],
    source: "https://github.com/BIBHAB22/API",
  },
  {
    title: "YumYard",
    description:
      "A food delivery web app with AI-assisted recommendations. It won first place at the Devwrap inter-department hackathon in 2024.",
    media: "yumyard",
    technologies: ["React", "Tailwind CSS", "Firebase"],
    source: "https://github.com/BIBHAB22/Design-Dynamo_EC101A",
    live: "https://yumyardaot.vercel.app/",
  },
  {
    title: "Skillverse",
    description:
      "An online learning platform where students find and take courses, built with classmates as our final-year project.",
    media: "skillverse",
    technologies: ["Next.js", "Tailwind CSS", "MongoDB"],
    source: "https://github.com/BABBS-CLG-PRJ/skillverse",
    live: "https://skillverse-mu.vercel.app",
  },
];

/** Shown as a logo strip under the hero. */
export const coreStack = ["Python", "PostgreSQL", "Supabase", "AWS", "React.js", "JavaScript", "Git", "Postman"];

/** How a technology has been used. Deliberately not a proficiency score. */
export type Level = "work" | "projects" | "academic";

export const levels: Record<Level, string> = {
  work: "Used at work",
  projects: "Projects and learning",
  academic: "Academic foundation",
};

export type Skill = { name: string; level: Level };

const at =
  (level: Level) =>
  (...names: string[]): Skill[] =>
    names.map((name) => ({ name, level }));
const work = at("work");
const projects = at("projects");
const academic = at("academic");

export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: "Backend",
    skills: [
      ...work("Python", "REST API development", "API integration", "Authentication and authorization", "Django / DRF", "Supabase Edge Functions"),
      ...projects("Node.js", "Express.js", "Flask"),
    ],
  },
  {
    title: "Databases",
    skills: [
      ...work("PostgreSQL", "Supabase", "SQL"),
      ...projects("MongoDB", "Firebase Firestore", "MySQL"),
    ],
  },
  {
    title: "Cloud and infrastructure",
    skills: work("AWS", "Supabase", "Database migration", "Cloud infrastructure"),
  },
  {
    title: "Frontend",
    skills: [
      ...work("React.js", "JavaScript", "TypeScript"),
      ...projects("Next.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"),
    ],
  },
  {
    title: "Programming languages",
    skills: [...work("Python", "JavaScript", "TypeScript"), ...academic("C", "C++", "Java")],
  },
  {
    title: "Tools",
    skills: work("Git", "GitHub", "VS Code", "Cursor", "Postman", "Linux / command line"),
  },
  {
    title: "Computer science",
    skills: academic(
      "Data structures and algorithms",
      "Object-oriented programming",
      "Database management systems",
      "Operating systems",
      "Computer networks",
      "Problem solving",
    ),
  },
];

export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  field: "Computer Science and Engineering",
  school: "Academy of Technology, West Bengal",
  graduated: "Graduated June 2025",
  results: [
    { label: "CGPA", value: "8.24 / 10" },
    { label: "Class 12", value: "86.6%" },
    { label: "Class 10", value: "88.71%" },
  ],
};
