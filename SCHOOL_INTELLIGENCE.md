# School Intelligence System — UI

An AI-native learning platform UI built on the TailAdmin Next.js Pro template.
One app, four role-based portals, switchable from the header.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000 — it redirects to the Teacher portal. Use the
**role switcher** in the top bar (next to the theme toggle) to move between
Teacher, Coordinator, Parent and Student views.

## Roles & screens

**Teacher** (`/teacher`)
Home · Classes + Class Overview · Coverage Update · Assessments +
Create-Assessment wizard + Delivery tracking · Grading Review ·
Students + Student Digital Twin · Reports / Follow-Up · Lesson Support

**Coordinator / Admin** (`/admin`)
School Intelligence Command Center · Teaching Quality Analytics ·
Intervention Center · Analytics & Predictive Readiness · School Directory +
Digital Twin · AI School Brain (chat)

**Parent** (`/parent`)
Dashboard · Progress · Weak Topics & Home Support · Alerts · Messages

**Student** (`/student`)
My Learning · Digital Twin · Adaptive Practice · Micro-Lessons

## Where the code lives

```
src/
  lib/
    roles.tsx        # role config + per-role sidebar nav (edit nav here)
    mock.ts          # all demo data (students, classes, assessments, ...)
  components/school/
    ui.tsx           # MetricCard, SectionCard, ProgressBar, Donut, Pill, Avatar...
    charts.tsx       # ApexCharts wrappers: line, bar, radial, radar, donut, heatmap
    StudentTwinView.tsx
  layout/
    AppSidebar.tsx   # role-aware sidebar (reads role from the URL)
    RoleSwitcher.tsx # header role dropdown
  app/(admin)/
    teacher/  admin/  parent/  student/   # the portal pages
```

The active role is derived from the URL path (`/teacher`, `/admin`, …), so
adding a page is just adding a folder under the right portal and a nav entry in
`src/lib/roles.tsx`.

## Theme

Brand colour matches the pitch deck (indigo `#465fff`, already the template
default). Light/dark mode both supported. To rebrand, edit `--color-brand-*`
in `src/app/globals.css`.
