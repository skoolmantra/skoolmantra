export interface CompetitorItem {
  slug: string;
  name: string;
  title: string;
  summary: string;
  whySwitch: string[];
  whatChanges: string[];
}

export interface BoardItem {
  slug: string;
  name: string;
  shortName: string;
  summary: string;
  academicFocus: string[];
  workflows: string[];
  certificates: string[];
}

export interface SchoolTypeItem {
  slug: string;
  name: string;
  summary: string;
  challenges: string[];
  capabilities: string[];
  workflows: string[];
}

export const COMPETITORS: CompetitorItem[] = [
  {
    slug: "edumarshal",
    name: "Edumarshal",
    title: "SkoolMantra vs Edumarshal",
    summary:
      "Compare SkoolMantra's unified AI-powered School OS against traditional ERP workflows.",
    whySwitch: [
      "Seeking a calmer, modern interface that teachers adopt without heavy training",
      "Wanting built-in AI assistance for instant answers and Excel/PDF reports",
      "Looking for unified academics, fees, and parent communication in one OS",
    ],
    whatChanges: [
      "One clean workspace across students, staff, fees, and academics",
      "Human-in-the-loop AI for everyday queries and notices",
      "Structured onboarding and data validation before go-live",
    ],
  },
  {
    slug: "edunext",
    name: "Edunext",
    title: "SkoolMantra vs Edunext",
    summary:
      "Evaluate SkoolMantra's modern SaaS architecture and built-in AI alongside Edunext.",
    whySwitch: [
      "Reducing clutter across daily teacher and office workflows",
      "Bringing AI-assisted reporting and queries directly into school operations",
      "Streamlining parent communication and fee visibility",
    ],
    whatChanges: [
      "Unified student records feeding fees, attendance, and examinations",
      "Consistent desktop, tablet, and mobile experience",
      "Clear role-based access across departments",
    ],
  },
  {
    slug: "entab",
    name: "Entab",
    title: "SkoolMantra vs Entab",
    summary:
      "Side-by-side comparison of SkoolMantra School OS and Entab for Indian schools.",
    whySwitch: [
      "Modernizing legacy desktop-era screens into a fast web & mobile OS",
      "Adding plain-language AI queries for principals and accounts teams",
      "Simplifying daily attendance, fee tracking, and report generation",
    ],
    whatChanges: [
      "Clean, Apple-inspired UI built for everyday school staff",
      "Instant Excel & PDF exports from one place",
      "Guided migration of student and fee records",
    ],
  },
  {
    slug: "fedena",
    name: "Fedena",
    title: "SkoolMantra vs Fedena",
    summary:
      "Compare SkoolMantra's integrated School OS with Fedena's modular school ERP.",
    whySwitch: [
      "Avoiding fragmented add-on complexity across core school modules",
      "Wanting Indian-school-first workflows with built-in AI assistance",
      "Improving day-to-day speed for teachers, office staff, and parents",
    ],
    whatChanges: [
      "Cohesive design language across every module",
      "Built-in SkoolMantra AI without external bolt-ons",
      "Transparent onboarding and role-based permissions",
    ],
  },
  {
    slug: "myclassboard",
    name: "MyClassboard",
    title: "SkoolMantra vs MyClassboard",
    summary:
      "Compare SkoolMantra School OS against MyClassboard for K–12 schools and groups.",
    whySwitch: [
      "Seeking a simpler, faster interface for teachers and school offices",
      "Combining School OS operations with built-in AI reporting and approvals",
      "Centralizing admissions, fees, attendance, and examinations",
    ],
    whatChanges: [
      "Fewer clicks for daily roll call, fee receipts, and circulars",
      "Consistent experience across desktop and mobile",
      "Role-aware visibility for principals and trustees",
    ],
  },
  {
    slug: "teachmint",
    name: "Teachmint",
    title: "SkoolMantra vs Teachmint",
    summary:
      "Compare SkoolMantra's complete School Operating System with Teachmint.",
    whySwitch: [
      "Need for a full institutional School OS covering fees, payroll, and admin",
      "Looking for structured Indian school workflows and AI-assisted reports",
      "Wanting unified governance across academics and school operations",
    ],
    whatChanges: [
      "Complete administrative, financial, and academic modules in one OS",
      "Structured fee ledgers, receipts, and examination workflows",
      "Role-based access and institutional data ownership",
    ],
  },
  {
    slug: "excel-registers",
    name: "Excel & Registers",
    title: "SkoolMantra vs Excel & Registers",
    summary:
      "Move from manual paper registers and spreadsheets to a connected School OS.",
    whySwitch: [
      "Eliminating midnight Excel fee matching and duplicate manual entry",
      "Preventing lost paper registers and scattered WhatsApp updates",
      "Giving principals instant visibility into attendance and fee collections",
    ],
    whatChanges: [
      "Enter a student once—fees, attendance, and exams stay synced",
      "Automated digital receipts and structured parent circulars",
      "Ask SkoolMantra AI for any report in seconds",
    ],
  },
];

export const SCHOOL_BOARDS: BoardItem[] = [
  {
    slug: "cbse",
    name: "CBSE",
    shortName: "CBSE",
    summary:
      "Structured academics, examinations, attendance, and administration tailored for CBSE schools.",
    academicFocus: [
      "Term-wise assessments, periodic tests, and co-scholastic tracking [board-specific template verification pending]",
      "Subject allocation and clash-free timetables across primary, middle, and senior wings",
      "Academic analytics to identify students needing support before board exams",
    ],
    workflows: [
      "Daily student & staff attendance with parent notifications",
      "Homework, lesson plans, and study material sharing by section",
      "Structured fee ledgers and digital receipts",
    ],
    certificates: [
      "Transfer Certificate (TC) & Bonafide drafts [official CBSE format verification pending]",
      "Student & staff ID cards",
    ],
  },
  {
    slug: "ib",
    name: "IB",
    shortName: "IB",
    summary:
      "Flexible academic and communication workflows designed for IB World Schools.",
    academicFocus: [
      "Configurable assessment structures for PYP, MYP, and DP [IB-specific template verification pending]",
      "Unit planning, portfolios, and detailed parent progress communication",
      "Multi-subject timetable coordination across electives",
    ],
    workflows: [
      "Unified 360° student profiles and guardian records",
      "Structured parent circulars and event calendars",
      "Role-based access for coordinators and faculty",
    ],
    certificates: [
      "Custom institutional letters & bonafides",
      "Transcript & progress summary exports [format verification pending]",
    ],
  },
  {
    slug: "icse-isc",
    name: "ICSE / ISC",
    shortName: "ICSE / ISC",
    summary:
      "Complete school management for CISCE-affiliated ICSE and ISC campuses.",
    academicFocus: [
      "Subject-group and stream management across ICSE and ISC [CISCE-specific format verification pending]",
      "Internal assessment and term examination marks entry",
      "Detailed class performance and subject analytics",
    ],
    workflows: [
      "Fast classroom attendance and parent alerts",
      "Admissions enquiry pipeline to enrolled student record",
      "Fee structures, concessions, and automated receipts",
    ],
    certificates: [
      "Transfer & character certificate templates [format verification pending]",
      "Bulk student & staff ID card generation",
    ],
  },
  {
    slug: "igcse-cambridge",
    name: "IGCSE / Cambridge",
    shortName: "IGCSE / Cambridge",
    summary:
      "Modern School OS supporting Cambridge Pathway and IGCSE institutions.",
    academicFocus: [
      "Flexible subject combinations and checkpoint/IGCSE assessment tracking [Cambridge format verification pending]",
      "Timetable management for elective groups and labs",
      "Clear academic progress reporting for parents",
    ],
    workflows: [
      "Digital admissions and family onboarding",
      "Attendance, transport, and campus communication",
      "Accounts, fee schedules, and payroll",
    ],
    certificates: [
      "Official bonafide and institutional certificates",
      "Student ID cards and digital records",
    ],
  },
  {
    slug: "madrasa-minority",
    name: "Madrasa and Minority Institutions",
    shortName: "Madrasa & Minority",
    summary:
      "Accessible, simple school management supporting minority and madrasa educational institutions.",
    academicFocus: [
      "Configurable subjects, languages, and assessment tracks [institution-specific format verification pending]",
      "Simple attendance and timetable tools requiring minimal training",
      "Structured student and residential/hostel record keeping",
    ],
    workflows: [
      "Fee concessions, scholarships, and transparent receipts",
      "Parent notices and community communication",
      "Staff records and attendance tracking",
    ],
    certificates: [
      "Bonafide, admission, and institutional certificates",
      "Student and staff ID cards",
    ],
  },
  {
    slug: "nios",
    name: "NIOS",
    shortName: "NIOS",
    summary:
      "Flexible enrolment, learner tracking, and administration for NIOS centres and open schools.",
    academicFocus: [
      "Flexible subject selection and tutor-marked assignment tracking [NIOS-specific format verification pending]",
      "Batch-wise schedules and study material distribution",
      "Exam readiness and learner progress visibility",
    ],
    workflows: [
      "Digital learner registration and document storage",
      "Fee tracking and automated payment receipts",
      "Targeted SMS/app notices for exam dates",
    ],
    certificates: [
      "Learner ID cards and institutional letters",
      "Structured record exports",
    ],
  },
  {
    slug: "state-boards",
    name: "State Boards",
    shortName: "State Boards",
    summary:
      "Practical, fast school management built for Indian State Board schools.",
    academicFocus: [
      "Configurable grading and state-board exam schedules [state-specific template verification pending]",
      "Simple teacher marks entry and report card generation",
      "Attendance registers and academic summaries",
    ],
    workflows: [
      "Monthly/quarterly fee collection with digital receipts",
      "Admissions, promotions, and student records",
      "Direct parent communication and notices",
    ],
    certificates: [
      "Transfer certificates, bonafides, and ID cards",
      "Exportable Excel & PDF registers",
    ],
  },
];

export const SCHOOL_TYPES: SchoolTypeItem[] = [
  {
    slug: "boarding-residential",
    name: "Boarding and Residential Schools",
    summary:
      "Unified academics, hostel care, health records, and parent communication for residential campuses.",
    challenges: [
      "Coordinating hostel wardens, teachers, infirmary staff, and school office",
      "Keeping out-of-city parents updated regularly on attendance and progress",
      "Managing residential fees, mess/store accounts, and visitor logs",
    ],
    capabilities: [
      "Hostel room allocations and residential student oversight",
      "Health & fitness records alongside unified student profiles",
      "Structured parent updates, circulars, and digital fee ledgers",
    ],
    workflows: [
      "Daily academic + hostel attendance visibility",
      "Visitor & gate pass logging",
      "Consolidated billing for tuition and boarding",
    ],
  },
  {
    slug: "day-schools",
    name: "Day Schools",
    summary:
      "Fast daily operations—attendance, transport, fees, and parent alerts—for K–12 day schools.",
    challenges: [
      "High daily volume of morning attendance, bus routes, and parent enquiries",
      "Term fee collection queues and manual receipt reconciliation",
      "Coordinating timetables and daily teacher substitutions",
    ],
    capabilities: [
      "Under-a-minute classroom roll call with parent notifications",
      "Transport route planning and student stop allocations",
      "Automated fee reminders, digital receipts, and SkoolMantra AI reports",
    ],
    workflows: [
      "Morning attendance & absent alerts",
      "Daily homework & digital diary",
      "Term fee collection & dues tracking",
    ],
  },
  {
    slug: "international-schools",
    name: "International Schools",
    summary:
      "Modern, Apple-inspired School OS built for the expectations of international school families and faculty.",
    challenges: [
      "Delivering a polished digital experience that matches institutional standards",
      "Managing diverse curricula, electives, and detailed student portfolios",
      "Providing leadership with real-time academic and operational analytics",
    ],
    capabilities: [
      "Clean, modern interface across desktop, tablet, and mobile",
      "Flexible academics, custom assessments, and SkoolMantra AI insights",
      "Role-based governance and audit visibility",
    ],
    workflows: [
      "Digital admissions CRM from enquiry to enrolment",
      "Structured parent communication and event calendars",
      "Executive analytics and AI summaries",
    ],
  },
  {
    slug: "multi-campus-groups",
    name: "Multi-campus Groups and Trusts",
    summary:
      "Centralized governance, role-based access, and unified reporting across multiple school branches.",
    challenges: [
      "Consolidating fee collection, admissions, and attendance across campuses",
      "Maintaining consistent policies and role permissions across branches",
      "Eliminating delayed manual Excel reports from each campus office",
    ],
    capabilities: [
      "Role-based access scoped cleanly by school, session, and module",
      "Standardized fee structures, payroll, and academic reporting",
      "SkoolMantra AI summaries across operations",
    ],
    workflows: [
      "Trustee & director oversight across branches",
      "Centralized audit logs and approval workflows",
      "Unified onboarding for new campuses",
    ],
  },
];

export function getCompetitorBySlug(slug: string) {
  return COMPETITORS.find((c) => c.slug === slug);
}

export function getBoardBySlug(slug: string) {
  return SCHOOL_BOARDS.find((b) => b.slug === slug);
}

export function getSchoolTypeBySlug(slug: string) {
  return SCHOOL_TYPES.find((t) => t.slug === slug);
}
