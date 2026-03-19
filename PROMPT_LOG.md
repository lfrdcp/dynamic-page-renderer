# 🤖 Prompt Log — Dynamic Page Renderer

This document records how AI (Claude) was used to assist in building this project.

---

## 1. Architecture Design

**Tool:** Claude (claude.ai)

**Prompt:**
> "I need to build a Next.js App Router project that acts as a Dynamic Page Renderer. It reads from a data.json that mimics a Headless CMS. It should have a PageBuilder component that iterates the blocks and renders the correct React component based on the `type` field. Unknown types should NOT crash the app. What architecture do you recommend?"

**AI Response Summary:**
Claude recommended a registry pattern — a `COMPONENT_REGISTRY` object mapping type strings to React components. Unknown types fall through to an `UnknownBlock` fallback component. This prevents crashes and gives clear warnings in the console.

---

## 2. Unit Test Suite Generation (AI Twist)

**Tool:** Claude (claude.ai)

**Prompt:**
> "Generate a comprehensive Jest + React Testing Library unit test suite for a `PageBuilder` component. The component receives an array of blocks like `[{ type: 'hero', props: {...} }]` and renders them. The critical requirement is: if a block has an unknown type like 'slider' that isn't registered, the app MUST NOT crash. Cover: known blocks, unknown blocks, edge cases (empty array, undefined props, null type, case-insensitive types)."

**AI Response Summary:**
Claude generated 13 test cases organized in 3 `describe` blocks:
- Known blocks (hero, pricing, features, multiple)
- Unknown/unregistered types (slider, carousel, null, undefined)
- Edge cases (empty array, missing props)

**Key insight from AI:** Testing that `expect(() => render(...)).not.toThrow()` is the right pattern for crash-safety tests.

---

## 3. Docker Configuration

**Tool:** Claude (claude.ai)

**Prompt:**
> "Create a production-ready Dockerfile for a Next.js 14 app using multi-stage builds, and a docker-compose.yml that exposes it on port 3000. Include a non-root user for security and a healthcheck."

**AI Response Summary:**
Claude generated a 3-stage Dockerfile (deps → builder → runner) using the Next.js standalone output mode, with a non-root `nextjs` user and a `wget`-based healthcheck in docker-compose.

---

## 4. LCP Optimization (Part A reference)

**Tool:** Claude (claude.ai)

**Prompt:**
> "The marketing team uploaded a 5MB hero image killing our LCP score. We can't delete it. What 3 Next.js techniques mitigate this?"

**AI Response:**
1. `next/image` with `priority` prop → auto WebP/AVIF conversion + preload injection
2. Responsive `sizes` + `srcSet` → serve device-appropriate image size
3. `fetchpriority="high"` + `<link rel="preload">` in layout head

---

## Summary

| Task | AI Tool | Prompt Type |
|------|---------|-------------|
| Architecture design | Claude | Open-ended design question |
| Unit test generation | Claude | Specification-driven |
| Docker setup | Claude | Best practices request |
| LCP optimization | Claude | Scenario-based |

All generated code was reviewed, understood, and integrated manually into the project.
