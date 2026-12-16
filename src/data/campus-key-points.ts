import type { CampusStop } from "@/data/campus-tour";

export interface BuildingKeyPoint {
  id: string;
  title: string;
  whatItDoes: string;
  howItWorks: string;
  capabilities: string[];
  schoolBenefit: string;
}

const DEPARTMENT_KEY_POINTS: Record<string, BuildingKeyPoint[]> = {
  reception: [
    {
      id: "admission-enquiry",
      title: "Admission Enquiry",
      whatItDoes:
        "Captures every walk-in, phone, website, and WhatsApp parent enquiry in one structured register.",
      howItWorks:
        "Front-office staff enter basic parent and student details in seconds; the system assigns a counsellor and logs follow-up dates automatically.",
      capabilities: [
        "Walk-in, phone & online enquiry capture",
        "Source tracking & counsellor assignment",
        "Instant search and status filters",
      ],
      schoolBenefit:
        "Zero lost parent leads and a calmer, faster front desk during admission season.",
    },
    {
      id: "admission-crm",
      title: "Admission CRM & Follow-ups",
      whatItDoes:
        "Tracks every prospective family from initial enquiry through campus visit and seat confirmation.",
      howItWorks:
        "Counsellors view daily callback reminders, record call notes, and move families across clear admission stages.",
      capabilities: [
        "Stage-wise enquiry pipeline",
        "Scheduled campus tour & call reminders",
        "Conversion visibility for leadership",
      ],
      schoolBenefit:
        "Higher enquiry-to-admission conversion without messy Excel sheets.",
    },
    {
      id: "online-application",
      title: "Online Admission Applications",
      whatItDoes:
        "Lets parents complete admission forms and upload required documents digitally from home.",
      howItWorks:
        "Parents fill a guided digital form, attach birth certificate or TC copies, and submit directly into the school's admissions queue.",
      capabilities: [
        "Paperless digital application forms",
        "Document upload & verification checklist",
        "One-click approval to student profile",
      ],
      schoolBenefit:
        "Eliminates long queues and manual re-typing of student admission forms.",
    },
    {
      id: "visitor-parcel",
      title: "Visitor & Parcel Management",
      whatItDoes:
        "Maintains a verified digital log of every campus visitor and incoming/outgoing courier.",
      howItWorks:
        "Reception logs visitor name, purpose, and host staff member, prints a visitor pass, and records check-out time cleanly.",
      capabilities: [
        "Digital visitor sign-in & pass printing",
        "Host notification & visit purpose log",
        "Parcel in/out handover register",
      ],
      schoolBenefit:
        "Stronger front-office accountability and a safer campus environment.",
    },
  ],
  "main-gate": [
    {
      id: "qr-attendance",
      title: "QR Code Attendance",
      whatItDoes:
        "Marks student, staff, or visitor attendance rapidly using scannable QR codes.",
      howItWorks:
        "Scanning a student's ID card QR code at the gate logs their exact arrival timestamp directly into the ERP.",
      capabilities: [
        "Instant camera/scanner QR check-in",
        "Automatic arrival & departure timestamps",
        "Works for students, staff & visitors",
      ],
      schoolBenefit:
        "Fast, queue-free morning entry with accurate digital attendance records.",
    },
    {
      id: "biometric-adms",
      title: "Biometric 2-Way ADMS Sync",
      whatItDoes:
        "Connects physical biometric attendance terminals directly with SkoolMantra in real time.",
      howItWorks:
        "Biometric punches sync automatically over ADMS protocol without manual USB exports or third-party desktop utilities.",
      capabilities: [
        "Two-way real-time ADMS synchronization",
        "Auto-linked to student & staff attendance",
        "Central terminal health visibility",
      ],
      schoolBenefit:
        "Zero manual attendance imports and reliable payroll/attendance accuracy.",
    },
    {
      id: "gate-pass-pickup",
      title: "Gate Pass & Pickup Authorization",
      whatItDoes:
        "Verifies authorized guardians for early dismissals and student pickups.",
      howItWorks:
        "Staff generate a digital gate pass linked to verified parent/guardian records before security clears exit.",
      capabilities: [
        "Authorized guardian photo verification",
        "Digital early-leave gate pass approval",
        "Timestamped exit log",
      ],
      schoolBenefit:
        "Complete child safety and peace of mind for parents and principals.",
    },
    {
      id: "cctv-live",
      title: "CCTV Live View",
      whatItDoes:
        "Provides authorized leadership with centralized access to connected campus CCTV cameras.",
      howItWorks:
        "Connected school camera feeds are organized by campus zone for quick monitoring from the admin workspace.",
      capabilities: [
        "Zone-wise camera organization",
        "Role-restricted leadership access",
        "Unified campus security overview",
      ],
      schoolBenefit:
        "Proactive campus safety oversight from one connected system.",
    },
  ],
  "academic-block": [
    {
      id: "student-info",
      title: "Student Information System",
      whatItDoes:
        "Stores each student's complete academic, personal, health, and guardian profile in one place.",
      howItWorks:
        "Profiles are created automatically on admission and stay updated across classes, sessions, and promotions.",
      capabilities: [
        "360-degree student & family records",
        "Health, allergies & document vault",
        "Session-wise class promotion history",
      ],
      schoolBenefit:
        "Instant access to any student's complete record without hunting through files.",
    },
    {
      id: "timetable-planner",
      title: "Timetable & Lesson Planner",
      whatItDoes:
        "Builds clash-free class and teacher timetables alongside chapter-wise lesson plans.",
      howItWorks:
        "Coordinators assign subjects, rooms, and teachers; the system flags conflicts and tracks syllabus progress.",
      capabilities: [
        "Clash-free period & teacher scheduling",
        "Substitution management for absent teachers",
        "Chapter-wise syllabus & lesson tracking",
      ],
      schoolBenefit:
        "Saves hours of manual timetable rework and keeps syllabus delivery on track.",
    },
    {
      id: "homework-diary",
      title: "Homework & Student Diary",
      whatItDoes:
        "Allows teachers to share daily homework, worksheets, and remarks directly with students and parents.",
      howItWorks:
        "Teachers post subject-wise assignments with attachments; parents and students view them immediately in the app.",
      capabilities: [
        "Class & section-wise homework publishing",
        "File, PDF & worksheet attachments",
        "Submission tracking & teacher feedback",
      ],
      schoolBenefit:
        "Clearer home-school alignment and fewer missed assignments.",
    },
    {
      id: "holistic-progress",
      title: "Daily Attendance & Progress",
      whatItDoes:
        "Tracks daily classroom attendance and holistic student development across academics and activities.",
      howItWorks:
        "Teachers mark roll call in seconds from web or mobile, triggering instant parent absence alerts.",
      capabilities: [
        "One-tap class attendance marking",
        "Automated parent absence notifications",
        "Holistic progress & co-scholastic tracking",
      ],
      schoolBenefit:
        "Improves student regularity and keeps parents informed in real time.",
    },
  ],
  "exam-centre": [
    {
      id: "exam-scheduling",
      title: "Offline & Online Examinations",
      whatItDoes:
        "Plans exam schedules, seating arrangements, and subject-wise assessments for every term.",
      howItWorks:
        "Exam coordinators configure terms, subjects, and max marks once; teachers enter scores directly against each class.",
      capabilities: [
        "Unit tests, term exams & board formats",
        "Exam timetables & hall ticket generation",
        "Flexible grading & weightage rules",
      ],
      schoolBenefit:
        "Stress-free exam coordination across primary, middle, and senior wings.",
    },
    {
      id: "marks-report-cards",
      title: "Marks Entry & Report Cards",
      whatItDoes:
        "Generates accurate, board-aligned report cards automatically from teacher mark entries.",
      howItWorks:
        "Teachers submit marks from web or mobile; totals, percentages, grades, and ranks calculate automatically.",
      capabilities: [
        "CBSE, ICSE, IB & State Board templates",
        "Bulk PDF report card generation",
        "Digital publishing to parent portal",
      ],
      schoolBenefit:
        "Cuts result preparation time from weeks to hours with zero calculation errors.",
    },
    {
      id: "performance-analytics",
      title: "Performance Analytics",
      whatItDoes:
        "Visualizes class-wise, subject-wise, and student-wise academic performance trends.",
      howItWorks:
        "Aggregates exam scores automatically into clear comparison charts for principals and subject heads.",
      capabilities: [
        "Subject-wise pass & average analysis",
        "Term-over-term student growth tracking",
        "Early identification of students needing support",
      ],
      schoolBenefit:
        "Data-backed academic decisions that improve overall school results.",
    },
  ],
  library: [
    {
      id: "book-catalogue",
      title: "Library Catalogue & Barcode",
      whatItDoes:
        "Digitizes your entire book collection with barcode-based issue and return.",
      howItWorks:
        "Librarians scan book and student ID barcodes to issue, renew, or return titles in seconds.",
      capabilities: [
        "ISBN, author & subject cataloguing",
        "Fast barcode issue/return workflow",
        "Automated overdue tracking & reminders",
      ],
      schoolBenefit:
        "Zero manual register work and fewer lost library books.",
    },
    {
      id: "study-centre",
      title: "Digital Study Centre",
      whatItDoes:
        "Centralizes chapter notes, revision PDFs, and digital learning materials for students.",
      howItWorks:
        "Teachers upload organized subject resources that students can access anytime from the Student App.",
      capabilities: [
        "Class & subject-wise resource folders",
        "PDF, worksheet & reference uploads",
        "Always-available revision access",
      ],
      schoolBenefit:
        "Extends quality classroom learning beyond school hours.",
    },
  ],
  accounts: [
    {
      id: "fee-collection",
      title: "Online & UPI Fee Collection",
      whatItDoes:
        "Enables parents to pay school fees online via UPI, cards, or net banking with instant digital receipts.",
      howItWorks:
        "Fee dues appear in the Parent App; once paid, receipts generate automatically and ledgers reconcile instantly.",
      capabilities: [
        "UPI, online gateway & counter collection",
        "Automatic digital receipt generation",
        "Installment, late-fee & concession rules",
      ],
      schoolBenefit:
        "Faster fee collection, shorter counter queues, and happier parents.",
    },
    {
      id: "pending-dues",
      title: "Pending Dues & Reminders",
      whatItDoes:
        "Tracks overdue fee installments and sends polite, automated payment reminders.",
      howItWorks:
        "Accounts staff filter pending dues by class or term and trigger scheduled reminders with payment links.",
      capabilities: [
        "Class-wise defaulters & aging reports",
        "Automated due-date alerts",
        "Transparent concession & waiver approvals",
      ],
      schoolBenefit:
        "Improves on-time collections and cash-flow predictability.",
    },
    {
      id: "school-accounts",
      title: "School Accounts & Financial Reports",
      whatItDoes:
        "Maintains daily cash books, bank books, expense vouchers, and institutional financial summaries.",
      howItWorks:
        "Fee collections and school expenses flow into clean, audit-ready financial reports.",
      capabilities: [
        "Daily collection & reconciliation sheets",
        "Income, expense & voucher tracking",
        "Export-ready reports for auditors",
      ],
      schoolBenefit:
        "Complete financial transparency for school owners and trustees.",
    },
  ],
  "staff-hr": [
    {
      id: "staff-records",
      title: "Staff Directory & Attendance",
      whatItDoes:
        "Maintains complete teacher and non-teaching staff profiles linked with daily biometric attendance.",
      howItWorks:
        "HR stores qualifications, documents, and shift rules while daily attendance syncs automatically.",
      capabilities: [
        "Complete staff profiles & document vault",
        "Biometric & app-based attendance sync",
        "Department & designation organization",
      ],
      schoolBenefit:
        "Organized workforce records ready for board inspections anytime.",
    },
    {
      id: "leave-payroll",
      title: "Leave Management & Payroll",
      whatItDoes:
        "Automates staff leave approvals and monthly salary calculations with downloadable payslips.",
      howItWorks:
        "Staff apply for leave in the Teacher App; approved leaves and attendance feed directly into monthly payroll.",
      capabilities: [
        "Digital leave requests & principal approvals",
        "Automated salary, PF & deduction calculations",
        "One-click monthly payslip generation",
      ],
      schoolBenefit:
        "Accurate, on-time payroll with minimal administrative effort.",
    },
  ],
  transport: [
    {
      id: "routes-stops",
      title: "Bus Routes & Student Allocation",
      whatItDoes:
        "Organizes school bus routes, pickup/drop stops, and student transport assignments.",
      howItWorks:
        "Transport coordinators map stops to routes and link students automatically with transport fee rules.",
      capabilities: [
        "Route & stop-wise student rosters",
        "Vehicle & driver record management",
        "Transport fee auto-linking",
      ],
      schoolBenefit:
        "Smooth daily commutes with zero confusion over student bus assignments.",
    },
    {
      id: "trip-alerts",
      title: "Trip Updates & Notifications",
      whatItDoes:
        "Keeps parents and admins informed about daily bus trips, delays, and boarding updates.",
      howItWorks:
        "Drivers update trip status from the Driver App, sending timely notifications to assigned parents.",
      capabilities: [
        "Driver trip start & completion logs",
        "Route delay & schedule alerts",
        "Vehicle fitness & insurance reminders",
      ],
      schoolBenefit:
        "Safer school transport and fewer morning phone calls to the school office.",
    },
  ],
  "science-infra": [
    {
      id: "lab-equipment",
      title: "Lab & Equipment Management",
      whatItDoes:
        "Tracks physics, chemistry, biology, and computer lab apparatus and consumables.",
      howItWorks:
        "Lab in-charges log stock quantities, issue items for practicals, and receive low-stock alerts.",
      capabilities: [
        "Lab-wise apparatus & chemical registers",
        "Damage, replacement & reorder alerts",
        "Annual lab audit readiness",
      ],
      schoolBenefit:
        "Well-stocked labs and controlled consumable spending.",
    },
    {
      id: "inventory-assets",
      title: "Campus Inventory & Assets",
      whatItDoes:
        "Maintains a central register of furniture, projectors, IT hardware, and store inventory.",
      howItWorks:
        "Every purchase and room allocation is recorded with vendor details and stock movement history.",
      capabilities: [
        "Room-wise asset tagging & tracking",
        "Purchase orders & vendor logs",
        "Stock issue & return history",
      ],
      schoolBenefit:
        "Prevents asset loss and simplifies institutional budgeting.",
    },
  ],
  "student-services": [
    {
      id: "hostel-management",
      title: "Hostel & Room Allocation",
      whatItDoes:
        "Manages residential blocks, room assignments, warden attendance, and boarding fees.",
      howItWorks:
        "Wardens assign beds, mark daily hostel roll call, and log student leave/out-passes digitally.",
      capabilities: [
        "Building, floor & bed occupancy view",
        "Daily warden attendance & out-passes",
        "Linked hostel fee billing",
      ],
      schoolBenefit:
        "Safe, organized residential operations for boarding schools.",
    },
    {
      id: "canteen-alumni",
      title: "Canteen, Wellness & Alumni",
      whatItDoes:
        "Brings together student health records, canteen operations, and lifelong alumni engagement.",
      howItWorks:
        "Graduating students transition seamlessly into the alumni directory while health records stay updated.",
      capabilities: [
        "Student medical & vaccination records",
        "Canteen menu & operations support",
        "Alumni directory & reunion outreach",
      ],
      schoolBenefit:
        "Stronger student care and a lasting school community.",
    },
  ],
  communication: [
    {
      id: "circulars-notices",
      title: "Circulars & Parent Notices",
      whatItDoes:
        "Publishes official school circulars, holiday lists, and urgent alerts to parents and staff.",
      howItWorks:
        "Admins compose a notice once, target specific classes or the full school, and publish instantly.",
      capabilities: [
        "Class, wing, or school-wide targeting",
        "PDF & image circular attachments",
        "SMS / WhatsApp integration support",
      ],
      schoolBenefit:
        "Replaces messy informal chat groups with clear, official communication.",
    },
    {
      id: "ptm-feedback",
      title: "PTM Scheduling & Feedback",
      whatItDoes:
        "Coordinates parent-teacher meetings and collects structured parent feedback surveys.",
      howItWorks:
        "Schools publish PTM dates and time slots so parents arrive organized and teachers stay prepared.",
      capabilities: [
        "Structured PTM slot coordination",
        "Parent surveys & quick polls",
        "Moderated teacher-parent messaging",
      ],
      schoolBenefit:
        "Stronger parent trust and more productive parent-teacher meetings.",
    },
  ],
  "principal-office": [
    {
      id: "executive-dashboard",
      title: "Executive School Dashboard",
      whatItDoes:
        "Gives principals and owners a real-time pulse on admissions, attendance, fees, and staff.",
      howItWorks:
        "Live metrics from all 42 modules roll up automatically into one clean leadership overview.",
      capabilities: [
        "Daily student & staff attendance snapshot",
        "Fee collection & pending dues summary",
        "Multi-department operational visibility",
      ],
      schoolBenefit:
        "Faster, informed leadership decisions without waiting for manual reports.",
    },
    {
      id: "governance-audit",
      title: "Roles, Permissions & Audit Logs",
      whatItDoes:
        "Protects institutional data with granular role-based access and full activity audit trails.",
      howItWorks:
        "Admins define exact permissions per role; every sensitive edit or approval is logged with timestamp.",
      capabilities: [
        "Granular role-based access control",
        "Complete action & edit audit trail",
        "Import Hub for smooth ERP migration",
      ],
      schoolBenefit:
        "Enterprise-grade accountability and institutional data security.",
    },
    {
      id: "ai-assistant",
      title: "SkoolMantra AI Assistant (Coming Soon)",
      whatItDoes:
        "Upcoming natural-language assistant designed to surface quick school summaries and drafts.",
      howItWorks:
        "Principals ask plain-language questions and review human-approved actions before anything is sent.",
      capabilities: [
        "Plain-language school queries",
        "Structured ERP data snapshots",
        "Human-in-the-loop approval controls",
      ],
      schoolBenefit:
        "Saves leadership hours every week while keeping humans in full control.",
    },
  ],
  "records-digital": [
    {
      id: "certificates-tc",
      title: "Certificates & Transfer Certificates",
      whatItDoes:
        "Generates official Transfer Certificates, bonafide, and character certificates in one click.",
      howItWorks:
        "Auto-fills verified student data into your school's official template with serial number tracking.",
      capabilities: [
        "1-click TC & bonafide PDF generation",
        "Official school letterhead templates",
        "Automatic serial number register",
      ],
      schoolBenefit:
        "Eliminates manual certificate typing and formatting errors.",
    },
    {
      id: "id-cards-vault",
      title: "ID Card Designer & Digital Vault",
      whatItDoes:
        "Designs print-ready student and staff ID cards with QR/barcodes and archives all student documents.",
      howItWorks:
        "Pulls student photos and details directly from profiles to generate bulk print-ready ID sheets.",
      capabilities: [
        "Custom student & staff ID card templates",
        "Built-in QR / barcode generation",
        "Centralized digital student document archive",
      ],
      schoolBenefit:
        "Fast seasonal ID card printing and paperless record keeping.",
    },
  ],
};

export function getBuildingKeyPoints(stop: CampusStop): BuildingKeyPoint[] {
  return (
    DEPARTMENT_KEY_POINTS[stop.id] ?? [
      {
        id: `${stop.id}-overview`,
        title: stop.name,
        whatItDoes: stop.description,
        howItWorks: stop.problemSolved,
        capabilities: stop.modules.slice(0, 3),
        schoolBenefit: stop.howItHelps[0] ?? "Streamlines daily school workflows.",
      },
    ]
  );
}
