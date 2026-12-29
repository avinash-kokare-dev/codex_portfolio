export interface WorkExperience {
  company: string;
  title: string;
  dates: string;
  location: string;
  focus: string;
  tasks: string[];
  stack: string[];
}
export interface TechnologyCategory {
  name: string;
  items: string[];
}
export const roles: WorkExperience[] = [
  {
    company: "Zensar Technologies Ltd",
    title: "Senior Software Engineer",
    dates: "December 2026 - Present",
    location: "Pune, India",
    focus: "Recently joined Zensar, looking forward to working on new challenges, building better digital experiences, and growing as an engineer.",
    tasks: [
      "Understanding project architecture and application workflows",
      "Exploring the existing codebase and development practices",
      "Collaborating with the team on ongoing development activities",
    ],
    stack: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Redis",
      "REST APIs",
      "Microservices",
    ],
  },
  {
    company: "OZiva (HUL)",
    title: "Senior Software Engineer",
    dates: "April 2026 – December 2026",
    location: "Mumbai, India",
    focus: "I work on OZiva’s storefront, with a focus on page speed and how the site performs during sales.",
    tasks: [
      "I helped move the store from a custom Shopify theme to Shopify Hydrogen with server-side rendering. After the move, the PageSpeed score rose from 20 to 75+. Bounce rate fell by 30–35%, and conversion went from about 2–3% to 4–5%.",
      "I design REST APIs, structure data in PostgreSQL and decide what to cache in Redis.",
      "I improved and load-tested the APIs to handle 3–5 times the usual traffic during sales.",
    ],
    stack: [
      "React.js",
      "Next.js",
      "Shopify Hydrogen",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Redis",
      "REST APIs",
      "Microservices",
    ],
  },
  {
    company: "OZiva (HUL)",
    title: "Software Engineer",
    dates: "October 2022 – April 2026",
    location: "Mumbai, India",
    focus:
      "I built reusable React components for the store and added features to the mobile app with React Native.",
    tasks: [
      "I worked on page speed and improved the store’s Core Web Vitals.",
      "I led the backend work to switch checkout from GoKwik to Razorpay, which reduced payment processing costs. I also handled payment verification and failures.",
      "I added authentication, request checks and error handling to the APIs. I also improved database queries and cached data in Redis to speed up responses.",
      "I mentored two junior engineers and four interns on backend and API design.",
    ],
    stack: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Shopify Hydrogen",
      "React Native",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Redis",
      "Razorpay",
      "GoKwik",
    ],
  },
  {
    company: "Cere Labs",
    title: "Software Engineer",
    dates: "June 2021 – June 2022",
    location: "Mumbai, India",
    focus: "I wrote Python programs that used Pandas to process documents.",
    tasks: [
      "I used Redis for caching and RabbitMQ for background jobs.",
      "I worked on APIs, connected services and helped deploy applications with Docker.",
      "I built tools for other engineers and helped senior colleagues fix issues in production.",
    ],
    stack: [
      "Python",
      "Pandas",
      "Redis",
      "RabbitMQ",
      "Docker",
      "Backend APIs",
      "System Integration",
    ],
  },
];
export const skills: TechnologyCategory[] = [
  {
    name: "Frontend",
    items: ["React.js", "Next.js", "React Native", "Shopify Hydrogen"],
  },
  { name: "Languages", items: ["JavaScript", "TypeScript", "Python"] },
  {
    name: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "Microservices"],
  },
  { name: "Databases and caching", items: ["PostgreSQL", "Redis"] },
  {
    name: "Cloud and DevOps",
    items: ["AWS", "Docker", "Nginx", "GitHub Actions"],
  },
  {
    name: "Design and performance",
    items: ["System Design", "Performance Optimization", "Core Web Vitals"],
  },
  { name: "Tools", items: ["Git", "GitHub", "Google AI Studio", "Claude"] },
  { name: "Messaging and data processing", items: ["RabbitMQ", "Pandas"] },
];
