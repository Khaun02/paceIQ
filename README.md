# PaceIQ

A running training tracker that pulls in your Strava data, measures it against a training plan, and uses AI to give you coaching feedback.

**Status:** in active development.

## Overview

PaceIQ is a portfolio project I'm building to put my front-end and accessibility skills to work on a real, end-to-end product. I wanted something bigger than a course assignment: React and TypeScript, a responsive and accessible UI, a relational data model, AWS serverless, and Agile process all in one app.

It's also something I use. I run and train against a structured plan, and I wanted a dashboard that answers a few simple questions at a glance: am I on pace, how does this week compare to the plan, and how has my training trended over time. It's built around my own training first, with the goal of letting any runner connect their Strava account and get the same view.

The build order is on purpose:

1. Get the dashboard working on mock data so the UI and UX are solid.
2. Swap in real run data from the Strava API.
3. Add AI coaching feedback using the Claude API on top of that real data.

## Features

The finished app will include:

- A dashboard with summary metrics, a pace trend chart, weekly distance (target vs. actual), training phase progress, and recent runs
- A training plan view with the full week-by-week breakdown across phases
- A run log with every activity
- A Strava connection so runs sync in automatically
- An AI coach that writes a weekly summary, flags risks like sudden jumps in weekly distance, and suggests adjustments
- Kilometers or miles, whichever you prefer, switchable at any time
- Accessibility built in from the start, to WCAG 2.1 AA, including text alternatives for every chart
- Multi-user support, so any runner can connect their own Strava account

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | React, TypeScript, Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| Charts | Recharts |
| Interactive components | shadcn/ui |
| Backend | AWS Lambda, API Gateway, DynamoDB |
| Data source | Strava API (OAuth) |
| AI | Claude API |
| Hosting and CI/CD | AWS Amplify |
| Linting | ESLint |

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

## Design decisions

- **Single-page app.** This is a dashboard for logged-in users, so SEO doesn't matter and fast client-side navigation is a plus.
- **Multi-user data model from the start.** Runs and training plan weeks carry a user id, even while only one user exists. Adding it later would mean migrating data and rewriting queries.
- **One unit stored, any unit displayed.** Distances are stored in a single unit and converted when they're shown, so switching between kilometers and miles never touches the underlying data.
- **Own components for presentation, a library for behavior.** Simple display pieces like metric cards are written by hand. Interactive pieces like tables and dialogs use shadcn/ui so keyboard and screen reader behavior comes built in.
- **Accessibility as a requirement, not an afterthought.** My background is in WCAG testing, so I'm holding my own app to that standard, and charts always get a text or table equivalent.

## How I'm managing the work

I track the project on a Kanban board with five columns: Could Do, Plan to Do, Doing, Done, and Won't Do. Tasks are named in a `category/task-name` format, like `ui/build-metric-cards`. Scope and progress are tracked on a burn-up chart, so when new work gets pulled in, the chart shows it honestly.

## Author

Shaun Khang. [Portfolio](https://skhang.dev) · [LinkedIn](https://www.linkedin.com/in/shaunkhang/) · [GitHub](https://github.com/Khaun02)
