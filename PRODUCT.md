# Product

<!-- impeccable:product-schema 1 -->

<!-- Provenance: written during VOC-008-T3 from facts already confirmed in docs/PRODUCT_VISION.md, AGENTS.md and the HUMAN-ACCEPTED VOC-008 packet. No separate interview was held; HUMAN ACCEPT of the VOC-008 planning packet is the compact confirmation required by backlog/VOC-008-T3.md. Nothing below is a new product decision. -->

## Platform

web

## Users

German-speaking adult learners of Spanish, starting at A1. The primary scene (confirmed by the user 2026-12-07) is a laptop at a desk in longer, focused sessions; phone use must keep working. They retrieve and produce Spanish rather than recognize it.

## Product Purpose

HablaFlow (working name; must stay easy to rename) is an adaptive Spanish learning application that prioritizes measurable real-world language competence over feature volume. The learner should understand, spontaneously produce, write and eventually speak Spanish. Learning effectiveness and reliability come before visual polish.

## Positioning

Active production and honest, deterministic feedback instead of recognition drills. The app should motivate through visible progress, beautiful transitions and real success moments (user decision 2026-12-07). No game system (XP, streaks, levels) for now; a game layer may be considered later as a separate product decision.

## Operating Context

Single learner, local-only state in the browser (localStorage). No accounts, backend, or sync. German UI copy with Spanish learning content. Routes are one per modality: Today `/`, Review `/review`, Learn `/learn`, Listen `/listen`, and Typed Production `/write` (user-facing name "Schreibübung").

## Capabilities and Constraints

- 60 source-controlled A1 items with durable IDs; productive schedule shared by Review and Typed Production.
- Typed Production grades only against stored accepted forms and never claims to judge arbitrary valid Spanish; it never uses fuzzy matching or AI.
- Not optimized for streaks, XP, or time-in-app. Dark mode, custom keyboards, and broad rebranding are out of current scope.
- Spanish variety: European Spanish as the model; Latin American forms always accepted and explained („In Lateinamerika sagt man …“); scenes across Spain and Latin America with emphasis on Costa Rica, Panamá, the Caribbean and Nicaragua (human decision 2026-12-08, ADR-010). Undecided: AI conversation provider.

## Brand Commitments

Working name HablaFlow. Visual world „Cartel de la Movida“ (chosen by the user 2026-12-07, replaces the former "Mediterranean Modern"): every learning unit is a scene with its own full-strength poster color; learning content sits on calm white paper sheets; ink-black type and controls; condensed poster display type. See UI-003 and DESIGN.md.

## Evidence on Hand

Real A1 content in `src/data/content/`; accepted specs under `specs/`; ADR-005 and ADR-006 in `docs/decisions/`. No real user data, testimonials, or metrics exist and none may be invented.

## Product Principles

1. Retrieval before reveal: the learner produces before seeing an answer.
2. Honest feedback: never claim certainty the system does not have.
3. Small, verifiable slices over feature volume.
4. Do not overcorrect learners; separate content errors from writing-form attention.

## Accessibility & Inclusion

Mobile layout (320px and up), keyboard operation, visible focus, screen-reader announcements, touch targets of at least 44px, and no color-only status are required on every learner-facing surface.
