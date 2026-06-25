"use client";

import { FormEvent, useMemo, useState } from "react";

type Role = "Employee" | "Manager" | "HR" | "Admin";
type View =
  | "Home"
  | "Onboarding"
  | "Attendance"
  | "Leave"
  | "Payroll"
  | "Documents"
  | "Expenses"
  | "Performance"
  | "Contributions"
  | "Training"
  | "Recruitment"
  | "Recognition"
  | "Announcements"
  | "Team"
  | "Analytics";

const roles: Role[] = ["Employee", "Manager", "HR", "Admin"];

const navByRole: Record<Role, View[]> = {
  Employee: ["Home", "Attendance", "Performance", "Training", "Contributions"],
  Manager: ["Home", "Team", "Leave", "Performance", "Training"],
  HR: ["Home", "Recruitment", "Analytics", "Training", "Announcements"],
  Admin: ["Home", "Analytics", "Team", "Training", "Announcements"],
};

const modules: View[] = [
  "Onboarding",
  "Attendance",
  "Leave",
  "Payroll",
  "Documents",
  "Expenses",
  "Performance",
  "Contributions",
  "Training",
  "Recruitment",
  "Recognition",
  "Announcements",
  "Team",
  "Analytics",
];

const roleAccess: Record<View, Role[]> = {
  Home: roles,
  Onboarding: ["Employee", "HR", "Manager"],
  Attendance: roles,
  Leave: roles,
  Payroll: roles,
  Documents: ["Employee", "Manager", "HR", "Admin"],
  Expenses: roles,
  Performance: roles,
  Contributions: roles,
  Training: roles,
  Recruitment: ["HR", "Admin"],
  Recognition: roles,
  Announcements: roles,
  Team: ["Manager", "HR", "Admin"],
  Analytics: roles,
};

const employee = {
  name: "Alex Morgan",
  designation: "Product Analyst",
  department: "People Operations",
  manager: "Michael Chen",
  buddy: "Sarah Lee",
  joiningDate: "01 Jul 2026",
  location: "Bengaluru, India",
  country: "IN",
};

const onboardingTasks = [
  { phase: "Pre-joining", title: "Upload identity documents", due: "26 Jun", priority: "High", status: "Complete" },
  { phase: "Pre-joining", title: "Submit tax and bank details", due: "27 Jun", priority: "High", status: "In progress" },
  { phase: "Day 1", title: "Attend culture orientation", due: "01 Jul", priority: "Medium", status: "Pending" },
  { phase: "Week 1", title: "Complete security training", due: "05 Jul", priority: "High", status: "Pending" },
  { phase: "Month 1", title: "First manager check-in", due: "31 Jul", priority: "Medium", status: "Scheduled" },
];

const attendanceRecords = [
  { day: "Mon", status: "Present", hours: 8.4, overtime: 0.4 },
  { day: "Tue", status: "Late", hours: 7.6, overtime: 0 },
  { day: "Wed", status: "Present", hours: 8.1, overtime: 0.1 },
  { day: "Thu", status: "Present", hours: 5.2, overtime: 0 },
  { day: "Fri", status: "On leave", hours: 0, overtime: 0 },
];

const leaveBalances = [
  { type: "Casual", total: 12, used: 4, pending: 1, carried: 2, encashed: 0 },
  { type: "Sick", total: 10, used: 2, pending: 0, carried: 0, encashed: 0 },
  { type: "Personal", total: 6, used: 1, pending: 0, carried: 1, encashed: 0 },
  { type: "Comp-off", total: 4, used: 1, pending: 1, carried: 0, encashed: 0 },
];

const leaveRequests = [
  { employee: "Sarah Lee", type: "Casual", dates: "28 Jun - 30 Jun", days: 3, status: "Pending Manager", reason: "Family travel" },
  { employee: "Rahul Nair", type: "Sick", dates: "25 Jun", days: 1, status: "Pending HR", reason: "Medical appointment" },
  { employee: "Alex Morgan", type: "Personal", dates: "04 Jul", days: 1, status: "Approved", reason: "Personal work" },
];

const payroll = {
  period: "June 2026",
  payDate: "30 Jun 2026",
  status: "Approved",
  earnings: [
    ["Basic", 65000],
    ["HRA", 26000],
    ["Special allowance", 18000],
    ["Overtime", 4500],
    ["Reimbursements", 3200],
  ] as Array<[string, number]>,
  deductions: [
    ["PF", 7800],
    ["Income tax", 11500],
    ["Professional tax", 200],
    ["Health insurance", 1200],
  ] as Array<[string, number]>,
  employer: [
    ["Employer PF", 7800],
    ["Gratuity accrual", 3125],
    ["ESI", 0],
  ] as Array<[string, number]>,
};

const documents = [
  { category: "Identity", name: "Passport.pdf", status: "Verified", expiry: "14 Mar 2031" },
  { category: "Tax", name: "PAN.pdf", status: "Uploaded", expiry: "No expiry" },
  { category: "Work auth", name: "I-9 / Visa", status: "Missing", expiry: "Required" },
  { category: "Education", name: "Degree Certificate", status: "Rejected", expiry: "Reason: blurred copy" },
];

const expenses = [
  { category: "Travel", amount: 5200, currency: "INR", status: "Pending approval", policy: "Within limit", date: "20 Jun" },
  { category: "Food", amount: 1800, currency: "INR", status: "Approved", policy: "Receipt verified", date: "18 Jun" },
  { category: "Mileage", amount: 2400, currency: "INR", status: "Paid", policy: "42 km x rate", date: "10 Jun" },
];

const goals = [
  { title: "Reduce onboarding turnaround time", category: "Departmental", progress: 72, weight: 30, status: "On track" },
  { title: "Launch leave approval analytics", category: "Project", progress: 58, weight: 25, status: "At risk" },
  { title: "Complete global compliance training", category: "Individual", progress: 100, weight: 15, status: "Completed" },
];

const contributions = [
  { title: "Automated payslip validation checklist", type: "Self-initiated", category: "Process improvement", status: "Under review", points: 180, impact: "High" },
  { title: "Expense policy quick guide", type: "Assigned", category: "Quality", status: "Completed", points: 120, impact: "Medium" },
  { title: "AI FAQ prompts for HR desk", type: "Committed", category: "Innovation", status: "In progress", points: 150, impact: "High" },
];

const leaderboard = [
  { name: "Sarah Lee", points: 920, badge: "Gold", rating: 4.8 },
  { name: "Alex Morgan", points: 760, badge: "Silver", rating: 4.6 },
  { name: "Rahul Nair", points: 690, badge: "Silver", rating: 4.4 },
];

const training = [
  { title: "Global HR Compliance", category: "Compliance", duration: "2h", due: "29 Jun", mandatory: true, progress: 80, certificate: true },
  { title: "Product Analytics 101", category: "Technical", duration: "3h", due: "05 Jul", mandatory: false, progress: 45, certificate: true },
  { title: "New Joiner Orientation", category: "Orientation", duration: "90m", due: "01 Jul", mandatory: true, progress: 100, certificate: true },
];

const candidates = [
  { name: "Priya Sharma", role: "HR Operations Lead", status: "Interview scheduled", rating: 4.5, skills: "Payroll, compliance, HRIS", notice: "30 days" },
  { name: "Daniel Reed", role: "People Analytics Manager", status: "Shortlisted", rating: 4.2, skills: "SQL, BI, forecasting", notice: "45 days" },
  { name: "Ananya Iyer", role: "Recruiter", status: "Screening", rating: 3.9, skills: "Sourcing, ATS, campus hiring", notice: "Immediate" },
];

const jobs = [
  { title: "Payroll Specialist", department: "HR", location: "India", type: "Full-time", status: "Active" },
  { title: "People Analytics Manager", department: "People", location: "United States", type: "Full-time", status: "Active" },
];

const recognitions = [
  { from: "Michael", to: "Alex", category: "Innovation", message: "Built a clean approval dashboard prototype.", likes: 18, comments: 4 },
  { from: "Sarah", to: "Rahul", category: "Team player", message: "Helped close payroll exceptions before deadline.", likes: 22, comments: 6 },
];

const announcements = [
  { title: "June payroll freeze", category: "Compliance", priority: "High", scope: "Global", views: 842, acknowledgments: 613 },
  { title: "India office wellness week", category: "Event", priority: "Medium", scope: "Location", views: 329, acknowledgments: 188 },
];

const team = [
  { name: "Sarah Lee", role: "HR Associate", department: "People Ops", manager: "Michael Chen", status: "Active" },
  { name: "Rahul Nair", role: "Payroll Analyst", department: "Payroll", manager: "Michael Chen", status: "Active" },
  { name: "Meera Rao", role: "Recruiter", department: "Talent", manager: "Priya Singh", status: "Probation" },
];

function money(value: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
}

function cls(...parts: Array<string | false | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function StatusPill({ value }: { value: string }) {
  const tone =
    value.includes("Approved") || value.includes("Verified") || value.includes("Complete") || value.includes("Paid") || value.includes("Active")
      ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
      : value.includes("Pending") || value.includes("progress") || value.includes("scheduled") || value.includes("Uploaded")
        ? "bg-amber-50 text-amber-700 ring-amber-200"
        : value.includes("Rejected") || value.includes("Missing") || value.includes("risk")
          ? "bg-rose-50 text-rose-700 ring-rose-200"
          : "bg-slate-50 text-slate-700 ring-slate-200";
  return <span className={cls("rounded-full px-2 py-1 text-[11px] font-semibold ring-1", tone)}>{value}</span>;
}

function Section({ title, action, children }: { title: string; action?: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-slate-950">{title}</h2>
        {action ? <button className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700">{action}</button> : null}
      </div>
      {children}
    </section>
  );
}

function Metric({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 text-xl font-bold text-slate-950">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{hint}</p>
    </div>
  );
}

function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cls("rounded-lg border border-slate-200 bg-white p-4 shadow-sm shadow-slate-100", className)}>{children}</div>;
}

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-2 rounded-full bg-slate-100">
      <div className="h-2 rounded-full bg-teal-600" style={{ width: `${Math.min(value, 100)}%` }} />
    </div>
  );
}

export default function Home() {
  const [role, setRole] = useState<Role>("Employee");
  const [view, setView] = useState<View>("Home");
  const [clockedIn, setClockedIn] = useState(false);
  const [onboardingDone, setOnboardingDone] = useState(false);
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [copilotAnswer, setCopilotAnswer] = useState("Ask about leave, payroll, onboarding, expenses, or approvals.");
  const allowedModules = modules.filter((module) => roleAccess[module].includes(role));
  const bottomNav = navByRole[role];
  const gross = payroll.earnings.reduce((sum, item) => sum + item[1], 0);
  const deductions = payroll.deductions.reduce((sum, item) => sum + item[1], 0);
  const onboardingProgress = onboardingDone ? 100 : Math.round((onboardingTasks.filter((task) => task.status === "Complete").length / onboardingTasks.length) * 100);

  function chooseRole(nextRole: Role) {
    setRole(nextRole);
    if (!roleAccess[view].includes(nextRole)) setView("Home");
  }

  function submitCopilot(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const prompt = String(form.get("prompt") ?? "").toLowerCase();
    const onboardingContext = onboardingDone ? "Your onboarding is marked complete." : `Your onboarding is ${onboardingProgress}% complete.`;
    if (prompt.includes("leave")) {
      setCopilotAnswer(`${role} context: casual leave has ${leaveBalances[0].total - leaveBalances[0].used - leaveBalances[0].pending} days available. Submit from Leave and it routes to Manager, Reporting Manager, then HR.`);
    } else if (prompt.includes("pay") || prompt.includes("salary")) {
      setCopilotAnswer(`For ${payroll.period}, your net pay is ${money(gross - deductions)} and status is ${payroll.status}. HR/Admin can monitor statutory compliance.`);
    } else if (prompt.includes("onboard")) {
      setCopilotAnswer(`${onboardingContext} Next recommended task: submit tax and bank details before ${onboardingTasks[1].due}.`);
    } else if (prompt.includes("expense")) {
      setCopilotAnswer(`Travel claims need amount, date, receipt, and mileage details when applicable. Your latest claim is ${expenses[0].status}.`);
    } else {
      setCopilotAnswer(`${role} on ${view}: I can guide you through approvals, balances, documents, payroll, recruitment, and training actions.`);
    }
    event.currentTarget.reset();
  }

  const content = useMemo(() => {
    switch (view) {
      case "Onboarding":
        return (
          <>
            <Card className="bg-teal-700 text-white">
              <p className="text-xs uppercase tracking-wide text-teal-100">New joiner journey</p>
              <h1 className="mt-2 text-2xl font-bold">{employee.name}</h1>
              <p className="mt-1 text-sm text-teal-50">{employee.designation} • {employee.department}</p>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <span>Manager: {employee.manager}</span>
                <span>Buddy: {employee.buddy}</span>
                <span>Joining: {employee.joiningDate}</span>
                <span>{employee.location}</span>
              </div>
              <div className="mt-4">
                <div className="mb-2 flex justify-between text-xs"><span>90-day progress</span><span>{onboardingProgress}%</span></div>
                <div className="h-2 rounded-full bg-teal-500"><div className="h-2 rounded-full bg-white" style={{ width: `${onboardingProgress}%` }} /></div>
              </div>
            </Card>
            <Section title="Phased Tasks" action="Add note">
              <div className="space-y-3">
                {onboardingTasks.map((task) => (
                  <Card key={task.title}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase text-orange-600">{task.phase} • {task.priority}</p>
                        <h3 className="mt-1 font-semibold text-slate-950">{task.title}</h3>
                        <p className="mt-1 text-xs text-slate-500">Due {task.due} • Assignee: Employee</p>
                      </div>
                      <StatusPill value={task.status} />
                    </div>
                  </Card>
                ))}
              </div>
            </Section>
            <Section title="Welcome & Relocation">
              <Card>
                <p className="font-semibold text-slate-950">Welcome from CEO, manager, buddy, and HR</p>
                <p className="mt-2 text-sm text-slate-600">Visa: Not required • Accommodation: Company guest house booked • Travel: Airport pickup scheduled • Local buddy: {employee.buddy}</p>
              </Card>
            </Section>
            <button onClick={() => setOnboardingDone(true)} className="w-full rounded-lg bg-slate-950 px-4 py-3 text-sm font-semibold text-white">Mark onboarding complete</button>
          </>
        );
      case "Attendance":
        return (
          <>
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500">Today</p>
                  <h2 className="text-xl font-bold text-slate-950">{clockedIn ? "Clocked in" : "Ready to clock in"}</h2>
                  <p className="mt-1 text-sm text-slate-500">Selfie + geolocation + IP validation</p>
                </div>
                <button onClick={() => setClockedIn(!clockedIn)} className={cls("rounded-lg px-4 py-3 text-sm font-semibold text-white", clockedIn ? "bg-orange-600" : "bg-teal-600")}>{clockedIn ? "Clock out" : "Clock in"}</button>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded-md bg-emerald-50 p-2 text-emerald-700">Location verified</div>
                <div className="rounded-md bg-emerald-50 p-2 text-emerald-700">IP validated</div>
                <div className="rounded-md bg-slate-50 p-2 text-slate-700">Shift 9:30-6:30</div>
              </div>
            </Card>
            <Section title="Weekly Attendance">
              <div className="grid grid-cols-5 gap-2">
                {attendanceRecords.map((record) => (
                  <div key={record.day} className="rounded-lg border border-slate-200 bg-white p-2 text-center">
                    <p className="text-xs font-semibold text-slate-500">{record.day}</p>
                    <p className="mt-2 text-lg font-bold text-slate-950">{record.hours}h</p>
                    <p className="mt-1 text-[11px] text-slate-500">{record.status}</p>
                  </div>
                ))}
              </div>
            </Section>
            <Section title={role === "Employee" ? "Overtime" : "Team Exceptions"}>
              <Card>
                <div className="grid grid-cols-3 gap-3">
                  <Metric label="Productive" value="35.1h" hint="This week" />
                  <Metric label="Break" value="4.2h" hint="Tracked" />
                  <Metric label="Overtime" value="0.5h" hint="Approved" />
                </div>
              </Card>
            </Section>
          </>
        );
      case "Leave":
        return (
          <>
            <Section title="Leave Balances" action="Request leave">
              <div className="grid grid-cols-2 gap-3">
                {leaveBalances.map((balance) => (
                  <Card key={balance.type}>
                    <p className="font-semibold text-slate-950">{balance.type}</p>
                    <p className="mt-1 text-2xl font-bold text-teal-700">{balance.total - balance.used - balance.pending}</p>
                    <p className="text-xs text-slate-500">Used {balance.used} • Pending {balance.pending} • Carried {balance.carried}</p>
                  </Card>
                ))}
              </div>
            </Section>
            <Section title={role === "Employee" ? "My Requests" : "Approval Queue"}>
              <div className="space-y-3">
                {leaveRequests.map((request) => (
                  <Card key={`${request.employee}-${request.dates}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-slate-950">{request.employee} • {request.type}</p>
                        <p className="mt-1 text-sm text-slate-600">{request.dates} • {request.days} day(s)</p>
                        <p className="mt-1 text-xs text-slate-500">{request.reason}</p>
                      </div>
                      <StatusPill value={request.status} />
                    </div>
                    {role !== "Employee" ? <div className="mt-3 flex gap-2"><button className="rounded-md bg-teal-600 px-3 py-2 text-xs font-semibold text-white">Approve</button><button className="rounded-md border border-slate-200 px-3 py-2 text-xs font-semibold">Reject</button></div> : null}
                  </Card>
                ))}
              </div>
            </Section>
          </>
        );
      case "Payroll":
        return (
          <>
            <Card>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-slate-500">Payslip • {payroll.period}</p>
                  <h2 className="mt-1 text-2xl font-bold text-slate-950">{money(gross - deductions)}</h2>
                  <p className="text-sm text-slate-500">Pay date {payroll.payDate}</p>
                </div>
                <StatusPill value={payroll.status} />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Metric label="Gross pay" value={money(gross)} hint="Earnings" />
                <Metric label="Deductions" value={money(deductions)} hint="Statutory + benefits" />
              </div>
            </Card>
            <Section title="Components" action="Download">
              <div className="grid gap-3 md:grid-cols-3">
                {[["Earnings", payroll.earnings], ["Deductions", payroll.deductions], ["Employer", payroll.employer]].map(([title, rows]) => (
                  <Card key={String(title)}>
                    <h3 className="font-semibold text-slate-950">{String(title)}</h3>
                    <div className="mt-3 space-y-2 text-sm">
                      {(rows as [string, number][]).map(([name, amount]) => <div key={name} className="flex justify-between gap-3"><span className="text-slate-600">{name}</span><span className="font-semibold">{money(amount)}</span></div>)}
                    </div>
                  </Card>
                ))}
              </div>
            </Section>
          </>
        );
      case "Documents":
        return (
          <Section title="Document Repository" action="Upload">
            <div className="space-y-3">
              {documents.map((doc) => (
                <Card key={doc.name}>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-950">{doc.category}</p>
                      <p className="mt-1 text-sm text-slate-500">{doc.name} • Expiry: {doc.expiry}</p>
                    </div>
                    <StatusPill value={doc.status} />
                  </div>
                  {role === "HR" ? <div className="mt-3 flex gap-2"><button className="rounded-md bg-teal-600 px-3 py-2 text-xs font-semibold text-white">Verify</button><button className="rounded-md border border-slate-200 px-3 py-2 text-xs font-semibold">Reject</button></div> : null}
                </Card>
              ))}
            </div>
          </Section>
        );
      case "Expenses":
        return (
          <>
            <Section title="Submit Expense" action="Attach receipt">
              <Card>
                <div className="grid gap-3 sm:grid-cols-2">
                  {["Category", "Amount", "Currency", "Date"].map((field) => <input key={field} placeholder={field} className="rounded-md border border-slate-200 px-3 py-2 text-sm" />)}
                </div>
                <textarea placeholder="Description and mileage details" className="mt-3 min-h-20 w-full rounded-md border border-slate-200 px-3 py-2 text-sm" />
                <p className="mt-2 text-xs text-emerald-700">Policy validation: receipt required above INR 1,000, mileage auto-calculated for travel claims.</p>
              </Card>
            </Section>
            <Section title={role === "Employee" ? "Reimbursement Tracker" : "Expense Approvals"}>
              <div className="space-y-3">
                {expenses.map((expense) => (
                  <Card key={`${expense.category}-${expense.date}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-slate-950">{expense.category} • {money(expense.amount)}</p>
                        <p className="mt-1 text-sm text-slate-500">{expense.date} • {expense.policy}</p>
                      </div>
                      <StatusPill value={expense.status} />
                    </div>
                  </Card>
                ))}
              </div>
            </Section>
          </>
        );
      case "Performance":
        return (
          <>
            <Section title={role === "Manager" ? "Team Goals" : "My Goals"}>
              <div className="space-y-3">
                {goals.map((goal) => (
                  <Card key={goal.title}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-slate-950">{goal.title}</p>
                        <p className="mt-1 text-xs text-slate-500">{goal.category} • Weight {goal.weight}%</p>
                      </div>
                      <StatusPill value={goal.status} />
                    </div>
                    <div className="mt-3"><ProgressBar value={goal.progress} /></div>
                    <p className="mt-2 text-xs text-slate-500">{goal.progress}% complete</p>
                  </Card>
                ))}
              </div>
            </Section>
            <Section title="Review Summary">
              <Card>
                <div className="grid grid-cols-3 gap-3">
                  <Metric label="Overall rating" value="4.3" hint="Quarterly" />
                  <Metric label="Goals achieved" value="7/9" hint="This period" />
                  <Metric label="Feedback" value="12" hint="Peer + manager" />
                </div>
                <p className="mt-4 text-sm text-slate-600">Strengths: ownership and analytics. Improvement areas: stakeholder updates. Recommendation: lead one cross-country rollout.</p>
              </Card>
            </Section>
          </>
        );
      case "Contributions":
        return (
          <>
            <Section title="Contribution Feed" action="New contribution">
              <div className="space-y-3">
                {contributions.map((item) => (
                  <Card key={item.title}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-slate-950">{item.title}</p>
                        <p className="mt-1 text-sm text-slate-500">{item.type} • {item.category} • Impact {item.impact}</p>
                      </div>
                      <div className="text-right"><p className="font-bold text-orange-600">{item.points}</p><StatusPill value={item.status} /></div>
                    </div>
                  </Card>
                ))}
              </div>
            </Section>
            <Section title="Leaderboard">
              <div className="space-y-2">
                {leaderboard.map((person, index) => (
                  <Card key={person.name} className="flex items-center justify-between">
                    <span className="font-semibold text-slate-950">#{index + 1} {person.name}</span>
                    <span className="text-sm text-slate-600">{person.points} pts • {person.badge} • {person.rating}</span>
                  </Card>
                ))}
              </div>
            </Section>
          </>
        );
      case "Training":
        return (
          <Section title="Learning Hub">
            <div className="space-y-3">
              {training.map((item) => (
                <Card key={item.title}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-950">{item.title}</p>
                      <p className="mt-1 text-sm text-slate-500">{item.category} • {item.duration} • Due {item.due}</p>
                    </div>
                    <StatusPill value={item.mandatory ? "Mandatory" : "Optional"} />
                  </div>
                  <div className="mt-3"><ProgressBar value={item.progress} /></div>
                  <p className="mt-2 text-xs text-slate-500">{item.progress}% complete • {item.certificate ? "Certificate eligible" : "No certificate"}</p>
                </Card>
              ))}
            </div>
          </Section>
        );
      case "Recruitment":
        return (
          <>
            <Section title="Candidate Pipeline" action="Schedule">
              <div className="space-y-3">
                {candidates.map((candidate) => (
                  <Card key={candidate.name}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-slate-950">{candidate.name}</p>
                        <p className="mt-1 text-sm text-slate-500">{candidate.role} • {candidate.skills}</p>
                        <p className="mt-1 text-xs text-slate-500">Expected notice: {candidate.notice} • Rating {candidate.rating}</p>
                      </div>
                      <StatusPill value={candidate.status} />
                    </div>
                  </Card>
                ))}
              </div>
            </Section>
            <Section title="Open Jobs">
              <div className="grid gap-3 sm:grid-cols-2">
                {jobs.map((job) => <Card key={job.title}><p className="font-semibold text-slate-950">{job.title}</p><p className="mt-1 text-sm text-slate-500">{job.department} • {job.location} • {job.type}</p><StatusPill value={job.status} /></Card>)}
              </div>
            </Section>
          </>
        );
      case "Recognition":
        return (
          <Section title="Recognition Feed" action="Recognize">
            <div className="space-y-3">
              {recognitions.map((recognition) => (
                <Card key={`${recognition.from}-${recognition.to}`}>
                  <p className="text-sm text-slate-500">{recognition.from} recognized {recognition.to} for {recognition.category}</p>
                  <p className="mt-2 font-semibold text-slate-950">{recognition.message}</p>
                  <p className="mt-2 text-xs text-slate-500">{recognition.likes} likes • {recognition.comments} comments • Public</p>
                </Card>
              ))}
            </div>
          </Section>
        );
      case "Announcements":
        return (
          <Section title="Company Announcements" action={role === "HR" || role === "Admin" ? "Create" : "Acknowledge"}>
            <div className="space-y-3">
              {announcements.map((item) => (
                <Card key={item.title}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-950">{item.title}</p>
                      <p className="mt-1 text-sm text-slate-500">{item.category} • {item.scope} • {item.views} views</p>
                    </div>
                    <StatusPill value={item.priority} />
                  </div>
                  <p className="mt-3 text-xs text-slate-500">{item.acknowledgments} acknowledgments captured.</p>
                </Card>
              ))}
            </div>
          </Section>
        );
      case "Team":
        return (
          <Section title="Team Management">
            <div className="space-y-3">
              {team.map((member) => (
                <Card key={member.name}>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-950">{member.name}</p>
                      <p className="mt-1 text-sm text-slate-500">{member.role} • {member.department} • Manager: {member.manager}</p>
                    </div>
                    <StatusPill value={member.status} />
                  </div>
                </Card>
              ))}
            </div>
          </Section>
        );
      case "Analytics":
        return (
          <>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              <Metric label="Headcount" value={role === "Employee" ? "1" : "248"} hint={role === "Employee" ? "Self view" : "Global workforce"} />
              <Metric label="Attendance" value="94%" hint="Monthly average" />
              <Metric label="Open roles" value="18" hint="Hiring pipeline" />
              <Metric label="Compliance" value="97%" hint="US + India" />
            </div>
            <Section title={role === "Employee" ? "My Attendance Trend" : "Organization Health"}>
              <Card>
                <div className="flex h-40 items-end gap-3">
                  {[42, 76, 61, 88, 73, 95, 84].map((height, index) => (
                    <div key={index} className="flex flex-1 flex-col items-center gap-2">
                      <div className="w-full rounded-t-md bg-teal-600" style={{ height: `${height}%` }} />
                      <span className="text-[10px] text-slate-500">W{index + 1}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </Section>
          </>
        );
      default:
        return (
          <>
            <Card className="bg-slate-950 text-white">
              <p className="text-xs uppercase tracking-wide text-teal-200">WorkFlow Global HRMS</p>
              <h1 className="mt-2 text-2xl font-bold">{role} workspace</h1>
              <p className="mt-2 text-sm text-slate-300">Mobile-first HR lifecycle dashboard for attendance, leave, payroll, expenses, performance, recruitment, training, recognition, announcements, analytics, and AI guidance.</p>
              <div className="mt-4 grid grid-cols-3 gap-3">
                <div><p className="text-xl font-bold">{onboardingProgress}%</p><p className="text-xs text-slate-400">Onboarding</p></div>
                <div><p className="text-xl font-bold">48</p><p className="text-xs text-slate-400">Stories mapped</p></div>
                <div><p className="text-xl font-bold">2</p><p className="text-xs text-slate-400">Countries</p></div>
              </div>
            </Card>
            <Section title="Role Modules">
              <div className="grid grid-cols-2 gap-3">
                {allowedModules.map((module) => (
                  <button key={module} onClick={() => setView(module)} className="rounded-lg border border-slate-200 bg-white p-4 text-left shadow-sm shadow-slate-100">
                    <span className="text-sm font-semibold text-slate-950">{module}</span>
                    <span className="mt-2 block text-xs text-slate-500">{roleAccess[module].join(", ")}</span>
                  </button>
                ))}
              </div>
            </Section>
            <Section title="Priority Queue">
              <div className="space-y-3">
                <Card><p className="font-semibold text-slate-950">2 leave approvals pending</p><p className="mt-1 text-sm text-slate-500">Multi-level approval with comments is ready for manager/HR.</p></Card>
                <Card><p className="font-semibold text-slate-950">3 documents need action</p><p className="mt-1 text-sm text-slate-500">Identity verified, tax uploaded, work auth missing.</p></Card>
              </div>
            </Section>
          </>
        );
    }
  }, [view, role, clockedIn, onboardingDone, onboardingProgress, allowedModules, deductions, gross]);

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <div className="mx-auto min-h-screen max-w-5xl bg-slate-50 pb-24 md:pb-8">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur">
          <div className="flex items-center justify-between gap-3">
            <button onClick={() => setView("Home")} className="text-left">
              <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">WorkFlow</p>
              <p className="text-lg font-bold text-slate-950">Global HRMS</p>
            </button>
            <button onClick={() => setCopilotOpen(true)} className="rounded-lg bg-orange-500 px-3 py-2 text-xs font-bold text-white">Copilot</button>
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {roles.map((item) => (
              <button key={item} onClick={() => chooseRole(item)} className={cls("shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ring-1", role === item ? "bg-teal-700 text-white ring-teal-700" : "bg-white text-slate-600 ring-slate-200")}>{item}</button>
            ))}
          </div>
        </header>

        <div className="grid gap-6 px-4 py-5 lg:grid-cols-[220px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-2">
              {["Home", ...allowedModules].map((item) => (
                <button key={item} onClick={() => setView(item as View)} className={cls("w-full rounded-lg px-3 py-2 text-left text-sm font-semibold", view === item ? "bg-slate-950 text-white" : "text-slate-600 hover:bg-white")}>{item}</button>
              ))}
            </div>
          </aside>
          <div className="space-y-5">{content}</div>
        </div>

        <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white px-2 py-2 lg:hidden">
          <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
            {bottomNav.map((item) => (
              <button key={item} onClick={() => setView(item)} className={cls("rounded-lg px-1 py-2 text-[11px] font-semibold", view === item ? "bg-teal-50 text-teal-700" : "text-slate-500")}>{item}</button>
            ))}
          </div>
        </nav>

        {copilotOpen ? (
          <div className="fixed inset-0 z-40 bg-slate-950/40 p-4">
            <div className="mx-auto mt-12 max-w-md rounded-lg bg-white p-4 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase text-orange-600">AI HR Copilot</p>
                  <h2 className="text-lg font-bold text-slate-950">{role} • {view}</h2>
                </div>
                <button onClick={() => setCopilotOpen(false)} className="rounded-md border border-slate-200 px-3 py-1 text-sm font-semibold">Close</button>
              </div>
              <div className="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">{copilotAnswer}</div>
              <form onSubmit={submitCopilot} className="mt-4 flex gap-2">
                <input name="prompt" placeholder="Ask HR Copilot..." className="min-w-0 flex-1 rounded-md border border-slate-200 px-3 py-2 text-sm" />
                <button className="rounded-md bg-slate-950 px-4 py-2 text-sm font-semibold text-white">Ask</button>
              </form>
              <p className="mt-3 text-xs text-slate-500">Context sent: current view, active role, onboarding state.</p>
            </div>
          </div>
        ) : null}
      </div>
    </main>
  );
}
