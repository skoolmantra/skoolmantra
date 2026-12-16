export interface ReceptionStage {
  id: string;
  step: number;
  title: string;
  shortLabel: string;
  description: string;
  previewTitle: string;
  previewMetric: string;
  previewStatus: string;
  previewRows: { label: string; meta: string; badge: string }[];
}

export interface ReceptionSubModule {
  id: string;
  title: string;
  summary: string;
  highlight: string;
}

export interface AiOfficePrompt {
  id: string;
  question: string;
  summary: string;
  metrics: { label: string; value: string }[];
}

export interface CampusStop {
  id: string;
  stopNumber: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  problemSolved: string;
  howItHelps: string[];
  modules: string[];
  accent: string;
  /** Position on the 1200x720 isometric campus canvas */
  x: number;
  y: number;
  /** Building footprint size */
  w: number;
  h: number;
  dashboardPreview: {
    title: string;
    subtitle: string;
    kpis: { label: string; value: string }[];
    rows: { label: string; meta: string; status: string }[];
  };
}

export const RECEPTION_JOURNEY_STAGES: ReceptionStage[] = [
  {
    id: "enquiry",
    step: 1,
    title: "Parent Enquiry",
    shortLabel: "Enquiry",
    description:
      "Capture walk-in, phone, website, and WhatsApp admission enquiries directly into one structured enquiry register.",
    previewTitle: "New Admission Enquiries (Demo)",
    previewMetric: "18 Active Enquiries",
    previewStatus: "Live Intake",
    previewRows: [
      { label: "Aarav Mehta · Class 6", meta: "Walk-in · Today 10:15 AM", badge: "New" },
      { label: "Diya Kapoor · Nursery", meta: "Website Form · Today 9:40 AM", badge: "New" },
      { label: "Kabir Verma · Class 9", meta: "Phone Enquiry · Yesterday", badge: "Follow-up" },
    ],
  },
  {
    id: "followup",
    step: 2,
    title: "Counsellor Follow-up",
    shortLabel: "Follow-up",
    description:
      "Assign counsellors, schedule campus visits, log call notes, and never miss a parent follow-up.",
    previewTitle: "Admission CRM Follow-ups (Demo)",
    previewMetric: "6 Visits Scheduled",
    previewStatus: "In Progress",
    previewRows: [
      { label: "Campus Tour · Mehta Family", meta: "Scheduled 2:00 PM · Counsellor Riya", badge: "Confirmed" },
      { label: "Callback · Kapoor Family", meta: "Fee structure shared", badge: "Due Today" },
      { label: "Reminder · Verma Family", meta: "Transfer certificate query", badge: "Pending" },
    ],
  },
  {
    id: "application",
    step: 3,
    title: "Online Application",
    shortLabel: "Application",
    description:
      "Parents submit digital admission forms online with student details, guardian information, and class preferences.",
    previewTitle: "Submitted Applications (Demo)",
    previewMetric: "12 Forms Received",
    previewStatus: "Digital Form",
    previewRows: [
      { label: "APP-2026-0142 · Aarav Mehta", meta: "Class 6 · CBSE Wing", badge: "Submitted" },
      { label: "APP-2026-0143 · Diya Kapoor", meta: "Nursery · Foundation", badge: "Submitted" },
      { label: "APP-2026-0144 · Rohan Iyer", meta: "Class 11 · Science", badge: "Draft" },
    ],
  },
  {
    id: "verification",
    step: 4,
    title: "Document Verification",
    shortLabel: "Verification",
    description:
      "Verify birth certificates, previous report cards, transfer certificates, and ID proofs with clear checklists.",
    previewTitle: "Document Checklist (Demo)",
    previewMetric: "94% Complete",
    previewStatus: "Checklist",
    previewRows: [
      { label: "Birth Certificate", meta: "Uploaded & verified by Front Office", badge: "Verified" },
      { label: "Previous Report Card", meta: "Class 5 Annual Marks", badge: "Verified" },
      { label: "Transfer Certificate (TC)", meta: "Awaiting original copy", badge: "Pending" },
    ],
  },
  {
    id: "approval",
    step: 5,
    title: "Admission Approval",
    shortLabel: "Approval",
    description:
      "Principal or admissions head reviews verified applications and approves seat allocation in one click.",
    previewTitle: "Approval Queue (Demo)",
    previewMetric: "4 Ready for Approval",
    previewStatus: "Principal Review",
    previewRows: [
      { label: "Aarav Mehta · Class 6-A", meta: "Seat available · Docs verified", badge: "Approved" },
      { label: "Diya Kapoor · Nursery-B", meta: "Interaction completed", badge: "Approved" },
      { label: "Rohan Iyer · Class 11-A", meta: "Stream allocation review", badge: "Review" },
    ],
  },
  {
    id: "registration",
    step: 6,
    title: "Student Registration",
    shortLabel: "Registration",
    description:
      "Approved applicants automatically convert into full student profiles with admission number, section, and fee ledger.",
    previewTitle: "Student Onboarding (Demo)",
    previewMetric: "Auto-Synced to ERP",
    previewStatus: "Registered",
    previewRows: [
      { label: "Admission No. SM-2026-412", meta: "Class 6 · Section A assigned", badge: "Active" },
      { label: "Fee Plan Linked", meta: "Term 1 invoice generated", badge: "Synced" },
      { label: "ID Card Queued", meta: "Photo & barcode ready", badge: "Queued" },
    ],
  },
  {
    id: "activation",
    step: 7,
    title: "Parent Account Activation",
    shortLabel: "Parent App",
    description:
      "Parents receive welcome credentials to access attendance, notices, fee receipts, and updates immediately.",
    previewTitle: "Parent Onboarding (Demo)",
    previewMetric: "Welcome Sent",
    previewStatus: "Activated",
    previewRows: [
      { label: "Parent Login Credentials", meta: "Sent to registered mobile & email", badge: "Delivered" },
      { label: "Welcome Kit & Calendar", meta: "Academic calendar shared", badge: "Shared" },
      { label: "Transport & Bus Route", meta: "Route 04 assigned", badge: "Linked" },
    ],
  },
];

export const RECEPTION_SUBMODULES: ReceptionSubModule[] = [
  {
    id: "admission-enquiry",
    title: "Admission Enquiry",
    summary: "Log walk-in, phone, and online enquiries with source tracking.",
    highlight: "Zero lost parent leads",
  },
  {
    id: "admission-crm",
    title: "Admission CRM",
    summary: "Track enquiry stages, counsellor assignments, and follow-up reminders.",
    highlight: "Higher enquiry-to-admission conversion",
  },
  {
    id: "online-application",
    title: "Online Application",
    summary: "Paperless admission forms parents can fill from home.",
    highlight: "Faster intake during peak season",
  },
  {
    id: "document-verification",
    title: "Document Verification",
    summary: "Digital checklists for TC, birth certificate, and ID proofs.",
    highlight: "Complete compliance records",
  },
  {
    id: "admission-approval",
    title: "Admission Approval",
    summary: "Structured approval workflow with seat and section allocation.",
    highlight: "Transparent leadership sign-off",
  },
  {
    id: "student-onboarding",
    title: "Student Onboarding",
    summary: "One-click conversion from applicant to active student profile.",
    highlight: "No duplicate data entry",
  },
  {
    id: "visitor-management",
    title: "Visitor Management",
    summary: "Digital visitor sign-in, purpose logging, and printable visitor passes.",
    highlight: "Safer school front desk",
  },
  {
    id: "parcel-in-out",
    title: "Parcel In/Out",
    summary: "Record incoming and outgoing couriers and deliveries at reception.",
    highlight: "Accountable front-office register",
  },
];

export const AI_OFFICE_PROMPTS: AiOfficePrompt[] = [
  {
    id: "absent-today",
    question: "How many students are absent today?",
    summary:
      "Demo Summary: 24 students are marked absent across 42 sections today (98.1% overall attendance).",
    metrics: [
      { label: "Present", value: "1,224" },
      { label: "Absent", value: "24" },
      { label: "Attendance", value: "98.1%" },
    ],
  },
  {
    id: "pending-attendance",
    question: "Which classes have pending attendance?",
    summary:
      "Demo Summary: 2 sections (Class 7-C and Class 10-B) have not yet submitted morning attendance.",
    metrics: [
      { label: "Submitted", value: "40 / 42" },
      { label: "Pending", value: "2 Classes" },
      { label: "Status", value: "Alert Ready" },
    ],
  },
  {
    id: "fee-outstanding",
    question: "How much fee is outstanding?",
    summary:
      "Demo Summary: Term 2 fee collection stands at 91.4%, with ₹2,45,000 pending across 38 student accounts.",
    metrics: [
      { label: "Collected", value: "91.4%" },
      { label: "Outstanding", value: "₹2,45,000" },
      { label: "Accounts", value: "38" },
    ],
  },
  {
    id: "incomplete-docs",
    question: "Which students have incomplete documents?",
    summary:
      "Demo Summary: 11 newly admitted students have pending Transfer Certificate or medical record uploads.",
    metrics: [
      { label: "Complete", value: "96.2%" },
      { label: "Pending TC", value: "7" },
      { label: "Pending Medical", value: "4" },
    ],
  },
  {
    id: "monthly-enquiries",
    question: "Show this month's admission enquiries.",
    summary:
      "Demo Summary: 64 new enquiries logged this month — 28 campus visits completed and 19 admissions confirmed.",
    metrics: [
      { label: "Enquiries", value: "64" },
      { label: "Visits", value: "28" },
      { label: "Confirmed", value: "19" },
    ],
  },
  {
    id: "performance-summary",
    question: "Generate a school performance summary.",
    summary:
      "Demo Summary: Half-yearly results published for all wings with 94.8% pass rate and strong attendance consistency.",
    metrics: [
      { label: "Pass Rate", value: "94.8%" },
      { label: "Avg Attendance", value: "97.6%" },
      { label: "Reports", value: "Published" },
    ],
  },
];

export const CAMPUS_STOPS: CampusStop[] = [
  {
    id: "reception",
    stopNumber: "01",
    name: "Reception & Admission Centre",
    shortName: "Reception",
    tagline: "First impression to full student onboarding.",
    description:
      "Manage every parent enquiry, campus visit, online admission application, document check, visitor pass, and parcel log from one calm front-office desk.",
    problemSolved:
      "Eliminates scattered enquiry registers, missed parent follow-ups, and repetitive paper admission forms.",
    howItHelps: [
      "Front-office staff log enquiries and visitor passes in seconds.",
      "Counsellors track every parent follow-up without spreadsheets.",
      "Approved students onboard straight into classes and fee ledgers.",
    ],
    modules: [
      "Front Office",
      "Lead Management",
      "Admission Enquiries",
      "Online Admission Applications",
      "Visitor Management",
      "Parcel In/Out",
      "Complaints Management",
      "Admission Follow-ups",
      "Student Onboarding",
    ],
    accent: "#0F8A64",
    x: 240,
    y: 485,
    w: 155,
    h: 92,
    dashboardPreview: {
      title: "Admissions & Front Desk",
      subtitle: "Live enquiry pipeline & visitor register (Demo)",
      kpis: [
        { label: "Enquiries", value: "64" },
        { label: "Applications", value: "29" },
        { label: "Visitors Today", value: "14" },
      ],
      rows: [
        { label: "Aarav Mehta · Class 6", meta: "Application verified", status: "Approved" },
        { label: "Parent Visit · Gate Pass", meta: "Checked in 10:20 AM", status: "Active" },
        { label: "Courier · Lab Supplies", meta: "Logged at Front Desk", status: "Received" },
      ],
    },
  },
  {
    id: "main-gate",
    stopNumber: "02",
    name: "Main Gate & Security",
    shortName: "Main Gate",
    tagline: "Safe, verified campus entry and exit.",
    description:
      "Track student, staff, and visitor entry with QR code attendance, biometric 2-way ADMS sync, gate passes, pickup authorization, and CCTV live view.",
    problemSolved:
      "Replaces paper gate registers and manual attendance sheets with verified, real-time campus security logs.",
    howItHelps: [
      "Security staff verify visitors and student pickups instantly.",
      "Parents receive peace of mind with verified arrival records.",
      "Admins monitor gate logs and connected CCTV feeds centrally.",
    ],
    modules: [
      "QR Code Attendance",
      "Biometric Attendance (2-Way ADMS)",
      "Gate Pass Management",
      "Student Pickup Authorization",
      "Visitor Entry",
      "CCTV Live View",
      "Student Entry & Exit Records",
    ],
    accent: "#0B6E4F",
    x: 90,
    y: 575,
    w: 125,
    h: 74,
    dashboardPreview: {
      title: "Campus Gate & Attendance",
      subtitle: "Biometric, QR & visitor logs (Demo)",
      kpis: [
        { label: "QR Scans", value: "612" },
        { label: "Biometric Sync", value: "Online" },
        { label: "Gate Passes", value: "5" },
      ],
      rows: [
        { label: "Main Gate Terminal 01", meta: "ADMS 2-way sync active", status: "Synced" },
        { label: "Early Pickup · Class 4-B", meta: "Parent ID verified", status: "Approved" },
        { label: "CCTV Camera Grid", meta: "Campus perimeter feeds", status: "Live" },
      ],
    },
  },
  {
    id: "academic-block",
    stopNumber: "03",
    name: "Academic Block",
    shortName: "Academics",
    tagline: "Every classroom, timetable, and lesson in sync.",
    description:
      "Power daily teaching with student profiles, clash-free timetables, lesson planners, homework, daily attendance, and holistic progress tracking.",
    problemSolved:
      "Removes manual register compilation, timetable clashes, and disconnected homework tracking.",
    howItHelps: [
      "Teachers mark attendance and share homework in seconds.",
      "Coordinators track syllabus and lesson-plan completion.",
      "Students and parents always see up-to-date class schedules.",
    ],
    modules: [
      "Student Information",
      "Academics",
      "Classroom Management",
      "Timetable",
      "Lesson Planner",
      "Homework & Assignments",
      "Daily Attendance",
      "Holistic Progress Card",
    ],
    accent: "#0F9D6E",
    x: 430,
    y: 360,
    w: 185,
    h: 112,
    dashboardPreview: {
      title: "Academics & Classrooms",
      subtitle: "Timetable, homework & syllabus (Demo)",
      kpis: [
        { label: "Classes", value: "42" },
        { label: "Attendance", value: "98.1%" },
        { label: "Homework", value: "36 Active" },
      ],
      rows: [
        { label: "Class 8-A · Mathematics", meta: "Chapter 6 Lesson Plan", status: "On Track" },
        { label: "Daily Homework Shared", meta: "All middle-wing sections", status: "Published" },
        { label: "Timetable · Term 2", meta: "Zero teacher clashes", status: "Active" },
      ],
    },
  },
  {
    id: "exam-centre",
    stopNumber: "04",
    name: "Examination Centre",
    shortName: "Exams",
    tagline: "From exam schedules to board-ready report cards.",
    description:
      "Run offline and online assessments, manage question banks, enter marks quickly, and publish accurate report cards with performance analytics.",
    problemSolved:
      "Ends weeks of error-prone Excel mark compilation and manual report-card formatting.",
    howItHelps: [
      "Teachers enter marks from web or mobile in minutes.",
      "Exam cells generate CBSE, ICSE, IB, or State Board report cards.",
      "Principals spot subject-wise trends across classes instantly.",
    ],
    modules: [
      "Offline Examinations",
      "Online Examinations",
      "Question Bank",
      "Marks Entry",
      "Results Management",
      "Report Cards",
      "Performance Analytics",
    ],
    accent: "#147A5E",
    x: 660,
    y: 280,
    w: 155,
    h: 92,
    dashboardPreview: {
      title: "Examination & Results",
      subtitle: "Marks entry & report card engine (Demo)",
      kpis: [
        { label: "Marks Entered", value: "100%" },
        { label: "Report Cards", value: "Ready" },
        { label: "Pass Rate", value: "96.4%" },
      ],
      rows: [
        { label: "Half-Yearly Exam · Class 10", meta: "All subjects verified", status: "Published" },
        { label: "Unit Test 2 · Class 8", meta: "Marks entry completed", status: "Verified" },
        { label: "Report Card PDFs", meta: "Ready for parent portal", status: "Ready" },
      ],
    },
  },
  {
    id: "library",
    stopNumber: "05",
    name: "Library & Digital Learning",
    shortName: "Library",
    tagline: "Catalogued books and digital study resources.",
    description:
      "Manage book catalogues, barcode issue/return, overdue reminders, and digital study material for students across every grade.",
    problemSolved:
      "Replaces manual library registers and misplaced book records with fast barcode tracking.",
    howItHelps: [
      "Librarians issue and return books in one scan.",
      "Students access study materials and notes anytime.",
      "Admins track catalogue inventory and overdue books easily.",
    ],
    modules: [
      "Library Management",
      "Book Issue & Return",
      "Barcode Support",
      "Study Material & Notes",
      "Digital Learning Resources",
    ],
    accent: "#0D8A6A",
    x: 255,
    y: 255,
    w: 150,
    h: 88,
    dashboardPreview: {
      title: "Library & Study Centre",
      subtitle: "Book circulation & digital notes (Demo)",
      kpis: [
        { label: "Books", value: "12,400" },
        { label: "Issued", value: "418" },
        { label: "Study PDFs", value: "320" },
      ],
      rows: [
        { label: "Barcode Issue · Science Vol. 2", meta: "Class 9-A · Due in 14 days", status: "Issued" },
        { label: "Chapter Notes Uploaded", meta: "Physics · Class 11", status: "Live" },
        { label: "Overdue Reminders", meta: "8 students notified", status: "Sent" },
      ],
    },
  },
  {
    id: "accounts",
    stopNumber: "06",
    name: "Accounts & Finance",
    shortName: "Finance",
    tagline: "Transparent fee collection and school accounts.",
    description:
      "Automate fee structures, online UPI and gateway payments, instant digital receipts, concession approvals, pending-due reminders, and school accounting.",
    problemSolved:
      "Eliminates long fee-counter queues, manual receipt books, and reconciliation errors.",
    howItHelps: [
      "Parents pay fees online via UPI and download instant receipts.",
      "Accountants track daily collections and pending dues cleanly.",
      "Management views real-time fee and expense reports.",
    ],
    modules: [
      "Fees Management",
      "Online Fee Payment",
      "UPI Payments",
      "Fee Receipts",
      "Pending Dues & Reminders",
      "Accounts Management",
      "Financial Reports",
    ],
    accent: "#0A7C4A",
    x: 455,
    y: 525,
    w: 165,
    h: 92,
    dashboardPreview: {
      title: "Fees & School Finance",
      subtitle: "Collections, receipts & dues (Demo)",
      kpis: [
        { label: "Collected", value: "92%" },
        { label: "UPI Share", value: "68%" },
        { label: "Receipts", value: "Auto-Issued" },
      ],
      rows: [
        { label: "Term 2 Fee · UPI Payment", meta: "Receipt #SM-4029 issued", status: "Paid" },
        { label: "Concession Request", meta: "Sibling discount approved", status: "Approved" },
        { label: "Daily Cash & Bank Book", meta: "Reconciled for today", status: "Synced" },
      ],
    },
  },
  {
    id: "staff-hr",
    stopNumber: "07",
    name: "Staff Room & HR",
    shortName: "Staff & HR",
    tagline: "Empowering teachers and school staff.",
    description:
      "Maintain complete staff profiles, daily biometric attendance, digital leave requests, approvals, and automated monthly payroll.",
    problemSolved:
      "Removes manual attendance tallying, scattered leave slips, and tedious payroll calculations.",
    howItHelps: [
      "Teachers apply for leave and view payslips digitally.",
      "HR teams run accurate monthly payroll linked to attendance.",
      "Principals see daily staff availability at a glance.",
    ],
    modules: [
      "Human Resource Management",
      "Staff Records",
      "Payroll",
      "Staff Attendance",
      "Leave Management",
      "Biometric Integration",
    ],
    accent: "#117A5B",
    x: 685,
    y: 445,
    w: 155,
    h: 90,
    dashboardPreview: {
      title: "Staff Directory & Payroll",
      subtitle: "Attendance, leaves & salary runs (Demo)",
      kpis: [
        { label: "Staff Present", value: "84 / 86" },
        { label: "Leave Queue", value: "2 Open" },
        { label: "Payroll", value: "Ready" },
      ],
      rows: [
        { label: "Biometric Staff Sync", meta: "Morning check-in updated", status: "Synced" },
        { label: "Leave Request · Priya V.", meta: "1 day casual leave", status: "Approved" },
        { label: "Monthly Payslips", meta: "Ready for disbursement", status: "Generated" },
      ],
    },
  },
  {
    id: "transport",
    stopNumber: "08",
    name: "Transport Zone",
    shortName: "Transport",
    tagline: "Organised bus routes and safer daily commutes.",
    description:
      "Manage school bus routes, stops, vehicle and driver records, student route allocations, and transport notifications.",
    problemSolved:
      "Eliminates confusion over bus stops, route changes, and vehicle maintenance schedules.",
    howItHelps: [
      "Transport managers assign students to routes and stops cleanly.",
      "Drivers view clear pickup/drop lists and trip updates.",
      "Parents stay informed on route timings and updates.",
    ],
    modules: [
      "Transport Management",
      "Bus Routes & Stops",
      "Vehicle Records",
      "Driver Records",
      "Student Boarding & Drop Records",
      "Transport Notifications",
    ],
    accent: "#0C8058",
    x: 895,
    y: 530,
    w: 165,
    h: 88,
    dashboardPreview: {
      title: "Fleet & Bus Routes",
      subtitle: "Routes, vehicles & driver roster (Demo)",
      kpis: [
        { label: "Active Routes", value: "18" },
        { label: "Vehicles", value: "18" },
        { label: "Students", value: "640" },
      ],
      rows: [
        { label: "Route 04 · East Campus", meta: "42 students · On schedule", status: "Active" },
        { label: "Vehicle Fitness & Insurance", meta: "All 18 buses compliant", status: "Verified" },
        { label: "Morning Pickup Alerts", meta: "Notified to parents", status: "Sent" },
      ],
    },
  },
  {
    id: "science-infra",
    stopNumber: "09",
    name: "Science & Infrastructure",
    shortName: "Labs & Assets",
    tagline: "Track labs, equipment, and campus inventory.",
    description:
      "Keep complete records of science lab apparatus, classroom assets, stock registers, and campus store inventory.",
    problemSolved:
      "Prevents stock shortages, untracked lab equipment, and unrecorded asset depreciation.",
    howItHelps: [
      "Lab in-charges track apparatus usage and restocking needs.",
      "Store managers maintain clean purchase and issue logs.",
      "Admins audit school assets across every building.",
    ],
    modules: [
      "Lab Management",
      "Inventory Management",
      "Asset Management",
      "Stock Records",
      "Equipment Management",
    ],
    accent: "#0F8A64",
    x: 880,
    y: 355,
    w: 160,
    h: 88,
    dashboardPreview: {
      title: "Labs & Campus Inventory",
      subtitle: "Stock registers & equipment logs (Demo)",
      kpis: [
        { label: "Labs", value: "6" },
        { label: "Assets Tracked", value: "1,480" },
        { label: "Low Stock", value: "3 Items" },
      ],
      rows: [
        { label: "Physics & Chemistry Labs", meta: "Annual equipment audit done", status: "Verified" },
        { label: "Smart Class Projectors", meta: "42 rooms assigned", status: "Active" },
        { label: "Stationery Store Stock", meta: "Reorder alert triggered", status: "Review" },
      ],
    },
  },
  {
    id: "student-services",
    stopNumber: "10",
    name: "Student Services",
    shortName: "Hostel & Campus",
    tagline: "Care beyond the classroom.",
    description:
      "Manage residential hostels, room allocations, canteen operations, alumni networks, and student wellness records in one place.",
    problemSolved:
      "Connects boarding, dining, and alumni records that usually live in disconnected spreadsheets.",
    howItHelps: [
      "Wardens manage hostel rooms and daily attendance smoothly.",
      "Schools stay connected with alumni and host reunions.",
      "Parents get visibility into boarding and student wellbeing.",
    ],
    modules: [
      "Hostel Management",
      "Canteen Management",
      "Alumni Management",
      "Health & Wellness Records",
      "Student Services",
    ],
    accent: "#16805F",
    x: 860,
    y: 185,
    w: 155,
    h: 86,
    dashboardPreview: {
      title: "Hostel & Student Services",
      subtitle: "Boarding, canteen & alumni (Demo)",
      kpis: [
        { label: "Hostel Occupancy", value: "94%" },
        { label: "Alumni", value: "3,200+" },
        { label: "Health Logs", value: "Updated" },
      ],
      rows: [
        { label: "Boys & Girls Hostel Wings", meta: "Warden attendance synced", status: "Synced" },
        { label: "Medical & Wellness", meta: "Annual checkup records", status: "Updated" },
        { label: "Alumni Directory", meta: "Batch 2015–2025 active", status: "Active" },
      ],
    },
  },
  {
    id: "communication",
    stopNumber: "11",
    name: "Communication Centre",
    shortName: "Communication",
    tagline: "Clear, timely updates for every parent and teacher.",
    description:
      "Send circulars, announcements, attendance alerts, PTM schedules, and parent notifications with clear delivery visibility.",
    problemSolved:
      "Replaces noisy informal chat groups and paper diary notes with official school communication.",
    howItHelps: [
      "Admins broadcast circulars to a class, wing, or full school.",
      "Teachers communicate with parents in a moderated environment.",
      "Parents never miss PTM dates, holidays, or urgent alerts.",
    ],
    modules: [
      "Circulars & Notices",
      "Parent Notifications",
      "PTM Scheduling",
      "Surveys & Feedback",
      "SMS / WhatsApp Integration",
    ],
    accent: "#0F8A64",
    x: 470,
    y: 175,
    w: 155,
    h: 86,
    dashboardPreview: {
      title: "School Communication Hub",
      subtitle: "Circulars, alerts & PTMs (Demo)",
      kpis: [
        { label: "Circulars", value: "12 This Mo." },
        { label: "Reach", value: "99.2%" },
        { label: "PTM Slots", value: "Booked" },
      ],
      rows: [
        { label: "Annual Sports Day Circular", meta: "Sent to all parents", status: "Delivered" },
        { label: "PTM Schedule · Classes 6–8", meta: "Saturday 9:30 AM", status: "Active" },
        { label: "Parent Feedback Survey", meta: "340 responses received", status: "Open" },
      ],
    },
  },
  {
    id: "principal-office",
    stopNumber: "12",
    name: "Principal & Administration Block",
    shortName: "Principal Office",
    tagline: "Complete visibility, governance, and SkoolMantra AI.",
    description:
      "Give school leadership a unified command centre with live dashboards, role-based permissions, audit trails, Import Hub, and the upcoming SkoolMantra AI assistant.",
    problemSolved:
      "Eliminates waiting days for department reports — leadership gets clarity across the entire campus.",
    howItHelps: [
      "Principals monitor admissions, attendance, and fees in real time.",
      "Role-based access and audit logs protect institutional governance.",
      "Upcoming SkoolMantra AI surfaces instant school summaries.",
    ],
    modules: [
      "Executive Dashboard",
      "Reports & Analytics",
      "Roles & Permissions",
      "Audit Logs & Governance",
      "Import Hub",
      "Settings & Billing",
      "SkoolMantra AI (Coming Soon)",
    ],
    accent: "#074B36",
    x: 655,
    y: 120,
    w: 170,
    h: 92,
    dashboardPreview: {
      title: "Principal Command Centre",
      subtitle: "School-wide governance & AI preview (Demo)",
      kpis: [
        { label: "Modules Active", value: "42" },
        { label: "Role Controls", value: "Enforced" },
        { label: "AI Assistant", value: "Coming Soon" },
      ],
      rows: [
        { label: "Executive Morning Brief", meta: "Attendance, fees & staff synced", status: "Live" },
        { label: "Security & Audit Trail", meta: "All admin actions logged", status: "Protected" },
        { label: "Import Hub", meta: "ERP data migration ready", status: "Ready" },
      ],
    },
  },
  {
    id: "records-digital",
    stopNumber: "13",
    name: "Records & Digital Services",
    shortName: "Digital Records",
    tagline: "Instant certificates, ID cards, and digital archives.",
    description:
      "Generate Transfer Certificates, bonafide certificates, custom student/staff ID cards, official letterheads, and maintain secure digital student documents.",
    problemSolved:
      "Stops hours of manual certificate typing and searching through physical file cabinets.",
    howItHelps: [
      "Office staff generate verified TCs and bonafides in one click.",
      "Design and print barcode/QR student and staff ID cards.",
      "Keep every student document archived and easy to retrieve.",
    ],
    modules: [
      "Certificates & Bonafides",
      "Transfer Certificates (TC)",
      "ID Card Designer & Printing",
      "Official Letterhead",
      "Student Digital Documents",
    ],
    accent: "#0E7A58",
    x: 115,
    y: 365,
    w: 145,
    h: 84,
    dashboardPreview: {
      title: "Certificates & Digital Records",
      subtitle: "TCs, ID cards & document vault (Demo)",
      kpis: [
        { label: "ID Cards", value: "1,334 Ready" },
        { label: "Certificates", value: "1-Click PDF" },
        { label: "Archives", value: "Digitised" },
      ],
      rows: [
        { label: "Bonafide Certificate · Class 8", meta: "Generated with school seal", status: "Issued" },
        { label: "Student ID Card Batch", meta: "QR & barcode layout ready", status: "Print Ready" },
        { label: "Transfer Certificate Register", meta: "Serial numbers tracked", status: "Synced" },
      ],
    },
  },
];
