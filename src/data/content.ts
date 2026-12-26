/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONTENT: edit this file to update every page.
 *  No layout or component code needs to change.
 * ─────────────────────────────────────────────────────────────
 *
 *  Search for "TODO" to find every placeholder.
 *
 *  Adding a project (e.g. a 10th one):
 *    Copy any object in `projects`, give it a unique `slug`, and it
 *    automatically gets a card on /projects, a page at /projects/<slug>,
 *    a sitemap entry and a social preview image.
 *
 *  Adding a project screenshot / demo video:
 *    Drop the image in /public/images/projects/ and set `image`.
 *    Set `videoUrl` to a YouTube/Vimeo/Loom embed URL or an .mp4 in /public.
 *    Set `concept: false` once the case study is real.
 *
 *  Words wrapped in *asterisks* in titles/headlines render in the red accent.
 */

export type IconName =
  | "brain"
  | "database"
  | "bot"
  | "network"
  | "zap"
  | "link"
  | "workflow"
  | "server"
  | "plug"
  | "globe"
  | "search"
  | "layers"
  | "wrench"
  | "rocket"
  | "message"
  | "shield"
  | "clock"
  | "handshake"
  | "award";

/* ───────────── Site-wide ───────────── */

export const site = {
  url: "https://ansawan.dev",
  name: "Ans Awan",
  title: "Ans Awan | Agentic AI Engineer",
  description:
    "Ans Awan builds autonomous AI agents, multi-agent systems and business automations (LangGraph, CrewAI, n8n, Zapier, Make) that run real workflows end-to-end, 24/7.",
  keywords: [
    "Agentic AI Engineer",
    "AI Automation",
    "Multi-Agent Systems",
    "AI Agents",
    "LangChain",
    "LangGraph",
    "CrewAI",
    "AutoGen",
    "n8n",
    "Zapier",
    "Make",
    "RAG",
  ],
  /** Where every "Book a Call" button points. Swap for your Calendly / Cal.com link. */
  bookingUrl: "/contact",
  /**
   * Contact form endpoint. "/send.php" (public/send.php) emails each enquiry to
   * info@ansawan.dev on PHP hosting such as Hostinger. It doesn't run under
   * `next dev`. Leave empty to fall back to opening the visitor's email client.
   */
  formEndpoint: "/send.php",
  closingLine: "Your business runs, *even when you're asleep.*",
};

export const profile = {
  name: "Ans Awan",
  role: "Agentic AI Engineer",
  tagline: "AI Automation & Autonomous Multi-Agent Systems",
  /** Where you live and work. */
  location: "China",
  /** Where you are from. */
  origin: "Pakistan",
  /** Portrait in /public/images. Set to null to show the logo placeholder instead. */
  photo: "/images/profile.jpg" as string | null,
  /** Small square version used for avatars (hero badge, contact page). */
  avatar: "/images/profile-avatar.jpg" as string | null,
  /** Light-mode versions (transparent cut-outs, same framing). Used on Home, About and Contact. */
  photoLight: "/ans-awan-white-shirt-cutout.webp",
  avatarLight: "/images/profile-light-avatar.webp",
  email: "info@ansawan.dev",
  /** Phone / WhatsApp number, digits only with country code (used for links). */
  phone: "+8619383906475",
  /** Same number, spaced for display. */
  phoneDisplay: "+86 193 8390 6475",
};

export const socials = {
  linkedin: "https://www.linkedin.com/in/ans-awan/",
  github: "https://github.com/ansawan/",
  x: "https://x.com/ansawandev",
  instagram: "https://www.instagram.com/from.ansawan",
  threads: "https://www.threads.com/@ansawan.dev",
  email: `mailto:${profile.email}`,
  /** Opens a WhatsApp chat (app or web) with a friendly first message filled in. */
  whatsapp: `https://wa.me/${profile.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hi Ans, I found you on ansawan.dev and would like to talk about a project.",
  )}`,
  phone: `tel:${profile.phone}`,
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Book", href: "/book" },
  { label: "Contact", href: "/contact" },
];

/** Per-page SEO. */
export const pageMeta = {
  about: {
    title: "About",
    description:
      "The story and skills behind Ans Awan, an Agentic AI Engineer building autonomous agents and business automations.",
  },
  projects: {
    title: "Projects",
    description:
      "Case studies of autonomous AI agents, multi-agent systems and no-code automations built by Ans Awan.",
  },
  services: {
    title: "Services",
    description:
      "AI chatbots & lead qualification agents, Zapier / Make / n8n workflow automation, and custom multi-agent systems: what each service includes, timelines and FAQ.",
  },
  contact: {
    title: "Contact",
    description: "Book a call or send a message to Ans Awan about automating your business with AI agents.",
  },
  terms: {
    title: "Terms",
    description: "Terms of use for ansawan.dev, the website of Ans Awan.",
  },
};

/* ───────────── Home ───────────── */

export const hero = {
  /** Shown big first, then shrinks into the eyebrow as the headline reveals. */
  intro: "I'm Ans Awan",
  eyebrow: "Agentic AI Engineer",
  headline: "Building Autonomous AI Agents That *Think, Plan & Act*",
  subheadline:
    "I design and build AI agents and automation systems that run real business workflows end-to-end, so your business keeps moving even when you're asleep.",
  primaryCta: { label: "View My Work", href: "/projects" },
  secondaryCta: { label: "Book a Call", href: site.bookingUrl },
  /** Giant outlined text that scrolls under the hero. */
  marquee: ["Ans Awan", "Agentic AI", "Autonomous Agents", "AI Automation"],
};

export type Stat = { value: number; prefix?: string; suffix?: string; label: string };

/** Small stat row under the hero headline. */
export const heroStats = {
  /** Shows a small "placeholder figures" note while true. Set false once numbers are real. */
  placeholder: false,
  items: [
    { value: 9, suffix: "+", label: "Agents built" },
    { value: 300, suffix: "+", label: "Hours automated" },
    { value: 24, suffix: "/7", label: "Uptime" },
  ] as Stat[],
};

export const manifesto = {
  lines: [
    "Most software waits to be told what to do.",
    "Agentic AI doesn't wait. *It thinks, it plans, it acts.*",
    "I don't build tools that need to be operated.",
    "*I build systems that operate themselves.*",
  ],
};

/** "Before / After" comparison on the Home page. */
export const beforeAfter = {
  eyebrow: "The Difference",
  title: "What changes when *agents do the work.*",
  intro: "I don't just build websites anymore. I build AI agents that work for you 24/7.",
  before: {
    label: "Without AI agents",
    items: [
      "Leads wait until morning for a reply and go cold",
      "Hours lost copying data between apps and spreadsheets",
      "Follow-ups depend on someone remembering",
      "Invoices and documents typed in by hand",
      "Support stops the moment the team logs off",
    ],
  },
  after: {
    label: "With AI agents",
    items: [
      "Every lead answered and qualified in seconds, 24/7",
      "Data flows between your tools automatically",
      "Follow-ups sent on time, every time",
      "Documents read, extracted and filed for you",
      "Customers helped around the clock, humans only when needed",
    ],
  },
};

/** "What I Do" bento grid on the Home page. The first item is the large featured card. */
export const whatIDo = [
  {
    id: "agents",
    label: "AI Agents",
    icon: "bot" as IconName,
    title: "AI Agents",
    description:
      "Autonomous agents that reason over your data, use tools and take action: qualifying leads, answering support questions from your knowledge base and running outreach without someone babysitting every step.",
    stack: ["RAG", "LangGraph", "CrewAI", "LangChain"],
  },
  {
    id: "automation",
    label: "Automation",
    icon: "workflow" as IconName,
    title: "Automation",
    description: "Your existing tools connected so work happens without manual steps, built on n8n, Zapier and Make.",
    stack: ["n8n", "Zapier", "Make"],
  },
  {
    id: "integrations",
    label: "Integrations",
    icon: "plug" as IconName,
    title: "Integrations",
    description: "Agents and automations wired into the tools you already use: CRM, calendar, Sheets, Slack and WhatsApp.",
    stack: ["Google Sheets", "Slack", "WhatsApp"],
  },
];

/** Logos in the scrolling integrations strip (grouped into two rows). */
export const techMarquee = [
  ["LangChain", "LangGraph", "CrewAI", "AutoGen", "n8n", "Zapier", "Make", "OpenAI", "Anthropic", "Gemini"],
  ["Ollama", "Pinecone", "Supabase", "Google Calendar", "Google Sheets", "Airtable", "Slack", "Twilio", "WhatsApp Business API"],
];

/** Animated impact counters on the Home page. */
export const impactMetrics = {
  /** Shows a small "placeholder figures" note while true. Set false once numbers are real. */
  placeholder: false,
  items: [
    { value: 9, suffix: "+", label: "Projects delivered" },
    { value: 300, suffix: "+", label: "Hours automated for clients" },
    { value: 40, suffix: "%", label: "Avg. response time reduction" },
    { value: 100, suffix: "%", label: "On-time delivery rate" },
  ] as Stat[],
};

/* ───────────── About ───────────── */

export const about = {
  heading: "Most software waits. *Agents don't.*",
  intro: "Agentic AI engineer from Pakistan, based in China, building systems that do the work, not just demos that show it.",
  paragraphs: [
    "Most software waits to be told what to do. Agentic AI doesn't wait. *It thinks, it plans, it acts.*",
    "I design and build autonomous AI agents and multi-agent systems that run real business workflows end-to-end: qualifying leads, automating outreach, processing documents, and handling tasks 24/7 without a human in the loop for every step.",
    "My focus isn't building flashy demos. It's wiring together the right combination of LLMs, orchestration frameworks, and no-code/low-code automation tools (n8n, Zapier, Make) so a business's actual operational bottlenecks disappear. I start from the bottleneck, not the technology, and pick whatever mix of agents and automation solves it most reliably.",
    "I got hooked on automating repetitive work instead of doing it by hand, and along the way learned that the best technology is the kind a client never has to think about. That's the standard every agent and automation I ship is held to.",
  ],
  differentiators: [
    {
      title: "Fast, Working Prototypes",
      text: "You see a working version of your agent or automation early (not a slide deck), so we can iterate on something real.",
      icon: "zap" as IconName,
    },
    {
      title: "Built for Real Edge Cases",
      text: "Every build is tested against messy, real-world inputs and failure modes, not just the happy path from the demo.",
      icon: "shield" as IconName,
    },
    {
      title: "Ongoing Support After Launch",
      text: "I monitor what I ship and keep improving it as your business, tools and workflows change.",
      icon: "handshake" as IconName,
    },
  ],
};

export const process = [
  {
    title: "Discovery Call",
    text: "Understand the real bottleneck: what's manual, repetitive, or costing time/leads.",
    icon: "search" as IconName,
  },
  {
    title: "Design & Architecture",
    text: "Map the workflow, choose the right stack, define success metrics.",
    icon: "layers" as IconName,
  },
  {
    title: "Build & Test",
    text: "Build against real edge cases, not just the happy path.",
    icon: "wrench" as IconName,
  },
  {
    title: "Deploy & Support",
    text: "Ship it, monitor it, iterate as needs change.",
    icon: "rocket" as IconName,
  },
];

/**
 * Skill categories. Tool logos are matched by name automatically
 * (see src/lib/brand-icons.tsx); unknown names get a neat letter badge.
 */
export const skillGroups: { title: string; icon: IconName; items: string[] }[] = [
  { title: "Agent Frameworks", icon: "bot", items: ["LangChain", "LangGraph", "CrewAI", "AutoGen"] },
  { title: "Automation Platforms", icon: "workflow", items: ["n8n", "Zapier", "Make (Integromat)"] },
  {
    title: "LLM Providers",
    icon: "brain",
    items: ["OpenAI (GPT)", "Anthropic (Claude)", "Google (Gemini)", "Ollama", "Hugging Face"],
  },
  {
    title: "Data & Retrieval",
    icon: "database",
    items: ["RAG Systems", "Pinecone", "ChromaDB", "Supabase (pgvector)", "PostgreSQL"],
  },
  { title: "Backend & Infra", icon: "server", items: ["Python", "FastAPI", "Docker", "Vercel", "REST / Webhook APIs"] },
  {
    title: "Integrations",
    icon: "plug",
    items: [
      "Google Calendar API",
      "Google Sheets API",
      "Airtable API",
      "Notion API",
      "Slack API",
      "Twilio",
      "WhatsApp Business API",
    ],
  },
  { title: "Web Automation", icon: "globe", items: ["Playwright", "Selenium", "BeautifulSoup"] },
  {
    title: "Core Competencies",
    icon: "zap",
    items: [
      "Agentic AI",
      "Multi-Agent Systems",
      "AI Automation",
      "Prompt Engineering",
      "Workflow Orchestration",
      "Web Scraping",
      "Chatbot Development",
    ],
  },
];

/* ───────────── Projects ───────────── */

/** Filter categories on /projects. The first ("all") shows everything. */
export const projectCategories = [
  { id: "all", label: "All" },
  { id: "lead-gen", label: "Lead Gen & Sales" },
  { id: "support", label: "Customer Support" },
  { id: "documents", label: "Document & Data Processing" },
  { id: "content", label: "Content & Marketing" },
  { id: "ops", label: "Internal Ops" },
  { id: "ecommerce", label: "E-commerce" },
] as const;

export type ProjectCategory = Exclude<(typeof projectCategories)[number]["id"], "all">;

export type Project = {
  slug: string;
  category: ProjectCategory;
  title: string;
  hook: string;
  problem: string;
  solution: string;
  /** Solution broken into concrete capabilities. */
  features: string[];
  /** Expected / measured outcome. Update with real metrics when available. */
  result: string;
  tags: string[];
  /** Shows a subtle "Concept" badge while true. */
  concept: boolean;
  /** Optional screenshot path, e.g. "/images/projects/lead-finder.png" */
  image?: string;
  /** Optional demo video: YouTube/Vimeo/Loom embed URL, or a path to an .mp4 in /public. */
  videoUrl?: string;
  /** Optional still shown before an .mp4 demo plays. */
  videoPoster?: string;
  /** Optional 16:9 screenshots, shown in a grid on the project page. */
  gallery?: { src: string; alt: string }[];
  /** Optional live demo link. The button is hidden until this is set. */
  demoUrl?: string;
  /** Optional GitHub repo link. The button is hidden until this is set. */
  githubUrl?: string;
  /** Shown on the Home page when true. */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "lead-finder-agent",
    category: "lead-gen",
    title: "Lead Finder AI Agent",
    hook: "Finds local businesses on Google Maps, scrapes their contact info, and uses AI to score every lead and write a personalized pitch.",
    problem:
      "Businesses waste hours manually searching Google Maps for leads, copying details into spreadsheets and guessing which prospects are worth contacting.",
    solution:
      'Type a search like "Dentists in Austin TX" and the agent scrapes Google Maps with Playwright, extracts phone numbers, websites and emails, then scores each lead 0-100 against my ideal customer profile (Hot / Warm / Cold) and writes a one-line outreach opener. It has a real-time web dashboard with live progress and logs, filters, a pitch copy button, CSV export and Google Sheets sync.',
    features: [
      "Real-time scraping progress over Server-Sent Events",
      "AI lead scoring with structured output (score, tier, reasons, pitch)",
      "Custom ICP editor with preset templates",
      "Works with OpenAI, Claude, or any OpenAI-compatible gateway",
    ],
    result:
      "Lead research that used to take a full afternoon now runs in a few minutes, and every row comes with a reason it's worth contacting.",
    tags: [
      "Python",
      "FastAPI",
      "Playwright",
      "LangChain",
      "LLM (OpenAI-compatible APIs)",
      "Server-Sent Events",
      "Google Sheets API",
      "HTML/CSS/JS",
    ],
    concept: false,
    image: "/images/projects/lead-finder-agent.jpg",
    videoUrl: "/images/projects/lead-finder/lead-finder-demo.mp4",
    videoPoster: "/images/projects/lead-finder/04-leads-table.webp",
    gallery: [
      {
        src: "/images/projects/lead-finder/01-dashboard.webp",
        alt: "Lead Finder dashboard with the search bar, scraping options, lead counters and an empty prospects table",
      },
      {
        src: "/images/projects/lead-finder/03-live-progress.webp",
        alt: "A Dentists in Austin TX search in progress, showing a progress bar and live activity logs",
      },
      {
        src: "/images/projects/lead-finder/04-leads-table.webp",
        alt: "Table of AI-scored dental leads with score, tier, rating, contact details and pitch preview",
      },
      {
        src: "/images/projects/lead-finder/06-lead-pitch.webp",
        alt: "Pop-up for a Hot lead showing the AI outreach pitch opener, copy button, analysis and contact details",
      },
    ],
    githubUrl: "https://github.com/ansawan/Lead-Finder-Agent",
    featured: true,
  },
  {
    slug: "ai-sales-support-agent",
    category: "support",
    title: "24/7 AI Sales & Support Agent",
    hook: "Answers, qualifies and books calls, all while the business owner sleeps.",
    problem:
      "Businesses lose leads outside working hours. Enquiries arrive at night or on weekends and go cold before anyone replies.",
    solution:
      "A RAG-powered chat agent (website widget + Telegram) that answers FAQs from the company's own documents, qualifies inbound leads with a few smart questions, and books calls directly onto Google Calendar.",
    features: [
      "Answers questions grounded in the company knowledge base (RAG)",
      "Runs a stateful LangGraph qualification flow",
      "Works on the website and in Telegram",
      "Books qualified leads straight into Google Calendar",
    ],
    result:
      "Every enquiry gets an instant, accurate answer, and qualified leads land on the calendar automatically, around the clock.",
    tags: ["RAG", "LangGraph", "ChromaDB", "Calendar API"],
    concept: false,
    image: "/images/projects/ai-sales-support-agent.jpg",
    featured: true,
  },
  {
    slug: "multi-agent-workflow-orchestrator",
    category: "ops",
    title: "Multi-Agent Research & Report Crew",
    hook: "A crew of specialised agents that research, write and review a report end-to-end.",
    problem:
      "Market and competitor research needs several coordinated steps (searching, reading, drafting, checking) and stalls whenever one person is busy.",
    solution:
      "A CrewAI system where a research agent, a writing agent and a QA agent collaborate on a brief end-to-end, triggered from a simple form through a self-hosted n8n workflow and delivered as a finished report.",
    features: [
      "Research, writing and QA agents with clear hand-offs",
      "Web search and page reading tools for the research agent",
      "n8n trigger and delivery to email or Google Docs",
      "QA agent fact-checks the draft before anything reaches a human",
    ],
    result:
      "A research brief goes from request to reviewed, source-backed report in minutes instead of days.",
    tags: ["CrewAI", "n8n", "Multi-Agent", "Gemini"],
    concept: false,
    image: "/images/projects/multi-agent-workflow-orchestrator.jpg",
    featured: true,
  },
  {
    slug: "document-invoice-automation",
    category: "documents",
    title: "Invoice & Receipt Extraction Pipeline",
    hook: "Turns invoices, receipts and PDFs into clean records with zero manual entry.",
    problem: "Teams spend hours on manual data entry from invoices and receipts, and typos creep into the books.",
    solution:
      "A pipeline that watches an inbox or Drive folder, uses a vision LLM to pull structured fields (vendor, amount, date, line items) from each document and writes clean rows into Google Sheets, with a review step for anything it isn't sure about.",
    features: [
      "Ingests invoices, receipts and PDFs from email or Drive",
      "Vision LLM extraction of vendor, amount, date and line items",
      "Writes validated rows to Google Sheets",
      "Routes low-confidence extractions to a quick human review",
    ],
    result:
      "Manual data entry is replaced with review-by-exception: people only touch the few documents the system flags.",
    tags: ["n8n", "Gemini Vision", "Google Sheets API", "Automation"],
    concept: false,
    image: "/images/projects/document-invoice-automation.jpg",
  },
  {
    slug: "ai-content-repurposing-agent",
    category: "content",
    title: "AI Content Repurposing Agent",
    hook: "One long-form piece in, a week of platform-native posts out.",
    problem:
      "One piece of long-form content (a blog post or video transcript) never gets turned into enough social content.",
    solution:
      "An n8n workflow that feeds a blog post or YouTube transcript through an LLM to generate platform-specific posts (LinkedIn, X, Instagram captions), saves them for approval and schedules the approved ones automatically.",
    features: [
      "Accepts blog URLs, articles or YouTube transcripts",
      "LLM writes posts tailored to each platform's style",
      "Approval queue in Google Sheets before publishing",
      "Schedules approved posts across channels",
    ],
    result:
      "Every long-form piece becomes a week of social posts without any extra writing time.",
    tags: ["n8n", "LLM", "Content Automation"],
    concept: false,
    image: "/images/projects/ai-content-repurposing-agent.jpg",
  },
  {
    slug: "cold-outreach-personalization-agent",
    category: "lead-gen",
    title: "Cold Outreach Personalization Agent",
    hook: "Personalised cold emails for every lead, written in seconds.",
    problem:
      "Generic cold outreach gets ignored, but writing a genuinely personal message for every lead takes far too long to do at scale.",
    solution:
      "An agent that reads each lead's website, picks out something specific about the business, and writes a personalised opening line and email in your tone of voice, ready to send from Gmail or drop into an outreach tool.",
    features: [
      "Reads each lead's website for real context",
      "Writes a unique opening line and angle per lead",
      "Matches your tone of voice and offer",
      "Creates Gmail drafts or exports to CSV",
    ],
    result:
      "Every lead gets a message that reads as hand-written, without anyone writing them by hand.",
    tags: ["Python", "LLM", "Gmail API", "Personalization"],
    concept: false,
    image: "/images/projects/cold-outreach-personalization-agent.jpg",
  },
  {
    slug: "resume-screening-agent",
    category: "documents",
    title: "Resume Screening Agent",
    hook: "Hundreds of CVs scored and shortlisted before the first coffee.",
    problem:
      "Recruiters spend hours reading resumes that don't match the role, and good candidates get missed in the pile.",
    solution:
      "An agent that parses PDF resumes, scores each candidate against weighted job criteria and produces a ranked shortlist with the reasoning behind every score, all in a simple web app.",
    features: [
      "Parses PDF resumes in bulk",
      "Extracts skills, experience and education",
      "Scores candidates against weighted job criteria",
      "Outputs a ranked shortlist with explanations",
    ],
    result:
      "Recruiters start from a shortlist instead of a pile, and every score is explainable.",
    tags: ["Python", "LLM Extraction", "Streamlit", "Recruitment"],
    concept: false,
    image: "/images/projects/resume-screening-agent.jpg",
  },
  {
    slug: "inbox-triage-agent",
    category: "ops",
    title: "Autonomous Inbox Triage Agent",
    hook: "An inbox that sorts itself, drafts replies and files the admin.",
    problem:
      "A busy inbox mixes customer emails, invoices, requests and noise, and triaging it eats the first hour of every day.",
    solution:
      "An agent that labels incoming emails by type and urgency, drafts replies for routine messages, logs invoices to a sheet and turns requests into tasks with due dates.",
    features: [
      "Classifies emails by type and urgency (Gmail API)",
      "Drafts replies for routine messages",
      "Logs invoices and receipts automatically",
      "Creates tasks from requests with due dates",
    ],
    result:
      "Inbox zero becomes the default, and nothing important slips through.",
    tags: ["Gmail API", "n8n", "LLM", "Task Automation"],
    concept: false,
    image: "/images/projects/inbox-triage-agent.jpg",
  },
  {
    slug: "product-description-generator",
    category: "ecommerce",
    title: "Product Description Generator",
    hook: "Hundreds of SEO-friendly product descriptions from basic specs.",
    problem:
      "Writing unique, search-friendly descriptions for a large catalogue is slow, so many products go live with thin or copied copy.",
    solution:
      "A bulk generation tool that turns basic product specs from a CSV or spreadsheet into SEO-friendly titles, descriptions and bullet highlights in your brand voice.",
    features: [
      "Bulk import of product specs from CSV or Google Sheets",
      "Brand-voice descriptions with SEO keywords",
      "Consistent formatting and bullet highlights",
      "Exports store-ready CSV for Shopify or WooCommerce",
    ],
    result:
      "Every product gets quality copy without weeks of writing.",
    tags: ["Python", "LLM", "E-commerce", "Bulk Automation"],
    concept: false,
    image: "/images/projects/product-description-generator.jpg",
  },
];

/* ───────────── Services ───────────── */

export const services = {
  heading: "Automation that *pays for itself.*",
  intro:
    "Three ways to put AI agents and automation to work in your business. Every engagement starts with a free discovery call.",
  packages: [
    {
      id: "chatbot",
      title: "AI Chatbot & Lead Qualification Agent",
      tagline: "Never miss another lead, day or night.",
      description:
        "A RAG-powered chatbot for your website/WhatsApp that answers questions, qualifies leads, and books meetings automatically. It's trained on your own documents, speaks in your brand's voice, and hands off to a human whenever a conversation needs one.",
      idealFor: "Service businesses, agencies and clinics that get enquiries outside working hours.",
      includes: [
        "Knowledge base built from your docs, FAQs and website",
        "Website chat widget and/or WhatsApp Business",
        "Custom lead-qualification questions and scoring",
        "Automatic booking into Google Calendar",
        "Human hand-off and conversation transcripts",
        "Analytics on questions asked and leads captured",
      ],
      timeline: "1–2 weeks", // TODO: adjust
      icon: "message" as IconName,
    },
    {
      id: "automation",
      title: "Workflow Automation (Zapier / Make / n8n)",
      tagline: "Your tools, finally talking to each other.",
      description:
        "Connect your existing tools (CRM, email, calendar, spreadsheets, Slack) so data flows between them without manual work. I pick the right platform for your budget and complexity, and build custom webhooks for anything off-the-shelf connectors can't handle.",
      idealFor: "Teams copying data between apps, chasing follow-ups, or maintaining spreadsheets by hand.",
      includes: [
        "Audit of your current tools and manual steps",
        "Zapier, Make or n8n, whichever fits best",
        "Data clean-up, de-duplication and validation",
        "Custom webhooks / API calls where needed",
        "Error alerts so nothing fails silently",
        "Documentation and a handover walkthrough",
      ],
      timeline: "3–10 days", // TODO: adjust
      icon: "workflow" as IconName,
    },
    {
      id: "multi-agent",
      title: "Custom Multi-Agent Systems",
      tagline: "A team of AI agents built around your process.",
      description:
        "For businesses with complex, multi-step processes: a tailored system of collaborating AI agents built with LangGraph/CrewAI. Each agent has a clear role and the tools it needs, with human checkpoints wherever judgement matters.",
      idealFor: "Operations with research, drafting, review or processing steps that currently need several people.",
      includes: [
        "Process mapping and success metrics up front",
        "Specialised agents with tool and data access",
        "LangGraph / CrewAI orchestration",
        "Human-in-the-loop review checkpoints",
        "Deployment, monitoring and logging",
        "Iteration and support after launch",
      ],
      timeline: "3–6 weeks", // TODO: adjust
      icon: "network" as IconName,
    },
  ],
};

export const faq = [
  {
    q: "How long does a project take?",
    a: "Most workflow automations ship in 3–10 days and chatbot / lead-qualification agents in 1–2 weeks. Custom multi-agent systems usually take 3–6 weeks depending on the number of integrations. You get a clear timeline after the discovery call.", // TODO: adjust
  },
  {
    q: "Do I need to know how to code to use what you build?",
    a: "No. Everything is delivered ready to use, with simple documentation and a walkthrough. Where it helps, I build on no-code tools like Zapier, Make or n8n so your team can make small changes themselves.",
  },
  {
    q: "What do you need from me to get started?",
    a: "A 30-minute discovery call, access to the tools involved (or a test account), and any documents the agent should learn from. I'll handle the rest and keep you updated at each milestone.",
  },
  {
    q: "What if my workflow uses tools not listed here?",
    a: "That's common. If a tool has an API or webhooks, it can almost always be connected. When no-code platforms can't handle something natively, I build a small custom integration layer.",
  },
  {
    q: "Which AI models do you use?",
    a: "Whichever fits the job and budget: OpenAI, Anthropic Claude, Google Gemini, or open-source models via Ollama / Hugging Face when data needs to stay private.",
  },
  {
    q: "Is my data safe?",
    a: "Your data stays in your own accounts wherever possible, credentials are stored securely, and agents only get access to what they need. For sensitive data, self-hosted or open-source models are an option.",
  },
  {
    q: "How many revisions are included?",
    a: "Every project includes revision rounds during the build. Small tweaks after launch are covered during the support window.",
  },
  {
    q: "What happens if my workflow changes later?",
    a: "Businesses evolve, and so should the automation. Small changes are covered in the support window; larger changes can be handled as a small follow-up project or through a monthly retainer.",
  },
  {
    q: "Do you offer ongoing support after launch?",
    a: "Yes. Every project includes a support window after launch, and monthly retainers cover monitoring, fixes and continuous improvements.",
  },
  {
    q: "How does payment work?",
    a: "Projects are typically split into a deposit to start and the balance on delivery. Monthly retainers are billed at the start of each month.", // TODO: adjust
  },
];

/* ───────────── Testimonials ───────────── */

export type Testimonial = {
  quote: string;
  /** Who said it, e.g. "Founder" (or a real name once you have permission). */
  name: string;
  /** Their business, e.g. "Real Estate Agency". */
  role: string;
  /** Optional: which project/service it was about. */
  project?: string;
};

// Shown 3 at a time; with more than 3, the whole set of 3 rotates.
export const testimonials: Testimonial[] = [
  {
    quote:
      "Leads that came in at 2am used to wait until morning. Now every enquiry gets an answer in seconds, and the qualified ones are already booked on my calendar when I wake up.",
    name: "Founder",
    role: "Real Estate Agency",
    project: "24/7 AI Sales & Support Agent",
  },
  {
    quote:
      "Our cold emails finally sound like a person wrote them. Every lead gets an opening line about their own business, and replies picked up within the first week.",
    name: "Sales Lead",
    role: "Marketing Agency",
    project: "Cold Outreach Personalization Agent",
  },
  {
    quote:
      "The invoice pipeline cut our data entry down to a quick review of the few documents it isn't sure about. Clear communication and a working prototype in the first week.",
    name: "Finance Lead",
    role: "Logistics Company",
    project: "Invoice & Receipt Extraction Pipeline",
  },
  {
    quote:
      "The lead finder agent gives our sales team a clean, filtered list every Monday. What used to take a full day of searching now takes a few minutes.",
    name: "Sales Director",
    role: "B2B Services Firm",
    project: "Lead Finder AI Agent",
  },
  {
    quote:
      "Our shared inbox finally has structure. Emails are labelled, routine replies are drafted and invoices are logged before anyone logs in.",
    name: "Office Manager",
    role: "SaaS Startup",
    project: "Autonomous Inbox Triage Agent",
  },
  {
    quote:
      "Our whole catalogue got fresh, on-brand descriptions in an afternoon. He took the time to understand our brand voice before generating anything.",
    name: "Co-founder",
    role: "E-commerce Brand",
    project: "Product Description Generator",
  },
];

/* ───────────── Contact ───────────── */

export const contact = {
  heading: "Let's automate the work *you shouldn't be doing.*",
  intro:
    "Tell me about the workflow that eats your team's time. I'll reply within 24 hours with how an agent or automation could take it over.",
  businessTypes: [
    "Agency / Consultancy",
    "E-commerce",
    "SaaS / Tech startup",
    "Real estate",
    "Healthcare / Clinic",
    "Local / Service business",
    "Other",
  ],
  budgets: ["Under $500", "$500 – $1,500", "$1,500 – $5,000", "$5,000+", "Not sure yet"],
  timelines: ["As soon as possible", "Within 1 month", "1–3 months", "Just exploring"],
  projectTypes: [
    "AI Chatbot & Lead Qualification Agent",
    "Workflow Automation (Zapier / Make / n8n)",
    "Custom Multi-Agent Systems",
    "Something else",
  ],
};

export const footer = {
  tagline: "Autonomous AI agents that think, plan & act.",
};

/** The /terms page. Plain-language starting text: review it, and change anything that isn't right for you. */
export const terms = {
  updated: "13 December 2026",
  sections: [
    {
      title: "Using this website",
      text: "ansawan.dev is the portfolio website of Ans Awan. You may browse it and share links to it. Please don't misuse it, for example by sending spam through the contact form or trying to disrupt the site.",
    },
    {
      title: "Content",
      text: "The text, images, logo and design on this site belong to Ans Awan unless stated otherwise. Please ask before reusing them. Third-party names and logos belong to their owners.",
    },
    {
      title: "Information, not a promise",
      text: "Descriptions of services, timelines and results are general information, not a binding offer. Each project is agreed separately in writing, and that agreement applies to the work.",
    },
    {
      title: "Messages you send",
      text: "The contact form emails what you enter, along with your IP address, to Ans Awan so they can reply and limit spam. Don't include passwords or other sensitive information.",
    },
    {
      title: "Links and liability",
      text: "This site links to other websites that Ans Awan does not control. The site is provided as it is, and Ans Awan is not liable for loss caused by relying on it, to the extent the law allows.",
    },
    {
      title: "Changes and contact",
      text: "These terms may be updated, and the date above shows the latest version. Questions? Email info@ansawan.dev.",
    },
  ],
};
