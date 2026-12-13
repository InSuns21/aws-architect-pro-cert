# AGENTS.md

## UI Rules

- Do not add explanatory helper copy that restates what the control already implies (e.g. "optional", "works without selection", "failure falls back to X"). Prefer clear labels and option text; surface status in results when needed, not as instructional paragraphs under every field.
- Keep UI copy concise. Avoid tutorial-style descriptions unless the user explicitly asks for onboarding help.
- Base font: BIZ UDPGothic (Google Fonts, local font fallback). Avoid excessive cards, borders, badges and decorative nesting. Use typography, whitespace and tables.
- Responsive, keyboard accessible; use semantic HTML, visible focus, sufficient contrast; no color-only status. UI copy rules do not constrain detailed teaching explanations.
- Use meaningful AWS diagrams where useful: SVG with title/desc, labeled arrows, account/Region/AZ/VPC boundaries as appropriate, accessible alt text. Never imply an impossible network route or synchronous replication. Prefer AWS Architecture Icons if licensing and versions are verified; otherwise labeled original schematic SVGs.

## Content

- SAP-C03 (since 2026-11-17), not C02. Audience: renewal candidates who may have forgotten foundational AWS knowledge; do not assume recall. Explain basic components, terminology and responsibility boundaries before Professional-level design trade-offs. Full official scope coverage takes precedence over a fixed day count.
- Verify every technical claim against current AWS primary documentation; record URL, access date and relevant official task/skill. Avoid volatile quota/pricing numbers unless necessary and verified. No real exam dumps; original questions only.
- Include decision tables, representative architecture, service selection, failure modes, one/multiple-answer questions, every option's rationale, official citations. Separate scored practice percentages from AWS scaled scores.
- Each day is independently understandable; glossary where necessary. Avoid irrelevant trivia; cover both established AWS fundamentals and C03 changes. See plan/coverage.json; verify every mapped official skill and in-scope service in the actual corpus before claiming comprehensive coverage. Recheck the official guide before the April 2027 exam.

## Parallel work protocol (v2)

- Read plan/README.md, plan/tasks.json and the target task. Claim one ID by moving its plan to plan_progress in a PR; merge claim before implementation. Branch from latest main. DAY, QUIZ, FLASH, SERVICE, MOCK own separate assets and can execute concurrently. No shared file edits by content workers. See task manifest. Never duplicate claims.
- DAY only writes lecture JSON and diagrams. QUIZ writes six original Professional-style questions per day, four single-answer with four options and two multiple-response (at least five options). Japanese and English identical in meaning/option order/answer indices, full explanations, sources. MOCK A/B separate 75 questions each. No dumps or copying; refer to official practice question style and REFERENCES.md.
- FLASH writes actual card arrays in docs/flashcards/XX.json, 20 per normal/supplemental day and 12 per original review day, with specific assigned subtopics, official sources, service IDs when applicable, one fact per card. SERVICE writes docs/service-details/SXX.json, structured understanding/memorization/comparisons/cases/pitfalls with verified citations. AUDIT-SCOPE owns additions to service index and task manifest.
- Run python3 scripts/validate.py, node --check docs/app.js; perform technical and translation review and browser checks as applicable. Report skipped checks; do not move to plan_done unless completion criteria pass. Plan_done and asset status complete must agree. Record PR, audit and checks. No invented verification.

## Official diagram assets (required)

- Use official AWS Architecture Icons for AWS services, https://aws.amazon.com/architecture/icons/. Use unchanged icon data, record source/version/license, label communication and boundary. See docs/diagrams/README.md. INFRA-ICONS owns updates. No hand-drawn substitute for available AWS service symbols.
