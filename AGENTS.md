# AGENTS.md

## Project Overview

Multi-subject knowledge graph browser (Finder-style column view) for Chinese K-12 curriculum. Covers Chinese (语文), Math (数学), English (英语), and Physics (物理).

## Commands

```bash
pnpm dev      # Start dev server on port 3000 (exposed to 0.0.0.0)
pnpm build    # Production build to dist/
pnpm lint     # Type check (tsc --noEmit)
pnpm clean    # Remove dist/ and server.js
```

## Package Manager

Use `pnpm`. Do not use npm or yarn.

## Architecture

- **Entry point**: `src/main.tsx` -> `src/App.tsx`
- **Path alias**: `@/*` maps to repo root
- **Data source**: JSON files at root (`语文.json`, `数学.json`, etc.) with TreeNode structure
- **Data modules**: `src/data/treeData.ts` (tree structures + id/node maps), `src/data/nodeDetails.ts` (quiz content)

## Tech Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4 (via `@tailwindcss/vite` plugin)
- Motion (framer-motion) for animations
- Lucide React for icons

## Key Types

```typescript
interface TreeNode {
  id: string;
  nr: string;      // Display text
  name: string;
  children?: TreeNode[];
  leaf?: "1" | "0"; // "1" = leaf node
  // ... other fields
}
```

## Notes

- `vite.config.ts` has special HMR handling for AI Studio (`DISABLE_HMR` env var) - do not modify
- No test framework configured
- No CI/CD workflows
