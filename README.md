# Gantt Chart Application

A modern, interactive Gantt chart application built with React and Vite for project and task management.

## Features

- **Interactive Gantt Chart Visualization** - Visual timeline representation of tasks and project schedules
- **Task Management** - Create, update, and manage tasks and sub-tasks with full CRUD operations
- **Auto Schedule Adjustment** - Automatically cascade and shift dependent tasks when task dates change
- **Task Status & Colors** - Organize tasks with custom status indicators and color coding
- **User Authentication** - Secure login with Firebase Authentication
- **Real-time Data Sync** - Live updates with Firebase Firestore for collaborative project management
- **Toast Notifications** - Real-time user feedback for all actions (success, error, info)
- **Responsive Design** - Built with Tailwind CSS and Material-UI for modern, adaptive UI
- **Rich Text Editing** - Format task descriptions with TipTap rich text editor
- **Date Range Constraints** - Subtask dates are validated to fall within parent task date ranges
- **Progress Tracking** - Visual progress bars for task completion status
- **Protected Routes** - Authentication-based access control to dashboard
- **State Management** - Redux Toolkit for predictable and centralized state management

## Tech Stack

- **Frontend Framework** - React 18 with Vite for fast development
- **Styling** - Tailwind CSS & Material-UI (MUI v7) for professional UI components
- **Backend/Database** - Firebase (Firestore & Authentication) for real-time data sync
- **State Management** - Redux Toolkit for centralized state and predictable updates
- **Rich Text Editor** - TipTap for advanced text formatting capabilities
- **Date Handling** - dayjs & date-fns for flexible date manipulation
- **Date Picker** - MUI X Date Pickers for native date selection
- **Routing** - React Router v7 for navigation and protected routes
- **Performance** - React Window for virtual scrolling of large task lists
- **UI Layouts** - React Split for resizable split pane layouts
- **Build Tool** - Vite with Fast Refresh for instant HMR
- **Linting** - ESLint with React plugin rules for code quality
- **Icons** - MUI Icons Material for consistent iconography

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

- **GanttChart** - Main Gantt chart visualization component with real-time Firestore integration
- **TaskList** - Displays tasks in a structured list with expand/collapse and edit capabilities
- **Timeline** - Timeline view with dynamic date indicators and zoom support
- **ProgressBar** - Visual task completion progress indicators
- **ZoomControls** - Controls for adjusting timeline granularity and view scale
- **TaskHeader** - Header component with task creation and auto-schedule toggle
- **NewTaskModal** - Comprehensive form for creating/editing tasks with status, colors, and date pickers
- **RichTextFormatter** - Enhanced text editing for task descriptions with formatting options
- **ToastContainer** - Notification system for user feedback on all actions

## Advanced Features

### Auto Schedule Adjustment

When enabled, automatically cascades and shifts dependent tasks when a task's dates change. This ensures the entire project timeline remains consistent without manual adjustments.

### Subtask Date Constraints

When creating or editing subtasks, date ranges are validated to ensure they fall within the parent task's date boundaries, maintaining logical project structure.

### Task Lifecycle Management

Full CRUD operations for tasks with real-time Firestore updates, allowing seamless multi-user collaboration on projects.

## Authentication

The application uses Firebase Authentication for secure user login. Protected routes ensure only authenticated users can access the dashboard.

## Real-time Updates

Tasks and project data are synced in real-time with Firebase Firestore, enabling collaborative project management across teams.

## User Feedback System

Toast notifications provide immediate feedback for all user actions including task creation, updates, deletions, and data synchronization events.

## Workflow Customization

The auto-schedule adjustment feature can be toggled on/off based on project needs, giving users flexibility in managing task dependencies.
