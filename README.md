# CS Course Manager

CS Course Manager is a polished public static website for a CSIT 212 final project. It helps a computer science student manage courses, assignments, study priorities, and resources.

## Features

- Editable courses, assignments, study blocks, goals, resources, and notes
- Assignment search, sorting, filtering, and status updates
- Dashboard summaries that update from live data
- Local browser storage so changes persist without a backend
- Export and restore tools for demo data management

## Pages

- `index.html` - dashboard homepage
- `courses.html` - course overview cards and study guidance
- `assignments.html` - sample assignments with filters for status and priority
- `study-planner.html` - weekly study blocks and exam-prep goals
- `resources.html` - helpful study links and reference notes
- `ai-process.html` - explanation of the AI autocoding workflow and major prompts

## Tech

- HTML
- CSS
- Vanilla JavaScript

## GitHub Pages

This project is ready to deploy as a static site on GitHub Pages with no build step required. Upload the files to a repository and enable GitHub Pages from the repository settings.

The app uses browser `localStorage` for persistence, so user-created data stays on the device and does not require a server.
