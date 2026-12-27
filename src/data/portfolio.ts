export const site = {
  name: "Arnab Guha",
  role: "Senior Software Engineer · Applied AI Builder · Product Manager",
  location: "India",
  resumePath: "/resume.pdf",
  github: "https://github.com/",
  githubPlaceholder: true,
  linkedin: "https://linkedin.com/in/arnab-guha-44114076",
  availability:
    "Open to Senior Engineering, Applied AI & Product Leadership Roles",
  headline:
    "Building websites, web apps, ecommerce platforms, and applied AI systems people actually adopt.",
  subheadline:
    "9+ years of website design, web app development, ecommerce delivery, and applied AI work - bridging Node.js, TypeScript, PostgreSQL, and AWS with product ownership and rapid prototyping.",
  about:
    "I sit at the intersection of engineering and product. For 9+ years I have designed and shipped websites, web apps, ecommerce flows, and B2B systems across enterprise SaaS, FinTech, healthcare, and cloud observability - from PostgreSQL and AWS backends to LLM evaluation pipelines and the product decisions that make those systems usable. I write production code, own discovery through delivery, and prototype quickly when a team needs a working answer more than a slide.",
  contactCta: "Have a complex system or product problem to solve? Let's talk.",
  contactNote:
    "I am available for UK (GMT/BST), USA (ET, CT, MT, PT), Africa (WAT, CAT, EAT, SAST), Canada (ET, CT, MT, PT), Asia (IST, GST, SGT, JST), and other time zones.",
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#architecture", label: "Architecture" },
  { href: "#case-studies", label: "Case Studies" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
] as const;

export type ProjectLink = {
  label: string;
  href: string;
};

export const metrics = [
  { value: "9+", label: "Years Experience" },
  { value: "99.99%", label: "System Reliability" },
  { value: "50%", label: "Lower API Latency" },
  { value: "40%", label: "Faster Delivery" },
] as const;

export const pillars = [
  {
    id: "backend",
    title: "Backend & Cloud Scale",
    summary:
      "High-throughput services, real-time channels, and cloud infrastructure that stay predictable under peak load.",
    items: [
      "Node.js (Express), TypeScript",
      "PostgreSQL schema and index tuning",
      "Redis, WebSockets (Socket.io)",
      "AWS (EC2, ECS/EKS, RDS, S3, CloudWatch, IAM)",
      "Terraform / CDK",
    ],
  },
  {
    id: "ai",
    title: "Applied AI & Evaluation",
    summary:
      "Practical LLM systems with classification, retrieval, sanitization, and automated evaluation - not demos.",
    items: [
      "Multi-agent workflows (CrewAI, LangChain)",
      "RAG (Pinecone)",
      "Automated LLM evaluation (G-Eval, RAGAS)",
      "Payload classification and PII sanitization",
    ],
  },
  {
    id: "product",
    title: "Product & Rapid Prototyping",
    summary:
      "End-to-end ownership from discovery and UX copy to analytics, so shipped work is adopted, not just deployed.",
    items: [
      "End-to-end B2B / B2B2C ownership",
      "Designer-free Figma and AI prototyping (v0, Lovable, Cursor)",
      "UX copywriting",
      "Self-serve SQL / BI analytics (Mixpanel, Looker)",
    ],
  },
] as const;

export type CaseStudy = {
  id: string;
  title: string;
  company: string;
  domain: string;
  summary: string;
  problem: string;
  approach: string[];
  stack: string[];
  impact: { value: string; label: string }[];
  links: ProjectLink[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "event-ingestion",
    title: "High-Throughput Event Ingestion & Alerting Pipeline",
    company: "Cisco AppDynamics via 3Pillar Global",
    domain: "Cloud Observability",
    summary:
      "Asynchronous ingestion and alerting that stayed reliable under peak traffic, with duplicate retries eliminated.",
    problem:
      "Observability traffic arrived in bursts. Duplicate retries, slow API paths, and uneven downstream processing put alert delivery and operator trust at risk during peak load.",
    approach: [
      "Built an asynchronous Node.js / TypeScript ingestion pipeline with idempotency keys so retried events did not create duplicate work.",
      "Added dead-letter queues for poison messages and Redis caching for hot lookup paths.",
      "Tuned PostgreSQL composite indexes against the actual query patterns used by alerting and retrieval.",
      "Deployed and operated the pipeline on AWS with observability around latency, retries, and delivery success.",
    ],
    stack: [
      "Node.js",
      "TypeScript",
      "Redis",
      "PostgreSQL",
      "AWS",
      "Dead-letter queues",
    ],
    impact: [
      { value: "99.99%", label: "Delivery reliability" },
      { value: "50%", label: "Lower API latency" },
      { value: "0", label: "Duplicate retries at peak" },
    ],
    links: [
      { label: "Cisco AppDynamics", href: "https://www.appdynamics.com/" },
    ],
  },
  {
    id: "llm-telemetry",
    title: "LLM-Powered Telemetry Classification & Data Sanitization",
    company: "Cisco AppDynamics",
    domain: "Applied AI",
    summary:
      "Classification, PII sanitization, and routing for unstructured telemetry, backed by automated evaluation suites.",
    problem:
      "Unstructured telemetry payloads were expensive to triage by hand. Sensitive fields needed sanitization before routing, and model quality had to be measurable before changes shipped.",
    approach: [
      "Engineered AI classification pipelines to label, sanitize PII, and route unstructured telemetry payloads.",
      "Built automated evaluation suites with G-Eval, RAGAS, and PyTest so routing quality could be checked on every change.",
      "Tied evaluation results back to delivery so model and prompt updates moved with the same discipline as backend releases.",
    ],
    stack: ["Python", "LangChain", "G-Eval", "RAGAS", "PyTest", "PII sanitization"],
    impact: [
      { value: "40%", label: "Lower operational overhead" },
      { value: "20%", label: "Higher routing accuracy" },
      { value: "30%", label: "Faster delivery cycles" },
    ],
    links: [
      { label: "Cisco AppDynamics", href: "https://www.appdynamics.com/" },
    ],
  },
  {
    id: "healthcare-platform",
    title: "Healthcare E-Commerce & Real-Time Engagement Platform",
    company: "Thermo Fisher Scientific via Cognizant",
    domain: "Healthcare",
    summary:
      "Product discovery, compliance alignment, and high-concurrency APIs with sub-100ms WebSocket delivery.",
    problem:
      "A healthcare commerce and engagement experience needed faster delivery without compromising clinical and legal constraints, while keeping real-time interactions responsive under concurrency.",
    approach: [
      "Led end-to-end product discovery and aligned requirements with clinical and legal stakeholders.",
      "Delivered high-concurrency APIs and WebSocket channels targeting sub-100ms real-time updates.",
      "Worked across product and engineering so compliance checks were part of the release path, not a late gate.",
    ],
    stack: ["Node.js", "WebSockets", "REST APIs", "PostgreSQL", "Product discovery"],
    impact: [
      { value: "40%", label: "Faster deployment timelines" },
      { value: "45%", label: "Higher user engagement" },
      { value: "<100ms", label: "Real-time delivery target" },
    ],
    links: [
      { label: "fishersci.com", href: "https://www.fishersci.com/" },
    ],
  },
  {
    id: "fintech-audit",
    title: "FinTech Payment & Audit Verification Workflows",
    company: "ScotiaConnect / PwC",
    domain: "FinTech & Audit",
    summary:
      "Secure payment verification and audit workflows with clear UX, Plaid integrations, and compliance checklists.",
    problem:
      "Institutional banking and enterprise audit users needed verification flows that were secure, understandable, and complete enough for compliance review - without burying operators in unclear steps.",
    approach: [
      "Designed payment and audit verification flows, including UX copy that made each check and next action explicit.",
      "Integrated secure ACH and financial verification with Plaid for identity, account, income, and payment data.",
      "Built checklist-driven audit experiences, including real-time updates, so reviewers could track status without leaving the workflow.",
    ],
    stack: ["Node.js", "Plaid", "ACH", "Socket.io", "React", "GraphQL"],
    impact: [
      { value: "ACH", label: "Secure payment verification" },
      { value: "Plaid", label: "Identity and account checks" },
      { value: "Audit", label: "Compliance-ready checklists" },
    ],
    links: [
      {
        label: "ScotiaConnect",
        href: "https://www.scotiabank.com/ca/en/commercial-banking/ways-to-bank/scotiaconnect-digital-banking-for-business.html",
      },
      {
        label: "PwC US audit",
        href: "https://www.pwc.com/us/en/services/audit-assurance.html",
      },
    ],
  },
];

export const projects = [
  {
    name: "Cisco (AppDynamics- Orion)",
    company: "3Pillar Global",
    client: "Cisco AppDynamics",
    href: "https://www.appdynamics.com/",
    summary:
      "Cloud observability platform work covering ingestion, alerting, and telemetry classification.",
  },
  {
    name: "fishersci.com (Thermo Fisher Scientific)",
    company: "Cognizant",
    client: "Thermo Fisher Scientific",
    href: "https://www.fishersci.com/",
    summary:
      "Healthcare commerce and real-time engagement platform for Fisher Scientific.",
  },
  {
    name: "consumerreports.org",
    company: "Capital Numbers",
    client: "Consumer Reports",
    href: "https://www.consumerreports.org/",
    summary:
      "Product and full-stack delivery for the Consumer Reports web experience.",
  },
  {
    name: "ScotiaConnect",
    company: "PwC",
    client: "Scotiabank",
    href: "https://www.scotiabank.com/ca/en/commercial-banking/ways-to-bank/scotiaconnect-digital-banking-for-business.html",
    summary:
      "Business banking workflows, including Plaid-backed identity and payment verification.",
  },
  {
    name: "Scotia iTRADE",
    company: "Capgemini",
    client: "Scotiabank",
    href: "https://www.scotiaitrade.com/",
    summary:
      "Real-time transaction modules and data visualization for online trading.",
  },
  {
    name: "PwC US audit",
    company: "PwC",
    client: "PwC US Audit",
    href: "https://www.pwc.com/us/en/services/audit-assurance.html",
    summary:
      "Audit checklist experiences with efficient data fetching and live status updates.",
  },
] as const;

export type ArchitectureNode = {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
};

export type ArchitectureEdge = {
  from: string;
  to: string;
  dashed?: boolean;
};

export type ArchitectureDiagramData = {
  id: string;
  title: string;
  caption: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
};

export const architectures: ArchitectureDiagramData[] = [
  {
    id: "event-ingestion",
    title: "Event ingestion and alerting",
    caption:
      "Burst traffic is accepted asynchronously, de-duplicated, queued, and written to cache and PostgreSQL before alerts are delivered.",
    nodes: [
      { id: "agents", label: "Agents", sublabel: "Telemetry", x: 24, y: 36 },
      { id: "ingest", label: "Ingest API", sublabel: "Node.js", x: 200, y: 36 },
      { id: "idem", label: "Idempotency", sublabel: "Retry keys", x: 376, y: 36 },
      { id: "queue", label: "Event queue", sublabel: "Async", x: 552, y: 36 },
      { id: "workers", label: "Workers", sublabel: "TypeScript", x: 376, y: 154 },
      { id: "dlq", label: "Dead letter", sublabel: "Poison events", x: 552, y: 154 },
      { id: "redis", label: "Redis", sublabel: "Hot cache", x: 200, y: 272 },
      { id: "pg", label: "PostgreSQL", sublabel: "Tuned indexes", x: 376, y: 272 },
      { id: "alerts", label: "Alerting", sublabel: "99.99% delivery", x: 552, y: 272 },
    ],
    edges: [
      { from: "agents", to: "ingest" },
      { from: "ingest", to: "idem" },
      { from: "idem", to: "queue" },
      { from: "queue", to: "workers" },
      { from: "workers", to: "dlq", dashed: true },
      { from: "workers", to: "redis" },
      { from: "workers", to: "pg" },
      { from: "pg", to: "alerts" },
    ],
  },
  {
    id: "llm-telemetry",
    title: "LLM classification and sanitization",
    caption:
      "Unstructured payloads are classified, stripped of PII, routed, and scored by an evaluation loop before changes ship.",
    nodes: [
      { id: "payloads", label: "Payloads", sublabel: "Unstructured", x: 24, y: 78 },
      { id: "classify", label: "Classifier", sublabel: "LangChain", x: 200, y: 78 },
      { id: "sanitize", label: "PII sanitizer", sublabel: "Redaction", x: 376, y: 78 },
      { id: "router", label: "Router", sublabel: "Destinations", x: 552, y: 78 },
      { id: "eval", label: "Eval suite", sublabel: "G-Eval · RAGAS", x: 376, y: 230 },
    ],
    edges: [
      { from: "payloads", to: "classify" },
      { from: "classify", to: "sanitize" },
      { from: "sanitize", to: "router" },
      { from: "classify", to: "eval" },
      { from: "eval", to: "classify", dashed: true },
    ],
  },
  {
    id: "healthcare-platform",
    title: "Healthcare commerce and real-time engagement",
    caption:
      "Product, compliance, APIs, and WebSocket delivery share one path so clinical constraints stay inside the release flow.",
    nodes: [
      { id: "clients", label: "Clients", sublabel: "Web users", x: 24, y: 140 },
      { id: "api", label: "REST APIs", sublabel: "High concurrency", x: 210, y: 48 },
      { id: "ws", label: "WebSockets", sublabel: "<100ms updates", x: 210, y: 232 },
      { id: "services", label: "Services", sublabel: "Node.js", x: 396, y: 140 },
      { id: "pg", label: "PostgreSQL", sublabel: "Commerce data", x: 572, y: 48 },
      { id: "compliance", label: "Compliance", sublabel: "Clinical · legal", x: 572, y: 232 },
    ],
    edges: [
      { from: "clients", to: "api" },
      { from: "clients", to: "ws" },
      { from: "api", to: "services" },
      { from: "ws", to: "services" },
      { from: "services", to: "pg" },
      { from: "compliance", to: "services", dashed: true },
    ],
  },
  {
    id: "fintech-audit",
    title: "Payment verification and audit workflows",
    caption:
      "Users move through explicit verification steps while Plaid, ACH, and live checklist updates keep institutional review complete.",
    nodes: [
      { id: "user", label: "Operator", sublabel: "Banking · audit", x: 24, y: 140 },
      { id: "ui", label: "Verification UI", sublabel: "UX copy", x: 200, y: 140 },
      { id: "plaid", label: "Plaid", sublabel: "Identity · income", x: 376, y: 48 },
      { id: "ach", label: "ACH", sublabel: "Payment checks", x: 552, y: 48 },
      { id: "audit", label: "Audit checklist", sublabel: "GraphQL", x: 376, y: 232 },
      { id: "live", label: "Live status", sublabel: "Socket.io", x: 552, y: 232 },
    ],
    edges: [
      { from: "user", to: "ui" },
      { from: "ui", to: "plaid" },
      { from: "plaid", to: "ach" },
      { from: "ui", to: "audit" },
      { from: "audit", to: "live" },
    ],
  },
];

export const experience = [
  {
    company: "3Pillar Global",
    title: "Senior Software Engineer / Senior Product Manager",
    dates: "Aug 2022 – Present",
    location: "Cisco AppDynamics",
    links: [
      { label: "Cisco AppDynamics", href: "https://www.appdynamics.com/" },
    ],
    highlights: [
      "Built asynchronous ingestion, alerting, and reliability work for cloud observability traffic on AWS.",
      "Shipped LLM classification, PII sanitization, and evaluation pipelines for unstructured telemetry.",
      "Owned product and engineering decisions from problem framing through production delivery.",
    ],
  },
  {
    company: "Cognizant",
    title: "Product Manager / Senior Engineer",
    dates: "Oct 2020 – Aug 2022",
    location: "Thermo Fisher Scientific",
    links: [{ label: "fishersci.com", href: "https://www.fishersci.com/" }],
    highlights: [
      "Led discovery and delivery for healthcare e-commerce and real-time engagement workflows.",
      "Partnered with clinical and legal stakeholders to keep releases compliant.",
      "Delivered high-concurrency APIs and WebSocket experiences for live user engagement.",
    ],
  },
  {
    company: "Capital Numbers",
    title: "Product Manager / Full-Stack",
    dates: "Feb 2020 – Oct 2020",
    location: "Consumer Reports",
    links: [
      { label: "consumerreports.org", href: "https://www.consumerreports.org/" },
    ],
    highlights: [
      "Combined product management with full-stack delivery across web application workstreams.",
      "Translated stakeholder requirements into shippable features and clearer user flows.",
    ],
  },
  {
    company: "Capgemini",
    title: "Product Manager / Backend Engineer",
    dates: "Feb 2019 – Feb 2020",
    location: "Scotia iTRADE",
    links: [{ label: "Scotia iTRADE", href: "https://www.scotiaitrade.com/" }],
    highlights: [
      "Built backend and real-time modules, including Socket.io updates for transaction workflows.",
      "Supported product decisions with implementation detail, data visualization, and delivery ownership.",
    ],
  },
  {
    company: "PwC (PricewaterhouseCoopers)",
    title: "Associate Product Manager",
    dates: "July 2017 – Dec 2018",
    location: "ScotiaConnect / PwC US Audit",
    links: [
      {
        label: "ScotiaConnect",
        href: "https://www.scotiabank.com/ca/en/commercial-banking/ways-to-bank/scotiaconnect-digital-banking-for-business.html",
      },
      {
        label: "PwC US audit",
        href: "https://www.pwc.com/us/en/services/audit-assurance.html",
      },
    ],
    highlights: [
      "Designed payment and verification workflows, including Plaid-backed financial checks.",
      "Shipped audit checklist experiences with efficient data fetching and real-time status updates.",
    ],
  },
  {
    company: "Tech Pourri",
    title: "Associate Product Manager / Product Analyst",
    dates: "Prior to July 2017",
    location: "Client product delivery",
    links: [],
    highlights: [
      "Handled client communication, design preference gathering, and early product analysis.",
      "Built UI from scratch for client approval and supported the path from request to working interface.",
    ],
  },
] as const;

export const skillCategories = [
  {
    id: "backend",
    label: "Backend & Real-Time",
    skills: [
      "Node.js",
      "Express",
      "TypeScript",
      "Python",
      "Socket.io",
      "WebSockets",
      "REST",
      "GraphQL",
    ],
  },
  {
    id: "data",
    label: "Data & Cloud",
    skills: [
      "PostgreSQL",
      "Redis",
      "Pinecone",
      "AWS EC2",
      "AWS ECS/EKS",
      "AWS RDS",
      "AWS S3",
      "CloudWatch",
      "IAM",
      "Terraform",
      "CloudFormation",
      "CDK",
      "Docker",
    ],
  },
  {
    id: "ai",
    label: "AI & Testing",
    skills: [
      "LangChain",
      "CrewAI",
      "G-Eval",
      "RAGAS",
      "Jest",
      "Mocha",
      "PyTest",
      "GitHub Copilot",
      "Claude Code",
    ],
  },
  {
    id: "product",
    label: "Product & Design",
    skills: [
      "Figma",
      "FigJam",
      "v0",
      "Lovable",
      "Mixpanel",
      "Amplitude",
      "Looker",
      "Jira",
      "Linear",
      "Notion",
    ],
  },
] as const;

export const education = [
  {
    school: "DA-IICT",
    detail:
      "Postgraduate study in Information Technology, specializing in Information Security",
  },
  {
    school: "BIT Mesra",
    detail: "Computer science and applications background, including data warehousing and data mining",
  },
] as const;
