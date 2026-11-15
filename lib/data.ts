export const profile = {
  name: "Sandeep Singh",
  role: "Shopify Developer | Shopify Engineer",
  experience: "4 years of Shopify experience",
  storeCount: "60+",
  location: "Rajpura, Punjab",
  email: "sdeep71382@gmail.com",
  github: "https://github.com/Sandeep8427",
  linkedin: "https://www.linkedin.com/in/sandeep-singh-134b7a36b",
  resume: "/resume.pdf",
  availability: "Open to Shopify developer opportunities",
  statement:
    "I build and maintain production Shopify storefronts, custom themes, apps, API integrations, and performance-focused ecommerce experiences."
};

export const stats = [
  { value: "4 years", label: "Shopify development" },
  { value: "60+", label: "Production stores" },
  { value: "3", label: "Shopify-focused teams" }
] as const;

export const skillHighlights = [
  { name: "Liquid", detail: "Theme architecture", level: "Core", icon: "braces" },
  { name: "OS 2.0", detail: "Sections everywhere", level: "Core", icon: "blocks" },
  { name: "Shopify APIs", detail: "REST & GraphQL", level: "Advanced", icon: "network" },
  { name: "React / Next.js", detail: "Custom experiences", level: "Advanced", icon: "code" },
  { name: "Shopify Apps", detail: "Embedded workflows", level: "Production", icon: "app" },
  { name: "Performance", detail: "CWV & technical SEO", level: "Production", icon: "gauge" }
] as const;

export const capabilityRows = [
  { label: "Theme systems", detail: "Liquid, sections, metafields, metaobjects", level: "Core" },
  { label: "App & API work", detail: "Node.js, REST, GraphQL, integrations", level: "Advanced" },
  { label: "Storefront engineering", detail: "React, Next.js, Remix, TypeScript", level: "Advanced" },
  { label: "Conversion performance", detail: "Core Web Vitals, SEO, responsive UX", level: "Production" }
] as const;

export const skills = {
  shopify: [
    "Liquid", "Shopify OS 2.0", "Shopify Plus", "Shopify Functions", "Shopify Flow",
    "Checkout Extensibility", "Admin API", "Storefront API", "Metafields", "Metaobjects", "Shopify Apps"
  ],
  frontend: ["React", "Next.js", "Remix", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS"],
  backend: ["Node.js", "Express.js", "REST APIs", "GraphQL", "Authentication"],
  performance: ["Core Web Vitals", "Technical SEO", "SSR", "Lazy Loading", "Image Optimization", "Page Speed"],
  tools: ["Git", "GitHub", "Polaris", "App Bridge", "Shopify CLI"]
};

export const experiences = [
  {
    company: "Softweaver Technologies",
    role: "Shopify Developer",
    duration: "22 Sep 2025 - Present",
    current: true,
    bullets: [
      "Develop and customize production Shopify storefronts using Liquid, Shopify OS 2.0, custom sections, metafields, and reusable theme architecture.",
      "Build ecommerce applications with React and Next.js while integrating Shopify APIs and external services.",
      "Implement REST and GraphQL workflows, Shopify Functions, Shopify Flow, and performance improvements focused on Core Web Vitals and technical SEO."
    ],
    tech: ["Liquid", "Shopify OS 2.0", "React", "Next.js", "GraphQL", "Shopify Functions", "Shopify Flow"]
  },
  {
    company: "Miracle Websoft",
    role: "Shopify Developer",
    duration: "2 Feb 2024 - 20 Sep 2025",
    current: false,
    bullets: [
      "Developed, customized, and maintained production Shopify storefronts across multiple ecommerce businesses.",
      "Built custom themes and reusable sections using Liquid, JavaScript, HTML, and CSS.",
      "Developed and integrated private and public Shopify apps, third-party services, REST APIs, and GraphQL workflows."
    ],
    tech: ["Liquid", "HTML", "CSS", "JavaScript", "Shopify Apps", "Third-party APIs", "Core Web Vitals"]
  },
  {
    company: "Noctua Webworks",
    role: "Shopify Frontend Developer",
    duration: "29 Dec 2022 - 13 Nov 2023",
    current: false,
    bullets: [
      "Developed responsive Shopify storefronts and custom theme components using Liquid, HTML, CSS, and JavaScript.",
      "Implemented custom storefront features based on business and design requirements.",
      "Optimized frontend implementations for performance, responsiveness, and SEO from development through deployment."
    ],
    tech: ["Theme Customization", "Custom Sections", "SEO Optimization", "Liquid", "Frontend Development"]
  }
];

export const education = [
  {
    qualification: "Bachelor of Computer Applications (BCA)",
    institution: "MRSPTU",
    score: "8.82 CGPA",
    year: "2022"
  },
  {
    qualification: "Intermediate / Class 12",
    institution: "Meritorious School, Patiala",
    score: "87%",
    year: "2017"
  },
  {
    qualification: "Matriculation / Class 10",
    institution: "Govt. Sr. Sec. School, Pabri",
    score: "82%",
    year: "2015"
  }
] as const;

export const faqs = [
  {
    question: "What kind of Shopify roles are you looking for?",
    answer: "Shopify Developer and ecommerce engineering roles where I can work across themes, apps, APIs, storefront performance, and maintainable production systems."
  },
  {
    question: "Do you work with Shopify Plus?",
    answer: "Yes. My Shopify toolkit includes Shopify Plus, Checkout Extensibility, Shopify Functions, Flow, and API-led integrations."
  },
  {
    question: "Can you build beyond Liquid themes?",
    answer: "Yes. I work with React, Next.js, Remix, Node.js, REST, and GraphQL for custom storefronts, apps, and integrations."
  },
  {
    question: "How much production experience do you have?",
    answer: "I have four years of Shopify experience across 60+ production stores and three Shopify-focused teams."
  },
  {
    question: "Do you handle performance and technical SEO?",
    answer: "Yes. Core Web Vitals, responsive implementation, image strategy, lazy loading, page speed, and technical SEO are part of my regular delivery work."
  },
  {
    question: "Where are you based?",
    answer: "I am based in Rajpura, Punjab, and I am open to Shopify developer opportunities."
  }
] as const;

export const projectFilters = [
  "All",
  "Fashion & Apparel",
  "Wellness & Beauty",
  "Jewelry & Accessories",
  "Food & Beverage",
  "Home & Garden",
  "B2B / Wholesale"
] as const;

export type ProjectFilter = (typeof projectFilters)[number];
export type ProjectCategory = Exclude<ProjectFilter, "All">;

export const caseStudies = [
  {
    slug: "heyshape",
    name: "HEYSHAPE",
    category: "Fashion & Apparel",
    liveUrl: "https://getheyshape.com/",
    summary: "A shapewear and activewear storefront built around clearer category browsing and fit-led merchandising.",
    problem:
      "The catalog needed a stronger mobile-first path so shoppers could move from lifestyle discovery to the right product family faster.",
    approach:
      "Reframed the storefront around body-shaping, dresses, and activewear collections so the customer journey starts with intent instead of a flat product grid.",
    development:
      "Focused on modular content blocks, cleaner navigation, collection-first merchandising, and reusable sections that can support campaign updates without repeated theme edits.",
    challenges:
      "Balancing a premium visual identity with a dense catalog and multiple use cases, while still keeping the browsing experience simple.",
    solution:
      "Used tighter hierarchy, clearer calls to action, and category-led landing sections to guide shoppers toward the right style and product function sooner.",
    results:
      "A storefront structure that is easier to scan on mobile, easier to merchandise during campaigns, and more aligned with conversion-focused shopping paths.",
    technologies: ["Liquid", "OS 2.0", "Metafields", "Collection Merchandising"]
  },
  {
    slug: "foulplay",
    name: "Foulplay",
    category: "Food & Beverage",
    liveUrl: "https://www.usefoulplay.com/",
    summary: "A taste-led ecommerce experience that leans into product storytelling and brand positioning.",
    problem:
      "The brand needed a storefront that could explain the product quickly while still feeling polished and memorable.",
    approach:
      "Built the experience around hero messaging, product education, and a cleaner conversion path so the brand story and purchase flow work together.",
    development:
      "Structured the page system to support ingredients, benefits, and promotional messaging without cluttering the interface.",
    challenges:
      "Communicating a differentiated product in a way that feels premium, playful, and easy to understand in a single pass.",
    solution:
      "Used a tighter content hierarchy and stronger product framing so customers can understand the value proposition before they hit the cart.",
    results:
      "A more focused storefront narrative that supports both first-time education and repeat purchase behavior.",
    technologies: ["Liquid", "Custom Sections", "Content Storytelling", "Conversion UX"]
  },
  {
    slug: "tress-wellness",
    name: "Tress Wellness",
    category: "Wellness & Beauty",
    liveUrl: "https://tresswellness.com/",
    summary: "A beauty and personal-care storefront shaped around trust, education, and easy product discovery.",
    problem:
      "The product range needed a clearer explanation of benefits, use cases, and buying confidence for shoppers who may be new to the category.",
    approach:
      "Aligned the storefront around educational content, product benefits, and guided browsing to reduce hesitation and support confident purchase decisions.",
    development:
      "Prioritized reusable information blocks, clean FAQ placement, and content sections that can support both acquisition pages and product detail pages.",
    challenges:
      "Turning a utility-driven product into a storefront that feels credible, helpful, and easy to shop.",
    solution:
      "Created a more structured content flow that answers common questions earlier and keeps the product experience calm and conversion-friendly.",
    results:
      "A clearer education layer for first-time buyers and a stronger framework for scaling support content across the store.",
    technologies: ["Liquid", "FAQ Architecture", "Bundling", "CRO"]
  },
  {
    slug: "tutti-and-co",
    name: "Tutti & Co",
    category: "Jewelry & Accessories",
    liveUrl: "https://www.tuttiandco.com/",
    summary: "A design-led jewellery storefront with a more editorial feel and clearer product discovery.",
    problem:
      "The brand needed a refined browsing experience that could balance visual storytelling with easy collection navigation.",
    approach:
      "Reworked the storefront to support editorial imagery, collection discovery, and gifting-led browsing without losing the luxury feel.",
    development:
      "Used modular landing sections, tighter product grouping, and reusable content patterns to support seasonal launches and campaigns.",
    challenges:
      "Keeping the interface elegant while still making it easy to move through collections and gifting paths.",
    solution:
      "Introduced cleaner navigation and stronger product grouping so shoppers can explore by style, collection, or occasion with less friction.",
    results:
      "A more curated shopping journey that feels premium and supports both discovery and direct product intent.",
    technologies: ["Liquid", "Editorial Content", "Filters", "Merchandising"]
  },
  {
    slug: "zadeh-ny",
    name: "ZADEH NY",
    category: "Jewelry & Accessories",
    liveUrl: "https://www.zadehny.com/",
    summary: "A luxury jewelry storefront focused on elevated storytelling and cleaner product presentation.",
    problem:
      "The site needed to communicate luxury while still helping shoppers move confidently between collections and product detail pages.",
    approach:
      "Centered the experience on premium visuals, concise brand messaging, and clearer navigation patterns that suit high-intent shoppers.",
    development:
      "Shaped the layout around editorial sections, collection highlights, and richer product context so the store can carry more story without feeling heavy.",
    challenges:
      "Maintaining a luxury tone while keeping the storefront approachable and fast to browse.",
    solution:
      "Used simplified hierarchy and more intentional section pacing to create a calmer, higher-end shopping experience.",
    results:
      "A storefront that feels more polished, supports product storytelling, and gives the brand more room for curated merchandising.",
    technologies: ["Liquid", "Luxury UX", "Metafields", "Collections"]
  },
  {
    slug: "baumann-wisconsin-ginseng",
    name: "Baumann Wisconsin Ginseng",
    category: "Wellness & Beauty",
    liveUrl: "https://baumannwisconsinginseng.com/",
    summary: "An origin-led storefront for premium American ginseng with a stronger education layer.",
    problem:
      "The brand needed to explain product quality, sourcing, and use cases in a way that builds trust quickly.",
    approach:
      "Structured the experience around origin story, product education, and category clarity so visitors understand the value before they compare options.",
    development:
      "Built room for educational modules, trust signals, and supporting content that can serve both retail and informational traffic.",
    challenges:
      "Making a niche product easy to understand for both knowledgeable buyers and first-time visitors.",
    solution:
      "Created a cleaner content hierarchy that surfaces sourcing, quality, and product details earlier in the journey.",
    results:
      "A stronger trust-building experience that makes the brand easier to understand and the products easier to evaluate.",
    technologies: ["Liquid", "Trust Signals", "SEO", "Educational Content"]
  },
  {
    slug: "auscufflinks",
    name: "AusCufflinks",
    category: "Jewelry & Accessories",
    liveUrl: "https://auscufflinks.com/",
    summary: "A men’s accessories storefront designed to make gift shopping and product comparison feel effortless.",
    problem:
      "The store needed to support a broad accessories range while keeping the shopping journey simple and gift-friendly.",
    approach:
      "Organized the storefront around collections, product types, and gifting cues so visitors can find the right accessory quickly.",
    development:
      "Focused on modular collection layouts, stronger merchandising blocks, and reusable promotional areas for seasonal pushes.",
    challenges:
      "Presenting a wide assortment without creating decision fatigue.",
    solution:
      "Used clearer product grouping and stronger navigation cues to keep the experience organized and easy to scan.",
    results:
      "A more usable accessories store that supports discovery, gifting, and repeat merchandising updates.",
    technologies: ["Liquid", "Gift Merchandising", "Upsells", "Collection UX"]
  },
  {
    slug: "plants-for-all-seasons",
    name: "Plants for All Seasons",
    category: "Home & Garden",
    liveUrl: "https://www.plantsforallseasons.co.uk/",
    summary: "A plant storefront shaped around seasonal shopping, care guidance, and delivery confidence.",
    problem:
      "The catalog needed to help visitors choose plants with more confidence while keeping seasonal merchandising front and center.",
    approach:
      "Organized the experience around shopping intent, seasonal ranges, and helpful product context so the store can guide both beginners and repeat buyers.",
    development:
      "Built room for care guidance, collection sorting, and content areas that can support plant education alongside commerce.",
    challenges:
      "Making a broad, changing catalog feel easy to navigate as stock and seasons shift.",
    solution:
      "Used a more structured browsing path and clearer category presentation to reduce friction during product discovery.",
    results:
      "A store that is better prepared for seasonal launches, product education, and straightforward plant shopping.",
    technologies: ["Liquid", "Seasonal Merchandising", "Care Content", "Local SEO"]
  },
  {
    slug: "studio-tee",
    name: "Studio Tee",
    category: "B2B / Wholesale",
    liveUrl: "https://studiotee.be/",
    summary: "A B2B apparel storefront built to support branded clothing requests and logo-led purchasing.",
    problem:
      "The experience needed to serve business buyers who want fast access to branded apparel, custom requests, and order-ready information.",
    approach:
      "Designed the store around business use cases, logo visibility, and a clearer path from browsing to quote or enquiry.",
    development:
      "Prioritized inquiry-friendly sections, product grouping for teams and companies, and flexible content areas for service-led selling.",
    challenges:
      "Making a wholesale-oriented experience feel polished while still being practical for procurement and operations teams.",
    solution:
      "Added structure that supports both product discovery and lead generation, so visitors can shop or request a custom solution.",
    results:
      "A more business-friendly storefront that balances brand presentation with the information buyers need to move forward.",
    technologies: ["Liquid", "B2B Flow", "Logo Upload", "Quote Requests"]
  }
] as const;
