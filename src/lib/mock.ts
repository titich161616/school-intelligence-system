/* ============================================================ *
 *  School Intelligence System — shared mock data
 *  (static demo data driving every portal screen)
 * ============================================================ */

export type Student = {
  id: string;
  name: string;
  avatar?: string;
  grade: string;
  section: string;
  mastery: number;
  attendance: number;
  homework: number;
  risk: "low" | "watch" | "high";
  weakTopics: string[];
  trend: number[];
};

export const STUDENTS: Student[] = [
  { id: "ayesha-khan", name: "Ayesha Khan", avatar: "/images/user/user-04.jpg", grade: "6", section: "B", mastery: 78, attendance: 94, homework: 88, risk: "watch", weakTopics: ["Fractions", "Decimals", "Reading Comp."], trend: [62, 65, 68, 70, 74, 78] },
  { id: "rohan-mehta", name: "Rohan Mehta", avatar: "/images/user/user-05.jpg", grade: "6", section: "B", mastery: 91, attendance: 97, homework: 95, risk: "low", weakTopics: ["Word Problems"], trend: [80, 83, 86, 88, 90, 91] },
  { id: "fatima-noor", name: "Fatima Noor", avatar: "/images/user/user-06.jpg", grade: "6", section: "B", mastery: 54, attendance: 82, homework: 61, risk: "high", weakTopics: ["Fractions", "Decimals", "Word Problems"], trend: [58, 55, 53, 52, 53, 54] },
  { id: "yusuf-ali", name: "Yusuf Ali", avatar: "/images/user/user-07.jpg", grade: "6", section: "B", mastery: 72, attendance: 90, homework: 78, risk: "watch", weakTopics: ["Decimals"], trend: [66, 68, 69, 70, 71, 72] },
  { id: "maryam-iqbal", name: "Maryam Iqbal", avatar: "/images/user/user-08.jpg", grade: "6", section: "B", mastery: 85, attendance: 96, homework: 90, risk: "low", weakTopics: [], trend: [78, 80, 82, 83, 84, 85] },
  { id: "zara-ahmed", name: "Zara Ahmed", avatar: "/images/user/user-01.jpg", grade: "6", section: "B", mastery: 47, attendance: 76, homework: 52, risk: "high", weakTopics: ["Fractions", "Reading Comp.", "Word Problems"], trend: [55, 52, 50, 48, 47, 47] },
  { id: "bilal-rehman", name: "Bilal Rehman", avatar: "/images/user/user-02.jpg", grade: "6", section: "B", mastery: 68, attendance: 88, homework: 73, risk: "watch", weakTopics: ["Word Problems"], trend: [60, 62, 64, 66, 67, 68] },
  { id: "aisha-khan", name: "Aisha Khan", avatar: "/images/user/user-03.jpg", grade: "6", section: "B", mastery: 93, attendance: 98, homework: 96, risk: "low", weakTopics: [], trend: [85, 87, 89, 91, 92, 93] },
  { id: "hira-ahmad", name: "Hira Ahmad", avatar: "/images/user/user-06.jpg", grade: "6", section: "B", mastery: 60, attendance: 70, homework: 55, risk: "high", weakTopics: ["Decimals", "Fractions"], trend: [64, 62, 61, 60, 60, 60] },
  { id: "erik-tanner", name: "Erik Tanner", avatar: "/images/user/user-07.jpg", grade: "6", section: "B", mastery: 80, attendance: 93, homework: 84, risk: "low", weakTopics: ["Reading Comp."], trend: [70, 73, 75, 77, 79, 80] },
  // Grade 6 A
  { id: "hamza-sheikh", name: "Hamza Sheikh", avatar: "/images/user/user-01.jpg", grade: "6", section: "A", mastery: 82, attendance: 95, homework: 88, risk: "low", weakTopics: ["Word Problems"], trend: [74, 76, 78, 80, 81, 82] },
  { id: "ali-raza", name: "Ali Raza", avatar: "/images/user/user-02.jpg", grade: "6", section: "A", mastery: 74, attendance: 90, homework: 79, risk: "watch", weakTopics: ["Fractions"], trend: [68, 70, 71, 72, 73, 74] },
  { id: "sana-malik", name: "Sana Malik", avatar: "/images/user/user-03.jpg", grade: "6", section: "A", mastery: 88, attendance: 97, homework: 92, risk: "low", weakTopics: [], trend: [80, 82, 84, 86, 87, 88] },
  { id: "owais-khan", name: "Owais Khan", avatar: "/images/user/user-04.jpg", grade: "6", section: "A", mastery: 61, attendance: 83, homework: 64, risk: "high", weakTopics: ["Fractions", "Decimals"], trend: [66, 64, 63, 62, 61, 61] },
  // Grade 7 A
  { id: "zain-abbas", name: "Zain Abbas", avatar: "/images/user/user-05.jpg", grade: "7", section: "A", mastery: 79, attendance: 94, homework: 85, risk: "low", weakTopics: ["Algebra"], trend: [71, 73, 75, 77, 78, 79] },
  { id: "areeba-siddiqui", name: "Areeba Siddiqui", avatar: "/images/user/user-06.jpg", grade: "7", section: "A", mastery: 70, attendance: 89, homework: 76, risk: "watch", weakTopics: ["Geometry"], trend: [64, 66, 67, 68, 69, 70] },
  { id: "daniyal-khan", name: "Daniyal Khan", avatar: "/images/user/user-07.jpg", grade: "7", section: "A", mastery: 58, attendance: 80, homework: 60, risk: "high", weakTopics: ["Algebra", "Ratios"], trend: [63, 61, 60, 59, 58, 58] },
  // Grade 7 B
  { id: "bilal-aslam", name: "Bilal Aslam", avatar: "/images/user/user-08.jpg", grade: "7", section: "B", mastery: 52, attendance: 78, homework: 55, risk: "high", weakTopics: ["Algebra", "Reading Comp."], trend: [58, 56, 54, 53, 52, 52] },
  { id: "nimra-tariq", name: "Nimra Tariq", avatar: "/images/user/user-01.jpg", grade: "7", section: "B", mastery: 61, attendance: 85, homework: 66, risk: "watch", weakTopics: ["Geometry"], trend: [66, 64, 63, 62, 61, 61] },
  { id: "saad-iqbal", name: "Saad Iqbal", avatar: "/images/user/user-02.jpg", grade: "7", section: "B", mastery: 47, attendance: 74, homework: 50, risk: "high", weakTopics: ["Algebra", "Ratios", "Reading Comp."], trend: [54, 52, 50, 49, 47, 47] },
  { id: "hassan-javed", name: "Hassan Javed", avatar: "/images/user/user-03.jpg", grade: "7", section: "B", mastery: 64, attendance: 86, homework: 68, risk: "watch", weakTopics: ["Ratios"], trend: [60, 61, 62, 63, 64, 64] },
  // Grade 8 A
  { id: "usman-farooq", name: "Usman Farooq", avatar: "/images/user/user-04.jpg", grade: "8", section: "A", mastery: 78, attendance: 93, homework: 83, risk: "low", weakTopics: ["Trigonometry"], trend: [70, 72, 74, 76, 77, 78] },
  { id: "mahnoor-ali", name: "Mahnoor Ali", avatar: "/images/user/user-05.jpg", grade: "8", section: "A", mastery: 69, attendance: 88, homework: 74, risk: "watch", weakTopics: ["Algebra"], trend: [63, 65, 66, 67, 68, 69] },
  { id: "talha-mahmood", name: "Talha Mahmood", avatar: "/images/user/user-06.jpg", grade: "8", section: "A", mastery: 60, attendance: 81, homework: 63, risk: "high", weakTopics: ["Trigonometry", "Algebra"], trend: [65, 63, 62, 61, 60, 60] },
  // Grade 8 B
  { id: "faizan-ahmed", name: "Faizan Ahmed", avatar: "/images/user/user-07.jpg", grade: "8", section: "B", mastery: 66, attendance: 86, homework: 70, risk: "watch", weakTopics: ["Geometry"], trend: [62, 63, 64, 65, 66, 66] },
  { id: "iqra-naseem", name: "Iqra Naseem", avatar: "/images/user/user-08.jpg", grade: "8", section: "B", mastery: 58, attendance: 79, homework: 60, risk: "high", weakTopics: ["Algebra", "Geometry"], trend: [64, 62, 60, 59, 58, 58] },
  { id: "rehan-shah", name: "Rehan Shah", avatar: "/images/user/user-01.jpg", grade: "8", section: "B", mastery: 70, attendance: 89, homework: 75, risk: "watch", weakTopics: ["Trigonometry"], trend: [64, 66, 67, 68, 69, 70] },
  // Grade 9 A
  { id: "ahsan-riaz", name: "Ahsan Riaz", avatar: "/images/user/user-02.jpg", grade: "9", section: "A", mastery: 81, attendance: 95, homework: 86, risk: "low", weakTopics: ["Physics: Motion"], trend: [73, 75, 77, 79, 80, 81] },
  { id: "komal-yousaf", name: "Komal Yousaf", avatar: "/images/user/user-03.jpg", grade: "9", section: "A", mastery: 72, attendance: 90, homework: 77, risk: "watch", weakTopics: ["Chemistry: Bonding"], trend: [66, 68, 69, 70, 71, 72] },
  { id: "junaid-akhtar", name: "Junaid Akhtar", avatar: "/images/user/user-04.jpg", grade: "9", section: "A", mastery: 64, attendance: 83, homework: 67, risk: "high", weakTopics: ["Physics: Motion", "Algebra"], trend: [69, 67, 66, 65, 64, 64] },
  // Grade 10 A
  { id: "hamid-raza", name: "Hamid Raza", avatar: "/images/user/user-05.jpg", grade: "10", section: "A", mastery: 69, attendance: 88, homework: 73, risk: "watch", weakTopics: ["Calculus"], trend: [63, 65, 66, 67, 68, 69] },
  { id: "sadia-khan", name: "Sadia Khan", avatar: "/images/user/user-06.jpg", grade: "10", section: "A", mastery: 60, attendance: 80, homework: 62, risk: "high", weakTopics: ["Calculus", "Trigonometry"], trend: [66, 64, 62, 61, 60, 60] },
  { id: "waleed-anwar", name: "Waleed Anwar", avatar: "/images/user/user-07.jpg", grade: "10", section: "A", mastery: 73, attendance: 91, homework: 78, risk: "low", weakTopics: ["Statistics"], trend: [67, 69, 70, 71, 72, 73] },
];

export type ClassInfo = {
  id: string;
  subject: string;
  grade: string;
  section: string;
  room: string;
  students: number;
  chapter: string;
  coverage: number;
  avgQuiz: number;
  homework: number;
  attendance: number;
  color: "brand" | "success" | "warning" | "purple";
};

export const CLASSES: ClassInfo[] = [
  { id: "grade-6-math", subject: "Mathematics", grade: "6", section: "B", room: "204", students: 32, chapter: "Fractions & Decimals", coverage: 68, avgQuiz: 74, homework: 81, attendance: 92, color: "brand" },
  { id: "grade-7-science", subject: "Science", grade: "7", section: "A", room: "118", students: 29, chapter: "Life Processes in Plants", coverage: 74, avgQuiz: 76, homework: 79, attendance: 90, color: "success" },
  { id: "grade-8-english", subject: "English", grade: "8", section: "C", room: "103", students: 27, chapter: "The Thresher Within", coverage: 61, avgQuiz: 71, homework: 76, attendance: 88, color: "purple" },
];

export const SYLLABUS = [
  { topic: "Whole Numbers", status: "done", score: 88 },
  { topic: "Factors & Multiples", status: "done", score: 82 },
  { topic: "Fractions & Decimals", status: "progress", score: 68 },
  { topic: "Ratio & Proportion", status: "todo", score: 0 },
  { topic: "Integers", status: "todo", score: 0 },
];

export type WeakTopic = { topic: string; severity: "high" | "medium"; affected: number; avg: number };
export const WEAK_TOPICS: WeakTopic[] = [
  { topic: "Fractions", severity: "high", affected: 9, avg: 48 },
  { topic: "Decimals", severity: "medium", affected: 6, avg: 60 },
  { topic: "Word Problems", severity: "medium", affected: 5, avg: 65 },
];

export type Assessment = {
  id: string;
  title: string;
  cls: string;
  type: string;
  status: "scheduled" | "live" | "grading" | "completed";
  date: string;
  questions: number;
  marks: number;
  submissions: number;
  avg: number | null;
};

export const ASSESSMENTS: Assessment[] = [
  { id: "a2", title: "Photosynthesis — Chapter Quiz", cls: "Grade 7 Science", type: "Chapter Quiz", status: "grading", date: "May 16, 2026", questions: 8, marks: 16, submissions: 24, avg: null },
  { id: "a1", title: "Fractions & Decimals — Chapter Quiz", cls: "Grade 6 Math", type: "Chapter Quiz", status: "completed", date: "May 14, 2026", questions: 10, marks: 20, submissions: 24, avg: 74 },
  { id: "a3", title: "Ratio & Proportion — Practice Set", cls: "Grade 6 Math", type: "Practice", status: "scheduled", date: "May 20, 2026", questions: 12, marks: 24, submissions: 0, avg: null },
  { id: "a4", title: "Reading Comprehension — Unit 3", cls: "Grade 8 English", type: "Chapter Quiz", status: "live", date: "May 16, 2026", questions: 9, marks: 18, submissions: 11, avg: null },
  { id: "a5", title: "Whole Numbers — Diagnostic", cls: "Grade 6 Math", type: "Diagnostic", status: "completed", date: "May 6, 2026", questions: 15, marks: 30, submissions: 31, avg: 71 },
];

export type GradeRow = {
  student: string;
  avatar?: string;
  score: number;
  confidence: "high" | "medium" | "low";
  flagged: number;
  status: "ready" | "review" | "approved";
  question: string;
  response: string;
  suggestion: number;
  reason: string;
};

export const GRADE_ROWS: GradeRow[] = [
  {
    student: "Ahmad Khan", avatar: "/images/user/user-02.jpg", score: 88, confidence: "high", flagged: 0, status: "ready",
    question: "Q4 · Explain photosynthesis",
    response: "Photosynthesis is how green plants make their own food using sunlight, carbon dioxide and water. Chlorophyll in the leaves captures light energy, which converts CO₂ and water into glucose, releasing oxygen as a by-product.",
    suggestion: 88, reason: "Complete answer — chlorophyll, reactants and products all correct.",
  },
  {
    student: "Amelia Khan", avatar: "/images/user/user-03.jpg", score: 72, confidence: "medium", flagged: 2, status: "review",
    question: "Q4 · Explain photosynthesis",
    response: "Plants use sunlight and water to make food in their leaves. They take in carbon dioxide and give out oxygen.",
    suggestion: 72, reason: "Correct overall but missing chlorophyll and the role of glucose.",
  },
  {
    student: "Fatima Noor", avatar: "/images/user/user-06.jpg", score: 65, confidence: "low", flagged: 3, status: "review",
    question: "Q4 · Explain photosynthesis",
    response: "Plants need sunlight to make food in a process called photosynthesis. They take in carbon dioxide through tiny pores on the leaves and water from the roots. The sunlight gives energy to turn these into food. Oxygen is released.",
    suggestion: 65, reason: "Partial understanding — vague on 'food' (glucose) and omits chlorophyll.",
  },
  {
    student: "Zara Ahmed", avatar: "/images/user/user-01.jpg", score: 91, confidence: "high", flagged: 1, status: "approved",
    question: "Q4 · Explain photosynthesis",
    response: "Photosynthesis occurs in the chloroplasts. Light energy splits water and, with CO₂, forms glucose and oxygen. The glucose stores chemical energy for the plant.",
    suggestion: 91, reason: "Strong answer; minor flag on spelling of 'chloroplasts'.",
  },
  {
    student: "Yusuf Ali", avatar: "/images/user/user-07.jpg", score: 78, confidence: "high", flagged: 0, status: "ready",
    question: "Q4 · Explain photosynthesis",
    response: "Green plants use chlorophyll to absorb sunlight and turn carbon dioxide and water into glucose, releasing oxygen.",
    suggestion: 78, reason: "Accurate and concise; auto-scored with high confidence.",
  },
  {
    student: "Maryam Iqbal", avatar: "/images/user/user-08.jpg", score: 58, confidence: "low", flagged: 4, status: "review",
    question: "Q4 · Explain photosynthesis",
    response: "Plants eat sunlight to grow. They drink water and that makes them green.",
    suggestion: 52, reason: "Major gaps — no mention of CO₂, glucose, oxygen or chlorophyll.",
  },
  {
    student: "Aisha Khan", avatar: "/images/user/user-03.jpg", score: 93, confidence: "high", flagged: 0, status: "approved",
    question: "Q4 · Explain photosynthesis",
    response: "In photosynthesis, chlorophyll captures light to convert carbon dioxide and water into glucose and oxygen inside the chloroplasts of leaf cells.",
    suggestion: 93, reason: "Comprehensive and precise; auto-scored with high confidence.",
  },
];

export const MASTERY_TOPICS = ["Fractions", "Decimals", "Whole No.", "Factors", "Geometry", "Word Prob."];

export const HEATMAP_ROWS = [
  { label: "Fractions", cells: [{ v: 48 }, { v: 55 }, { v: 60 }, { v: 42 }, { v: 70 }, { v: 38 }] },
  { label: "Decimals", cells: [{ v: 60 }, { v: 66 }, { v: 72 }, { v: 58 }, { v: 80 }, { v: 50 }] },
  { label: "Geometry", cells: [{ v: 82 }, { v: 78 }, { v: 85 }, { v: 74 }, { v: 90 }, { v: 68 }] },
  { label: "Word Prob.", cells: [{ v: 65 }, { v: 62 }, { v: 70 }, { v: 55 }, { v: 75 }, { v: 48 }] },
];

export const PENDING_TASKS = [
  { title: "Update coverage for Grade 6 Math", tag: "Curriculum", tone: "brand", due: "Due today" },
  { title: "Review 4 flagged quiz results", tag: "Assessment", tone: "warning", due: "Due tomorrow" },
  { title: "Prepare PTM brief for Section B", tag: "Communication", tone: "purple", due: "Due in 2 days" },
  { title: "Create revision worksheet — Fractions", tag: "Instruction", tone: "success", due: "Due in 3 days" },
] as const;

export type Intervention = { student: string; risk: string; reason: string; action: string; owner: string; status: string };
export const INTERVENTIONS: Intervention[] = [
  { student: "Fatima Noor", risk: "high", reason: "Fractions < 50%, attendance dropping", action: "Assign micro-lessons + parent call", owner: "Ms. Ayesha", status: "Open" },
  { student: "Zara Ahmed", risk: "high", reason: "3 weak topics, homework 52%", action: "Small-group remediation", owner: "Ms. Ayesha", status: "In progress" },
  { student: "Hira Ahmad", risk: "high", reason: "Attendance 70%, decimals slipping", action: "Counselor + revised study plan", owner: "Mr. Idris", status: "Open" },
  { student: "Yusuf Ali", risk: "watch", reason: "Decimals plateauing", action: "Targeted practice set", owner: "Ms. Ayesha", status: "In progress" },
  { student: "Bilal Rehman", risk: "watch", reason: "Word problems below target", action: "Worked-examples pathway", owner: "Ms. Ayesha", status: "Open" },
];

export const GRADE_PERF = [
  { grade: "Grade 6", coverage: 72, mastery: 74, readiness: 68 },
  { grade: "Grade 7", coverage: 78, mastery: 76, readiness: 73 },
  { grade: "Grade 8", coverage: 64, mastery: 71, readiness: 66 },
  { grade: "Grade 9", coverage: 81, mastery: 79, readiness: 77 },
  { grade: "Grade 10", coverage: 75, mastery: 73, readiness: 70 },
];

/* ===== Deck-completeness modules ===== */

/* ---- Curriculum, Books & SLOs (Foundation) ---- */
export const CURRICULUM = [
  { subject: "Mathematics", grade: "6", book: "Oxford New Syllabus Maths 6", units: 10, approved: true },
  { subject: "Science", grade: "7", book: "Cambridge Lower Secondary Science 7", units: 9, approved: true },
  { subject: "English", grade: "8", book: "Oxford English Course Book 8", units: 8, approved: false },
];
export const SLO_GOALS = [
  { code: "M6.1", text: "Compare and order fractions and decimals", subject: "Math", grade: "6", mastery: 68 },
  { code: "M6.2", text: "Add and subtract fractions with unlike denominators", subject: "Math", grade: "6", mastery: 54 },
  { code: "M6.3", text: "Solve ratio and proportion problems", subject: "Math", grade: "6", mastery: 0 },
  { code: "S7.1", text: "Explain the process of photosynthesis", subject: "Science", grade: "7", mastery: 76 },
  { code: "E8.1", text: "Identify main idea and supporting detail", subject: "English", grade: "8", mastery: 69 },
];
export const CONTENT_BANK = [
  { title: "Fractions — Lesson Guide", type: "Lesson Guide", subject: "Math 6", status: "approved", owner: "Ms. Ayesha" },
  { title: "Fractions — Practice Worksheet", type: "Worksheet", subject: "Math 6", status: "approved", owner: "Ms. Ayesha" },
  { title: "Chapter Quiz Rubric — Fractions", type: "Rubric", subject: "Math 6", status: "pending", owner: "Ms. Ayesha" },
  { title: "Photosynthesis — Revision Sheet", type: "Revision Sheet", subject: "Science 7", status: "approved", owner: "Mr. Idris" },
  { title: "Reading Comprehension Rubric — Unit 3", type: "Rubric", subject: "English 8", status: "pending", owner: "Ms. Lena" },
  { title: "Ratio & Proportion — Question Bank", type: "Question Bank", subject: "Math 6", status: "draft", owner: "Ms. Priya" },
];

/* ---- Board Readiness Engine ---- */
export const GRADE_DISTRIBUTION = [
  { band: "A* / A", pct: 28 },
  { band: "B", pct: 34 },
  { band: "C", pct: 22 },
  { band: "D", pct: 11 },
  { band: "E / U", pct: 5 },
];
export const MOCK_EXAMS = [
  { name: "Mock 1", date: "Mar 2026", avg: 66, readiness: 64 },
  { name: "Mock 2", date: "Apr 2026", avg: 70, readiness: 69 },
  { name: "Mock 3", date: "May 2026", avg: 73, readiness: 73 },
];
export const WEAK_SLO_CLUSTERS = [
  { cluster: "Fractions & ratios", slos: 4, students: 38, avg: 51 },
  { cluster: "Algebraic manipulation", slos: 3, students: 29, avg: 58 },
  { cluster: "Data interpretation", slos: 2, students: 22, avg: 62 },
  { cluster: "Reading inference", slos: 3, students: 41, avg: 60 },
];

/* ---- Weekly quiz workflow ---- */
export const WEEKLY_QUIZ = {
  basedOn: "This week's coverage — Fractions & Decimals (Grade 6 Math)",
  questions: 6,
  marks: 12,
  difficulty: "Balanced",
  topics: ["Comparing fractions", "Equivalent fractions", "Fraction ↔ decimal"],
};

/* ---- Baseline diagnostic / tutoring track ---- */
export const DIAGNOSTIC = {
  level: "Developing",
  score: 58,
  strengths: ["Whole numbers", "Basic geometry"],
  gaps: ["Fractions", "Decimals", "Word problems"],
  track: "Foundations → Fractions pathway",
  steps: [
    { name: "Baseline diagnostic", status: "done" },
    { name: "Level placement: Developing", status: "done" },
    { name: "Assign Fractions micro-lessons", status: "active" },
    { name: "Re-assess in 2 weeks", status: "todo" },
  ],
};

/* ---- Intervention case detail ---- */
export const INTERVENTION_CASE = {
  evidence: [
    { label: "Fractions quiz", value: "48%", note: "Below 50% threshold" },
    { label: "Attendance", value: "82%", note: "Down 6% this month" },
    { label: "Homework", value: "61%", note: "3 missed submissions" },
  ],
  tasks: [
    { task: "Assign Fractions micro-lesson pathway", owner: "Ms. Ayesha", status: "Done" },
    { task: "Small-group remediation (Tue/Thu)", owner: "Ms. Ayesha", status: "In progress" },
    { task: "Parent call — home support plan", owner: "Mr. Idris", status: "Open" },
  ],
  progress: [52, 53, 51, 54, 57, 60],
  impact: { before: 48, after: 60, attendance: "+8%" },
};

/* ===== Principal Command Center (slide 37) — coordinated school-wide ===== */
export const SCHOOL_KPIS = [
  { label: "Overall School Performance", value: "78%", delta: "6%", up: true, tone: "brand", spark: [70, 72, 71, 74, 75, 76, 78] },
  { label: "Board Exam Readiness", value: "81%", delta: "4%", up: true, tone: "success", spark: [74, 75, 77, 78, 79, 80, 81] },
  { label: "Students At Risk", value: "124", delta: "12", up: false, tone: "error", spark: [142, 138, 136, 132, 130, 127, 124] },
  { label: "Teaching Quality Index", value: "84%", delta: "5%", up: true, tone: "purple", spark: [76, 78, 79, 80, 82, 83, 84] },
  { label: "Parent Engagement", value: "72%", delta: "3%", up: true, tone: "info", spark: [66, 67, 68, 69, 70, 71, 72] },
  { label: "Intervention Success Rate", value: "69%", delta: "7%", up: true, tone: "warning", spark: [58, 60, 62, 64, 66, 68, 69] },
];

export const GRADE_SNAPSHOT = [
  { gs: "Grade 6 A", teacher: "Ms. Ayesha", avg: 76, readiness: "On Track", atRisk: 16, quality: "Good", trend: [70, 72, 74, 76], up: true },
  { gs: "Grade 6 B", teacher: "Ms. Priya", avg: 68, readiness: "Needs Focus", atRisk: 24, quality: "Fair", trend: [72, 70, 69, 68], up: false },
  { gs: "Grade 7 A", teacher: "Mr. Idris", avg: 72, readiness: "On Track", atRisk: 18, quality: "Good", trend: [68, 70, 71, 72], up: true },
  { gs: "Grade 7 B", teacher: "Ms. Lena", avg: 58, readiness: "Needs Focus", atRisk: 27, quality: "Fair", trend: [64, 62, 60, 58], up: false },
  { gs: "Grade 8 A", teacher: "Ms. Ayesha", avg: 71, readiness: "On Track", atRisk: 15, quality: "Good", trend: [66, 68, 70, 71], up: true },
  { gs: "Grade 8 B", teacher: "Ms. Priya", avg: 63, readiness: "Needs Focus", atRisk: 22, quality: "Fair", trend: [68, 66, 64, 63], up: false },
  { gs: "Grade 9 A", teacher: "Mr. Omar", avg: 75, readiness: "On Track", atRisk: 13, quality: "Good", trend: [70, 72, 74, 75], up: true },
  { gs: "Grade 10 A", teacher: "Ms. Lena", avg: 66, readiness: "Needs Focus", atRisk: 21, quality: "Fair", trend: [72, 70, 68, 66], up: false },
];

export const BOARD_MISSION = [
  { subject: "Mathematics", icon: "🧮", readiness: 78, mock: "3 / 4", weakAlert: 5, action: "Needs Focus" },
  { subject: "Science", icon: "🔬", readiness: 82, mock: "3 / 4", weakAlert: 4, action: "On Track" },
  { subject: "English", icon: "📖", readiness: 85, mock: "4 / 4", weakAlert: 2, action: "On Track" },
  { subject: "Urdu / Islamiat", icon: "📗", readiness: 74, mock: "3 / 4", weakAlert: 6, action: "Needs Focus" },
];
export const NEXT_MOCK = "May 24 – May 30, 2025";

export const BOTTLENECKS = [
  { label: "Missing Coverage Updates", sub: "Coverage gaps in lessons for Week 19", count: 11, icon: "📅" },
  { label: "Pending Grading", sub: "Assessments pending grading", count: 23, icon: "📝" },
  { label: "Weak Cohorts", sub: "Sections below target performance", count: 7, icon: "📉" },
  { label: "Parent Non-Response", sub: "Summaries sent, no response", count: 31, icon: "📨" },
  { label: "Intervention Cases Overdue", sub: "Cases past due for follow-up", count: 14, icon: "⏰" },
];

export const PIPELINE = [
  { student: "Fatima Noor", gs: "Grade 6 B", risk: "high", concern: "Concept gaps in Math", last: "May 18 (68%)", action: "1:1 Math Support" },
  { student: "Zara Ahmed", gs: "Grade 6 B", risk: "high", concern: "Reading Comprehension", last: "May 12 (54%)", action: "Reading Lab" },
  { student: "Hira Ahmad", gs: "Grade 7 A", risk: "high", concern: "Algebra Foundations", last: "May 14 (52%)", action: "Math Intervention" },
  { student: "Yusuf Ali", gs: "Grade 8 B", risk: "watch", concern: "Weak in Science", last: "May 17 (65%)", action: "Small Group Session" },
  { student: "Bilal Rehman", gs: "Grade 10 A", risk: "watch", concern: "Word Problems", last: "May 13 (60%)", action: "Practice Clinic" },
];
export const PIPELINE_TABS = [
  { label: "High Risk", count: 18 },
  { label: "Medium Risk", count: 24 },
  { label: "Active Plans", count: 54 },
  { label: "Escalated", count: 6 },
];

export const PARENT_ENGAGEMENT = {
  sent: 312, sentDelta: "18", open: 72, openDelta: "4%", response: 38, responseDelta: "6%", nonResponsive: 31, nonDelta: "5",
  actions: [
    { text: "Send follow-up reminders to 31 families", btn: "Send Now", toast: "Reminders sent to 31 families" },
    { text: "Schedule parent connect for Grade 7 B", btn: "Schedule", toast: "Parent connect scheduled" },
  ],
};

/* Parent Engagement — full page detail */
export const PE_OPEN_TREND = [58, 61, 63, 66, 68, 70, 72];
export const PE_BY_GRADE = [
  { grade: "Grade 6 A", sent: 38, open: 84, response: 47, nonResp: 3, tone: "success" },
  { grade: "Grade 6 B", sent: 41, open: 79, response: 41, nonResp: 5, tone: "success" },
  { grade: "Grade 7 A", sent: 36, open: 70, response: 33, nonResp: 6, tone: "warning" },
  { grade: "Grade 7 B", sent: 34, open: 58, response: 26, nonResp: 9, tone: "error" },
  { grade: "Grade 8 A", sent: 40, open: 76, response: 38, nonResp: 4, tone: "success" },
  { grade: "Grade 8 B", sent: 33, open: 64, response: 29, nonResp: 4, tone: "warning" },
];
export const PE_NON_RESPONSIVE = [
  { parent: "Mr. Rehman", child: "Bilal Rehman", grade: "Grade 7 B", last: "21 days ago", attempts: 3 },
  { parent: "Mrs. Ali", child: "Yusuf Ali", grade: "Grade 7 A", last: "16 days ago", attempts: 2 },
  { parent: "Mr. Ahmad", child: "Hira Ahmad", grade: "Grade 7 B", last: "14 days ago", attempts: 2 },
  { parent: "Mrs. Noor", child: "Fatima Noor", grade: "Grade 8 B", last: "12 days ago", attempts: 1 },
];

/* ===== Teaching Quality Analytics (slide 38) ===== */
export const TQ_KPIS = [
  { label: "Average Syllabus Coverage", value: "78%", delta: "6%", up: true, tone: "brand" },
  { label: "On-Track Sections", value: "6 / 9", delta: "1", up: true, tone: "success" },
  { label: "Teachers Needing Support", value: "3", delta: "1", up: false, tone: "warning" },
  { label: "Average Board Readiness", value: "81%", delta: "4%", up: true, tone: "purple" },
  { label: "Homework Checking Timeliness", value: "84%", delta: "7%", up: true, tone: "info" },
  { label: "Classes Behind Plan", value: "4", delta: "1", up: true, tone: "error" },
];
export const TEACHER_QUALITY = [
  { id: "ms-ayesha", name: "Ms. Ayesha", subject: "Mathematics", sections: 3, coverage: 88, mastery: 78, timeliness: 90, status: "Strong", trend: [72, 75, 76, 78], up: true },
  { id: "mr-idris", name: "Mr. Idris", subject: "Science", sections: 2, coverage: 74, mastery: 72, timeliness: 83, status: "Stable", trend: [70, 71, 72, 72], up: true },
  { id: "ms-lena", name: "Ms. Lena", subject: "English", sections: 3, coverage: 61, mastery: 64, timeliness: 56, status: "Support Needed", trend: [68, 66, 64, 61], up: false },
  { id: "mr-omar", name: "Mr. Omar", subject: "Social Studies", sections: 2, coverage: 92, mastery: 84, timeliness: 92, status: "Strong", trend: [86, 88, 90, 92], up: true },
  { id: "ms-priya", name: "Ms. Priya", subject: "Mathematics", sections: 2, coverage: 79, mastery: 74, timeliness: 81, status: "Stable", trend: [74, 76, 78, 79], up: true },
];
export const COVERAGE_OUTCOME = [
  { name: "Strong", color: "#12b76a", data: TEACHER_QUALITY.filter((t) => t.status === "Strong").map((t) => ({ x: t.coverage, y: t.mastery, label: t.name })) },
  { name: "Stable", color: "#465fff", data: TEACHER_QUALITY.filter((t) => t.status === "Stable").map((t) => ({ x: t.coverage, y: t.mastery, label: t.name })) },
  { name: "Support Needed", color: "#f04438", data: TEACHER_QUALITY.filter((t) => t.status === "Support Needed").map((t) => ({ x: t.coverage, y: t.mastery, label: t.name })) },
];
export const KEY_RISKS = [
  { text: "Grade 7 B English behind plan by 3 weeks", sub: "Syllabus coverage at 52% vs plan 75%", level: "High" },
  { text: "Grade 10 A board readiness low", sub: "Board readiness at 48% (target 75%+)", level: "High" },
  { text: "Homework checking delayed in English", sub: "Timeliness at 56%, impacting retention", level: "Medium" },
  { text: "Grade 8 B has weak SLO completion", sub: "SLO completion at 41% (target 70%+)", level: "Medium" },
  { text: "Math classes show strong improvement", sub: "Syllabus & outcomes improving consistently", level: "Positive" },
];
export const SLO_MATRIX = {
  subjects: ["Maths", "Science", "English", "Social", "Urdu"],
  rows: [
    { section: "10 A", v: [88, 72, 81, 76, 90], avg: 81 },
    { section: "10 B", v: [52, 49, 68, 62, 75], avg: 61 },
    { section: "9 A", v: [81, 65, 79, 72, 87], avg: 77 },
    { section: "9 B", v: [71, 61, 73, 67, 80], avg: 70 },
    { section: "8 A", v: [82, 70, 74, 77, 88], avg: 78 },
    { section: "8 B", v: [54, 46, 60, 41, 71], avg: 54 },
  ],
};
export const TQ_COMPONENTS = [
  { label: "Syllabus Pace", sub: "Actual vs planned syllabus coverage", value: 78, delta: "6%" },
  { label: "SLO Completion", sub: "Completion of learning outcomes", value: 72, delta: "5%" },
  { label: "Student Outcome Growth", sub: "Improvement in mastery over time", value: 71, delta: "4%" },
  { label: "Assessment Quality", sub: "Quality & alignment of assessments", value: 68, delta: "3%" },
  { label: "Homework Follow-up", sub: "Timeliness of checking & feedback", value: 84, delta: "7%" },
  { label: "Attendance & Consistency", sub: "Class attendance & instructional time", value: 79, delta: "5%" },
];
export const TQ_OVERALL = 78;
export const COORD_ACTIONS = [
  { text: "Schedule academic support meeting with Ms. Lena (English)", level: "High" },
  { text: "Assign remedial revision block for Grade 10 A", level: "High" },
  { text: "Review syllabus pacing for Grade 7 B", level: "Medium" },
  { text: "Observe English class next week", level: "Medium" },
  { text: "Share best practice from Mr. Omar with other departments", level: "Low" },
];
export const TQ_OBSERVATIONS = [
  { text: "Observed strong questioning in Math 6 A", who: "Ms. Ayesha", when: "May 12, 9:15 AM" },
  { text: "SLO discussions effective in Science 7 A", who: "Mr. Idris", when: "May 12, 8:35 AM" },
  { text: "Homework feedback delayed in English 8 C", who: "Ms. Lena", when: "May 11, 3:20 PM" },
  { text: "Lab engagement low in Science 7 B", who: "Mr. Idris", when: "May 11, 11:45 AM" },
];

/* ---- Canonical teachers (for Teacher 360 profiles) ---- */
export type TeacherProfile = {
  id: string; name: string; subject: string;
  quality: number; growth: number; coverage: number; turnaround: string;
  classes: string[];
};
export const teacherSlug = (name: string) => name.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");
export const TEACHERS: TeacherProfile[] = [
  { id: "ms-ayesha", name: "Ms. Ayesha", subject: "Mathematics", quality: 84, growth: 82, coverage: 88, turnaround: "1.2 days", classes: ["Grade 6 Math", "Grade 7 Math", "Grade 8 Math"] },
  { id: "ms-lena", name: "Ms. Lena", subject: "English", quality: 64, growth: 63, coverage: 61, turnaround: "3.4 days", classes: ["Grade 8 English", "Grade 9 English"] },
  { id: "mr-omar", name: "Mr. Omar", subject: "Social Studies", quality: 89, growth: 86, coverage: 92, turnaround: "0.9 days", classes: ["Grade 9 Social Studies", "Grade 10 Social Studies"] },
  { id: "ms-priya", name: "Ms. Priya", subject: "Mathematics", quality: 78, growth: 76, coverage: 79, turnaround: "1.8 days", classes: ["Grade 6 Math (B)", "Grade 7 Math (B)"] },
  { id: "mr-idris", name: "Mr. Idris", subject: "Science", quality: 75, growth: 74, coverage: 74, turnaround: "2.1 days", classes: ["Grade 7 Science", "Grade 8 Science"] },
];

/* ---- Daily Operations — teacher activity visibility for leadership ---- */
export type ActivityType = "coverage" | "assessment" | "grading" | "attendance" | "observation" | "lesson" | "intervention";
export type ActivityEvent = { id: string; teacher: string; type: ActivityType; action: string; time: string };

export const ACTIVITY_ICON: Record<ActivityType, string> = {
  coverage: "📘", assessment: "📝", grading: "✅", attendance: "🟢", observation: "👁", lesson: "📚", intervention: "🎯",
};

export const ACTIVITY_SEED: ActivityEvent[] = [
  { id: "ev1", teacher: "Mr. Omar", type: "attendance", action: "Took attendance for Grade 9 Social Studies", time: "9:25 AM" },
  { id: "ev2", teacher: "Mr. Idris", type: "grading", action: "Approved 18 results — Grade 7 Science", time: "9:20 AM" },
  { id: "ev3", teacher: "Ms. Ayesha", type: "coverage", action: "Updated coverage — Grade 6 Math (Fractions & Decimals)", time: "8:40 AM" },
  { id: "ev4", teacher: "Ms. Priya", type: "assessment", action: "Created a quiz — Grade 6 Math", time: "8:30 AM" },
  { id: "ev5", teacher: "Ms. Ayesha", type: "grading", action: "Graded 24 submissions — Chapter Quiz", time: "8:15 AM" },
  { id: "ev6", teacher: "Mr. Omar", type: "lesson", action: "Submitted weekly lesson plan", time: "8:05 AM" },
  { id: "ev7", teacher: "Ms. Ayesha", type: "observation", action: "Logged observation — Fatima Noor", time: "Yesterday 3:10 PM" },
];

export type TeacherDaily = {
  name: string; subject: string; coverage: boolean; attendance: boolean;
  gradingPending: number; lessonPlan: boolean; lastActive: string; flag?: string;
};
export const TEACHER_DAILY: TeacherDaily[] = [
  { name: "Ms. Ayesha", subject: "Mathematics", coverage: true, attendance: true, gradingPending: 2, lessonPlan: true, lastActive: "Today, 8:40 AM" },
  { name: "Ms. Lena", subject: "English", coverage: false, attendance: true, gradingPending: 6, lessonPlan: false, lastActive: "Yesterday", flag: "No coverage logged · grading 3 days overdue" },
  { name: "Mr. Omar", subject: "Social Studies", coverage: true, attendance: true, gradingPending: 0, lessonPlan: true, lastActive: "Today, 9:25 AM" },
  { name: "Ms. Priya", subject: "Mathematics", coverage: true, attendance: false, gradingPending: 1, lessonPlan: true, lastActive: "Today, 8:55 AM", flag: "Attendance not taken yet" },
  { name: "Mr. Idris", subject: "Science", coverage: true, attendance: true, gradingPending: 0, lessonPlan: true, lastActive: "Today, 9:20 AM" },
];

/* ---- Messaging (coherent across roles) --------------------------- */
export type ChatMsg = { from: "me" | "them"; text: string; time: string };
export type Conversation = {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  online?: boolean;
  unread?: number;
  preview: string;
  messages: ChatMsg[];
};

const T = (from: ChatMsg["from"], text: string, time: string): ChatMsg => ({ from, text, time });

// Teacher's inbox — parents + the coordinator
const TEACHER_CONVOS: Conversation[] = [
  {
    id: "khan", name: "Mr. Khan", role: "Parent of Ayesha Khan", avatar: "/images/user/user-03.jpg", online: true, unread: 2,
    preview: "Will do. Thanks Ms. Ayesha 🙏",
    messages: [
      T("me", "Hello! Quick update — Ayesha did really well in today's group activity on fractions.", "9:15 AM"),
      T("them", "That's wonderful to hear, thank you! We've been practising at home.", "9:22 AM"),
      T("me", "It shows! I'd suggest 15 minutes of decimal practice this week. I've shared a worksheet in Home Support.", "9:25 AM"),
      T("them", "Will do. Thanks Ms. Ayesha 🙏", "9:30 AM"),
    ],
  },
  {
    id: "idris", name: "Mr. Idris", role: "Academic Coordinator", avatar: "/images/user/user-02.jpg", unread: 1,
    preview: "Please submit the Grade 6 coverage update by Friday.",
    messages: [
      T("them", "Hi Ayesha — Grade 6 Math coverage looks slightly behind this week. Everything okay?", "Mon 8:40 AM"),
      T("me", "Yes, we spent extra time on fractions as several students were struggling. Catching up this week.", "Mon 9:02 AM"),
      T("them", "Good call. Please submit the Grade 6 coverage update by Friday.", "Mon 9:05 AM"),
    ],
  },
  {
    id: "noor", name: "Mrs. Noor", role: "Parent of Fatima Noor", avatar: "/images/user/user-06.jpg",
    preview: "Thank you for flagging this early.",
    messages: [
      T("me", "I wanted to reach out — Fatima is finding fractions challenging. I've started a support pathway for her.", "Yesterday"),
      T("them", "Thank you for flagging this early. What can we do at home?", "Yesterday"),
    ],
  },
];

// Coordinator/Admin inbox — teachers + escalations
const ADMIN_CONVOS: Conversation[] = [
  {
    id: "ayesha", name: "Ms. Ayesha", role: "Mathematics Teacher", avatar: "/images/user/user-01.jpg", online: true, unread: 1,
    preview: "Catching up on Grade 6 coverage this week.",
    messages: [
      T("me", "Hi Ayesha — Grade 6 Math coverage looks slightly behind this week. Everything okay?", "Mon 8:40 AM"),
      T("them", "Yes, we spent extra time on fractions. Catching up on Grade 6 coverage this week.", "Mon 9:02 AM"),
    ],
  },
  {
    id: "lena", name: "Ms. Lena", role: "English Teacher", avatar: "/images/user/user-08.jpg", unread: 2,
    preview: "Could we discuss the Grade 8 pacing plan?",
    messages: [
      T("them", "Could we discuss the Grade 8 pacing plan? I'd like some support on coverage.", "Tue 11:10 AM"),
      T("them", "I'm free after 2pm today.", "Tue 11:11 AM"),
    ],
  },
  {
    id: "omar", name: "Mr. Omar", role: "Social Studies Teacher", avatar: "/images/user/user-07.jpg",
    preview: "Readiness numbers look strong this term 👍",
    messages: [T("them", "Readiness numbers look strong this term 👍", "Mon")],
  },
];

// Parent inbox — child's teachers
const PARENT_CONVOS: Conversation[] = [
  {
    id: "ayesha", name: "Ms. Ayesha", role: "Mathematics Teacher", avatar: "/images/user/user-01.jpg", online: true, unread: 1,
    preview: "I've shared a worksheet in Home Support.",
    messages: [
      T("them", "Hello! Quick update — Ayesha did really well in today's group activity on fractions.", "9:15 AM"),
      T("me", "That's wonderful to hear, thank you! We've been practising at home.", "9:22 AM"),
      T("them", "It shows! I'd suggest 15 minutes of decimal practice this week. I've shared a worksheet in Home Support.", "9:25 AM"),
      T("me", "Will do. Thanks Ms. Ayesha 🙏", "9:30 AM"),
    ],
  },
  {
    id: "lena", name: "Ms. Lena", role: "English Teacher", avatar: "/images/user/user-08.jpg",
    preview: "Reading comprehension is improving steadily.",
    messages: [T("them", "Reading comprehension is improving steadily. Keep encouraging daily reading at home.", "Yesterday")],
  },
];

// Student inbox — teachers
const STUDENT_CONVOS: Conversation[] = [
  {
    id: "ayesha", name: "Ms. Ayesha", role: "Mathematics Teacher", avatar: "/images/user/user-01.jpg", online: true, unread: 1,
    preview: "Great work on today's practice set!",
    messages: [
      T("them", "Great work on today's practice set! Try the decimals micro-lesson next.", "10:05 AM"),
      T("me", "Thank you! I'll start it tonight.", "10:12 AM"),
    ],
  },
];

export const CONVERSATIONS: Record<string, Conversation[]> = {
  teacher: TEACHER_CONVOS,
  admin: ADMIN_CONVOS,
  parent: PARENT_CONVOS,
  student: STUDENT_CONVOS,
};

export const AI_SUGGESTED_QUESTIONS = [
  "Which classes are at risk of falling behind syllabus?",
  "Which students need intervention this week?",
  "What is driving the drop in Grade 8 readiness?",
  "Which teachers need coverage support?",
];

/* ===== School Intelligence OS — expanded modules ===== */

/* ---- Academic Wellbeing Intelligence ---- */
export const WELLBEING = {
  confidence: 87,
  motivation: 72,
  engagement: 91,
  academicStress: 28, // lower is better
  risk: "Low" as "Low" | "Medium" | "High",
  trend: {
    confidence: [80, 82, 79, 84, 86, 87],
    motivation: [78, 76, 74, 73, 72, 72],
    engagement: [85, 87, 88, 90, 90, 91],
    academicStress: [34, 33, 35, 31, 29, 28],
  },
};
export const WELLBEING_SIGNALS = [
  { label: "Burnout", status: "clear", note: "No sustained overload detected" },
  { label: "Disengagement", status: "watch", note: "Motivation trending down 6%" },
  { label: "Performance Decline", status: "clear", note: "Mastery stable/improving" },
  { label: "Attendance Concerns", status: "clear", note: "Attendance 94%" },
] as const;

export const OBSERVATION_FLAGS = [
  { label: "Confidence Issues", desc: "Hesitant to attempt problems independently" },
  { label: "Learning Challenges", desc: "Struggling to keep pace on new concepts" },
  { label: "Attention Concerns", desc: "Frequently distracted during class" },
  { label: "Social Adjustment", desc: "Difficulty working in groups" },
];

export const WELLBEING_BY_GRADE = [
  { grade: "Grade 6", confidence: 82, motivation: 78, engagement: 85, atRisk: 8 },
  { grade: "Grade 7", confidence: 79, motivation: 74, engagement: 83, atRisk: 11 },
  { grade: "Grade 8", confidence: 71, motivation: 68, engagement: 76, atRisk: 17 },
  { grade: "Grade 9", confidence: 80, motivation: 77, engagement: 82, atRisk: 9 },
  { grade: "Grade 10", confidence: 76, motivation: 73, engagement: 79, atRisk: 12 },
];

/* ---- Admission Intelligence ---- */
export type Applicant = {
  id: string; name: string; grade: string; test: number; interview: string;
  suitability: number; readiness: number; risk: "low" | "medium" | "high";
  stage: "Application" | "Admission Test" | "Interview" | "Eligibility" | "Enrolled";
};
export const APPLICANTS: Applicant[] = [
  { id: "ap1", name: "Sara Malik", grade: "6", test: 88, interview: "Strong", suitability: 91, readiness: 86, risk: "low", stage: "Eligibility" },
  { id: "ap2", name: "Daniyal Raza", grade: "6", test: 72, interview: "Average", suitability: 74, readiness: 70, risk: "medium", stage: "Interview" },
  { id: "ap3", name: "Hina Sheikh", grade: "7", test: 64, interview: "Pending", suitability: 61, readiness: 58, risk: "high", stage: "Admission Test" },
  { id: "ap4", name: "Omar Farooq", grade: "6", test: 95, interview: "Strong", suitability: 96, readiness: 92, risk: "low", stage: "Enrolled" },
  { id: "ap5", name: "Aliya Tariq", grade: "8", test: 79, interview: "Good", suitability: 80, readiness: 76, risk: "low", stage: "Eligibility" },
  { id: "ap6", name: "Bilal Aslam", grade: "7", test: 58, interview: "Pending", suitability: 55, readiness: 52, risk: "high", stage: "Application" },
];
export const ADMISSION_PIPELINE = [
  { stage: "Applications", count: 248 },
  { stage: "Admission Test", count: 186 },
  { stage: "Interview", count: 132 },
  { stage: "Eligibility", count: 98 },
  { stage: "Enrolled", count: 74 },
];

/* ---- Teacher performance (coaching) ---- */
export const TEACHER_PERF_METRICS = {
  growth: 82, curriculum: 88, assessmentQuality: 79, engagement: 84, parentFeedback: 90,
  quality: 84,
  trend: [74, 76, 78, 80, 82, 84],
};

/* ---- Career Intelligence ---- */
export const CAREER_MATCHES = [
  { career: "Data Science & Analytics", fit: 88, why: "Strong logical reasoning and maths mastery" },
  { career: "Engineering", fit: 81, why: "Problem-solving and applied science strength" },
  { career: "Medicine & Life Sciences", fit: 73, why: "Good biology; improve chemistry consistency" },
  { career: "Architecture & Design", fit: 66, why: "Spatial reasoning; develop technical drawing" },
];
export const SKILL_GAPS = [
  { skill: "Advanced Mathematics", level: 78 },
  { skill: "Scientific Writing", level: 62 },
  { skill: "Public Speaking", level: 55 },
  { skill: "Data Literacy", level: 70 },
];
export const SCHOLARSHIPS = [
  { name: "STEM Excellence Scholarship", match: 92, amount: "Full tuition" },
  { name: "Future Innovators Grant", match: 84, amount: "50% tuition" },
  { name: "Regional Merit Award", match: 77, amount: "$2,500/yr" },
];
export const CAREER_ROADMAP = [
  { phase: "Grade 8–9", focus: "Build maths & science foundations; join STEM club" },
  { phase: "Grade 10", focus: "Take applied data projects; strengthen scientific writing" },
  { phase: "Grade 11–12", focus: "AP/A-level maths & CS; internships & competitions" },
  { phase: "University", focus: "Data Science / Engineering degree; scholarship applications" },
];

/* ---- School Owner — branches & finance ---- */
export const BRANCHES = [
  { name: "Main Campus", students: 1240, performance: 78, retention: 94, satisfaction: 88, revenue: 1.82 },
  { name: "North Branch", students: 860, performance: 74, retention: 91, satisfaction: 85, revenue: 1.24 },
  { name: "Lakeside Branch", students: 540, performance: 81, retention: 96, satisfaction: 90, revenue: 0.86 },
  { name: "City Center", students: 720, performance: 69, retention: 88, satisfaction: 80, revenue: 1.05 },
];
export const REVENUE_TREND = [3.6, 3.9, 4.1, 4.4, 4.7, 4.97];
export const RETENTION_TREND = [89, 90, 91, 92, 92, 93];

/* ---- Assessment question banks (subject-aware, drives Create Assessment) ---- */
export type QType = "MCQ" | "Short" | "Problem";
export type Question = { type: QType; marks: number; q: string; options?: string[] };
export type AssessmentClass = {
  id: string;
  label: string;
  grade: string;
  subject: string;
  chapters: string[];
  questions: Question[];
};

export const ASSESSMENT_CLASSES: AssessmentClass[] = [
  {
    id: "g6-math",
    label: "Grade 6 — Mathematics",
    grade: "6",
    subject: "Mathematics",
    chapters: ["Ch. 4 — Fractions & Decimals", "Ch. 5 — Ratio & Proportion", "Ch. 3 — Factors & Multiples"],
    questions: [
      { type: "MCQ", marks: 2, q: "What is the decimal equivalent of 3/4?", options: ["0.34", "0.75", "0.43", "0.50"] },
      { type: "MCQ", marks: 2, q: "Which of the following is equivalent to 0.6?", options: ["6/10", "1/6", "6/100", "3/6"] },
      { type: "MCQ", marks: 2, q: "Arrange in ascending order: 0.45, 0.4, 0.54, 0.5", options: ["0.4, 0.45, 0.5, 0.54", "0.54, 0.5, 0.45, 0.4", "0.4, 0.5, 0.45, 0.54", "0.45, 0.4, 0.5, 0.54"] },
      { type: "Short", marks: 2, q: "Convert 7/8 into a decimal. Show your working." },
      { type: "Short", marks: 2, q: "A bag has 2.5 kg of rice, another 1.75 kg. How much in total?" },
      { type: "MCQ", marks: 2, q: "Which fraction is greater: 2/3 or 3/5?", options: ["2/3", "3/5", "They are equal", "Cannot tell"] },
      { type: "Problem", marks: 4, q: "A recipe needs 3/4 cup of sugar. For half the recipe, how much sugar?" },
      { type: "MCQ", marks: 2, q: "Round 4.678 to two decimal places.", options: ["4.67", "4.68", "4.70", "4.6"] },
      { type: "Short", marks: 2, q: "Simplify 12/18 to its lowest terms." },
      { type: "MCQ", marks: 2, q: "What is 0.25 as a fraction?", options: ["1/4", "1/2", "2/5", "1/5"] },
      { type: "Problem", marks: 4, q: "Share $36 in the ratio 2:1 between two friends. How much each?" },
      { type: "Short", marks: 2, q: "Add: 3/5 + 1/5. Give your answer in simplest form." },
    ],
  },
  {
    id: "g7-science",
    label: "Grade 7 — Science",
    grade: "7",
    subject: "Science",
    chapters: ["Ch. 6 — Photosynthesis", "Ch. 7 — Respiration", "Ch. 5 — Life Processes"],
    questions: [
      { type: "MCQ", marks: 2, q: "Which gas do plants absorb during photosynthesis?", options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"] },
      { type: "MCQ", marks: 2, q: "Where does photosynthesis mainly take place?", options: ["Roots", "Stem", "Leaves", "Flowers"] },
      { type: "Short", marks: 2, q: "Write the word equation for photosynthesis." },
      { type: "MCQ", marks: 2, q: "What pigment makes leaves green?", options: ["Carotene", "Chlorophyll", "Melanin", "Xanthophyll"] },
      { type: "Short", marks: 2, q: "Why are leaves usually broad and flat?" },
      { type: "Problem", marks: 4, q: "Design an experiment to show that light is needed for photosynthesis." },
      { type: "MCQ", marks: 2, q: "Which is a product of photosynthesis?", options: ["Carbon dioxide", "Glucose", "Water vapour", "Nitrogen"] },
      { type: "Short", marks: 2, q: "Name two factors that affect the rate of photosynthesis." },
      { type: "MCQ", marks: 2, q: "Through which tiny pores do leaves exchange gases?", options: ["Stomata", "Veins", "Cuticle", "Roots"] },
      { type: "Problem", marks: 4, q: "Explain how a plant uses the glucose it produces." },
      { type: "Short", marks: 2, q: "What is released as a by-product of photosynthesis?" },
    ],
  },
  {
    id: "g8-english",
    label: "Grade 8 — English",
    grade: "8",
    subject: "English",
    chapters: ["Unit 3 — Reading Comprehension", "Unit 4 — Persuasive Writing", "Unit 2 — Poetry"],
    questions: [
      { type: "Short", marks: 2, q: "In your own words, state the main idea of the passage." },
      { type: "MCQ", marks: 2, q: "What does the word 'reluctant' most nearly mean?", options: ["Eager", "Unwilling", "Confident", "Curious"] },
      { type: "Short", marks: 2, q: "Find one example of figurative language and name the device." },
      { type: "MCQ", marks: 2, q: "What is the author's main purpose in the text?", options: ["To inform", "To persuade", "To entertain", "To instruct"] },
      { type: "Short", marks: 2, q: "How does the writer create suspense in paragraph 2?" },
      { type: "Problem", marks: 4, q: "Write a paragraph persuading your school to add a reading hour." },
      { type: "MCQ", marks: 2, q: "Which sentence uses a simile?", options: ["The wind howled.", "She is as brave as a lion.", "Time flew by.", "He ran fast."] },
      { type: "Short", marks: 2, q: "Summarise the passage in one sentence." },
      { type: "MCQ", marks: 2, q: "What tone does the writer use in the final paragraph?", options: ["Hopeful", "Angry", "Indifferent", "Fearful"] },
      { type: "Problem", marks: 4, q: "Compare the two characters' reactions and explain the difference." },
    ],
  },
];

export const ASSESSMENT_TYPES = ["Quiz", "Assignment", "Class Test", "Midterm", "Final Exam", "Practical Exam"];

/* ---- AI Teacher Planner ---- */
export const PLANNER = {
  annual: [
    { term: "Term 1", topics: "Numbers, Fractions, Decimals, Geometry basics", status: "done" },
    { term: "Term 2", topics: "Ratio, Algebra intro, Data handling", status: "progress" },
    { term: "Term 3", topics: "Mensuration, Probability, Revision", status: "todo" },
  ],
  weekly: [
    { day: "Mon", topic: "Comparing fractions", outcome: "Order fractions with unlike denominators", hw: "Worksheet 4.2" },
    { day: "Tue", topic: "Equivalent fractions", outcome: "Generate equivalent fractions", hw: "Practice set A" },
    { day: "Wed", topic: "Fraction ↔ decimal", outcome: "Convert between forms", hw: "Worksheet 4.3" },
    { day: "Thu", topic: "Decimal operations", outcome: "Add & subtract decimals", hw: "Page 24" },
    { day: "Fri", topic: "Quiz + review", outcome: "Assess chapter mastery", hw: "Revision sheet" },
  ],
};
