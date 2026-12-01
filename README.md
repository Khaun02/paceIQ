# PaceIQ

A running performance dashboard that tracks your training against a plan and, eventually, uses AI to give coaching feedback based on your real data.

**Status:** in active development. The app shell and first dashboard components are built. Data is mocked for now.

## Overview

I'm building PaceIQ as the capstone for my IT Front-End Developer degree at Madison College. I wanted one project that pulls together everything from the program in a single product instead of a pile of separate course assignments: React and TypeScript, responsive layout, accessibility, a relational data model, AWS serverless, and Agile process.

It's also something I want to use. I run and train against a structured plan, so I wanted a dashboard that answers a few simple questions at a glance: am I on pace, how does this week compare to the plan, and how has my pace trended over time.

The build order is on purpose:

1. Get the dashboard working on mock data so the UI and UX are solid.
2. Swap in real run data from the Strava API.
3. Add AI coaching feedback using the Claude API on top of that real data.

## Planned features

- Dashboard with summary metrics, a pace trend chart, weekly mileage (target vs. actual), training phase progress, and recent runs
- Training plan view with the full week-by-week breakdown
- Run log with every activity
- Strava connection so runs sync in automatically
- AI coach that writes a weekly summary, flags risks like sudden mileage jumps, and suggests adjustments
- Accessible by design, including text alternatives for charts

## Current progress

What works today:

- Vite, React, and TypeScript project with Tailwind CSS
- Client-side routing between Dashboard, Training Plan, and Run Log
- Navigation bar component
- First metric card components on the dashboard

Everything else is on the roadmap below.

## Tech stack

| Area | Technology | Status |
| --- | --- | --- |
| Framework | React 19, TypeScript, Vite | In use |
| Styling | Tailwind CSS v4 | In use |
| Routing | React Router 7 | In use |
| Linting | ESLint | In use |
| Charts | Recharts | Planned |
| Interactive components | shadcn/ui | Planned |
| Backend | AWS Lambda, API Gateway, DynamoDB | Planned |
| Data source | Strava API (OAuth) | Planned |
| AI | Claude API | Planned |
| Hosting and CI/CD | AWS Amplify | Planned |

## Getting started

You'll need Node.js and npm installed.

```bash
git clone https://github.com/Khaun02/paceIQ.git
cd paceIQ
npm install
npm run dev
```

Then open the local URL that Vite prints in the terminal.

Other scripts:

- `npm run build` type-checks and builds for production
- `npm run lint` runs ESLint
- `npm run preview` serves the production build locally

## Project structure

```
src/
  components/   reusable UI pieces (NavBar, MetricCard)
  pages/        route-level views (Dashboard, TrainingPlan, RunLog)
  App.tsx       router and page layout
  main.tsx      app entry point
```

## Roadmap

- [ ] Dashboard on mock data (in progress)
- [ ] Strava integration
- [ ] AI coach
- [ ] Data layer: ERD, normalized schema, DynamoDB table design
- [ ] AWS backend and authentication
- [ ] Testing and a full accessibility audit
- [ ] Deployment, documentation, and a project write-up

Further out, I'd like to add a public landing page and a "Connect with Strava" login so any runner can see their own stats, not just me.

## Design decisions

- **Single-page app.** This is a dashboard for logged-in users, so SEO doesn't matter and fast client-side navigation is a plus.
- **Multi-user data model from the start.** Runs and training plan weeks carry a user id, even though only one user exists for now. Adding it later would mean migrating data and rewriting queries.
- **Own components for presentation, a library for behavior.** Simple display pieces like metric cards are written by hand. Interactive pieces like tables and dialogs will use shadcn/ui so keyboard and screen reader behavior comes built in.
- **Accessibility as a goal, not an afterthought.** The target is WCAG AA, and charts will always have a text or table equivalent.

## How I'm managing the work

I track the project on a Kanban board with five columns: Could Do, Plan to Do, Doing, Done, and Won't Do. Tasks are named in a `category/task-name` format, like `ui/build-metric-cards`. Scope and progress are tracked on a burn-up chart, so when new work gets pulled in, the chart shows it honestly.

## Author

Shaun ([@Khaun02](https://github.com/Khaun02))
