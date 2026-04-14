# React Assignment — Todo List & Dynamic Form Builder

A React application built with Vite featuring two independent modules: a filterable, paginated Todo List and a Dynamic Form Builder with a live preview page.

---

## Setup Instructions

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/FarhanGalib/QuestionPro-Assignment.git
cd QuestionPro-Assignment

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be running at `http://localhost:5173`.

### Other Available Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the development server         |
| `npm run build`   | Build for production                 |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint                           |

---

## Routes

| Path            | Page                  |
| --------------- | --------------------- |
| `/todos`        | Todo List             |
| `/form-builder` | Dynamic Form Builder  |
| `/form-preview` | Form Preview & Submit |

---

## Tech Stack

- **React 19** — Functional components with hooks
- **React Router v7** — Client-side routing
- **TanStack React Query v5** — Server state management and filter state persistence
- **Vite** — Development tooling and bundler
- **CSS Modules** — Scoped, modular component styles
- **react-toastify** — Toast notifications

---

## Approach & Architecture

### Project Structure

```
src/
├── components/
│   ├── Layout/         # Shared nav layout (Outlet wrapper)
│   ├── Pagination/     # Reusable pagination component
│   ├── TodoFilters/    # Filter bar (user, status, search)
│   └── TodoItem/       # Single todo row
├── hooks/
│   ├── useTodos.js         # React Query fetchers for todos & users
│   ├── useTodoFilters.js   # Filter state managed via React Query cache
│   └── useFormBuilder.js   # Form config state with localStorage sync
├── pages/
│   ├── Todos/          # Todo list page
│   ├── FormBuilder/    # Form builder page
│   └── Preview/        # Form preview & submission page
└── services/
    └── api.js          # JSONPlaceholder API calls
```

---

### Feature 1: Todo List

**Data Fetching**

Todos and users are fetched from the [JSONPlaceholder API](https://jsonplaceholder.typicode.com) using two separate React Query hooks (`useTodos` and `useUsers`). A `staleTime` of 5 minutes is set globally so the data is cached and not re-fetched on every navigation. A `userId → name` map is derived with `useMemo` to resolve the user name for each todo row.

**Filtering & Search**

Filtering by user, status (Completed / Pending), and text search is handled entirely client-side using `useMemo`, since all 200 todos are loaded at once. The filters are applied in a chain: user filter → status filter → search filter.

**Filter Persistence (without localStorage)**

Instead of storing filter state in `localStorage` or component state (which resets on unmount), filters are stored directly in the **React Query cache** under a dedicated query key (`["todo-filters"]`). The `useTodoFilters` hook sets `staleTime: Infinity` and `gcTime: Infinity` on this "query", which means the filter values stay in memory for the entire session and survive navigation between pages. Since this state lives in the global React Query client, navigating away and back restores filters exactly as they were — without a page refresh.

**Pagination**

Basic pagination is implemented with a `PAGE_SIZE` of 10. The current page is stored as part of the filter state (also persisted in the React Query cache). Changing any filter resets the page back to 1. Total pages are computed from the filtered result count.

---

### Feature 2: Dynamic Form Builder

**Building the Form**

The Form Builder page lets users define a form by:

- Setting a form title
- Adding fields, each with a label, input type, optional placeholder, and a required toggle
- Reordering fields (move up / move down)
- Removing fields
- Specifying dropdown options for `select`, `radio`, and `checkbox` field types

Supported input types: `text`, `email`, `number`, `password`, `textarea`, `select` (dropdown), `checkbox`, `radio`, and `date`.

**State & Persistence**

All form configuration is managed by the `useFormBuilder` hook using React `useState`. The hook reads the initial state from `localStorage` on mount (via a lazy initializer) and exposes a `saveForm()` function that serializes the current config to `localStorage`. When the user clicks "Save & Preview", the config is saved and the user is navigated to `/form-preview`.

**Validation**

Before saving, each field is validated: a label is required for all fields, and `select`, `radio`, and `checkbox` fields must have at least one non-empty option. Errors are shown inline per field.

**Form Preview & Submission**

The Preview page reads the saved form config from `localStorage` (again through `useFormBuilder`) and renders each field dynamically based on its `type`. Required fields are validated on submit. On a successful submission, the collected form data is printed to the browser console as a plain object (keyed by field ID), and a success toast is shown.
