export const site = {
  name: "Mohammad Azka",
  role: "Software & Data AI Engineer",
  resumePath: "/assets/pdf/Mohammad-Azka-Khairur-Rahman-Resume.pdf",
  email: "mohammadazkakhairurrahman@gmail.com",
  location: "Yogyakarta, Indonesia",
  phone: "+6281906340991",
  links: {
    linkedin: "https://www.linkedin.com/in/mohammadazka",
    github: "https://github.com/Azukakomai",
    whatsapp: "https://wa.me/6281906340991",
  },
};

export const navLinks = [
  { label: "About Me", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Highlights", href: "#highlights" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  greeting: "Hello, I'm",
  firstName: "Mohammad",
  lastName: "Azka",
  titleSmall: "Software",
  titleAccent: "& Data",
  titleMain: "AI Engineer",
  portrait: "/assets/img/home-perfil.png",
};

export type TextSegment = { text: string; highlight?: boolean };

export const about = {
  titleTop: "Creativity",
  titleBottom: "is my passion",
  paragraphs: [
    [
      { text: "I'm a " },
      { text: "software and AI engineer", highlight: true },
      {
        text: " who builds data-driven products that make complex work simpler. From internal ML platforms and predictive pipelines to production-ready web services, I turn raw data into tools people actually use.",
      },
    ],
    [
      { text: "Currently completing my " },
      { text: "Computer Science degree at Gadjah Mada University", highlight: true },
      {
        text: " (GPA 3.82/4.00), with hands-on experience across energy, analytics, and product engineering.",
      },
    ],
  ] satisfies TextSegment[][],
  image: "/assets/img/about-perfil.png",
};

export type Project = {
  number: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  accent: string;
  ratio: number;
};

export const projects: Project[] = [
  {
    number: "01",
    category: "AI Product",
    title: "DapurPresisi",
    ratio: 2.03,
    accent: "#5cc0ff",
    subtitle: "Smart food production & demand forecasting",
    description:
      "Mobile-first kitchen operations platform with FastAPI and Docker that forecasts demand from sales history and pre-orders, cuts food waste by up to 25%, and automates ingredient targets.",
    image: "/assets/img/projects-3.png",
    imageAlt: "DapurPresisi demand forecasting platform",
    href: "https://github.com/Azukakomai/SBMC-",
  },
  {
    number: "02",
    category: "Research",
    title: "Undergraduate Thesis",
    ratio: 1.54,
    accent: "#ff6a4d",
    subtitle: "GWD visualization & hydrocarbon classification",
    description:
      "High-performance analytics engine for gas-while-drilling logs with rule-based Whittaker, Haworth, and Pixler formulas to classify gas, oil, and water zones in real time.",
    image: "/assets/img/projects-4.png",
    imageAlt: "Undergraduate thesis mud logging software",
    href: "https://github.com/Azukakomai/Mudlogging",
  },
  {
    number: "03",
    category: "Computer Vision",
    title: "Age Group Classification",
    ratio: 1.54,
    accent: "#ff9a3d",
    subtitle: "Lightweight identity & age categorization",
    description:
      "Non-deep-learning classifier using HOG and LBP features with SVM across four categories, optimized for speed and low compute footprint on constrained environments.",
    image: "/assets/img/projects-5.png",
    imageAlt: "Facial age group classification system",
    href: "https://github.com/Azukakomai",
  },
  {
    number: "04",
    category: "Web",
    title: "Lumora",
    ratio: 1.78,
    accent: "#3fd0dc",
    subtitle: "Coffee shop website & interface design",
    description:
      "Responsive brand experience and UI system for a coffee shop, from exploration in Figma to front-end implementation with HTML, CSS, and JavaScript.",
    image: "/assets/img/projects-1.jpeg",
    imageAlt: "Lumora interface design",
    href: "https://github.com/Azukakomai/Lumora",
  },
  {
    number: "05",
    category: "Web",
    title: "Portfolio Website",
    ratio: 2.02,
    accent: "#ffb923",
    subtitle: "Interactive personal portfolio",
    description:
      "Animated, responsive portfolio built with HTML, CSS, JavaScript, Swiper, ScrollReveal, and Anime.js to present selected engineering work.",
    image: "/assets/img/projects-2 (2).png",
    imageAlt: "Portfolio website preview",
    href: "https://github.com/Azukakomai/Portfolio",
  },
  {
    number: "06",
    category: "Mobile",
    title: "Goalie",
    ratio: 1.78,
    accent: "#6bd98f",
    subtitle: "Productivity app",
    description:
      "Mobile productivity experience designed around simple daily goal tracking, with UI/UX exploration and front-end prototyping.",
    image: "/assets/img/projects-goalie.png",
    imageAlt: "Goalie productivity app",
    href: "https://github.com/Azukakomai/Goalie",
  },
  {
    number: "07",
    category: "Mobile",
    title: "Budgt",
    ratio: 1.78,
    accent: "#35d6a4",
    subtitle: "Personal finance app",
    description:
      "Budgeting and finance tracking app concept focused on clear spending visibility and an approachable mobile experience.",
    image: "/assets/img/projects-budgt.png",
    imageAlt: "Budgt finance app",
    href: "https://github.com/Azukakomai/Budgt",
  },
];

export type ExperienceItem = {
  title: string;
  organization: string;
  year: string;
  period: string;
  description: string;
};

export type ExperienceTab = {
  id: string;
  label: string;
  icon: "briefcase" | "graduation" | "team";
  items: ExperienceItem[];
};

export const experienceTabs: ExperienceTab[] = [
  {
    id: "experience-content",
    label: "Experience",
    icon: "briefcase",
    items: [
      {
        title: "Software Engineer Intern",
        organization: "PT Medco E&P",
        year: "2026",
        period: "Apr – Jun",
        description:
          "Built centralized internal tools that replaced costly vendor software and saved up to IDR 58 Billion annually. Delivered a Python, Dash, and SQL platform for petroleum engineering teams, automated CSV well-log validation, and ran UAT with 12+ field engineers to boost adoption 40%.",
      },
      {
        title: "Data & AI Engineer Intern",
        organization: "OPECS LTD",
        year: "2025",
        period: "Jun – Sep",
        description:
          "Automated ingestion, feature extraction, and preprocessing for 270+ raw data files used to train a viscosity prediction model, reducing pipeline runtime by 65%. Built a PyQt5 and Matplotlib desktop tool that let 5+ non-technical teammates run custom analytics without code.",
      },
    ],
  },
  {
    id: "education",
    label: "Education",
    icon: "graduation",
    items: [
      {
        title: "B.Sc. Computer Science",
        organization: "Gadjah Mada University",
        year: "2023",
        period: "Aug – 2026",
        description:
          "Graduating with a 3.82/4.00 GPA across 139 credits. Relevant coursework includes Software Engineering Project (A), Software Design Implementation (A-), Software Quality Assurance (A), Database Systems (A), Digital Startup Development (A), Cloud Computing (A), and Big Data Architecture (A).",
      },
    ],
  },
  {
    id: "organizations",
    label: "Organizations",
    icon: "team",
    items: [
      {
        title: "Mentor Recruitment Coordinator",
        organization: "OMAHTI",
        year: "2024",
        period: "Nov – 2025",
        description:
          "Managed end-to-end outreach and onboarding for industry mentors, securing 100% of the target capacity for 20+ bootcamp participants while training as a cybersecurity member.",
      },
      {
        title: "Expert Staff & Project Supervisor",
        organization: "BEM KM FMIPA UGM",
        year: "2024",
        period: "Jan – Dec 2025",
        description:
          "Mentored 12+ junior staff and directed 4 major social projects, including a 2-day village development program serving 300+ residents. Coordinated three sub-committees to deliver every project on time and on budget.",
      },
    ],
  },
];

export type Highlight = {
  icon: "trophy" | "award" | "medal" | "code" | "brain" | "sparkles" | "chart" | "shield";
  title: string;
  meta: string;
  description: string;
};

export const highlights: Highlight[] = [
  {
    icon: "trophy",
    title: "2nd Place — Venturistic 3.0",
    meta: "International Business Model Competition · Dec 2026",
    description:
      "Pitched DapurPresisi with a 3-member team and placed 2nd out of 40 international teams.",
  },
  {
    icon: "award",
    title: "Asah Dicoding Scholar",
    meta: "Merit Scholarship · Jun 2026",
    description:
      "Selected as 1 of 2,000 national awardees for a fully funded AI Engineer scholarship (IDR 14M).",
  },
  {
    icon: "medal",
    title: "Best Student Award",
    meta: "Asia Pacific University · Jun 2025",
    description:
      "Top 2 of 30 students at TechXPerience Summer Camp for outstanding performance.",
  },
  {
    icon: "code",
    title: "Dicoding — Git Fundamentals",
    meta: "Jul 2026",
    description:
      "Branches, merges, conflict resolution, code review, pull requests, and portfolio management.",
  },
  {
    icon: "brain",
    title: "Dicoding — ML for Beginners",
    meta: "Jul 2026",
    description:
      "Supervised/unsupervised learning, feature engineering, SMOTE, and hyperparameter tuning.",
  },
  {
    icon: "sparkles",
    title: "Dicoding — Introduction to AI",
    meta: "May 2026",
    description:
      "AI fundamentals, data criteria, ML limitations, deep learning, and artificial neural networks.",
  },
  {
    icon: "chart",
    title: "Kaggle — Machine Learning",
    meta: "Mar 2025",
    description:
      "EDA, decision trees, random forests, scikit-learn modeling, validation, and overfitting.",
  },
  {
    icon: "shield",
    title: "Competitions",
    meta: "Arkavidia · Brand UI · Sectors · Venturistic",
    description:
      "CTF, business case, hackathon, and business model competitions across cybersecurity and innovation.",
  },
];

export type Skill = {
  name: string;
  badge: string;
  description: string;
};

export const skillRows: Skill[][] = [
  [
    {
      name: "Python",
      badge:
        "https://img.shields.io/badge/python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54",
      description:
        "Core language for ML systems, data pipelines, APIs, and analytics tooling.",
    },
    {
      name: "SQL & Databases",
      badge:
        "https://img.shields.io/badge/SQL-%234700A3?style=for-the-badge&logo=sql&logoColor=white",
      description:
        "Relational modeling, queries, and validation workflows for enterprise datasets.",
    },
    {
      name: "LLM & RAG Systems",
      badge:
        "https://img.shields.io/badge/LangChain-%2312334A?style=for-the-badge&logo=langchain&logoColor=white",
      description:
        "RAG, prompt engineering, LangChain, LangGraph, LlamaIndex, agents, tool calling, fine-tuning, and evaluation.",
    },
    {
      name: "Deep Learning",
      badge:
        "https://img.shields.io/badge/PyTorch-%23EE4C2C.svg?style=for-the-badge&logo=pytorch&logoColor=white",
      description:
        "PyTorch, TensorFlow, Transformers, Hugging Face, computer vision, and NLP.",
    },
    {
      name: "Machine Learning",
      badge:
        "https://img.shields.io/badge/scikit--learn-%23F7931E.svg?style=for-the-badge&logo=scikit-learn&logoColor=white",
      description:
        "Supervised and unsupervised learning, feature engineering, and model validation.",
    },
    {
      name: "JavaScript & TypeScript",
      badge:
        "https://img.shields.io/badge/JavaScript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E",
      description:
        "Interactive front-end components, responsive layouts, and user-focused web experiences.",
    },
    {
      name: "C++ & Bash",
      badge:
        "https://img.shields.io/badge/C%2B%2B-%2300599C.svg?style=for-the-badge&logo=c%2B%2B&logoColor=white",
      description:
        "Foundational systems programming, algorithms, and scripting for engineering workflows.",
    },
  ],
  [
    {
      name: "FastAPI",
      badge:
        "https://img.shields.io/badge/FastAPI-%23009292.svg?style=for-the-badge&logo=fastapi&logoColor=white",
      description:
        "Designed low-latency APIs and containerized services for production-style ML products.",
    },
    {
      name: "Docker & Kubernetes",
      badge:
        "https://img.shields.io/badge/Docker-%232496ED.svg?style=for-the-badge&logo=docker&logoColor=white",
      description:
        "Containerized microservices and designed CI/CD pipelines for AWS/Kubernetes deployment.",
    },
    {
      name: "Plotly & Matplotlib",
      badge:
        "https://img.shields.io/badge/Plotly-%233F4F75.svg?style=for-the-badge&logo=plotly&logoColor=white",
      description:
        "Built interactive dashboards and multi-axis analytics for engineering teams.",
    },
    {
      name: "Git & GitHub",
      badge:
        "https://img.shields.io/badge/github-%23121011.svg?style=for-the-badge&logo=github&logoColor=white",
      description:
        "Branching, code review, pull requests, collaboration, and CI/CD workflows.",
    },
    {
      name: "Vector Search",
      badge:
        "https://img.shields.io/badge/Pinecone-%23000000.svg?style=for-the-badge&logo=pinecone&logoColor=white",
      description:
        "Chunking, reranking, embeddings, hybrid search, Pinecone, Qdrant, Weaviate, and Chroma.",
    },
    {
      name: "MLOps & Evaluation",
      badge:
        "https://img.shields.io/badge/MLflow-%230194E2.svg?style=for-the-badge&logo=mlflow&logoColor=white",
      description:
        "MLflow, RAGAS, LangSmith, guardrails, and structured LLM evaluation.",
    },
    {
      name: "Figma",
      badge:
        "https://img.shields.io/badge/figma-%23F24E1E.svg?style=for-the-badge&logo=figma&logoColor=white",
      description:
        "Design systems, wireframes, and interactive mobile UI prototypes.",
    },
  ],
];

export const contact = {
  description: "Open to discuss projects & offers",
  email: site.email,
  location: site.location,
  whatsapp: site.links.whatsapp,
  phone: site.phone,
  github: site.links.github,
  linkedin: site.links.linkedin,
};

export const starterPrompts = [
  "What did Azka build at Medco?",
  "Tell me about DapurPresisi",
  "What are Azka's RAG and LLM skills?",
  "How can I contact Azka?",
];

// Editorial journey and section copy for the pinned WebGL opening.
export const brand = {
  name: "Azka",
  word: "azka",
};

export const journeyCopy = {
  intro: ["from", "discovery", "to", "deployment."],
  label: "Mohammad Azka — Software & Data AI Engineer.",
  heroLine:
    "Software & Data AI Engineer. Building data-driven products, ML platforms, and production-ready web services.",
  portal: {
    left: ["From raw data", "to production APIs", "and clear interfaces."],
    title: ["Engineer, advisor,", "and builder of", "useful things."],
    right: ["ML platforms,", "predictive pipelines,", "and local-first tools."],
  },
  scrollNote: "Scroll to explore",
};

export const contactCta = { label: "Get in touch ↗", href: "#contact" };
export const workSectionLabel = "Selected work, experience & engineering focus";
export const footer = {
  left: [site.location, site.role],
  right: ["github.com/Azukakomai", "© 2026 Mohammad Azka"],
};
