export interface ResourceItem {
  slug: string;
  title: string;
  category: string;
  summary: string;
  dateLabel: string;
  readTime?: string;
  version?: string;
  statusNote?: string;
  mediaPlaceholder: string;
  sections: {
    heading: string;
    body: string[];
  }[];
}

export interface FaqEntry {
  id: string;
  category: string;
  q: string;
  a: string;
}

export const LEARN_GUIDES: ResourceItem[] = [
  {
    slug: "setup-academic-session",
    title: "Setting up a new academic session",
    category: "Getting Started",
    summary:
      "Step-by-step workflow to configure classes, sections, subjects, and academic calendars in SkoolMantra.",
    dateLabel: "Workflow Guide",
    readTime: "5 min read",
    mediaPlaceholder: "Academic session setup screen — [Pending SkoolMantra screenshot]",
    sections: [
      {
        heading: "1. Create the academic session",
        body: [
          "Define your session start and end dates, active terms, and default grading structure.",
          "[Pending verified UI step-by-step screenshots for SkoolMantra]",
        ],
      },
      {
        heading: "2. Map classes, sections, and subjects",
        body: [
          "Add primary, middle, and senior classes, assign class teachers, and link core and elective subjects.",
        ],
      },
      {
        heading: "3. Verify before opening admissions",
        body: [
          "Review your class capacity and fee structure mappings so new admissions flow directly into the right sections.",
        ],
      },
    ],
  },
  {
    slug: "daily-classroom-attendance",
    title: "Taking daily classroom attendance in under a minute",
    category: "Attendance",
    summary:
      "How teachers mark morning roll call and trigger parent notifications from desktop or mobile.",
    dateLabel: "Workflow Guide",
    readTime: "4 min read",
    mediaPlaceholder: "Attendance roll-call view — [Pending SkoolMantra screenshot]",
    sections: [
      {
        heading: "1. Open your assigned section",
        body: [
          "Teachers see only their assigned classes and sections by default, keeping the screen clean and fast.",
        ],
      },
      {
        heading: "2. Mark absentees and submit",
        body: [
          "All students default to Present so teachers only tap absentees or late arrivals.",
          "[Pending verified mobile UI capture for SkoolMantra]",
        ],
      },
      {
        heading: "3. Parent notifications & office summary",
        body: [
          "Submitted attendance updates the principal's live dashboard immediately.",
        ],
      },
    ],
  },
  {
    slug: "configure-fee-structures-receipts",
    title: "Configuring fee structures and digital receipts",
    category: "Fees & Finance",
    summary:
      "Set up tuition heads, term schedules, concessions, and automated receipts for your school office.",
    dateLabel: "Workflow Guide",
    readTime: "6 min read",
    mediaPlaceholder: "Fee ledger & receipt layout — [Pending SkoolMantra screenshot]",
    sections: [
      {
        heading: "1. Define fee heads and schedules",
        body: [
          "Create tuition, transport, lab, or activity heads and assign monthly, quarterly, or annual schedules.",
        ],
      },
      {
        heading: "2. Apply concessions and scholarships",
        body: [
          "Attach sibling discounts or merit concessions directly to student profiles with audit visibility.",
        ],
      },
      {
        heading: "3. Collect fees and issue receipts",
        body: [
          "Record counter or online payments and generate numbered digital receipts.",
          "[Pending verified payment gateway integration details]",
        ],
      },
    ],
  },
  {
    slug: "admissions-enquiry-to-enrolment",
    title: "Managing admissions from enquiry to enrolment",
    category: "Admissions",
    summary:
      "Track parent enquiries, campus visits, document verification, and one-click student enrolment.",
    dateLabel: "Workflow Guide",
    readTime: "5 min read",
    mediaPlaceholder: "Admissions pipeline board — [Pending SkoolMantra screenshot]",
    sections: [
      {
        heading: "1. Capture every enquiry",
        body: [
          "Log walk-in, phone, and website enquiries in one structured pipeline.",
        ],
      },
      {
        heading: "2. Follow up and collect documents",
        body: [
          "Track interaction notes, assessment dates, and required admission documents.",
        ],
      },
      {
        heading: "3. Convert to enrolled student",
        body: [
          "Once confirmed, convert the applicant into an active student record without re-entering family details.",
        ],
      },
    ],
  },
  {
    slug: "examinations-marks-report-cards",
    title: "Running examinations, marks entry, and report cards",
    category: "Academics",
    summary:
      "Schedule exams, collect teacher marks cleanly, and generate board-aligned report cards.",
    dateLabel: "Workflow Guide",
    readTime: "6 min read",
    mediaPlaceholder: "Marks entry & report card preview — [Pending SkoolMantra screenshot]",
    sections: [
      {
        heading: "1. Configure exam terms and weightages",
        body: [
          "Set up periodic tests, half-yearly, and annual exam structures aligned with your school board.",
        ],
      },
      {
        heading: "2. Teacher marks entry",
        body: [
          "Subject teachers enter marks in a clean grid with validation checks.",
        ],
      },
      {
        heading: "3. Publish report cards",
        body: [
          "Review class summaries and export PDF report cards.",
          "[Pending board-specific template verification]",
        ],
      },
    ],
  },
  {
    slug: "using-skoolmantra-ai-safely",
    title: "Using SkoolMantra AI for reports and parent notices",
    category: "SkoolMantra AI",
    summary:
      "Ask plain-language questions, export Excel/PDF summaries, and review AI drafts with human-in-the-loop approval.",
    dateLabel: "Workflow Guide",
    readTime: "4 min read",
    mediaPlaceholder: "SkoolMantra AI assistant & approval card — [Pending SkoolMantra screenshot]",
    sections: [
      {
        heading: "1. Ask in plain language",
        body: [
          "Query attendance trends, pending fee dues, or class summaries without writing complex filters.",
        ],
      },
      {
        heading: "2. Export Excel or PDF reports",
        body: [
          "Download structured reports ready for trustee or parent-teacher meetings.",
        ],
      },
      {
        heading: "3. Human-in-the-loop approvals",
        body: [
          "Every communication or action drafted by AI requires explicit staff confirmation before execution.",
        ],
      },
    ],
  },
];

export const ARTICLES: ResourceItem[] = [
  {
    slug: "why-schools-outgrow-spreadsheets",
    title: "Why growing schools eventually outgrow Excel and paper registers",
    category: "School Operations",
    summary:
      "How duplicate data entry across admissions, attendance, and fee registers slows down school offices.",
    dateLabel: "Pending publish date",
    readTime: "4 min read",
    statusNote: "Editorial outline — [Pending full SkoolMantra article copy]",
    mediaPlaceholder: "Article cover graphic — [Pending SkoolMantra visual]",
    sections: [
      {
        heading: "The hidden cost of manual reconciliation",
        body: [
          "When student records live in separate spreadsheets for fees, transport, and attendance, a single phone number change has to be updated in five places.",
          "[Pending full editorial body from SkoolMantra content team]",
        ],
      },
      {
        heading: "Moving to a single source of truth",
        body: [
          "A connected School OS ensures that entering a student once keeps every department in sync.",
        ],
      },
    ],
  },
  {
    slug: "human-in-the-loop-ai-for-schools",
    title: "Human-in-the-loop AI: keeping principals and teachers in control",
    category: "AI in Education",
    summary:
      "Why school AI should assist with reporting and drafting while keeping every final decision with school staff.",
    dateLabel: "Pending publish date",
    readTime: "5 min read",
    statusNote: "Editorial outline — [Pending full SkoolMantra article copy]",
    mediaPlaceholder: "Article cover graphic — [Pending SkoolMantra visual]",
    sections: [
      {
        heading: "Trust matters more than automation speed",
        body: [
          "In a school environment, sending an unverified notice or updating a fee ledger automatically is unacceptable.",
          "[Pending full editorial body from SkoolMantra content team]",
        ],
      },
      {
        heading: "Approval-first design",
        body: [
          "SkoolMantra AI prepares answers, exports, and drafts—and waits for explicit staff sign-off before acting.",
        ],
      },
    ],
  },
  {
    slug: "reducing-fee-collection-friction",
    title: "Reducing term-start fee collection queues for parents and offices",
    category: "Fees & Finance",
    summary:
      "Practical ways Indian schools simplify fee schedules, reminders, and digital receipts.",
    dateLabel: "Pending publish date",
    readTime: "4 min read",
    statusNote: "Editorial outline — [Pending full SkoolMantra article copy]",
    mediaPlaceholder: "Article cover graphic — [Pending SkoolMantra visual]",
    sections: [
      {
        heading: "Clarity prevents follow-up calls",
        body: [
          "Clear installment breakdowns and instant digital receipts reduce counter congestion during peak fee weeks.",
          "[Pending full editorial body from SkoolMantra content team]",
        ],
      },
    ],
  },
  {
    slug: "checklist-switching-school-erp",
    title: "A practical checklist for switching your school ERP mid-year or pre-session",
    category: "Migration",
    summary:
      "What data to export, how to validate balances, and how to onboard teachers without disruption.",
    dateLabel: "Pending publish date",
    readTime: "6 min read",
    statusNote: "Editorial outline — [Pending full SkoolMantra article copy]",
    mediaPlaceholder: "Article cover graphic — [Pending SkoolMantra visual]",
    sections: [
      {
        heading: "Start with clean master records",
        body: [
          "Exporting student directories, guardian numbers, and reconciled fee dues first makes every downstream step predictable.",
          "[Pending full editorial body from SkoolMantra content team]",
        ],
      },
    ],
  },
];

export const NEWS_ITEMS: ResourceItem[] = [
  {
    slug: "skoolmantra-school-os-launch-update",
    title: "SkoolMantra School OS — Official announcement placeholder",
    category: "Company News",
    summary:
      "Placeholder for verified SkoolMantra company announcements and press updates.",
    dateLabel: "Date TBD",
    statusNote: "[Pending official SkoolMantra announcement copy]",
    mediaPlaceholder: "News banner — [Pending SkoolMantra visual]",
    sections: [
      {
        heading: "Announcement details",
        body: [
          "This news entry is a structural placeholder matching the reference News layout. Verified SkoolMantra announcements will be published here once approved.",
        ],
      },
    ],
  },
  {
    slug: "skoolmantra-ai-preview-announcement",
    title: "SkoolMantra AI & MCP overview — Announcement placeholder",
    category: "Product News",
    summary:
      "Placeholder for verified product and AI ecosystem announcements from SkoolMantra.",
    dateLabel: "Date TBD",
    statusNote: "[Pending official SkoolMantra announcement copy]",
    mediaPlaceholder: "News banner — [Pending SkoolMantra visual]",
    sections: [
      {
        heading: "Overview",
        body: [
          "No unverified release dates or customer claims are published here. Replace this entry with approved SkoolMantra product news.",
        ],
      },
    ],
  },
];

export const WHATS_NEW_ITEMS: ResourceItem[] = [
  {
    slug: "unified-school-os-workspace",
    title: "Unified School OS workspace",
    category: "Platform",
    summary:
      "Connected modules for admissions, students, attendance, fees, examinations, and parent communication.",
    dateLabel: "Release TBD",
    statusNote: "[Pending confirmed SkoolMantra release date]",
    mediaPlaceholder: "Release highlight visual — [Pending SkoolMantra screenshot]",
    sections: [
      {
        heading: "What's included",
        body: [
          "One clean interface across school departments with role-based access and consistent desktop and mobile layouts.",
          "[Pending confirmed release notes from SkoolMantra engineering]",
        ],
      },
    ],
  },
  {
    slug: "skoolmantra-ai-reporting-approvals",
    title: "SkoolMantra AI reporting & approval cards",
    category: "AI",
    summary:
      "Plain-language queries, instant Excel/PDF exports, and human-in-the-loop approval workflows.",
    dateLabel: "Release TBD",
    statusNote: "[Pending confirmed SkoolMantra release date]",
    mediaPlaceholder: "AI release visual — [Pending SkoolMantra screenshot]",
    sections: [
      {
        heading: "Highlights",
        body: [
          "Designed so principals and office staff get answers in seconds while retaining explicit approval over every action.",
          "[Pending confirmed release notes from SkoolMantra engineering]",
        ],
      },
    ],
  },
];

export const CHANGELOG_ENTRIES: ResourceItem[] = [
  {
    slug: "v1-0-initial-placeholder",
    title: "Initial School OS release log [Pending verification]",
    category: "Platform",
    version: "vTBD",
    dateLabel: "Date TBD",
    summary:
      "Structural changelog entry placeholder. Verified SkoolMantra version numbers and release dates will be added once confirmed.",
    statusNote: "[Pending verified SkoolMantra release history]",
    mediaPlaceholder: "Changelog preview — [Pending SkoolMantra screenshot]",
    sections: [
      {
        heading: "Summary",
        body: [
          "We do not fabricate historical version numbers or release dates. Add confirmed SkoolMantra engineering changelog entries here as releases ship.",
        ],
      },
    ],
  },
  {
    slug: "ai-assistant-updates-placeholder",
    title: "SkoolMantra AI & reporting improvements [Pending verification]",
    category: "AI & Reporting",
    version: "vTBD",
    dateLabel: "Date TBD",
    summary:
      "Placeholder for verified SkoolMantra AI updates, export formats, and approval workflow enhancements.",
    statusNote: "[Pending verified SkoolMantra release history]",
    mediaPlaceholder: "Changelog preview — [Pending SkoolMantra screenshot]",
    sections: [
      {
        heading: "Summary",
        body: [
          "Confirmed AI feature releases and improvements will be documented here with dates and version tags.",
        ],
      },
    ],
  },
];

export const MCP_DOCS: ResourceItem[] = [
  {
    slug: "getting-started",
    title: "Getting started with SkoolMantra MCP",
    category: "Setup",
    summary:
      "Architecture overview, authentication model, and role-based permissions for connecting AI assistants to SkoolMantra.",
    dateLabel: "MCP Documentation",
    statusNote: "Preview documentation — [Live MCP endpoint verification pending]",
    mediaPlaceholder: "MCP architecture diagram — [Pending SkoolMantra visual]",
    sections: [
      {
        heading: "What is MCP?",
        body: [
          "Model Context Protocol (MCP) is an open standard that lets AI clients like Claude and ChatGPT securely query authorized tools and data sources.",
          "Note: Live SkoolMantra MCP server endpoints and credentials are subject to verification before production rollout.",
        ],
      },
      {
        heading: "Security & role-based access",
        body: [
          "Every MCP request respects your school's role-based permissions and human-in-the-loop approval rules.",
        ],
      },
    ],
  },
  {
    slug: "claude-desktop",
    title: "Connecting SkoolMantra MCP with Claude",
    category: "Claude",
    summary:
      "Sample configuration structure for connecting Claude Desktop to SkoolMantra MCP once enabled for your school.",
    dateLabel: "MCP Documentation",
    statusNote: "Preview documentation — [Live MCP endpoint verification pending]",
    mediaPlaceholder: "Claude MCP integration preview — [Pending SkoolMantra screenshot]",
    sections: [
      {
        heading: "Configuration overview",
        body: [
          "Once SkoolMantra MCP is enabled for your institution, you will add the verified server URL and scoped token to your Claude configuration.",
          "[Pending confirmed production MCP endpoint URL]",
        ],
      },
    ],
  },
  {
    slug: "chatgpt-integration",
    title: "Using SkoolMantra MCP with ChatGPT",
    category: "ChatGPT",
    summary:
      "How school leadership can query attendance, fees, and reports from ChatGPT with verified permissions.",
    dateLabel: "MCP Documentation",
    statusNote: "Preview documentation — [Live MCP endpoint verification pending]",
    mediaPlaceholder: "ChatGPT MCP integration preview — [Pending SkoolMantra screenshot]",
    sections: [
      {
        heading: "Supported workflows",
        body: [
          "Read-only queries for attendance summaries, fee collection overviews, and academic reports—with explicit approval required for any write action.",
          "[Pending confirmed ChatGPT MCP connector verification]",
        ],
      },
    ],
  },
];

export const FAQ_CATEGORIES = [
  "All",
  "Getting Started",
  "Modules & Academics",
  "Fees & Finance",
  "SkoolMantra AI",
  "Migration & Pricing",
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: "what-is-skoolmantra",
    category: "Getting Started",
    q: "What is SkoolMantra?",
    a: "SkoolMantra is an AI-powered School Operating System that brings admissions, student records, attendance, fees, examinations, HR, and parent communication into one unified platform.",
  },
  {
    id: "school-boards",
    category: "Modules & Academics",
    q: "Which school boards does SkoolMantra support?",
    a: "SkoolMantra supports CBSE, ICSE/ISC, IB, IGCSE/Cambridge, NIOS, State Boards, and Madrasa & Minority institutions. Board-specific report card and certificate formats are configured during onboarding.",
  },
  {
    id: "ai-safety",
    category: "SkoolMantra AI",
    q: "Can SkoolMantra AI send messages or change records automatically?",
    a: "No. SkoolMantra AI uses human-in-the-loop approvals—it prepares answers, reports, and drafts, and always requires explicit staff confirmation before executing any action.",
  },
  {
    id: "fee-receipts",
    category: "Fees & Finance",
    q: "Does SkoolMantra handle term fee schedules, concessions, and digital receipts?",
    a: "Yes. You can configure custom fee heads, installment schedules, sibling or merit concessions, and generate numbered digital receipts.",
  },
  {
    id: "migration-data",
    category: "Migration & Pricing",
    q: "Can we migrate our existing student and fee data from another ERP or Excel?",
    a: "Yes. Our onboarding process includes data extraction, preparation, validation, and a staging review by your office before go-live.",
  },
  {
    id: "pricing-details",
    category: "Migration & Pricing",
    q: "How is SkoolMantra priced?",
    a: "Final pricing is confirmed during your live demo based on student strength and selected modules. Visit our Pricing page or book a demo for a tailored quote.",
  },
];

export function findResourceBySlug(items: ResourceItem[], slug: string) {
  return items.find((i) => i.slug === slug);
}
