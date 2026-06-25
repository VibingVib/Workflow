# WorkFlow Global HRMS

Assessment implementation for a mobile-first Global Human Resource Management System using the supplied boilerplates.

## Stack

- Frontend: Next.js, React, TypeScript, Tailwind CSS
- Backend: .NET API boilerplate with HotChocolate GraphQL and PostgreSQL configuration
- Database: PostgreSQL connection is configured in `backend/API/HRMS.API/appsettings.json`

## What Is Implemented

The frontend provides a complete role-aware HRMS demo experience for Employee, Manager, HR, and Admin:

- Onboarding dashboard with phased tasks, welcome/relocation details, and completion flow
- Attendance clock-in/out state, verification indicators, weekly records, overtime, and exceptions
- Leave balances, leave requests, and approval queue actions
- Payroll payslip with earnings, deductions, employer contributions, and download action
- Documents repository with upload/verification/rejection states
- Expenses submission form, policy validation messaging, and reimbursement tracker
- Performance goals, progress, review summary, and team goal mode
- Contributions feed, points, approval status, and leaderboard
- Training hub with mandatory/optional modules, progress, and certificates
- Recruitment pipeline, candidate details, scheduling action, and job listings
- Recognition feed
- Announcements with targeting, priority, engagement, and acknowledgment metrics
- Team management roster
- Analytics dashboards scoped by role
- Context-aware HR Copilot modal

The backend adds REST endpoints under `/api/hrms` for assessment/demo integration:

- `GET /api/hrms/summary`
- `GET /api/hrms/modules?role=HR`
- `POST /api/hrms/copilot`

The original Todo GraphQL sample module and shared PostgreSQL infrastructure from the boilerplate are preserved.

## Run Frontend

```bash
cd frontend
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

For production verification:

```bash
cd frontend
pnpm build
```

## Run Backend

Install the .NET SDK that supports the boilerplate target framework, start PostgreSQL, then update:

```json
"ConnectionString": "Host=localhost;Port=5432;Database=HRMS;Username=postgres;Password=postgress"
```

Run:

```bash
cd backend/API/HRMS.API
dotnet run
```

GraphQL is available at `/graphql` when enabled in configuration. REST demo endpoints are available at `/api/hrms/*`.

## Notes For Interview Explanation

- RBAC is represented through `roleAccess` and `navByRole` in the frontend.
- The app uses seeded domain data for fast assessment demonstration, matching the product document's current mock-data assumption.
- Approval workflows are represented through statuses and role-scoped action buttons.
- Payroll includes India/US-ready component grouping; current seeded numbers use INR.
- The backend boilerplate keeps PostgreSQL and GraphQL infrastructure intact, with additional HRMS endpoints for demo integration.
# Workflow
