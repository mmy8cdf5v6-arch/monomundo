# Monomundo — Sprint 1 Prototype

Monomundo is an AI Decision Engine for travel. It is designed to help people make better travel decisions in less time rather than simply returning search results.

## Purpose

This prototype demonstrates the first complete product flow:

1. Capture a travel decision in natural language.
2. Show a brief, honest understanding state.
3. Present a primary recommendation, alternatives, transparent scoring, and local deterministic refinement.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality checks

```bash
npm run lint
npm run test
npm run build
npm run format
```

## Current limitations

- No AI model or external API is connected.
- No live travel, weather, pricing, booking, or map data is used.
- Refinement recognizes a deliberately small set of local keywords.
- Recommendations do not adapt beyond the included deterministic demo behavior.

All destinations, explanations, confidence labels, rankings, and Decision Scores are mock data created solely for this prototype. They must not be treated as scientific certainty or current travel advice.

## Unrelated project in this repository

`iktisat-defteri/` holds a separate, self-contained browser app (a Turkish
economics learning notebook). It shares no code with Monomundo, is not part of the
Next.js build, and is excluded from the lint and format checks above. It is stored
here only to keep its source alongside its owner's other work. See
[`iktisat-defteri/README.md`](iktisat-defteri/README.md).
