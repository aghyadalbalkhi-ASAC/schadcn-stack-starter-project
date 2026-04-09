# 🚀 React Starter (Feature-Based Architecture)

A modern, scalable React starter template built with a **feature-based architecture** and clean separation of concerns.

Designed for building **large-scale frontend applications** using modern tools and best practices.

---

## 🧱 Tech Stack

### ⚙️ Core

- React 19
- TypeScript
- Vite
- React Router 7

### 🎨 UI & Styling

- Tailwind CSS v4
- shadcn/ui
- AG Grid (complex tables)
- Lucide React (icons)
- DotLottie (animations)

### 🌐 Data & State

- TanStack Query v5 (server state)
- Axios (HTTP client)
- Jotai (client/UI state)

### 🧾 Forms & Validation

- React Hook Form
- Zod (schema validation)

### 🔐 Authentication

- Custom backend-driven auth (JWT + refresh tokens)

### 🌍 Internationalization

- react-intl

### 🧹 Code Quality

- ESLint
- Prettier
- lint-staged
- Husky / Lefthook

### 🧪 Testing

- Vitest
- React Testing Library
- MSW

---

## 🏗️ Architecture

This project follows a **feature-based architecture** inspired by Feature-Sliced Design.

The goal is to keep the codebase:

- scalable
- maintainable
- easy to navigate
- easy to extend

---

### 📁 Structure

```
src/
  app/
  pages/
  features/
  widgets/
  shared/
  i18n/
```

---

## 🧠 Architecture Layers

### app/ — Application Bootstrap

Responsible for starting and configuring the app.

Includes:

- providers (React Query, Intl, etc.)
- router setup
- layouts
- global styles
- environment config

**Rule:** No business logic here.

---

### pages/ — Route Entry Points

Each page represents a route (screen).

Examples:

```
pages/jobs/page.tsx
pages/users/page.tsx
```

Responsibilities:

- compose features and widgets
- define layout structure

**Rule:** Pages must stay thin.

---

### features/ — Business Logic (Core Layer)

This is the most important part of the app.

A feature represents a **business capability**, such as:

- jobs
- users
- documents
- auth

Each feature is **self-contained** and contains everything needed for that domain.

---

### widgets/ — Composed UI Blocks

Reusable UI sections built from multiple components.

Examples:

- sidebar
- header
- dashboard sections

---

### shared/ — Reusable Generic Code

Contains code that is **not tied to any domain**.

Examples:

- API client
- UI primitives (Button, Input)
- utilities
- shared hooks
- constants

**Rule:** If it is domain-specific → it does NOT belong here.

---

### i18n/ — Localization

Handles translations and locale configuration.

---

## 🧩 What is a Feature?

A **feature** is a complete unit of business functionality.

Example: the `jobs` feature includes:

- API calls
- data fetching & mutations
- validation
- UI (tables, forms, dialogs)
- business rules

Instead of spreading this logic across multiple folders, everything is grouped together.

---

## 📁 Feature Structure

```
features/jobs/
  api/
  hooks/
  model/
  ui/
  index.ts
```

### api/

Handles backend communication.

### hooks/

Encapsulates logic using React hooks (React Query, mutations, etc.).

### model/

Defines types, schemas, and local state.

### ui/

Contains feature-specific UI components.

### index.ts

Public API of the feature.

**Rule:** Always import from here.

---

## 🧪 Feature Example: Jobs CRUD

### Usage

```tsx
import { JobsTable, JobForm } from '@/features/jobs'

export default function JobsPage() {
  return (
    <div>
      <h1>Jobs</h1>
      <JobForm />
      <JobsTable />
    </div>
  )
}
```

---

## 🔁 Data Flow

```
app → pages → features → shared
```

- pages compose
- features implement
- shared supports

---

## 🧠 State Management

- Server state → TanStack Query
- Client/UI state → Jotai

**Rule:** Do not duplicate server data in Jotai.

---

## 📡 API Layer

- Shared Axios client:

```
shared/api/client.ts
```

- Feature-specific endpoints:

```
features/*/api/
```

---

## 🧾 Forms & Validation

- React Hook Form + Zod
- Schemas live in `model/`

---

## 📊 Tables

- AG Grid → complex tables
- shadcn/ui → simple tables

---

## 🌍 Internationalization

```
i18n/messages/
  en.json
  ar.json
```

---

## ⚙️ Environment Variables

```
VITE_API_BASE_URL=http://localhost:3000/api
VITE_APP_NAME=React Starter
```

- Must start with `VITE_`
- Do not commit `.env`

---

## 🚀 Getting Started

```bash
git clone <your-repo-url>
cd <project-folder>
npm install
cp .env.example .env
npm run dev
```

---

## 🧪 Testing

```bash
npm run test
```

---

## 🧹 Lint

```bash
npm run lint
```

---

## 📦 Deployment

- SPA (Vite)
- Netlify-compatible routing

---

## 🧭 Principles

- Feature-first architecture
- Separation of concerns
- Minimal global state
- Strong typing

---

## 👨‍💻 Purpose

Bootstrap scalable React apps fast with modern best practices.

---

> If unsure where code belongs → **put it inside the feature first.**
