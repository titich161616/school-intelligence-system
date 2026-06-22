import React from "react";

/* ------------------------------------------------------------------ *
 * School Intelligence System — Role configuration
 * Four critical users: Teacher, Coordinator/Admin, Parent, Student.
 * The active role is derived from the URL (/teacher, /admin, ...).
 * ------------------------------------------------------------------ */

export type Role = "teacher" | "admin" | "parent" | "student" | "principal" | "owner";

export type NavItem = {
  name: string;
  path: string;
  icon: React.ReactNode;
};

export type NavSection = {
  title: string;
  items: NavItem[];
};

export type RoleConfig = {
  id: Role;
  label: string;
  base: string;
  personName: string;
  personMeta: string;
  avatar: string;
  nav: NavSection[];
};

/* ---- Tiny inline icon set (stroke = currentColor) ----------------- */
const I = (d: React.ReactNode) => (
  <svg
    className="size-5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {d}
  </svg>
);

const Icons = {
  home: I(<><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /><path d="M9 21v-6h6v6" /></>),
  classes: I(<><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 9h18M8 18v2M16 18v2" /></>),
  coverage: I(<><path d="M4 5a2 2 0 0 1 2-2h9l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" /><path d="M14 3v5h5M8 13h8M8 17h5" /></>),
  assessment: I(<><path d="M9 3h6a1 1 0 0 1 1 1v1h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2V4a1 1 0 0 1 1-1Z" /><path d="M9 13l2 2 4-4" /></>),
  grading: I(<><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></>),
  students: I(<><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0" /><path d="M16 6.5a3 3 0 0 1 0 5.8M21 20a6 6 0 0 0-4-5.6" /></>),
  reports: I(<><path d="M4 19V5M4 19h16" /><rect x="7" y="11" width="3" height="6" /><rect x="12" y="8" width="3" height="9" /><rect x="17" y="13" width="3" height="4" /></>),
  lesson: I(<><path d="M12 6.5C10.5 5 8 4.5 4 5v13c4-.5 6.5 0 8 1.5 1.5-1.5 4-2 8-1.5V5c-4-.5-6.5 0-8 1.5Z" /><path d="M12 6.5V20" /></>),
  command: I(<><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="5" rx="1.5" /><rect x="13" y="10" width="8" height="11" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /></>),
  quality: I(<><path d="m12 3 2.5 5.2 5.7.8-4.1 4 1 5.6-5.1-2.7L7 21.5l1-5.6-4.1-4 5.7-.8Z" /></>),
  intervention: I(<><path d="M3 12h4l2 6 4-14 2 8h6" /></>),
  analytics: I(<><path d="M4 4v16h16" /><path d="m7 14 3-3 3 3 5-6" /></>),
  brain: I(<><path d="M8 4a3 3 0 0 0-3 3 3 3 0 0 0-1 5 3 3 0 0 0 2 4 3 3 0 0 0 5 1V5a3 3 0 0 0-3-1Z" /><path d="M16 4a3 3 0 0 1 3 3 3 3 0 0 1 1 5 3 3 0 0 1-2 4 3 3 0 0 1-5 1" /></>),
  progress: I(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  alerts: I(<><path d="M12 4a5 5 0 0 0-5 5c0 5-2 6-2 6h14s-2-1-2-6a5 5 0 0 0-5-5Z" /><path d="M10 20a2 2 0 0 0 4 0" /></>),
  messages: I(<><path d="M4 5h16v11H8l-4 4Z" /><path d="M8 9h8M8 12h5" /></>),
  practice: I(<><path d="m12 3 7 4v5c0 5-3 7-7 9-4-2-7-4-7-9V7Z" /><path d="m9 12 2 2 4-4" /></>),
  twin: I(<><circle cx="12" cy="8" r="3.2" /><path d="M5.5 20a6.5 6.5 0 0 1 13 0" /><path d="M19 4.5 20.5 6 19 7.5 17.5 6Z" /></>),
  planner: I(<><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M3 9h18M8 2v4M16 2v4M8 14h3M8 17h6" /></>),
  observe: I(<><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="2.5" /></>),
  performance: I(<><path d="M4 19V5" /><path d="M4 15l4-4 3 3 6-7" /><path d="M20 7v4h-4" /></>),
  admissions: I(<><path d="M5 21V8l7-5 7 5v13" /><path d="M9 21v-6h6v6" /><path d="M9 11h.01M15 11h.01" /></>),
  career: I(<><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" /></>),
  wellbeing: I(<><path d="M12 21s-7-4.5-9.5-9A5 5 0 0 1 12 6a5 5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9Z" /></>),
  tutor: I(<><path d="M4 5h16v11H4z" /><path d="m8 20 4-4 4 4M9 9l2 2 4-4" /></>),
  assistant: I(<><path d="M4 5h16v10H9l-4 4Z" /><circle cx="9" cy="10" r="1" /><circle cx="13" cy="10" r="1" /><circle cx="17" cy="10" r="1" /></>),
  compare: I(<><path d="M5 21V8M12 21V4M19 21v-9" /><path d="M3 21h18" /></>),
  branches: I(<><rect x="3" y="11" width="18" height="10" rx="1.5" /><path d="M7 11V7h10v4M12 7V4M9 16h6" /></>),
  finance: I(<><path d="M3 3v18h18" /><path d="m7 14 3-3 3 2 4-6" /><circle cx="20" cy="7" r="1" /></>),
  operations: I(<><path d="M3 12h4l2 5 4-10 2 5h6" /><circle cx="12" cy="12" r="9" /></>),
  book: I(<><path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2Z" /><path d="M18 3v16M8 7h6M8 11h6" /></>),
  target: I(<><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /></>),
};

/* ---- Role definitions --------------------------------------------- */
export const ROLES: Record<Role, RoleConfig> = {
  teacher: {
    id: "teacher",
    label: "Teacher",
    base: "/teacher",
    personName: "Ms. Ayesha",
    personMeta: "Mathematics · Grade 6–8",
    avatar: "/images/user/user-01.jpg",
    nav: [
      {
        title: "Workspace",
        items: [
          { name: "Home", path: "/teacher", icon: Icons.home },
          { name: "Classes", path: "/teacher/classes", icon: Icons.classes },
          { name: "Coverage Update", path: "/teacher/coverage", icon: Icons.coverage },
          { name: "Assessments", path: "/teacher/assessments", icon: Icons.assessment },
          { name: "Grading", path: "/teacher/grading", icon: Icons.grading },
          { name: "Students", path: "/teacher/students", icon: Icons.students },
        ],
      },
      {
        title: "Plan & Teach",
        items: [
          { name: "AI Planner", path: "/teacher/planner", icon: Icons.planner },
          { name: "Weekly Quiz", path: "/teacher/quizzes/weekly", icon: Icons.assessment },
          { name: "Lesson Support", path: "/teacher/lesson-support", icon: Icons.lesson },
          { name: "Observations", path: "/teacher/observations", icon: Icons.observe },
        ],
      },
      {
        title: "Insights",
        items: [
          { name: "Reports", path: "/teacher/reports", icon: Icons.reports },
          { name: "My Performance", path: "/teacher/performance", icon: Icons.performance },
          { name: "Messages", path: "/teacher/messages", icon: Icons.messages },
        ],
      },
    ],
  },
  admin: {
    id: "admin",
    label: "Coordinator",
    base: "/admin",
    personName: "Mr. Idris",
    personMeta: "Academic Coordinator",
    avatar: "/images/user/user-02.jpg",
    nav: [
      {
        title: "Command",
        items: [
          { name: "Command Center", path: "/admin", icon: Icons.command },
          { name: "Daily Operations", path: "/admin/operations", icon: Icons.operations },
          { name: "Teaching Quality", path: "/admin/teaching-quality", icon: Icons.quality },
          { name: "Interventions", path: "/admin/interventions", icon: Icons.intervention },
          { name: "Analytics & Readiness", path: "/admin/analytics", icon: Icons.analytics },
        ],
      },
      {
        title: "Intelligence",
        items: [
          { name: "Curriculum & SLOs", path: "/admin/curriculum", icon: Icons.book },
          { name: "Micro-Lesson Plans", path: "/admin/lessons", icon: Icons.lesson },
          { name: "Board Readiness", path: "/admin/readiness", icon: Icons.target },
          { name: "Admissions", path: "/admin/admissions", icon: Icons.admissions },
          { name: "Career Intelligence", path: "/admin/career", icon: Icons.career },
          { name: "Students", path: "/admin/students", icon: Icons.students },
          { name: "AI School Brain", path: "/admin/ai-brain", icon: Icons.brain },
          { name: "Messages", path: "/admin/messages", icon: Icons.messages },
        ],
      },
    ],
  },
  parent: {
    id: "parent",
    label: "Parent",
    base: "/parent",
    personName: "Mr. Khan",
    personMeta: "Parent of Ayesha Khan",
    avatar: "/images/user/user-03.jpg",
    nav: [
      {
        title: "My Child",
        items: [
          { name: "Dashboard", path: "/parent", icon: Icons.home },
          { name: "Progress", path: "/parent/progress", icon: Icons.progress },
          { name: "Wellbeing", path: "/parent/wellbeing", icon: Icons.wellbeing },
          { name: "Weak Topics", path: "/parent/weak-topics", icon: Icons.coverage },
        ],
      },
      {
        title: "Support",
        items: [
          { name: "AI Assistant", path: "/parent/assistant", icon: Icons.assistant },
          { name: "Alerts", path: "/parent/alerts", icon: Icons.alerts },
          { name: "Messages", path: "/parent/messages", icon: Icons.messages },
        ],
      },
    ],
  },
  student: {
    id: "student",
    label: "Student",
    base: "/student",
    personName: "Ayesha Khan",
    personMeta: "Grade 6 · Section B",
    avatar: "/images/user/user-04.jpg",
    nav: [
      {
        title: "Learn",
        items: [
          { name: "My Learning", path: "/student", icon: Icons.home },
          { name: "Digital Twin", path: "/student/twin", icon: Icons.twin },
          { name: "Practice", path: "/student/practice", icon: Icons.practice },
          { name: "Take Quiz", path: "/student/quiz", icon: Icons.assessment },
          { name: "Micro-Lessons", path: "/student/lessons", icon: Icons.lesson },
        ],
      },
      {
        title: "Grow",
        items: [
          { name: "AI Tutor", path: "/student/tutor", icon: Icons.tutor },
          { name: "Diagnostic", path: "/student/diagnostic", icon: Icons.target },
          { name: "Mock Exam", path: "/student/exam", icon: Icons.assessment },
          { name: "My Wellbeing", path: "/student/wellbeing", icon: Icons.wellbeing },
          { name: "Career", path: "/student/career", icon: Icons.career },
          { name: "Messages", path: "/student/messages", icon: Icons.messages },
        ],
      },
    ],
  },
  principal: {
    id: "principal",
    label: "Principal",
    base: "/principal",
    personName: "Dr. Hassan",
    personMeta: "School Principal",
    avatar: "/images/user/user-05.jpg",
    nav: [
      {
        title: "Leadership",
        items: [
          { name: "Command Center", path: "/principal", icon: Icons.command },
          { name: "Daily Operations", path: "/principal/operations", icon: Icons.operations },
          { name: "Grade Comparisons", path: "/principal/comparisons", icon: Icons.compare },
        ],
      },
      {
        title: "Academic Intelligence",
        items: [
          { name: "Teaching Quality", path: "/principal/teaching-quality", icon: Icons.quality },
          { name: "Board Readiness", path: "/principal/readiness", icon: Icons.target },
          { name: "Interventions", path: "/principal/interventions", icon: Icons.intervention },
          { name: "Students", path: "/principal/students", icon: Icons.students },
          { name: "Teacher Performance", path: "/principal/teachers", icon: Icons.performance },
        ],
      },
      {
        title: "Community & Insights",
        items: [
          { name: "Parent Engagement", path: "/principal/parent-engagement", icon: Icons.messages },
          { name: "Wellbeing Trends", path: "/principal/wellbeing", icon: Icons.wellbeing },
          { name: "AI School Brain", path: "/principal/ai-brain", icon: Icons.brain },
        ],
      },
    ],
  },
  owner: {
    id: "owner",
    label: "School Owner",
    base: "/owner",
    personName: "Ms. Farah",
    personMeta: "Group Director",
    avatar: "/images/user/user-07.jpg",
    nav: [
      {
        title: "Strategy",
        items: [
          { name: "Group Dashboard", path: "/owner", icon: Icons.command },
          { name: "Branches", path: "/owner/branches", icon: Icons.branches },
          { name: "Finance & Retention", path: "/owner/finance", icon: Icons.finance },
        ],
      },
    ],
  },
};

export const ROLE_ORDER: Role[] = ["teacher", "admin", "principal", "owner", "parent", "student"];

export function getRoleFromPath(pathname: string): Role {
  if (pathname.startsWith("/admin")) return "admin";
  if (pathname.startsWith("/principal")) return "principal";
  if (pathname.startsWith("/owner")) return "owner";
  if (pathname.startsWith("/parent")) return "parent";
  if (pathname.startsWith("/student")) return "student";
  return "teacher";
}
