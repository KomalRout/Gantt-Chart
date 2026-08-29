# Gantt Chart Application

A modern, interactive Gantt chart application built with React and Vite for project and task management.

## Features

- **Interactive Gantt Chart Visualization** - Visual timeline representation of tasks and project schedules
- **Task Management** - Create, update, and manage tasks and sub-tasks
- **User Authentication** - Secure login with Firebase Authentication
- **Real-time Data Sync** - Live updates with Firebase Firestore
- **Responsive Design** - Built with Tailwind CSS and Material-UI for modern UI
- **Rich Text Editing** - Format task descriptions with TipTap rich text editor
- **Zoom Controls** - Adjust timeline zoom levels for better visualization
- **Progress Tracking** - Visual progress bars for task completion status
- **Protected Routes** - Authentication-based access control
- **State Management** - Redux Toolkit for predictable state management

## Tech Stack

- **Frontend Framework** - React 18 with Vite
- **Styling** - Tailwind CSS & Material-UI (MUI)
- **Backend/Database** - Firebase (Firestore & Authentication)
- **State Management** - Redux Toolkit
- **Rich Text Editor** - TipTap
- **Date/Time Handling** - date-fns & dayjs
- **Routing** - React Router v7
- **Virtualization** - React Window for performance
- **Build Tool** - Vite with Fast Refresh

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm or yarn

### Installation

```bash
npm install
```

### Development Server

```bash
npm start
```

The application will open at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Gantt/          # Gantt chart related components
│   ├── Tasks/          # Task management components
│   ├── UserProfile/    # User profile components
│   └── RichTextFormatter/
├── Dashboard/          # Main dashboard view
├── Login/              # Authentication
├── services/           # Firebase & API services
├── store/              # Redux store configuration
├── hooks/              # Custom React hooks
└── utils/              # Helper utilities
```

## Key Components

- **GanttChart** - Main Gantt chart visualization component
- **TaskList** - Displays tasks in a structured list
- **Timeline** - Timeline view with date indicators
- **ProgressBar** - Visual task completion progress
- **ZoomControls** - Controls for adjusting timeline granularity
- **TaskHeader** - Header component with task management controls
- **RichTextFormatter** - Enhanced text editing for task descriptions

## Authentication

The application uses Firebase Authentication for secure user login. Protected routes ensure only authenticated users can access the dashboard.

## Real-time Updates

Tasks and project data are synced in real-time with Firebase Firestore, enabling collaborative project management.
