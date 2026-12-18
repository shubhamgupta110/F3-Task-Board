# CLAUDE.md

## Project Overview
F3 Task Board is a task management application built with React 19 and Vite.

## Setup
Install dependencies:
npm install

## Available Commands
- npm run dev: Start the development server.
- npm run build: Build the production application.
- npm run lint: Run Oxlint.
- npm run preview: Preview the production build.

## Development Guidelines
- Use reusable React components.
- Use functional components and React Hooks.
- Use useState for application state.
- Use useEffect for LocalStorage synchronization.
- Keep task data managed through React state.
- Pass data and functions through props.
- Use unique keys when rendering lists.
- Use controlled inputs for forms.
- Avoid direct DOM manipulation.
- Do not use dangerouslySetInnerHTML with untrusted input.
- Keep existing application features working when making changes.

## Project Requirements
- Maintain List and Kanban views.
- Keep task counters and filters synchronized.
- Preserve task data using LocalStorage.
- Support task creation, editing, deletion, completion and undo.
