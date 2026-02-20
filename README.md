# Recipe Book

A single-file React Recipe Management System with in-memory state, built with React, hooks, and Tailwind CSS.

## Features

- **Recipe management**: Add, edit, delete recipes (name, description, ingredients, instructions, cuisine, prep/cook time, servings, image URL)
- **Status tags**: ⭐ Favorite, 👀 To Try, ✅ Made Before (one-click cycle)
- **Search & filter**: By name, ingredient, cuisine; filter by status; max prep time slider
- **Multi-user**: Switch between Alice, Bob, Charlie; each has their own collection; share recipes to Community
- **UI**: Dark mode, card grid, modals, sidebar filters, toasts, tabs (My Recipes | Shared | Community), color-coded cuisines, mobile responsive

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Tech

- React 18 + hooks
- Tailwind CSS v4
- Vite
- No backend; all state in memory (useState/useReducer)
