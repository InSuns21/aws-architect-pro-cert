# AGENTS.md

## UI Rules

- Do not add explanatory helper copy that restates what the control already implies (e.g. "optional", "works without selection", "failure falls back to X"). Prefer clear labels and option text; surface status in results when needed, not as instructional paragraphs under every field.
- Keep UI copy concise. Avoid tutorial-style descriptions unless the user explicitly asks for onboarding help.
- Base font: BIZ UDPGothic (Google Fonts, local font fallback). Avoid excessive cards, borders, badges and decorative nesting. Use typography, whitespace and tables.
- Responsive, keyboard accessible; use semantic HTML, visible focus, sufficient contrast; no color-only status. UI copy rules do not constrain detailed teaching explanations.
- Use meaningful AWS diagrams where useful: SVG with title/desc, labeled arrows, account/Region/AZ/VPC boundaries as appropriate, accessible alt text. Never imply an impossible network route or synchronous replication. Prefer AWS Architecture Icons if licensing and versions are verified; otherwise labeled original schematic SVGs.

## Content

- SAP-C03 (since 2026-11-17), not C02. Audience: renewal candidates with baseline AWS knowledge. Explain trade-offs and constraints rather than elementary definitions.
- Verify every technical claim against current AWS primary documentation; record URL, access date and relevant official task/skill. Avoid volatile quota/pricing numbers unless necessary and verified. No real exam dumps; original questions only.
- Include decision tables, representative architecture, service selection, failure modes, one/multiple-answer questions, every option's rationale, official citations. Separate scored practice percentages from AWS scaled scores.
- Each day is independently understandable; glossary where necessary. Avoid unnecessary service trivia; emphasize C03 changes.

## Parallel work protocol

1. Read plan/README.md and the target plan/DAY-XX.md. Claim only one unclaimed day by moving the file to plan_progress/ in a small PR; merge claim before writing. If conflict, re-check main. Never overwrite someone else's claim.
2. Use a separate branch from current main, e.g. lesson/day-XX; each day owns docs/content/XX.json and docs/diagrams/XX/ plus its own plan file. No editing shared app/manifest unless assigned separate infrastructure work. Multiple days may be implemented concurrently.
3. Follow schema in plan/README.md; run python3 scripts/validate.py and browser checks. Verify questions, options, citations, diagrams, mobile, keyboard; report any unperformed check. Do not mark complete until criteria pass.
4. Move the claim to plan_done/ only in the implementation PR after verification, include actual source audit, tests, and PR reference; merge after CI/review. Never claim unverified completion. On abandonment move back to plan/ with reason.

## Flashcards / 一問一答

- Standard topic days 02–14 and 16–26: at least 20 original cards each, 480 total. Cards live inside that day's JSON as flashcards array; all cards have unique IDs, concise prompt, answer, distinction, task and primary sources with checked dates. Other days may add distinct cards without duplicating the core set.
- Focus on discriminating facts: ordering scope, policy evaluation, endpoint/replication limitations, pricing dimensions, service capability/constraints, RTO/RPO and typical confusion. Avoid arbitrary volatile numbers; if essential, verify against AWS. One fact per card.
- Use REFERENCES.md for third-party learning design and coverage, not copied content or authority over AWS docs. Record research in each plan completion note.

## Service reference

- docs/services.json is a fixed initial index (draft study notes), not a shared editing target for lesson workers. Each owning day expands its entries in its own lesson JSON `services` array: {id,detail,sources}. Detail must distinguish conceptual understanding, memorization, common distractors, limitations, availability, cost dimensions and trade-offs. Verify with AWS docs, add the associated flashcards. Audit omitted in-scope services against official list and propose additions separately.

## Official diagram assets (required)

- Use official [AWS Architecture Icons](https://aws.amazon.com/architecture/icons/) for all AWS service symbols, preferably the current 2026-07-31 official package. Do not redraw, recolor, or use emojis instead of available AWS icons. The initial sample uses unmodified AWS-generated PNGs from [AWS Icons for PlantUML v23.1](https://github.com/awslabs/aws-icons-for-plantuml/tree/v23.1), with attribution; migrate to the latest package when available. External SVG image references may fail in img context, so embed unchanged icon bytes in SVG as data URIs. Document package version, source, copyright/license and icon IDs in the diagram audit. Use labeled arrows and appropriate AWS account/Region/AZ/VPC boundaries; non-AWS conceptual components may use neutral shapes. See docs/diagrams/README.md.
