# Opsmith CookCraft — Clickable Prototype

An AI-assisted cookbook authoring tool for Progress Chef. This is a **scripted demo prototype** — no real backend, no real LLM, no persistence.

## What Each Screen Does

| # | Screen | Purpose |
|---|--------|---------|
| 1 | **Landing** | Empty state with a "New Cookbook" CTA — gives the demo a deliberate starting point |
| 2 | **Intent Capture** | Textarea + preset chips to capture plain-English intent for what the cookbook should do |
| 3 | **Code + Explanation** | Side-by-side view: Ruby code with syntax highlighting + plain-English explanation, actions list, and attribute table |
| 4 | **Sandbox + PR** | Staggered test-runner animation demonstrating ephemeral sandbox validation, then a PR preview card |
| 5 | **Success** | Completion summary with timeline showing the full flow from generation to PR |

## Running Locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Swapping Presets

Edit `src/presets.js` — that's the only file you need to touch. Each preset object contains:

- `chipTitle` — label shown on the preset chip  
- `prompt` — full text injected into the textarea  
- `recipeCode` — Ruby code shown in the code pane  
- `plainEnglish` — summary paragraph  
- `actions` — bullet list of what the cookbook does  
- `attributes` — table of attribute precedence  
- `tests` — test names shown in the sandbox runner  
- `prTitle`, `prRepo`, `prBranch`, `prLinesAdded`, `prLinesRemoved` — PR metadata  

Add a new object to the array and it will appear as an additional preset chip automatically.

## Known Limitations

- **Code editor is illustrative only.** Edits to the Ruby code in Screen 3 don't re-trigger AI output or affect downstream screens.
- **"View PR on GitHub" is a no-op.** This is intentional — there is no real GitHub integration.
- **"Import Ansible playbook" is disabled.** The tooltip says "Coming in v1.1" — this is part of the scripted demo.
- **No routing.** The app uses a single `useState` to switch between 5 screens. Refreshing the page resets to the landing screen.
- **No persistence.** Nothing is saved between sessions.

## Tech Stack

- React 18+ (functional components, hooks)
- Vite dev server
- Tailwind CSS v4 (CSS-based theme configuration)
- Framer Motion (screen transitions, test-runner animation)
- prism-react-renderer (Ruby syntax highlighting)
- lucide-react (icons)
