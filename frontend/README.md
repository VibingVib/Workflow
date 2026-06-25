# WorkFlow HRMS Frontend

Next.js mobile-first implementation of the WorkFlow Global HRMS product specification.

## Scripts

```bash
pnpm install
pnpm dev
pnpm build
```

The local demo runs at `http://localhost:3000`.

## Demo Login

Authentication is disabled for assessment convenience through `.env.development.local`:

```env
NEXT_PUBLIC_DISABLE_AUTH=true
```

## Main File

The assessment UI is implemented in:

```text
app/page.tsx
```

It includes role switching, mobile bottom navigation, desktop side navigation, functional module screens, approval actions, and the HR Copilot modal.

## Coverage

All 15 modules from the product specification are represented:

Onboarding, Attendance, Leave, Payroll, Documents, Expenses, Performance, Contributions, Training, Recruitment, Recognition, Announcements, Team, Analytics, and HR Copilot.
