import type { Portfolio, TagColors } from "../types/portfolio";

export const PORTFOLIO_INFO: Portfolio = {
  meta: {
    createdAt: new Date().toISOString(),
    locale: "fr-FR",
    url: "https://satya00089.github.io/portfolio", // update if you have a custom domain
    pdf: "/resume.pdf",
  },
  personal: {
    name: "Orian Vironneau",
    title: "Senior Engineer — Full Stack",
    headline: "React · Python · FastAPI · IaC · Cloud",
    // avatar can be a string, an object with { url, label }, or an array of those.
    avatar: [
      // use public root path so Vite serves the static asset from /public/profile.jpg
      { url: "./profile.jpg", label: "" },
      { url: "./profile1.jpg", label: "" },
    ],
    summary:
      "Senior Engineer with 7+ years of experience delivering enterprise-grade applications. Over the last 3 years I have focused on building production systems using Python (FastAPI) and React — designing APIs, building responsive frontends, and automating deployments with IaC. Experienced across AWS & Azure and comfortable owning full delivery from design to production.",
    // optional hero summary used in the site hero; keeps a concise, senior-level intro tuned to your data
    hero: {
      summary:
        "Senior Engineer & product-focused Full Stack developer (React, TypeScript, Python/FastAPI). I design resilient component systems, build production-grade APIs, and optimize for performance and accessibility — driving features from design through delivery on cloud platforms.",
    },
    contact: {
      email: "orian.vironneau@gmail.com",
      phone: "+33 7 68 51 48 91",
      location: "Limoges, France",
      website: "https://satya00089.github.io/portfolio",
      socials: [
        {
          label: "LinkedIn",
          url: "https://www.linkedin.com/in/satya-subudhi/",
          icon: "SiLinkedin",
        },
        {
          label: "GitHub",
          url: "https://github.com/satya00089",
          icon: "SiGithub",
        },
        {
          label: "Hugging Face",
          url: "https://huggingface.co/spaces/satya00089/",
          icon: "SiHuggingface",
        },
        {
          label: "Kaggle",
          url: "https://www.kaggle.com/satya00089",
          icon: "SiKaggle",
          size: 32,
        },
      ],
    },
  },
  highlights: [
    "Senior Engineer at Unisys (Jun 2025 – Present)",
    "5+ years focused on Python (FastAPI) and React",
    "Experienced with AWS, Azure, Terraform, and CI/CD pipelines",
  ],
  skills: [
    {
      title: "Frontend",
      skills: [
        {
          name: "React",
          level: 90,
          icon: "SiReact",
          category: "frontend",
          years: 4,
          note: "Used in production since 2020",
        },
        {
          name: "TypeScript",
          level: 85,
          icon: "SiTypescript",
          category: "frontend",
          years: 3,
          note: "Used in production since 2021",
        },
        {
          name: "JavaScript",
          level: 90,
          icon: "SiJavascript",
          category: "frontend",
          years: 7,
          note: "Used in production since 2016",
        },
        {
          name: "HTML5",
          level: 90,
          icon: "SiHtml5",
          category: "frontend",
          years: 7,
        },
        {
          name: "CSS3",
          level: 88,
          icon: "SiCss3",
          category: "frontend",
          years: 7,
        },
        {
          name: "Tailwind CSS",
          level: 80,
          icon: "SiTailwindcss",
          category: "frontend",
          years: 2,
          note: "Used in production since 2022",
        },
      ],
    },
    {
      title: "Backend",
      skills: [
        {
          name: "PHP",
          level: 88,
          icon: "SiPhp",
          category: "backend",
          years: 4,
          note: "Used in production since 2020",
        },
        {
          name: "Node.js",
          level: 80,
          icon: "SiNodedotjs",
          category: "backend",
          years: 3,
          note: "Used in production since 2021",
        },
      ],
    },
    {
      title: "Infrastructure & DevOps",
      skills: [
        {
          name: "Azure",
          level: 78,
          icon: "SiMicrosoftazure",
          category: "devops",
          years: 3,
          note: "Used in production since 2021",
        },
        {
          name: "Docker",
          level: 75,
          icon: "SiDocker",
          category: "devops",
          years: 3,
          note: "Used in production since 2021",
        },
        {
          name: "GitHub Actions",
          level: 75,
          icon: "SiGithubactions",
          category: "devops",
          years: 2,
          note: "Used in production since 2022",
        },
      ],
    },
    {
      title: "Base de données",
      skills: [
        {
          name: "PostgreSQL",
          level: 80,
          icon: "SiPostgresql",
          category: "database",
          years: 4,
          note: "Used in production since 2020",
        },
        {
          name: "MySQL",
          level: 78,
          icon: "SiMysql",
          category: "database",
          years: 4,
          note: "Used in production since 2020",
        },
        {
          name: "MongoDB",
          level: 78,
          icon: "SiMongodb",
          category: "database",
          years: 3,
          note: "Used in production since 2021",
        },
      ],
    },
    {
      title: "Outils",
      skills: [
        {
          name: "Git",
          level: 90,
          icon: "SiGit",
          category: "tooling",
          years: 7,
          note: "Used in production since 2016",
        },
        {
          name: "GitHub",
          level: 88,
          icon: "SiGithub",
          category: "tooling",
          years: 7,
          note: "Used in production since 2016",
        },
        {
          name: "VS Code",
          level: 90,
          icon: "SiVisualstudiocode",
          category: "tooling",
          years: 7,
          note: "Used in production since 2016",
        },
      ],
    },
  ],
  experience: [
    {
      id: "unisys-senior-2025",
      title: "Senior Engineer",
      company: "Unisys",
      location: "Bengaluru, India",
      date: { start: "2025-06", present: true },
      summary:
        "Leading full-stack efforts around Python-based backends and React frontends for enterprise customers. Driving architecture, mentoring teammates and implementing IaC and cloud deployment practices.",
      bullets: [
        "Lead development of microservices using FastAPI and Python for enterprise-scale workloads.",
        "Design and implement responsive React frontends and component libraries with TypeScript and Tailwind.",
        "Drive IaC adoption using Terraform and Bicep; implement CI/CD pipelines and deployment automation.",
        "Mentor engineers, conduct design reviews, and improve code quality and observability.",
      ],
      tech: [
        "Python",
        "FastAPI",
        "React",
        "TypeScript",
        "Terraform",
        "AWS",
        "Azure",
      ],
    },
    {
      id: "unisys-se-2022",
      title: "Software Engineer",
      company: "Unisys",
      location: "Bengaluru, India",
      date: { start: "2022-01", end: "2025-05" },
      summary:
        "Worked on web and desktop applications, cloud deployment tooling, and multi-cloud automation for Unisys products.",
      bullets: [
        "Built desktop and web UI features using React, Electron.js, TypeScript and Node.js.",
        "Implemented cloud deployment workflows for Azure (ARM) and AWS (CloudFormation).",
        "Improved code quality and CI pipelines, addressing SonarQube findings and standardizing testing.",
        "Delivered features around redeployment, resource deletions and automation across cloud providers.",
      ],
      tech: ["React", "Electron", "TypeScript", "Node.js", "Azure", "AWS"],
    },
    {
      id: "unisys-rae-aircore",
      title: "Software Engineer (RAE, AirCore projects)",
      company: "Unisys",
      location: "Bengaluru, India",
      date: { start: "2018-03", end: "2021-12" },
      summary:
        "Worked on UI and backend components for airline/travel solutions and internal tooling.",
      bullets: [
        "Developed front-end UIs using Angular and React and integrated with Unisys Design System.",
        "Built REST APIs using Java (Vert.x) and integrated with NoSQL stores (MongoDB, Couchbase).",
        "Implemented role-based access with Keycloak and developed data visualization tools.",
        "Contributed to NDC stabilization, import/export features and product maintenance.",
      ],
      tech: [
        "Angular",
        "React",
        "Java (Vert.x)",
        "MongoDB",
        "Couchbase",
        "Keycloak",
      ],
    },
  ],
  projectDisplay: {
    featuredCount: 3,
    heading: "Mes projets",
    intro: "Que j'ai réalisé tout au long de mon parcours",
  },
  projects: [
    {
      id: "Booki",
      title: "Booki",
      short: "Création de la page d'accueil d'une agence de voyage en HTML et CSS.",
      description:
        "L'objectif est de transformer une maquette graphique (Figma) en un site web statique et responsive (adapté aux mobiles et tablettes). Vous apprenez à structurer une page avec HTML5, à gérer la mise en page avec Flexbox/CSS Grid et à respecter les normes d'accessibilité.",
      tags: ["HTML", "CSS"],
      image: `${import.meta.env.BASE_URL}diagramwise.gif`,
      artwork: `${import.meta.env.BASE_URL}artwork/booki-watercolor.webp`,
      imageAlt: "Diagramwise workspace preview with an architecture diagram",
      imageFit: "contain",
      links: [
        {
          label: "GitHub",
          url: "https://github.com/nairo87/Projet_2_Booki",
          icon: "SiGithub",
        },
      ],
    },
    {
      id: "Sophie-Bluel",
      title: "Sophie Bluel",
      short: "Ajout d'animations CSS et d'interactions en JavaScript.",
      description:
        "Transfomer une interface vivante en manipulant le DOM avec JavaScript (filtres de galerie, modales, appels à une API pour récupérer des données dynamiques) et en gérant la connexion d'un utilisateur administrateur.",
      tags: [
        "JavaScript",
        "CSS",
        "HTML",
      ],
      image:
        "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExZGtuYjY1emtsZmNjMXp1czdrdXR5bXE5ZDJheHVvZjY1azZxYnJieiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/qzImRjQVb2OUI84mTt/giphy.gif",
      imageAlt: "Landing Zone Orchestrator setup workflow preview",
      artwork: `${import.meta.env.BASE_URL}artwork/sophiebluel-watercolor.webp`,
      links: [
        {
          label: "GitHub",
          url: "https://github.com/nairo87/Projet_3_Sophie_Bluel",
          icon: "SiGithub",
        },
      ],
      isUnderDevelopment: false,
    },
    {
      id: "Nina Carducci",
      title: "Nina Carducci",
      short: "Audit complet, débogage et optimisation de portfolio.",
      description:
        "L'objectif était de résoudre des problèmes critiques de lenteur, de visibilité sur les moteurs de recherche et d'accessibilité. Le site souffrait d'un temps de chargement excessif dû à des images non compressées, d'erreurs de code et d'un manque de structuration sémantique.",
      tags: ["JavaScript", "HTML"],
      image:
        "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExYXpqYWFhbnBraWt3ZXhvajZsdjg5andyMGZzY2VibGg3bXE0MWxwayZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/2PuPWxuLV1FGyh03Ja/giphy.gif",
      imageAlt: "Learn Algo visualizing an algorithm step by step",
      artwork: `${import.meta.env.BASE_URL}artwork/ninacarducci-watercolor.webp`,
      links: [
        {
          label: "GitHub",
          url: "https://github.com/nairo87/Projet_4_Nina_Carducci",
          icon: "SiGithub",
        },
      ],
      isUnderDevelopment: false,
    },
  ],
  clientWork: {
    heading: "Ma page Github",
    projects: [
      {
        id: "Nairo87",
        title: "Nairo 87",
        short: "Voici le lien vers ma page Github, pour explorer mon travail.",
        artwork: `${import.meta.env.BASE_URL}artwork/github-watercolor.webp`,
        href: "https://github.com/nairo87",
      },
    ],
  },
  education: [
    {
      degree: "B.Tech in Computer Science Engineering",
      school: "Biju Patnaik University of Technology",
      date: "2013-2017",
    },
    {
      degree: "Higher Secondary",
      school: "Bellaguntha Science College",
      date: "2011-2013",
    },
    {
      degree: "High School",
      school: "G.T High School Bellaguntha",
      date: "2011",
    },
  ],
  certifications: [
    {
      name: "Microsoft Certified: Azure Fundamentals (AZ-900)",
      issuer: "Microsoft",
      date: "2022",
      url: "https://www.credly.com/badges/56ba404b-b2ec-49d7-b869-d41c8c88d7b5",
    },
    {
      name: "Terraform Associate",
      issuer: "HashiCorp",
      date: "2023",
    },
  ],
  extras: {
    languages: [{ name: "English", level: "Native" }],
    interests: ["astronomy", "music"],
  },
};

// ---------- SMALL HELPERS ----------
export const tagColors: TagColors = {
  React: "bg-blue-100 text-blue-800",
  CSS: "bg-teal-100 text-teal-800",
  CSS3: "bg-teal-100 text-teal-800",
  Tailwind: "bg-teal-100 text-teal-800",
  Stripe: "bg-purple-100 text-purple-800",
  "Design System": "bg-yellow-100 text-yellow-800",
  D3: "bg-amber-100 text-amber-800",
  Realtime: "bg-green-100 text-green-800",
  Storybook: "bg-pink-100 text-pink-800",
  "NPM Package": "bg-red-100 text-red-800",
  "Material-UI": "bg-indigo-100 text-indigo-800",
  Chatbot: "bg-violet-100 text-violet-800",
  OpenAI: "bg-gray-100 text-gray-800",
  "Hugging Face": "bg-orange-100 text-orange-800",
  Beginner: "bg-cyan-100 text-cyan-800",
  "Beginner Project": "bg-cyan-100 text-cyan-800",
  // Landing Zone Orchestrator tags
  FastAPI: "bg-teal-500 text-white",
  MongoDB: "bg-green-600 text-white",
  Terraform: "bg-purple-600 text-white",
  IaC: "bg-indigo-500 text-white",
  AWS: "bg-orange-500 text-white",
  Azure: "bg-blue-600 text-white",
  GCP: "bg-red-600 text-white",
  Algorithms: "bg-blue-500 text-blue-100",
  DSA: "bg-purple-300 text-purple-900",
  ML: "bg-blue-200 text-blue-800",
  AI: "bg-gray-200 text-gray-800",
  "AI & ML": "bg-amber-100 text-amber-900",
  Visualization: "bg-orange-100 text-purple-900",
  "Next.js": "bg-black text-white",
  "Full Stack": "bg-gradient-to-r from-blue-500 to-purple-600 text-white",
};
