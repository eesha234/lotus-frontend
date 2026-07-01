// Placeholder content — swap with real copy/CMS data later.
// Keeping this in one file makes it easy to find & replace when content is finalized.

export type Product = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  features: string[];
};

export const products: Product[] = [
  {
    slug: "centraverse-reporting",
    name: "Centraverse Reporting Suite",
    category: "Reporting & BI",
    summary: "Unified, real-time reporting across finance, ops, and supply chain.",
    description:
      "A flagship reporting module inside Centraverse that consolidates data from disparate systems into a single, governed source of truth — with drill-down dashboards built for finance and operations leaders.",
    features: [
      "Real-time data pipelines from ERP, CRM, and POS systems",
      "Drag-and-drop dashboard builder",
      "Role-based access and audit trails",
      "Scheduled report delivery via email & Slack",
    ],
  },
  {
    slug: "reconengine",
    name: "ReconEngine",
    category: "Reconciliation",
    summary: "Automated, audit-ready reconciliation across accounts and systems.",
    description:
      "ReconEngine matches high-volume transaction streams across banks, ledgers, and payment processors automatically — flagging exceptions instead of burying teams in spreadsheets.",
    features: [
      "Rule-based & ML-assisted matching",
      "Exception workflows with approvals",
      "Multi-currency & multi-entity support",
      "Full audit history for compliance",
    ],
  },
  {
    slug: "autoflow-rpa",
    name: "AutoFlow RPA Studio",
    category: "Automation",
    summary: "Build and deploy bots that retire repetitive back-office work.",
    description:
      "A low-code automation studio for designing, testing, and monitoring bots that handle data entry, invoice processing, and cross-system workflows — with built-in observability.",
    features: [
      "Visual workflow designer",
      "Pre-built connectors for common business apps",
      "Bot health monitoring & alerting",
      "Version control for automations",
    ],
  },
  {
    slug: "insightdesk-bi",
    name: "InsightDesk BI",
    category: "Analytics",
    summary: "Turn operational data into decisions with tailored BI dashboards.",
    description:
      "InsightDesk gives operations and leadership teams curated, decision-ready dashboards — built from your actual data model, not a generic template.",
    features: [
      "Custom KPI dashboards",
      "Natural-language query support",
      "Embeddable widgets for internal portals",
      "Weekly insight digests",
    ],
  },
  {
    slug: "ledgersync",
    name: "LedgerSync",
    category: "Accounting & Finance",
    summary: "Month-end close and management reporting, streamlined.",
    description:
      "LedgerSync standardizes the month-end close process across entities — checklists, journal automation, and management reporting in one workspace.",
    features: [
      "Close checklist & task tracking",
      "Automated journal entries",
      "Variance analysis reporting",
      "Multi-entity consolidation",
    ],
  },
  {
    slug: "complianceguard",
    name: "ComplianceGuard",
    category: "Risk & Compliance",
    summary: "Continuous controls monitoring for regulated operations.",
    description:
      "ComplianceGuard runs always-on checks against your financial and operational controls, surfacing risk before it becomes an audit finding.",
    features: [
      "Continuous controls testing",
      "Policy & evidence repository",
      "Automated audit trails",
      "Regulator-ready reporting packs",
    ],
  },
  {
    slug: "cashflow-pilot",
    name: "CashFlow Pilot",
    category: "Treasury & Cash",
    summary: "Real-time cash visibility and forecasting across all your accounts.",
    description:
      "CashFlow Pilot pulls live balances and transaction data from every connected account into one forecasting workspace — so treasury teams always know their true cash position.",
    features: [
      "Multi-bank account aggregation",
      "Rolling 13-week cash forecasts",
      "Scenario planning & alerts",
      "Board-ready cash reporting",
    ],
  },
  {
    slug: "vendorlink",
    name: "VendorLink",
    category: "Procurement",
    summary: "Streamlined vendor onboarding, invoicing, and payment workflows.",
    description:
      "VendorLink centralizes vendor records, PO matching, and approvals — cutting invoice processing time while keeping every payment tied to an audit trail.",
    features: [
      "Automated 3-way PO matching",
      "Vendor self-service portal",
      "Configurable approval workflows",
      "Spend analytics by vendor & category",
    ],
  },
];

export type Service = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    slug: "accounting-finance",
    name: "Accounting & Finance",
    summary: "End-to-end finance support delivered as a managed service.",
    description:
      "From day-to-day bookkeeping to month-end close and management reporting, our finance team plugs directly into your operations as an extension of your back office.",
    deliverables: [
      "Bookkeeping & accounts payable/receivable",
      "Month-end & year-end close",
      "Management reporting packs",
      "Budgeting & forecasting support",
    ],
  },
  {
    slug: "reconciliation",
    name: "Reconciliation",
    summary: "Automated, audit-ready reconciliations across systems.",
    description:
      "We design and run reconciliation processes across banks, ledgers, and high-volume transaction streams, so exceptions get caught early and audits stay painless.",
    deliverables: [
      "Bank & ledger reconciliation",
      "Payment gateway reconciliation",
      "Exception management workflows",
      "Audit-ready documentation",
    ],
  },
  {
    slug: "rpa-automation",
    name: "RPA & Automation",
    summary: "Bots and workflows that retire repetitive back-office work.",
    description:
      "We identify, build, and maintain automations across finance and operations — reducing manual effort while keeping full audit trails.",
    deliverables: [
      "Process discovery & automation roadmap",
      "Bot design, build & deployment",
      "Ongoing monitoring & maintenance",
      "Change management support",
    ],
  },
  {
    slug: "custom-reporting",
    name: "Custom Insights & Reporting",
    summary: "Tailored BI dashboards that turn data into clear decisions.",
    description:
      "We build reporting pipelines and dashboards designed around how your business actually operates — not a generic off-the-shelf template.",
    deliverables: [
      "Data pipeline design",
      "Custom dashboard development",
      "KPI framework definition",
      "Ongoing reporting support",
    ],
  },
  {
    slug: "business-consulting",
    name: "Business Consulting",
    summary: "Operational strategy and process improvement guidance.",
    description:
      "Our consultants work alongside your leadership team to map processes, identify gaps, and design a roadmap for operational improvement.",
    deliverables: [
      "Process & systems audit",
      "Operational roadmap design",
      "Change management planning",
      "Vendor & tooling evaluation",
    ],
  },
  {
    slug: "managed-it-support",
    name: "Managed IT & Operational Support",
    summary: "24/7 support that keeps your managed systems running.",
    description:
      "Round-the-clock operational support for the platforms and automations we build — so issues get resolved before they impact the business.",
    deliverables: [
      "24/7 monitoring & support",
      "Incident response & resolution",
      "Routine maintenance & upgrades",
      "Dedicated support contact",
    ],
  },
  {
    slug: "treasury-cash-management",
    name: "Treasury & Cash Management",
    summary: "Real-time cash visibility and forecasting, fully managed.",
    description:
      "We set up and run cash aggregation, forecasting, and reporting across your accounts — giving treasury and finance leaders a live, trustworthy view of cash.",
    deliverables: [
      "Multi-account cash aggregation",
      "Rolling cash flow forecasting",
      "Scenario & liquidity planning",
      "Board-ready cash reporting",
    ],
  },
  {
    slug: "procurement-vendor-ops",
    name: "Procurement & Vendor Operations",
    summary: "Managed vendor onboarding, invoicing, and payment workflows.",
    description:
      "We run vendor onboarding, PO matching, and approval workflows end-to-end — reducing invoice cycle time while keeping every payment audit-ready.",
    deliverables: [
      "Vendor onboarding & records management",
      "3-way PO matching",
      "Approval workflow administration",
      "Spend analytics & reporting",
    ],
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "future-of-managed-reconciliation",
    title: "The future of managed reconciliation",
    category: "Reconciliation",
    excerpt: "Why manual reconciliation is becoming a competitive disadvantage — and what to do about it.",
    date: "2026-05-12",
    readTime: "5 min read",
    content: [
      "Manual reconciliation processes are increasingly becoming a bottleneck for growing finance teams.",
      "Automated, rule-based matching combined with human-in-the-loop exception handling delivers both speed and control.",
      "Teams that adopt managed reconciliation early free up analyst time for higher-value work.",
    ],
  },
  {
    slug: "rpa-roi-back-office",
    title: "Measuring RPA ROI in the back office",
    category: "Automation",
    excerpt: "A practical framework for measuring the real return on your automation investments.",
    date: "2026-04-28",
    readTime: "6 min read",
    content: [
      "Most RPA ROI conversations stop at hours saved — but the real value runs deeper.",
      "Error reduction, audit readiness, and employee retention all factor into a complete ROI picture.",
      "We walk through a simple framework for tracking automation value over time.",
    ],
  },
  {
    slug: "building-a-single-source-of-truth",
    title: "Building a single source of truth for operations",
    category: "Reporting & BI",
    excerpt: "How fragmented reporting quietly costs operations teams time, trust, and money.",
    date: "2026-04-10",
    readTime: "4 min read",
    content: [
      "When every department has its own version of the numbers, decisions slow down.",
      "A unified reporting layer — fed by governed pipelines — restores trust in the data.",
      "Centraverse was built specifically to solve this problem for mid-market operations teams.",
    ],
  },
  {
    slug: "month-end-close-checklist",
    title: "A modern month-end close checklist",
    category: "Accounting & Finance",
    excerpt: "Twelve steps that keep your close process predictable, fast, and audit-ready.",
    date: "2026-03-22",
    readTime: "7 min read",
    content: [
      "A predictable close process starts long before the books actually close.",
      "Standardizing checklists across entities reduces last-minute surprises.",
      "Automating journal entries cuts close time without sacrificing control.",
    ],
  },
  {
    slug: "choosing-a-managed-solutions-partner",
    title: "What to look for in a managed solutions partner",
    category: "Business Consulting",
    excerpt: "Five questions to ask before outsourcing reporting, reconciliation, or automation.",
    date: "2026-03-02",
    readTime: "5 min read",
    content: [
      "Not all managed solutions partners operate the same way.",
      "Look for transparent pricing, dedicated support, and proven industry expertise.",
      "Ask for case studies relevant to your specific industry and scale.",
    ],
  },
  {
    slug: "compliance-without-the-overhead",
    title: "Compliance without the overhead",
    category: "Risk & Compliance",
    excerpt: "How continuous controls monitoring replaces quarterly audit fire drills.",
    date: "2026-02-14",
    readTime: "6 min read",
    content: [
      "Quarterly audit prep is often a scramble — continuous monitoring changes that.",
      "Always-on controls testing surfaces issues while they're still small.",
      "Regulator-ready reporting packs turn audits into a formality, not an event.",
    ],
  },
];

export type JobListing = {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
};

export const jobListings: JobListing[] = [
  {
    slug: "senior-reconciliation-analyst",
    title: "Senior Reconciliation Analyst",
    department: "Finance Operations",
    location: "Remote / Jabalpur",
    type: "Full-time",
    summary: "Own end-to-end reconciliation workflows for enterprise clients across multiple industries.",
    responsibilities: [
      "Manage daily reconciliation processes for assigned client accounts",
      "Investigate and resolve exceptions in partnership with engineering",
      "Build and maintain audit-ready documentation",
      "Mentor junior analysts on reconciliation best practices",
    ],
    requirements: [
      "3+ years in accounting, finance operations, or reconciliation",
      "Strong Excel / SQL skills",
      "Experience with ERP or accounting systems",
      "Excellent attention to detail",
    ],
  },
  {
    slug: "rpa-developer",
    title: "RPA Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    summary: "Design and build automation workflows that power our managed operations clients.",
    responsibilities: [
      "Design, build, and test RPA workflows using AutoFlow",
      "Integrate bots with client systems via APIs and connectors",
      "Monitor bot performance and resolve production issues",
      "Document automation logic for support handoff",
    ],
    requirements: [
      "2+ years building automation or RPA workflows",
      "Experience with at least one RPA platform",
      "Working knowledge of REST APIs",
      "Comfortable working directly with business stakeholders",
    ],
  },
  {
    slug: "client-success-manager",
    title: "Client Success Manager",
    department: "Client Success",
    location: "Hybrid / Jabalpur",
    type: "Full-time",
    summary: "Be the day-to-day point of contact for a portfolio of managed solutions clients.",
    responsibilities: [
      "Own relationship and satisfaction for a client portfolio",
      "Run quarterly business reviews and renewal conversations",
      "Coordinate with delivery teams to resolve client issues",
      "Identify expansion opportunities within existing accounts",
    ],
    requirements: [
      "2+ years in client success, account management, or consulting",
      "Comfortable presenting to senior stakeholders",
      "Strong organizational and communication skills",
    ],
  },
  {
    slug: "bi-dashboard-engineer",
    title: "BI Dashboard Engineer",
    department: "Data & Analytics",
    location: "Remote",
    type: "Full-time",
    summary: "Build custom dashboards and reporting pipelines for InsightDesk clients.",
    responsibilities: [
      "Design and build dashboards from client data models",
      "Build and maintain ETL pipelines",
      "Partner with clients to define KPI frameworks",
      "Optimize dashboard performance at scale",
    ],
    requirements: [
      "2+ years in BI development or data engineering",
      "Proficiency in SQL and at least one BI tool",
      "Experience with cloud data warehouses a plus",
    ],
  },
  {
    slug: "hr-operations-intern",
    title: "HR Operations Intern",
    department: "People",
    location: "Jabalpur (On-site)",
    type: "Internship",
    summary: "Support recruiting coordination and onboarding for a growing team.",
    responsibilities: [
      "Coordinate interview scheduling with hiring managers",
      "Maintain candidate pipeline and job listings",
      "Support new hire onboarding logistics",
      "Assist with HR documentation and reporting",
    ],
    requirements: [
      "Currently pursuing or recently completed a degree in HR, business, or related field",
      "Strong organizational skills",
      "Comfortable with spreadsheets and basic reporting",
    ],
  },
];

export type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Ananya Verma",
    role: "VP Finance",
    company: "Northbridge Retail",
    quote:
      "Lotus Analytics took our month-end close from ten days to three — without adding headcount. The reconciliation automation alone paid for itself in the first quarter.",
  },
  {
    name: "Rohan Mehta",
    role: "Director of Operations",
    company: "Veloce Logistics",
    quote:
      "Centraverse gave our ops team a single dashboard instead of six spreadsheets. Decisions that used to take a week now happen in a standup.",
  },
  {
    name: "Priya Nair",
    role: "CFO",
    company: "Hatch Manufacturing",
    quote:
      "Their team feels like an extension of ours, not a vendor. Support is genuinely 24/7 and they understand our industry's quirks.",
  },
  {
    name: "David Okafor",
    role: "Head of Finance Transformation",
    company: "Meridian Health Group",
    quote:
      "The RPA workflows Lotus built removed hundreds of hours of manual data entry a month, with full audit trails our compliance team trusts.",
  },
];

export type Partner = {
  name: string;
};

export const partners: Partner[] = [
  { name: "Northbridge Retail" },
  { name: "Veloce Logistics" },
  { name: "Hatch Manufacturing" },
  { name: "Meridian Health Group" },
  { name: "Solstice Financial" },
  { name: "Anchorpoint Realty" },
];
