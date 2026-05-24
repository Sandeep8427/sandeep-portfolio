export const profile = {
  name: "Sandeep Singh",
  role: "Shopify Developer | Shopify Engineer",
  experience: "3+ Years Experience",
  statement:
    "I engineer high-converting Shopify experiences with performance, scalability, and pixel-perfect execution."
};

export const skills = {
  core: ["Liquid", "Theme Architecture", "Shopify OS 2.0", "Theme Customization", "App Integrations"],
  advanced: [
    "Shopify Functions",
    "GraphQL",
    "Checkout Extensibility",
    "Shopify APIs",
    "Shopify Plus",
    "Metaobjects",
    "Metafields"
  ],
  performance: [
    "Core Web Vitals",
    "Speed Optimization",
    "Lazy Loading",
    "Image Optimization",
    "Conversion Optimization"
  ],
  frontend: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"]
};

export const experiences = [
  {
    company: "Till Now Softweveer Technologies",
    role: "Software Developer",
    duration: "22 Sep 2025 - Present",
    responsibilities:
      "Built and customized multiple Shopify stores, including custom themes and sections. Implemented conversion-focused features such as upsells and cart enhancements. Managed store flows and third-party integrations effectively.",
    achievements:
      "Developed scalable Next.js applications with SSR, optimized applications for performance and SEO, integrated custom REST and GraphQL APIs, implemented Shopify Functions and automation workflows, and improved website performance for faster load times and better search rankings.",
    tech: ["Liquid", "Custom Themes", "Next.js SSR", "REST APIs", "GraphQL", "Shopify Functions", "SEO"]
  },
  {
    company: "Miracle Websoft",
    role: "Shopify Developer",
    duration: "2 Feb 2024 - 20 Sep 2025",
    responsibilities:
      "Built and maintained custom Shopify themes (Liquid, HTML, CSS, JS). Integrated third-party APIs and services for commerce operations.",
    achievements:
      "Developed private and public Shopify apps for added functionality and ensured secure, scalable, and reliable ecommerce solutions with strong speed and Core Web Vitals focus.",
    tech: ["Liquid", "HTML", "CSS", "JavaScript", "Shopify Apps", "Third-party APIs", "Core Web Vitals"]
  },
  {
    company: "Noctu Webworks",
    role: "Shopify Frontend Developer",
    duration: "29 Dec 2022 - 13 Nov 2023",
    responsibilities:
      "Implemented Shopify theme customization and built custom sections tailored to business needs.",
    achievements: "Improved storefront discoverability and user experience with practical SEO optimization.",
    tech: ["Theme Customization", "Custom Sections", "SEO Optimization", "Liquid", "Frontend Development"]
  }
];

export const projectFilters = [
  "All",
  "Shopify Theme",
  "Shopify Plus",
  "CRO",
  "Performance",
  "Custom Features",
  "Headless"
] as const;

export const projects = [
  {
    name: "Luxury Fashion Storefront Revamp",
    type: "Shopify Theme",
    problem: "Legacy theme with poor UX and low mobile conversion.",
    solution: "Rebuilt OS 2.0 architecture with modular sections and UX improvements.",
    technologies: ["Liquid", "OS 2.0", "Metafields", "Tailwind"],
    impact: "Placeholder: +X% conversion, -Y% load time",
    liveUrl: "#",
    githubUrl: "#",
    caseStudyUrl: "#"
  },
  {
    name: "Shopify Plus Checkout Optimization",
    type: "Shopify Plus",
    problem: "Checkout friction and low completion rates.",
    solution: "Implemented checkout extensibility and high-intent UX blocks.",
    technologies: ["Checkout Extensibility", "Shopify Functions", "GraphQL"],
    impact: "Placeholder: +X% checkout completion",
    liveUrl: "#",
    githubUrl: "#",
    caseStudyUrl: "#"
  },
  {
    name: "Headless Performance Commerce",
    type: "Headless",
    problem: "Slow storefront and inflexible content model.",
    solution: "Built headless architecture with storefront performance engineering.",
    technologies: ["Hydrogen", "GraphQL", "Next.js"],
    impact: "Placeholder: +X Lighthouse score improvement",
    liveUrl: "#",
    githubUrl: "#",
    caseStudyUrl: "#"
  }
];
