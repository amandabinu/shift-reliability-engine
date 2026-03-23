# The Shift Reliability Engine

A polished, high-fidelity Product Operations POC built for Amanda's Clipboard Health interview.

## Concept

The Shift Reliability Engine is a fictional internal tool/dashboard that demonstrates how Product Operations can:

- **Detect** shift reliability risks in real-time using automated rapid-fill workflows
- **Diagnose** root causes by clustering support signals and performing operational analysis
- **Deploy** product-led fixes informed by operational intelligence

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS
- **Icons:** lucide-react
- **State:** React hooks (`useState`, `useEffect`, `useMemo`)
- **Charts:** CSS/Tailwind only (no chart libraries)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Features

- Live-simulated KPI metrics (unfilled shifts, marketplace liquidity)
- 3-phase interactive workflow: Detect → Diagnose → Deploy Fix
- Real-time market log feed
- Support signal monitoring
- Proposed product feature mock (Facility Entry Guide)
- Operational rollout strategy with SOPs and success metrics

## Architecture

Everything is self-contained in `app/page.tsx` — a single-file, copy-paste ready POC.
