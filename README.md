# Mask Engine · 面具引擎

Mask Engine analyzes the six personality masks people wear across context — work, romance, internet, family, public, private — and surfaces the hidden desires, defensive patterns, and emotional suppression that hold them in place. Bilingual (EN / 中文), dark/light, applies a custom psychological brand (Fraunces display + Manrope body + JetBrains Mono on deep ink-black `#08070d` with mask-violet primary `#9d6fff` plus suppression-crimson, charisma-gold, hidden-cyan, defense-amber, and rose accent codes; Noto Serif SC for Chinese display). Hero centerpiece: an animated SVG mask-orbit showing six masks circling a central "self" node. Eight modules: M1 Six Masks (six cards: work, romance, internet, family, public, private), M2 Personality Heatmap (12 traits × 6 contexts), M3 Mask Switching Graph (radial transition diagram with cost-coloured edges + transition cost list), M4 Hidden Desire Detection (8 archetypes — validation, escape, dominance, intimacy, recognition, safety, transgression, vanishing — each with surface vs. latent indicators), M5 Defensive Behavior Patterns (7 patterns with cost/benefit), M6 Emotional Suppression Index (interactive 3-slider model with saturating-exponential accumulation and predicted breach window), M7 The Mirror Engine (5 multi-paragraph canned probes — work-romance mismatch, internet-vs-real divergence, defensive-pattern pre-mortem, suppression-fatigue curve, mask-shedding disclaimer — plus free-text heuristic fallback that detects context, suppression, defensive, and desire vocabulary), M8 Guardrails (explicit refusal of "true self" essentialism, personality-test determinism, "unmask others" framing, manipulation playbooks, and infinite-AI-generation slop).

## Links

- **Live:** [mask-engine.psyverse.fun](https://mask-engine.psyverse.fun)
- **Vercel:** https://mask-engine.vercel.app
- **GitHub:** https://github.com/gewenbo888/mask-engine

## Stack

Plain HTML, CSS, vanilla JavaScript. No build step. Bilingual via `[data-lang]` + CSS attribute selectors. Light/dark via `[data-theme]`. Fraunces display, Manrope body, JetBrains Mono mono, Noto Serif SC for Chinese display. All diagrams inline SVG. JS verified with `node --check`.

## About

Part of the [Psyverse](https://psyverse.fun) portfolio by [Gewenbo](https://psyverse.fun) — first of ten AI-native psychology platforms exploring identity, desire, emotion, dreams, attraction, and social behavior. Companion to [Attraction Lab](https://attraction-lab.psyverse.fun), [Dream Foundry](https://dream-foundry.psyverse.fun), [Parallel Life](https://parallel-life.psyverse.fun), [Internet Tribes](https://internet-tribes.psyverse.fun), [Persona Engine](https://persona-engine.psyverse.fun), [Desire Atlas](https://desire-atlas.psyverse.fun), [Life Cinematic](https://life-cinematic.psyverse.fun), [Social Temperature](https://social-temperature.psyverse.fun), and [Chaos Simulator](https://chaos-simulator.psyverse.fun).
