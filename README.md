# Aegis Counsel | Student Action Center

A lightweight, high-performance, and production-ready full-stack application designed to help academic counselors quickly monitor student priorities, manage tasks, review unread messages, and understand overall student urgency levels.

---

## Table of Contents
1. [Project Directory Structure](#project-directory-structure)
2. [Architecture Overview](#architecture-overview)
3. [Setup & Run Instructions](#setup--run-instructions)
4. [API Contract Specifications](#api-contract-specifications)
5. [Performance & Tradeoff Decisions](#performance--tradeoff-decisions)

---

## Project Directory Structure

```text
Student-Action-Center/
├── backend/                  # Node.js/Express in TypeScript
│   ├── src/
│   │   ├── controllers/      # Route logic handlers (studentController, taskController)
│   │   ├── middleware/       # Custom middleware (logger, requestId, errorHandler)
│   │   ├── routes/           # Router mappings (studentRoutes, taskRoutes)
│   │   ├── types/            # TypeScript declaration overrides (express.d.ts)
│   │   ├── app.ts            # App initialization (middleware, routing setups)
│   │   ├── index.ts          # Server listener entrypoint (app.listen)
│   │   └── mock-data.ts      # Statically exported database arrays
│   ├── tsconfig.json
│   └── package.json
│
├── frontend/                 # React 19 in TypeScript + Vite
│   ├── src/
│   │   ├── components/       # Component-driven layouts (PriorityBadge, TaskList, etc.)
│   │   ├── tests/            # Vitest unit test suites
│   │   ├── App.tsx           # State engine & dashboard orchestrator
│   │   ├── types.ts          # TypeScript shared data models
│   │   └── index.css         # Modern styling rules (Glassmorphism & animations)
│   ├── vite.config.ts        # Vite configuration with Vitest setup
│   └── package.json
│
└── README.md                 # Project instructions & specifications
```

---

## Architecture Overview

This project implements a clean **modular structure** that decouples concerns across layers:

### 1. Decoupled Express App vs. Listener
We split the Express server context creation into `backend/src/app.ts` and the HTTP listener starting point into `backend/src/index.ts`. This design allows test runners to query `app` instances on ephemeral ports via Supertest without resource/port locking conflicts (`EADDRINUSE`) when the dev server is active.

### 2. Route-Controller Separation
Endpoints are mapped cleanly in individual router files inside `backend/src/routes/` which delegate request processing to specialized business logic handlers in `backend/src/controllers/`.

### 3. Diagnostically Traced Middleware Stack
- **Request ID Middleware**: Automatically tags every incoming request with a unique UUID (`X-Request-ID`). If the header is missing, Node's built-in cryptographic library generates it.
- **Structured HTTP Logger**: Computes process duration in milliseconds and logs requests, response codes, IP addresses, and request IDs to `stdout`.
- **Global Error Interceptor**: Intercepts unhandled exceptions, prints stacks, and formats unified 500 JSON responses embedding the corresponding `requestId`.

### 4. Component-Driven Frontend React Architecture
- State management and API networking are unified in `App.tsx`.
- Navigational links use an elegant **Hash Router** (`#/student/:id`) which updates state dynamically upon `hashchange` browser events.
- Individual visual widgets reside in standalone, reusable TSX files inside `frontend/src/components/`.

---

## Setup & Run Instructions

Ensure [Node.js](https://nodejs.org) (v18+) is installed.

### 1. Backend Setup & Run

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Build the TypeScript files
npm run build

# Start the compiled production build
npm run start

# Alternatively, start in watch/development mode
npm run dev

# Run automated integration test suites
npm run test
```

### 2. Frontend Setup & Run

```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install

# Start the Vite local development server (runs on http://localhost:5173/ or 5174)
npm run dev

# Compile production bundle assets (dist/)
npm run build

# Run automated unit/component tests
npm run test
```

---

## API Contract Specifications

### Diagnostic Header
All response envelopes carry the `X-Request-ID` header. Include this ID when querying logs to isolate failures.
```text
X-Request-ID: f52517d9-f5e0-486a-8f43-b296cd79db0e
```

### 1. GET /students/:id/action-center
Retrieves comprehensive workspace statistics, profile summaries, task lists, and unread communication counts for a given student.

- **URL Parameter**: `id` (e.g. `stu_001`, `stu_002`, `stu_003`)
- **Status Codes**:
  - `200 OK` on success.
  - `404 Not Found` if student ID does not match.
- **Success Response JSON Example**:
```json
{
  "student": {
    "id": "stu_001",
    "name": "Maya Patel",
    "email": "maya.patel@school.edu",
    "grade": 11,
    "gpa": 3.2,
    "counselorId": "csl_001",
    "enrollmentStatus": "at_risk"
  },
  "tasks": [
    {
      "id": "tsk_001",
      "studentId": "stu_001",
      "title": "Submit FAFSA application",
      "description": "Deadline is approaching. Student has not started the form.",
      "status": "todo",
      "priority": "urgent",
      "dueDate": "2026-06-05",
      "createdAt": "2026-05-13T14:00:00Z",
      "updatedAt": "2026-05-13T14:00:00Z"
    }
  ],
  "unreadMessagesCount": 2,
  "messages": [
    {
      "id": "msg_001",
      "studentId": "stu_001",
      "from": "Mrs. Thompson (Math)",
      "subject": "Maya missing assignments",
      "preview": "Maya has not submitted the last three homework sets...",
      "read": false,
      "receivedAt": "2026-05-30T08:30:00Z"
    }
  ]
}
```

### 2. PATCH /tasks/:taskId/status
Updates the status column for a specific task.

- **URL Parameter**: `taskId` (e.g. `tsk_001`)
- **JSON Request Body**:
```json
{
  "status": "in_progress" // Must be one of: "todo", "in_progress", "completed"
}
```
- **Status Codes**:
  - `200 OK` on success.
  - `400 Bad Request` if status parameter is missing or invalid.
  - `404 Not Found` if task ID does not exist.
- **Success Response JSON Example**:
```json
{
  "id": "tsk_001",
  "studentId": "stu_001",
  "title": "Submit FAFSA application",
  "description": "Deadline is approaching. Student has not started the form.",
  "status": "in_progress",
  "priority": "urgent",
  "dueDate": "2026-06-05",
  "createdAt": "2026-05-13T14:00:00Z",
  "updatedAt": "2026-06-03T04:34:27.762Z"
}
```

---

## Performance & Tradeoff Decisions

### 1. In-Memory Mock Database
- **Decision**: Mock arrays inside `mock-data.ts` are mutated directly in-memory when updating statuses.
- **Tradeoff**: Extremely fast reading/writing performance with zero external query latencies. However, modifications do not persist across server reloads and are shared globally across users. This is ideal for demonstrations and sandboxes but requires swapping mock-data modules for ORM databases (e.g. Prisma or TypeORM) in full production environments.

### 2. Lightweight Client-Side Hash Routing
- **Decision**: Implemented client-side navigation using standard hash tracking (`window.location.hash`).
- **Tradeoff**: Instant navigation transitions, bookmarkable URLs, and a lightweight bundle size without introducing heavy third-party routing packages. However, standard browser path manipulation hooks (such as pushState history cleaner paths) are not utilized.

### 3. ESM Stricter Native Extensions (`--moduleResolution nodenext`)
- **Decision**: Module compiles directly as ESM (`"type": "module"`) requiring relative imports to end with explicit file extensions (e.g., `import app from './app.js'`).
- **Tradeoff**: Aligns with modern production JavaScript runtime environments, enabling tree-shaking, verbatim module loading, and faster dependency resolution. However, it requires developer familiarity with standard strict file import suffixes.
