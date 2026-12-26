import { site } from "./content";

/**
 * The /book page. All text comes from book-kit/book-page-content.md.
 *
 * To go on sale, change these two lines and rebuild:
 *   BOOK_BUY_URL = "https://your-store.com/the-agentic-ai-engineer"
 *   BOOK_PRICE   = "$19"          (a number with an optional $ sign)
 * While either one is still in [square brackets], the button says "Coming soon",
 * no price is shown and the structured data has no offer.
 */
export const BOOK_BUY_URL = "[BUY_URL]";
export const BOOK_PRICE = "[PRICE]";

const isPlaceholder = (v: string) => /^\[.*\]$/.test(v.trim());

export const bookOnSale = !isPlaceholder(BOOK_BUY_URL);
/** Shown next to the buy button. Null until both the link and the price are real. */
export const bookPrice = bookOnSale && !isPlaceholder(BOOK_PRICE) ? BOOK_PRICE : null;

export const GITHUB_URL = "https://github.com/ansawan/agentic-ai-engineer-code";
export const SAMPLE_URL = "/book/The_Agentic_AI_Engineer_free_sample.pdf";
export const BOOK_PATH = "/book";

export const bookImages = {
  cover: "/book/book-cover.webp", // 900 x 1273
  coverSmall: "/book/book-cover-small.webp", // 480 x 679
  coverPng: "/book/book-cover.png",
};

export const bookOgImage = {
  url: `${site.url}/book/book-og.png`,
  width: 1200,
  height: 630,
  alt: "The Agentic AI Engineer: From Zero to Autonomous Agents, by Ans Awan",
  type: "image/png",
};

export const book = {
  title: "The Agentic AI Engineer",
  subtitle: "From Zero to Autonomous Agents",
  eyebrow: "NEW BOOK · 2027 EDITION",
  oneLiner:
    "Learn to build AI chatbots, document assistants, automations and autonomous agents that real companies use, from your first line of Python to deployment.",
  smallLine: "PDF + EPUB · 236 pages · Free companion code on GitHub",
  edition: "2027 Edition",
  pages: 236,
  publisher: "ansawan.dev",
  datePublished: "2027-01",
  seo: {
    title: "The Agentic AI Engineer: From Zero to Autonomous Agents",
    description:
      "A complete beginner roadmap to AI engineering and AI agents. 56 chapters, 5 capstone projects and free tested code. Learn RAG, MCP, automation and agents. PDF + EPUB.",
  },
  stats: [
    { value: 56, label: "chapters" },
    { value: 5, label: "capstone projects" },
    { value: 10, label: "portfolio projects" },
    { value: 205, label: "practice questions" },
    { text: "6 or 12", label: "month study plan" },
  ] as { value?: number; text?: string; label: string }[],
  build: [
    { icon: "message", lead: "AI chatbots and assistants", text: "that answer from your company's own documents, with sources (RAG)." },
    { icon: "bot", lead: "AI agents", text: "that use tools, follow rules and ask a human before risky actions." },
    { icon: "workflow", lead: "Automations", text: "that run every day without breaking: webhooks, retries, queues." },
    { icon: "plug", lead: "MCP servers, skills and plugins", text: "that plug your tools into Claude and other AI apps." },
    { icon: "shield", lead: "Production AI systems", text: "with tests, evaluations, tracing, security and cost control." },
    { icon: "server", lead: "Private AI", text: "that runs on your own computer or server with local models." },
  ] as const,
  audience: [
    "Complete beginners who want a clear path into AI engineering, starting from zero.",
    "Developers who want to move into AI and agents.",
    "Freelancers who want to build and sell AI automation services.",
    "Students who want real projects for their portfolio and interviews.",
  ],
  notNeeded: {
    label: "You do not need:",
    text: "a computer science degree, advanced maths or a GPU. The book teaches the Python and maths you need, and most code runs free without an API key.",
  },
  parts: [
    "Foundations: start from zero",
    "Machine learning and deep learning",
    "Large language models",
    "Use AI like a professional",
    "AI coding and calling models from code",
    "Knowledge: RAG and vector databases",
    "Tools, MCP, skills and plugins",
    "Automation",
    "Building AI agents",
    "Production quality",
    "Own the stack",
    "Career: become a specialist, get hired and earn",
  ],
  capstones: [
    { title: "Enterprise knowledge assistant", text: "RAG over company documents, with permissions per team." },
    { title: "Fault-tolerant AI operations platform", text: "an invoice pipeline that never processes the same event twice." },
    { title: "Production customer-support agent", text: "tools, policies in code and human approval for refunds." },
    { title: "Multi-agent research and analysis system", text: "plan, parallel research, verification, report." },
    { title: "Private, self-hosted AI platform", text: "local models with a gateway that keeps sensitive data in-house." },
  ],
  chapterFlow: [
    "Plain-English explanation with real-world examples",
    "Diagrams and code you can run",
    'A "Build it" task with a clear "done when" check',
    'Tips, memory tricks and check-yourself questions (answers at the back)',
  ],
  code: {
    text: "All the main examples and the five capstone starters are free on GitHub, tested automatically on every change. They run in a free mock mode with no API key, so you can learn before you pay for anything.",
    button: "View the code on GitHub",
  },
  author:
    "Ans Awan is an Agentic AI and Automation Engineer and an AI student. He builds AI agents, automations and web products, and writes about AI engineering at ansawan.dev.",
  faq: [
    {
      q: "Is it for complete beginners?",
      a: "Yes. It starts with how AI works, setting up your computer and Python, and builds up step by step.",
    },
    {
      q: "Do I need to pay for AI tools to learn?",
      a: "No. Most examples run in a free mock mode. You only need an API key when you want to try real models, and the book shows what it costs.",
    },
    { q: "Which formats do I get?", a: "A PDF (236 pages) and an EPUB for phones, tablets and e-readers." },
    {
      q: "How long does it take?",
      a: "About 6 months on the fast track or 12 months on the standard track, including projects.",
    },
    { q: "Do I get updates?", a: "Corrections and update notes for Version 1.0 are published on this page." },
    { q: "Questions?", a: "Email info@ansawan.dev." },
  ],
  updates: ["Version 1.0 (January 2027): first release.", "No corrections yet."],
};
