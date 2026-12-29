export interface ContactInformation {
  email: string;
  linkedin: string;
  github?: string;
}
export interface PersonalProfile {
  name: string;
  role: string;
  city: string;
  experience: string;
  intro: string;
  description: string;
  contact: ContactInformation;
  resumeApproved: boolean;
  resume: string;
  sample: string;
  all: string;
  count: string;
  top: string;
  connect: string;
  explore: string;
  closing: string;
  invitation: string;
}
export interface Education {
  degree: string;
  school: string;
  university: string;
  dates: string;
}
export const profile: PersonalProfile = {
  name: "Avinash Kokare",
  role: "Senior Software Engineer",
  city: "Mumbai, India",
  experience: "5+ years",
  intro: "I’m a full-stack developer focused on frontend work.",
  description:
    "At OZiva, I build the storefront with React and work on the APIs behind checkout and payments.",
  contact: {
    email: "avi1999kokare@gmail.com",
    linkedin: "https://www.linkedin.com/in/avi-kokare/",
  },
  resumeApproved: false,
  resume: "/resume/Avinash_Kokare_Resume.pdf",
  sample: "Fictional comments for this demo",
  all: "All",
  count: "shown",
  top: "Back to top ↑",
  connect: "Contact",
  explore: "Work experience",
  closing: "Get in touch",
  invitation: "Feel free to ask about my work or get in touch about a role.",
};
export const chapters = [
  [
    "about",
    "About me",
    "My background",
    "Most of my time goes into building React components and making pages load faster. I also work with Node.js and PostgreSQL when a feature needs changes on the server. Before joining OZiva in 2022, I wrote Python tools for document processing at Cere Labs.",
  ],
  ["journey", "My work", "", ""],
  ["expertise", "Skills", "Tools and technologies", ""],
  [
    "lab",
    "AI project",
    "A side project",
    "I’m building a tool to find common questions in YouTube comments.",
  ],
] as const;
export const areas = [
  "Frontend development",
  "Web performance",
  "Backend development",
  "System design",
  "Code reviews",
  "Mentoring",
];
export const lab = {
  title: "YouTube Comments Explorer",
  status: "In progress",
  body: "The app uses Python, FastAPI and the YouTube Data API. I’m experimenting with AI to group similar comments. Choose a topic below to filter the examples.",
};
export const education: Education = {
  degree: "Bachelor of Engineering (B.E.) in Computer Engineering",
  school: "Vidyalankar Institute of Technology, Mumbai",
  university: "University of Mumbai",
  dates: "2017 – 2021",
};
export const headings = {
  journey: "My Engineering Journey",
  school: "Education",
};
export const guidance =
  "I guided junior engineers and interns on backend design patterns and API best practices. I also contributed to code reviews and shared engineering standards.";
export const comments = [
  ["Pricing", "Is there a bundle discount?"],
  ["Quality", "The texture is smoother this time."],
  ["Delivery", "Can I choose a delivery slot?"],
  ["Pricing", "How much is the refill?"],
];

export const stackLabels: Record<string, string> = {
  top: "Home",
  about: "About me",
  journey: "My Engineering Journey",
  expertise: "Skills",
  education: "Education",
  lab: "AI project",
  contact: "Contact",
};
export const contactForm = {
  endpoint: "https://formsubmit.co/" + profile.contact.email,
  subject: "Portfolio enquiry",
  name: "Your name",
  email: "Your email",
  message: "Message",
  prompt: "What would you like to discuss?",
  send: "Send message",
  sending: "Sending…",
  note: "FormSubmit forwards your message and email to me.",
  success: "Thanks for getting in touch. Your message was submitted.",
  failure:
    "I couldn’t confirm that your message went through. You can try again or email me directly.",
};
