---
name: bonde-docs
description: Documentation for Bonde, the all-in-one Shopify app for bundles, subscriptions, upsells, and loyalty.
---

# Bonde documentation instructions

## About this project

- This repo is getbonde.com: the Bonde marketing site (app/(marketing), root URLs) AND the merchant docs (app/docs, /docs URLs). These instructions are about the docs content; marketing copy lives in `lib/features.ts` and `app/(marketing)/page.tsx`
- Built on Next.js (App Router) + [Fumadocs](https://fumadocs.dev); see `README.md` for layout and deployment
- Pages are MDX files with YAML frontmatter (`title`, `description`) in `content/docs/`; page URLs mirror the folder path under `/docs` (e.g. `content/docs/bundles/build-a-box.mdx` → `/docs/bundles/build-a-box`). Internal links must start with `/docs/`
- Sidebar order and section titles live in `meta.json` files next to the pages
- Use the Mintlify-style components from `components/mdx.tsx` in content: `Note`, `Warning`, `Tip`, `Steps`/`Step`, `Card`, `Columns` — they're registered globally, no imports needed in MDX
- Run `npm run dev` to preview locally; `npm run build` catches broken internal links and invalid MDX

## Terminology

- **Bundle**: A product pack (single product, multi-product, or build-a-box)
- **Subscription**: A recurring order with automatic billing
- **Upsell**: A product offer displayed at various touchpoints
- **Sidebar cart**: The cart drawer that slides in from the side
- **Store credit**: Shopify's native credit system used for rewards
- **Selling plan**: Shopify's term for subscription configuration

## Feature areas

| Area | Description |
|------|-------------|
| Bundles | Single product packs, multi-product bundles, build-a-box |
| Subscriptions | Recurring orders, customer portal, order consolidation |
| Upsells | Product page, cart, checkout, post-purchase offers |
| Sidebar cart | Cart drawer with upsells and bundle grouping |
| Loyalty | Store credit rewards and referral programs |
| Emails | Automated subscription notifications |

## Style preferences

- Use active voice and second person ("you")
- Keep sentences concise—one idea per sentence
- Use sentence case for headings
- Bold for UI elements: Click **Settings**
- Code formatting for file names, commands, paths, and code references
- Reference Shopify admin paths as: **Online Store > Themes > Customize**

## Content boundaries

- Document merchant-facing features only. Never document or mention the retired AI Strategist — it is switched off and is not a Bonde feature
- Don't document internal admin features or agency-only tools
- Don't include implementation details or code references
- Focus on how to use features, not how they work internally

<<<<<<< ours
## Finished work gets merged, not parked

- Finished, verified work lands on `main` in the same session. If it went through a PR, the session that opened the PR merges it once the checks pass (`gh pr merge --squash --delete-branch`), confirms the deploy and removes its worktree. A PR is never left for Danny to merge (2026-11-03: "if a fix is ready it gets merged automatically").
- Only four things stay open for him: anything that starts spend, anything sent to a client or prospect, a DB schema change, a secret. The PR body says which one.
- A PR that will not merge is closed with a one-line reason. Open PRs go stale, conflict and hide what is live (2026-11-05: more than a dozen were sitting across the Conspire repos).
- Before ending a session, `gh pr list --author @me` shows nothing of yours open here except those four cases. Before starting, look at what is already open and finish or close what is yours to finish.
=======
<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
>>>>>>> theirs
