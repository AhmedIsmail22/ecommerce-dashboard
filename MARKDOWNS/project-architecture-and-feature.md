# Project Architecture & Feature Blueprint Guide for AI Assistants

You must strictly follow the architectural patterns, folder structure, and technical constraints defined in this document whenever you are asked to create, modify, or extend features in this codebase.

---

## 1. Architectural Overview
This project follows a **Feature-Based (Modular) Architecture**. Instead of grouping files by technical types (e.g., putting all hooks in one folder, all types in another), code is grouped by domain/business feature under the `@/features` directory. 

Global, reusable code lives in top-level shared directories (`@/components`, `@/context`, `@/hooks`).

---

## 2. Directory Structure

Your file placement must strictly map to this hierarchy:

```text
src/
├── components/             # Global, domain-agnostic UI Components
│   ├── Spinner.tsx
│   ├── Pagination.tsx
│   └── ConfirmDialog.tsx
├── context/                # Global React Contexts
│   └── SidebarContext.tsx  # Manage layout/sidebar states
├── features/               # Feature-based modules (The Core)
│   └── [feature-name]/     # e.g., categories, products, orders
│       ├── components/     # Feature-specific sub-components
│       ├── types.ts        # TypeScript interfaces/types for this feature
│       ├── [feature]Service.ts # API fetch/axios abstractions
│       ├── use[Feature]s.ts    # React Query hooks for fetching/queries
│       ├── use[Feature]Mutations.ts # React Query mutations (create/update/delete)
│       └── [Feature]Modal.tsx  # Form modals for adding/editing
└── pages/                  # Main route views/layouts that assemble features