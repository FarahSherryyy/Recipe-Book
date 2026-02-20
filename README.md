# Recipe Book

A single-file React Recipe Management System with in-memory state, built with React, hooks, and Tailwind CSS.

## Features

- **Recipe management**: Add, edit, delete recipes (name, description, ingredients, instructions, cuisine, prep/cook time, servings, image URL)
- **Status tags**: ⭐ Favorite, 👀 To Try, ✅ Made Before (one-click cycle)
- **Search & filter**: By name, ingredient, cuisine; filter by status; max prep time slider
- **Multi-user**: Switch between Alice, Bob, Charlie; each has their own collection; share recipes to Community
- **Recipe rating & reviews**: Star rating (1–5) and text reviews on each recipe; average rating and review count on cards and in the detail modal; users cannot review their own recipes
- **Shopping list generator**: Select recipes via checkboxes on cards, then generate a combined, deduplicated shopping list in a modal; check off items as you shop; Clear list and Copy to clipboard
- **Weekly meal planner**: Meal Planner tab with a Mon–Sun grid and Breakfast / Lunch / Dinner slots; add recipes from your collection via a searchable picker; per-user plans; remove with ×
- **UI**: Dark mode, card grid, modals, sidebar filters, toasts, tabs (My Recipes | Shared | Community | Meal Planner), color-coded cuisines, mobile responsive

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
