import { guidance } from "./profile";
export interface ProjectMetric {
  before?: string;
  after: string;
}
export interface Achievement extends ProjectMetric {
  title: string;
  description: string;
}
export interface Project {
  title: string;
  company: string;
  kind: "store" | "traffic" | "payments" | "documents";
  problem: string;
  solution: string;
  stack: string;
  result: string;
}
export const achievements: Achievement[] = [
  {
    title: "Website Performance",
    before: "20",
    after: "75+",
    description:
      "Server-side rendering and frontend optimization improved Google PageSpeed.",
  },
  {
    title: "Bounce Rate Reduction",
    after: "30–35%",
    description:
      "Bounce rate fell after the storefront migration and performance improvements.",
  },
  {
    title: "Conversion Rate Improvement",
    before: "~2–3%",
    after: "~4–5%",
    description: "A greater share of visits converted after the migration.",
  },
  {
    title: "Traffic Scalability",
    after: "3–5x",
    description:
      "Caching, request optimization and API load testing helped us handle sale traffic spikes without performance degradation.",
  },
  {
    title: "Engineering Mentorship",
    after: "2 Junior Engineers + 4 Interns",
    description: guidance,
  },
];
export const projects: Project[] = [
  {
    kind: "store",
    company: "OZiva (HUL)",
    title: "Transforming E-commerce Performance",
    problem: "The custom Shopify theme needed faster page loads.",
    solution:
      "I helped migrate the storefront to Shopify Hydrogen with server-side rendering. I built reusable components, split JavaScript bundles, lazy-loaded content and optimized assets to improve Core Web Vitals.",
    stack: "React.js, Next.js, TypeScript, Shopify Hydrogen",
    result: "",
  },
  {
    kind: "traffic",
    company: "OZiva (HUL)",
    title: "Engineering for Peak Traffic",
    problem: "Sale events put pressure on customer APIs and database reads.",
    solution:
      "I designed REST APIs in Node.js microservices with authentication, request validation and error handling. I modeled data in PostgreSQL, tuned queries, cached reads in Redis and load-tested the APIs.",
    stack: "Node.js, Express.js, PostgreSQL, Redis",
    result:
      "The platform handled 3–5x traffic spikes without performance degradation.",
  },
  {
    kind: "payments",
    company: "OZiva (HUL)",
    title: "Optimizing the Payment Experience",
    problem: "GoKwik → Razorpay",
    solution:
      "I led the backend integration for the move to Razorpay, connecting checkout to payment APIs and handling validation and payment failures.",
    stack: "GoKwik, Razorpay",
    result: "The migration reduced payment processing costs.",
  },
  {
    kind: "documents",
    company: "Cere Labs",
    title: "Automating Document Processing Workflows",
    problem: "Business-critical documents needed asynchronous processing.",
    solution:
      "I queued jobs with RabbitMQ, cached data in Redis and built Python and Pandas pipelines. I also worked on backend APIs, system integrations and Docker deployments.",
    stack: "Python, Pandas, Redis, RabbitMQ, Docker",
    result: "",
  },
];
export const flows = {
  payments: [
    "Order creation",
    "Payment initiation",
    "Payment processing",
    "Validation",
    "Success",
    "Order confirmation",
  ],
  documents: [
    "Document input",
    "Queue processing",
    "Data processing",
    "Data transformation",
    "Processed output",
  ],
  traffic: ["Client", "API service", "Redis cache", "PostgreSQL", "Response"],
};
