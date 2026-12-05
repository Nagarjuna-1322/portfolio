import { Project, SkillCategory, JourneyMilestone, Certification, GithubRepoInfo, SocialLink } from '../types';

export const PERSONAL_INFO = {
  name: "NAGARJUNA REDDY",
  fullName: "M. Nagarjuna Reddy",
  profilePhoto: "/profile.jpg",
  headline: "B.Tech student specializing in Artificial Intelligence & Machine Learning",
  tagline: "AI & ML Student • Full-Stack Developer • Practical AI Builder",
  status: "Available for Internships & Opportunities",
  location: "Hyderabad, India",
  phone: "+91 7569304566",
  email: "mmnagarjunareddy@gmail.com",
  githubUrl: "https://github.com/Nagarjuna-1322",
  githubUsername: "Nagarjuna-1322",
  linkedinUrl: "https://www.linkedin.com/in/m-nagarjuna-reddy-abo2052028/",
  resumePath: "/resume.pdf",
  summary: "B.Tech student specializing in Artificial Intelligence and Machine Learning at Guru Nanak Institutions in Hyderabad. I build practical AI and full-stack projects, including tools for flood-aware road accessibility, career guidance, scholarship discovery, and social media content strategy.",
  bio: "I learn by turning ideas into working applications and exploring how AI can solve useful, everyday problems. I also contribute to student tech communities, including the IGNITE AI & ML hackathon organizing committee.",
  languagesSpoken: [
    { name: "Telugu", level: "Native" },
    { name: "English", level: "Fluent" },
    { name: "Hindi", level: "Conversational" }
  ],
  stats: [
    { label: "Education", value: "B.Tech • AI & ML" },
    { label: "Public Repositories listed", value: "7" },
    { label: "Featured Projects", value: "4" },
    { label: "Community", value: "IGNITE 2026" }
  ]
};

export const ABOUT_CARDS = [
  {
    title: "Applied AI & Machine Learning",
    subtitle: "NLP, recommendations & content tools",
    desc: "Building project-based applications that use skill matching, text analysis, and AI-assisted recommendations.",
    icon: "Brain"
  },
  {
    title: "Full-Stack Applications",
    subtitle: "React, TypeScript & Python",
    desc: "Developing web products with modern frontends, API backends, authentication, and data services.",
    icon: "Code2"
  },
  {
    title: "Maps & Public Safety",
    subtitle: "Flood intelligence & road access",
    desc: "Exploring geospatial tools and offline-first reporting through TerraNex, a flood-aware road accessibility platform.",
    icon: "Map"
  },
  {
    title: "Learning Through Building",
    subtitle: "Projects, courses & community",
    desc: "Growing through hands-on projects, ongoing AI learning, and collaboration on student technical events.",
    icon: "Rocket"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "ai-ml",
    name: "AI, Machine Learning & NLP",
    iconName: "BrainCircuit",
    description: "Tools and methods used in AI and career-guidance projects.",
    skills: [
      { name: "Python", proficiency: "Familiar", description: "Used for backend and machine-learning project work.", tags: ["FastAPI", "scikit-learn", "spaCy"], highlight: true },
      { name: "Machine Learning", proficiency: "Familiar", description: "Applied TF-IDF and cosine similarity to career-path matching.", tags: ["TF-IDF", "Cosine similarity"], highlight: true },
      { name: "Generative AI", proficiency: "Familiar", description: "Exploring AI-assisted search, explanations, writing, and content strategy.", tags: ["Gemini", "Genkit", "LLMs"], highlight: true }
    ]
  },
  {
    id: "web",
    name: "Web Development",
    iconName: "Layout",
    description: "Frontend technologies used across the portfolio's featured applications.",
    skills: [
      { name: "TypeScript & JavaScript", proficiency: "Familiar", description: "Used to build web interfaces and application logic.", tags: ["TypeScript", "JavaScript"], highlight: true },
      { name: "React & Next.js", proficiency: "Familiar", description: "Used for interactive frontends and full-stack web applications.", tags: ["React", "Next.js", "Vite"], highlight: true },
      { name: "Tailwind CSS", proficiency: "Familiar", description: "Used to style responsive application interfaces.", tags: ["Tailwind CSS", "Responsive UI"], highlight: true }
    ]
  },
  {
    id: "backend-data",
    name: "Backend, Data & Mapping",
    iconName: "Cloud",
    description: "Application services and infrastructure represented in project repositories.",
    skills: [
      { name: "APIs & Backend", proficiency: "Familiar", description: "Built with Python FastAPI and Node.js / Express application services.", tags: ["FastAPI", "Express", "REST"], highlight: true },
      { name: "Data & Authentication", proficiency: "Familiar", description: "Project experience with Firebase, Supabase, and MySQL-compatible data services.", tags: ["Firebase", "Supabase", "MySQL"], highlight: true },
      { name: "Maps & Offline Web", proficiency: "Familiar", description: "Exploring GIS maps, road accessibility, and offline-first progressive web apps.", tags: ["Leaflet", "OpenStreetMap", "PWA"], highlight: true },
      { name: "Development Tools", proficiency: "Familiar", description: "Project setup and deployment configurations include Docker and Vercel.", tags: ["Docker", "Vercel", "GitHub"], highlight: false }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "socialmind-ai",
    title: "SocialMind AI — Social Content Intelligence",
    category: "Full Stack",
    featured: true,
    tagline: "An AI-assisted workspace for learning from post performance and planning what to publish next.",
    description: "SocialMind brings post analytics, brand context, content history, and strategy drafting into one workspace. The repository includes sample data and optional integrations for AI generation, long-term memory, authentication, and Instagram media import.",
    technologies: ["React", "TypeScript", "Vite", "Express", "tRPC", "Supabase", "Drizzle"],
    githubUrl: "https://github.com/Nagarjuna-1322/SocialMind-Ai",
    metrics: [
      { label: "Core workflow", value: "Analyze → Plan → Create" },
      { label: "Demo workspace", value: "TechNova sample data" },
      { label: "Integrations", value: "Optional services" }
    ],
    modalDetails: {
      problem: "Creators and small teams often review post performance, remember what worked, and plan new content in separate tools.",
      solution: "SocialMind combines stored post outcomes and brand preferences with analytics and AI-assisted strategy and content drafts. Its README clearly identifies external services as optional and describes fallbacks when integrations are unavailable.",
      keyFeatures: [
        "Analytics for reach, engagement, topics, formats, and posting times",
        "Content history with sample data and manual post entry",
        "Strategy suggestions and content drafts informed by available evidence",
        "Optional Hindsight memory, LLM generation, Supabase authentication, and Instagram media import"
      ],
      techStackDetails: [
        { category: "Frontend", tools: ["React", "TypeScript", "Vite", "Tailwind CSS"] },
        { category: "Backend", tools: ["Node.js", "Express", "tRPC", "Zod"] },
        { category: "Data & integrations", tools: ["Drizzle", "MySQL-compatible database", "Supabase Auth", "Hindsight", "Instagram API"] }
      ],
      developmentProcess: [
        "Designed a sample workspace so the analytics experience can be explored without connecting a social account.",
        "Organized the application into content history, analytics, strategy, and content generation workflows.",
        "Documented optional services and fallback behavior so the interface can communicate integration status."
      ],
      architectureHighlights: [
        "React client with Express and tRPC application services",
        "Shared validation and type definitions using Zod",
        "Optional integrations are reported explicitly rather than assumed to be connected"
      ]
    }
  },
  {
    id: "terranex",
    title: "TerraNex — Flood Intelligence & Road Accessibility",
    category: "AI / ML",
    featured: true,
    tagline: "A flood-aware road status and accessibility platform for safer route decisions.",
    description: "TerraNex classifies road reports as accessible, caution, blocked, or unknown; maps incidents; evaluates route accessibility; and supports offline reporting with later synchronization. The project is designed for flood-prone regions, initially focusing on India's North Eastern Region.",
    technologies: ["Next.js", "TypeScript", "FastAPI", "Leaflet", "OpenStreetMap", "scikit-learn", "PostGIS"],
    githubUrl: "https://github.com/Nagarjuna-1322/TERRANEX",
    metrics: [
      { label: "Road status", value: "4 classifications" },
      { label: "Field use", value: "Offline-first PWA" },
      { label: "Mapping", value: "Interactive GIS" }
    ],
    modalDetails: {
      problem: "Flooding and changing road conditions can make route decisions difficult for people and response teams in flood-prone regions.",
      solution: "TerraNex brings incident reports, road-status classification, map-based review, and route accessibility into a public-safety platform.",
      keyFeatures: [
        "Accessible, caution, blocked, and unknown road classifications",
        "Interactive map with road reports, incident markers, search, and filters",
        "Text classification, duplicate detection, conflict handling, and explainable confidence scoring",
        "Route evaluation that avoids verified blocked roads and highlights caution zones",
        "Offline report queue with synchronization when connectivity returns",
        "Authority tools for verification, incident review, and geographic analytics"
      ],
      techStackDetails: [
        { category: "Frontend", tools: ["Next.js", "Leaflet", "OpenStreetMap"] },
        { category: "Backend & data", tools: ["FastAPI", "PostgreSQL", "PostGIS", "Redis", "SQLAlchemy"] },
        { category: "AI & offline support", tools: ["scikit-learn", "Rule-based classification", "Service Worker", "IndexedDB"] }
      ],
      developmentProcess: [
        "Defined road-state categories and freshness rules for incident reports.",
        "Combined map-based reporting with classification, duplicate checks, and conflict review.",
        "Added route evaluation and offline report queuing for unreliable network conditions."
      ],
      architectureHighlights: [
        "Geospatial data and incident review are organized around road accessibility",
        "Offline reports synchronize when connectivity becomes available",
        "Confidence scoring and report conflicts are surfaced for human review"
      ]
    }
  },
  {
    id: "career-path-predictor",
    title: "AI-Driven Career Path Predictor",
    category: "AI / ML",
    featured: true,
    tagline: "Resume skill analysis, career matching, and personalized learning roadmaps.",
    description: "This application parses PDF resumes with spaCy, matches skills to 15+ career paths using TF-IDF and cosine similarity, and prepares 6–12 month learning roadmaps. It includes a demo mode that works without Firebase setup.",
    technologies: ["Python", "FastAPI", "spaCy", "scikit-learn", "React", "Tailwind CSS", "Firebase", "Docker"],
    githubUrl: "https://github.com/Nagarjuna-1322/carrer-path-prdictor",
    metrics: [
      { label: "Career paths", value: "15+" },
      { label: "Matching", value: "TF-IDF + cosine similarity" },
      { label: "Roadmaps", value: "6–12 months" }
    ],
    modalDetails: {
      problem: "Students and early-career professionals need help connecting their existing skills with suitable roles and concrete learning steps.",
      solution: "The application extracts skills from resumes or text, compares them with career profiles, identifies gaps, and generates a learning roadmap.",
      keyFeatures: [
        "PDF resume analysis and skill extraction using spaCy",
        "Career matching with TF-IDF vectorization and cosine similarity",
        "Skill-gap views and personalized learning roadmaps",
        "Demo mode for exploring the application without Firebase setup"
      ],
      techStackDetails: [
        { category: "Backend", tools: ["Python", "FastAPI", "Pydantic"] },
        { category: "Machine learning", tools: ["spaCy", "scikit-learn", "TF-IDF"] },
        { category: "Frontend & services", tools: ["React", "Tailwind CSS", "Recharts", "Firebase"] }
      ],
      developmentProcess: [
        "Created resume and text analysis flows for extracting skills.",
        "Compared extracted skills with career profiles using vector similarity.",
        "Presented skill gaps and learning milestones through an interactive frontend."
      ],
      architectureHighlights: [
        "Separate FastAPI backend and React frontend",
        "Resume analysis and career matching are separate application steps",
        "Demo mode supports exploration without configured Firebase services"
      ]
    }
  },
  {
    id: "scholar-ai",
    title: "ScholarAI — Scholarship Discovery Assistant",
    category: "AI / ML",
    featured: true,
    tagline: "Natural-language scholarship search with personalized explanations and essay drafts.",
    description: "ScholarAI helps students find relevant scholarships, understand why an opportunity may fit, and prepare application essay drafts. Its README describes a Next.js and React app using Gemini through Genkit, with Firebase services.",
    technologies: ["Next.js", "React", "TypeScript", "Gemini", "Genkit", "Firebase", "Zod", "Tailwind CSS"],
    githubUrl: "https://github.com/Nagarjuna-1322/scholarship-Finder",
    metrics: [
      { label: "Search", value: "Natural language" },
      { label: "Guidance", value: "Eligibility explanations" },
      { label: "Writing", value: "Essay drafts" }
    ],
    modalDetails: {
      problem: "Scholarship opportunities and eligibility information can be difficult for students to find and compare.",
      solution: "ScholarAI brings scholarship discovery, personalized suitability explanations, and essay drafting into a student-focused application.",
      keyFeatures: [
        "Natural-language scholarship search",
        "AI explanations of scholarship suitability",
        "Personalized scholarship essay drafts",
        "Student dashboard for exploring and managing opportunities"
      ],
      techStackDetails: [
        { category: "Frontend", tools: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
        { category: "AI", tools: ["Google Gemini", "Genkit", "Zod"] },
        { category: "Backend & services", tools: ["Firebase"] }
      ],
      developmentProcess: [
        "Built a student-facing web application for scholarship discovery.",
        "Connected AI flows for search, suitability explanations, and essay drafting.",
        "Used Firebase services for application data and backend support."
      ],
      architectureHighlights: [
        "AI workflows are organized around search, explanation, and essay generation",
        "Zod is used for validation",
        "Gemini is integrated through Genkit"
      ]
    }
  }
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: "gnit-btech",
    period: "Present",
    year: "B.Tech student",
    title: "B.Tech in Artificial Intelligence & Machine Learning",
    organization: "Guru Nanak Institutions",
    location: "Hyderabad, India",
    category: "Education",
    description: "Studying Artificial Intelligence and Machine Learning while building full-stack and AI-focused applications.",
    achievements: [
      "Project work spans machine learning, generative AI, web development, and application backends."
    ],
    badge: "AI & ML"
  },
  {
    id: "ignite-2026",
    period: "2026",
    year: "2026",
    title: "Organizing Committee — IGNITE (AI & ML) 2026",
    organization: "Guru Nanak Institutions",
    location: "Hyderabad, India",
    category: "Leadership",
    description: "Served on the organizing committee for a 24-hour inter-college AI and ML hackathon, collaborating with students, faculty, and fellow volunteers.",
    achievements: [
      "Received a Certificate of Appreciation for organizing committee service.",
      "Contributed to teamwork, communication, and event coordination."
    ],
    badge: "Certificate of Appreciation"
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "cert-inamigos-internship",
    title: "Internship Certification",
    issuer: "InAmigos Foundation (IAF)",
    date: "Issued Sep 2026 · Expires Oct 2026",
    description: "Internship certificate listed on LinkedIn. Credential ID: CSR00083159.",
    badgeCode: "CSR00083159",
    skillsCovered: ["Prompt engineering", "Artificial intelligence"]
  },
  {
    id: "cert-aws-q-business",
    title: "Context Extraction from Image Files in Amazon Q Business using LLMs",
    issuer: "AWS",
    date: "Completed September 23, 2026",
    description: "AWS Training & Certification completion certificate for extracting context from image files in Amazon Q Business using large language models.",
    credentialUrl: "/certificates/aws-q-business-image-extraction.pdf",
    skillsCovered: ["Amazon Q Business", "Large Language Models", "Context extraction"]
  },
  {
    id: "cert-azure-ai-essentials",
    title: "Microsoft Azure AI Essentials: Workloads and Machine Learning on Azure",
    issuer: "LinkedIn Learning",
    date: "Completed December 5, 2026 · 3 hours 23 minutes",
    description: "LinkedIn Learning course covering machine learning, Azure AI Foundry, and artificial intelligence on Azure.",
    credentialUrl: "/certificates/microsoft-azure-ai-essentials.pdf",
    badgeCode: "d71306fdbcc927e68095341fe63e979bb983e9eeb4bc9abe9824168976aa8fe3",
    skillsCovered: ["Machine Learning", "Azure AI Foundry", "Artificial Intelligence"]
  },
  {
    id: "cert-github-actions",
    title: "Practical GitHub Actions",
    issuer: "LinkedIn Learning",
    date: "Completed November 29, 2026 · 1 hour 20 minutes",
    description: "LinkedIn Learning course focused on GitHub Actions and practical CI/CD workflows.",
    credentialUrl: "/certificates/practical-github-actions.pdf",
    badgeCode: "bc49f7243d3ea962c61665de574bcb1cb76bcf2c063aadc890100721e72baa0c",
    skillsCovered: ["GitHub Actions", "Continuous integration", "Continuous delivery"]
  },
  {
    id: "cert-ignite-2026-participation",
    title: "Certificate of Participation — IGNITE (AI&ML)-2026",
    issuer: "Hackathon / Organization",
    date: "April 18–19, 2026",
    description: "Certificate for actively participating in the 24-hour inter-college IGNITE (AI&ML)-2026 hackathon organized by Gurunanak Institute of Technology in collaboration with DEVNOVATE and Student Tribe.",
    credentialUrl: "/certificates/ignite-2026-participation.pdf",
    skillsCovered: ["Artificial Intelligence", "Machine Learning", "Hackathon participation"]
  },
  {
    id: "cert-ignite-2026",
    title: "Certificate of Appreciation — IGNITE (AI & ML)-2026 Organising Committee",
    issuer: "Hackathon / Organization",
    date: "April 18–19, 2026",
    description: "Recognition for outstanding dedication, commitment, and generosity as part of the organizing committee for the 24-hour inter-college IGNITE (AI & ML)-2026 hackathon at Gurunanak Institute of Technology.",
    credentialUrl: "/certificates/ignite-2026-organising-committee.pdf",
    skillsCovered: ["Event coordination", "Teamwork", "Leadership"]
  },
  {
    id: "cert-tata-imagination-challenge",
    title: "Certificate of Participation — Tata Imagination Challenge 2026",
    issuer: "Tata Group",
    date: "2026",
    description: "Certificate recognizing participation in the Tata Quiz of the Tata Imagination Challenge 2026 organized by Tata Group.",
    credentialUrl: "/certificates/tata-imagination-challenge-2026.pdf",
    skillsCovered: ["Quiz participation", "Problem solving", "General knowledge"]
  },
  {
    id: "cert-claude-ai-fluency",
    title: "AI Fluency: Framework and Foundations",
    issuer: "Claude Academy",
    date: "Issued November 30, 2026",
    description: "Claude Academy course completion badge covering the AI Fluency framework and foundations.",
    credentialUrl: "/certificates/claude-ai-fluency-framework.pdf",
    badgeCode: "266d2e976ccbbb818820e6dfaab19b9b",
    skillsCovered: ["AI fluency", "Generative AI", "AI foundations"]
  },
  {
    id: "cert-simplilearn-genai",
    title: "Introduction to Generative AI",
    issuer: "Simplilearn",
    date: "October 24, 2025",
    description: "Certificate of completion for an Introduction to Generative AI course provided by Simplilearn.",
    credentialUrl: "/certificates/introduction-to-generative-ai-simplilearn.pdf",
    badgeCode: "9227993",
    skillsCovered: ["Generative AI", "AI applications"]
  },
  {
    id: "cert-python-basics-unstop",
    title: "Python Basics",
    issuer: "Unstop",
    date: "Completed",
    description: "Certificate of completion for the Python Basics course provided by Unstop.",
    credentialUrl: "/certificates/python-basics-unstop.pdf",
    skillsCovered: ["Python", "Programming fundamentals"]
  },
  {
    id: "cert-ibm-llm",
    title: "Introduction to Large Language Models",
    issuer: "IBM SkillsBuild",
    date: "Completed",
    description: "Course covering large language model fundamentals and their use in generative AI and natural language processing.",
    skillsCovered: ["Large Language Models", "Generative AI", "NLP"]
  }
];
export const GITHUB_REPOS: GithubRepoInfo[] = [
  {
    name: "SocialMind-Ai",
    description: "Social media analytics and content strategy workspace with AI-assisted planning and optional memory and platform integrations.",
    stars: 0,
    forks: 3,
    language: "TypeScript",
    url: "https://github.com/Nagarjuna-1322/SocialMind-Ai",
    topics: ["social-media", "analytics", "ai", "content-strategy", "react", "typescript"],
    updatedAt: "2026-11-07"
  },
  {
    name: "TERRANEX",
    description: "Flood intelligence, road accessibility mapping, incident review, route evaluation, and offline-first reporting.",
    stars: 0,
    forks: 0,
    language: "TypeScript",
    url: "https://github.com/Nagarjuna-1322/TERRANEX",
    topics: ["flood-intelligence", "road-accessibility", "gis", "leaflet", "pwa"],
    updatedAt: "2026-11-28"
  },
  {
    name: "carrer-path-prdictor",
    description: "Career guidance application with resume skill extraction, machine-learning matching, and learning roadmaps.",
    stars: 0,
    forks: 0,
    language: "Python",
    url: "https://github.com/Nagarjuna-1322/carrer-path-prdictor",
    topics: ["machine-learning", "spacy", "career-guidance", "fastapi"],
    updatedAt: "2026-09-07"
  },
  {
    name: "scholarship-Finder",
    description: "Scholarship search and application assistant with Gemini-powered explanations and essay drafting.",
    stars: 0,
    forks: 0,
    language: "TypeScript",
    url: "https://github.com/Nagarjuna-1322/scholarship-Finder",
    topics: ["scholarships", "gemini", "genkit", "nextjs", "firebase"],
    updatedAt: "2026-11-11"
  },
  {
    name: "python",
    description: "Python practice and programming examples.",
    stars: 0,
    forks: 0,
    language: "Python",
    url: "https://github.com/Nagarjuna-1322/python",
    topics: ["python", "learning"],
    updatedAt: "2026-11-27"
  },
  {
    name: "practise",
    description: "Web development practice repository.",
    stars: 0,
    forks: 0,
    language: "HTML",
    url: "https://github.com/Nagarjuna-1322/practise",
    topics: ["javascript", "web-development", "learning"],
    updatedAt: "2026-10-28"
  },
  {
    name: "portfolio",
    description: "Portfolio website presenting projects, skills, and experience.",
    stars: 0,
    forks: 0,
    language: "TypeScript",
    url: "https://github.com/Nagarjuna-1322/portfolio",
    topics: ["portfolio", "react", "typescript", "web-development"],
    updatedAt: "2026-11-28"
  }
];
export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "GitHub",
    url: "https://github.com/Nagarjuna-1322",
    icon: "Github",
    username: "@Nagarjuna-1322"
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/m-nagarjuna-reddy-abo2052028/",
    icon: "Linkedin",
    username: "m-nagarjuna-reddy-abo2052028"
  },
  {
    label: "Email",
    url: "mailto:mmnagarjunareddy@gmail.com",
    icon: "Mail",
    username: "mmnagarjunareddy@gmail.com"
  }
];
