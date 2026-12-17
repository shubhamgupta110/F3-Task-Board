# F3 – React Task Board

A task management application built using React and Vite. It allows users to manage daily tasks through List View and Kanban View.

## Features

- Add new tasks.
- Edit task titles using Save and Cancel.
- Delete tasks.
- Mark tasks as Done or Undo.
- Filter tasks by All, Active and Completed.
- Sort tasks using Default, A–Z and Z–A.
- View tasks in List View and Kanban View.
- Display Total, Active and Completed task counters.
- Undo the last Edit or Delete action.
- Save tasks in browser LocalStorage.
- Maintain synchronized task data across both views.

## Technologies Used

- React
- JavaScript (JSX)
- Vite
- HTML
- CSS
- Browser LocalStorage

## Project Structure

```text
F3-Task-Board/
│
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── KanbanBoard.jsx
│   │   ├── TaskBoard.jsx
│   │   ├── TaskCounters.jsx
│   │   ├── TaskFilters.jsx
│   │   ├── TaskForm.jsx
│   │   └── TaskList.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── BEFORE_AFTER.md
├── package.json
└── README.md
```

## Installation and Setup

Make sure Node.js and npm are installed.

1. Clone the repository or open the project folder.
2. Open the terminal inside the project folder.
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173/
```

## How to Test

1. Add multiple tasks.
2. Edit a task and test Save and Cancel.
3. Delete a task and test Undo Last Action.
4. Edit a task and test Undo Last Action.
5. Test All, Active and Completed filters.
6. Test Default, A–Z and Z–A sorting.
7. Switch between List View and Kanban View.
8. Check whether task counters update correctly.
9. Refresh the browser and verify LocalStorage persistence.

## Documentation

- `BEFORE_AFTER.md` – Explains how React addresses the problems identified during F2.
- `README.md` – Project overview, setup and testing instructions.

## Project

**F3 – Task Board in React**

Week 3 Training Project