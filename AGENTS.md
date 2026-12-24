# AGENTS.md

## UI Rules

- Follow `DESIGN.md` (UI文章・注釈の抑制): remove redundant helper copy and internal production labels before adding explanations. Preserve substantive teaching, conditions, citations, accessibility and bilingual question/answer requirements.

- Do not add explanatory helper copy that restates what the control already implies (e.g. "optional", "works without selection", "failure falls back to X"). Prefer clear labels and option text; surface status in results when needed, not as instructional paragraphs under every field.
- Keep UI copy concise. Avoid tutorial-style descriptions unless the user explicitly asks for onboarding help.
- Font order: Helvetica Neue, Arial for Latin text; BIZ UDPGothic (Google Fonts, local fallback) for Japanese. Follow DESIGN.md. Avoid excessive cards, borders, badges and decorative nesting. Use typography, whitespace and tables.
- Responsive, keyboard accessible; use semantic HTML, visible focus, sufficient contrast; no color-only status. UI copy rules do not constrain detailed teaching explanations.
- Use meaningful AWS diagrams where useful: SVG with title/desc, labeled arrows, account/Region/AZ/VPC boundaries as appropriate, accessible alt text. Never imply an impossible network route or synchronous replication. Prefer AWS Architecture Icons if licensing and versions are verified; otherwise labeled original schematic SVGs.

## Content

- SAP-C03 (since 2026-11-17), not C02. Audience: renewal candidates who may have forgotten foundational AWS knowledge; do not assume recall. Explain basic components, terminology and responsibility boundaries before Professional-level design trade-offs. Full official scope coverage takes precedence over a fixed day count.
- Verify every technical claim against current AWS primary documentation; record URL, access date and relevant official task/skill. Avoid volatile quota/pricing numbers unless necessary and verified. No real exam dumps; original questions only.
- Include decision tables, representative architecture, service selection, failure modes, one/multiple-answer questions, every option's rationale, official citations. Separate scored practice percentages from AWS scaled scores.
- Each day is independently understandable; glossary where necessary. Avoid irrelevant trivia; cover both established AWS fundamentals and C03 changes. See plan/coverage.json; verify every mapped official skill and in-scope service in the actual corpus before claiming comprehensive coverage. Recheck the official guide before the April 2027 exam.

## Parallel work protocol (v2)

- Read plan/README.md, plan/tasks.json and the target task. Claim one ID by moving its plan to plan_progress in a PR; merge claim before implementation. Branch from latest main. DAY, QUIZ, FLASH, SERVICE, MOCK own separate assets and can execute concurrently. No shared file edits by content workers. See task manifest. Never duplicate claims.
- DAY only writes lecture JSON and diagrams. QUIZ writes at least six original Professional-style questions per day: at least four single-answer with four options and at least two multiple-response with at least five options. Six is a baseline, not a cap. If an important exam decision is not exercised, document the gap and add distinct scenarios; coordinate the exact count in plan/tasks.json with the day target. Preserve IDs and answer keys for unchanged published questions. Use an independent revision plan for a published day. Japanese and English identical in meaning/option order/answer indices, full explanations, sources. Each mock form has 75 questions. Calibrate decision depth with official practice materials: teach the reader to extract constraints from an existing architecture, balance competing objectives, and rule out otherwise viable alternatives. Do not pad the stem or use a word-count minimum. Preserve old mock forms, URLs, IDs, and attempts with new versioned forms for substantive rewrites. No dumps, copying, or close adaptations; refer to official practice question style and REFERENCES.md. Apply the decision-depth rubric in plan/MOCK-QUESTION-DESIGN.md, including parallel near-neighbor options and full workflows where relevant.
- FLASH writes actual card arrays in docs/flashcards/XX.json, 20 per normal/supplemental day and 12 per original review day, with specific assigned subtopics, official sources, service IDs when applicable, one fact per card. SERVICE writes docs/service-details/SXX.json, structured understanding/memorization/comparisons/cases/pitfalls with verified citations. AUDIT-SCOPE owns additions to service index and task manifest.
- Run python3 scripts/validate.py, node --check docs/app.js; perform technical and translation review and browser checks as applicable. Report skipped checks; do not move to plan_done unless completion criteria pass. Plan_done and asset status complete must agree. Record PR, audit and checks. No invented verification.

## Continuous project execution

- The authorized objective is all registered plans, not an individual PR or a batch. Do not ask for another per-plan kickoff for registered work. Honor required approvals and repository rules.
- Start or resume by reading latest main, this file, `plan/README.md`, `plan/tasks.json`, relevant scope/evidence records, the plan directories and open PRs. Check explicit dependencies and current claims. Claim an unowned plan in a PR, merge the claim through CI, then branch for implementation from updated main.
- Run independent DAY, QUIZ, FLASH, SERVICE, MOCK, INFRA, AUDIT and REV work concurrently within available capacity. Each worker may own only one active plan at a time, not only one plan per session. Coordinate overlapping edits before claiming; do not let an in-flight check or one blocked track idle other eligible work.
- Implement against current AWS primary sources. Preserve plain Japanese definitions, substantive tables/lists/figures, bilingual answer and all-option rationale parity, and actual desktop/mobile checks where applicable. CI complements but does not replace technical and teaching review. Fix failed CI and recheck rather than bypassing it. Move the plan to `plan_done` with its validated deliverables, merge normally once the exact PR head is green and reviewed, then verify the result on main.
- **Mandatory next step:** after each completed merge, immediately review fresh main and start the next eligible plan. A merge, progress report, finished batch or track, unrelated blocker, audit in progress, or missing new user input is not a reason to stop.
- If execution capacity actually requires a pause, save a resumable checkpoint in the relevant PR, plan, or project record: last completed ID, active IDs and branch/PR links, PR head and CI status, checks done and pending, specific blockers, and the next eligible IDs. Resume from current GitHub state without waiting for the user; use authorized scheduled execution where available and avoid duplicate claims.
- Project completion requires all registered plans and necessary fixes merged, no plans left unclaimed or in progress, official scope verified against the actual published teaching material, completed cross-corpus quality and live Pages reviews, and successful CI on current main. Allocation alone and a green workflow alone do not establish coverage. See `plan/COVERAGE-EVIDENCE.md` for the strict release check.

## Official diagram assets (required)

- Use official AWS Architecture Icons for AWS services, https://aws.amazon.com/architecture/icons/. Use unchanged icon data, record source/version/license, label communication and boundary. See docs/diagrams/README.md. INFRA-ICONS owns updates. No hand-drawn substitute for available AWS service symbols.

## Reading and recall quality
- Link service mentions via the service index; use standard service names and stable IDs. Prefer paragraphs grouped by idea, tables for alternatives and constraints, AWS icon diagrams placed next to the corresponding explanation (diagram.section = 1-based section number). Do not collect all figures at the bottom. Aim for a meaningful table or diagram per technical section where useful; avoid artificial diagrams or repetitive tables. Review existing completed lessons and services for text-heavy sections; create revisions rather than padding prose.
- Flashcards must teach AWS technical knowledge or design decisions, NOT exam administration (question counts, score thresholds, domain weights, task numbers, exam version trivia). Put such facts in exam guidance only. Preserve IDs for unchanged cards; use new IDs for replacements so old recall history does not carry over. Audit existing cards for low-value metadata and duplicate facts.
- UX: service deep links, lesson table of contents and flashcard free navigation must work on desktop/mobile; avoid forced rating before navigation. Use consistent spacing and keep instructional UI copy concise.

- Service index UX: keep `docs/service-categories.json` synchronized with `docs/services.json`; each service ID must appear in exactly one learner-oriented browsing category. The service landing page shows compact category links, not an expanded list of service explanations. Category labels may differ from the official scope taxonomy; do not change the official coverage ledger for UI classification.

## Plain Japanese and structured learning content
- Do not write a continuous wall of prose. Use a short introductory body, meaningful subheadings, semantic bullet/numbered lists, term/decision tables and diagrams. A paragraph is for causal explanation, not an enumeration. Preserve technical completeness; do not simply shorten or delete content. Use section.blocks (see plan/README.md) for new or revised lessons; at least one appropriate structured block per substantive section, with existing comparison rows preserved.
- Define unfamiliar abbreviations, loanwords and technical concepts at first use in ordinary Japanese; show the official English term in parentheses when it helps exam recall. Explain what it does and how it differs from related terms, with examples. Do not replace necessary product names or precise AWS terminology with vague paraphrases. Avoid unexplained mixed English/Japanese expressions (e.g. ingress, orchestration, backfill, control plane, replica, push, proxy). Apply the same standard to tables, figure captions, service details and rationales. Never assume a reader remembers prerequisites.
- For every substantive design comparison or diagram, first establish who is solving what problem, the existing architecture or starting state, and the concrete requirement or constraint that makes the choice matter. Explain what is being compared before the reader reaches the table; define indispensable terms at first use. Follow with a choice and its reasoning, then show at least one condition that would change that choice where useful. Prefer a worked case and a short “how to read this comparison” bridge to adding a table, terms, or generic prose. In an audit, have a reviewer explain the purpose, the starting state, and at least one accept/reject reason using only the published page. A short body, the presence of blocks, and green CI cannot substitute for this check.
- Treat every published Day as a standalone learning document. A second reader must reconstruct a worked case, explain the essential mechanisms and prerequisites, and justify a choice and an alternative using that Day alone. Related pages are enrichment, not prerequisites for understanding the comparison. Record concrete observations separately from automated rendering checks; see plan/LECTURE-STANDALONE-REVIEW.md.
- For each lesson, review the actual rendered page, not only JSON. Existing text-heavy lessons need revisions; AUDIT-READABILITY tracks this work. Do not claim the entire corpus is revised from a sample change.

## Structured service references (required)
- SERVICE detail pages must use ordered sections with keys understanding, memorization, comparisons, cases, pitfalls (additional unique keys allowed), short body and structured blocks. Reuse the lesson block schema; include meaningful term/decision tables, short lists and notes, and section-indexed diagrams adjacent to explanations. S22 is the reference implementation. The existing summary arrays are compatibility/index and coverage evidence only; maintain semantic agreement with the displayed sections. Do not repeat both representations in the UI. Define acronyms at first use and explain the purpose and constraints in plain Japanese. A long paragraph per bullet is not a structured lesson.
- CI rejects every completed service detail without structured sections; there are no legacy exemptions. Keep every figure associated with its section. Never bypass this gate by adding dummy tables. Review rendered detail pages on desktop and mobile before merging.

- Completion also requires reading for technical correctness, conceptual clarity, design choices and useful figures, plus real desktop/mobile rendering. A green schema or browser test alone is not a review of the teaching content.

## 日本語の文章品質（教材・UI・問題解説・作業文書）

参考: [freee Developers Hub: 製品マニュアルの書き方をAIに教えたら、読みやすい文章を書くようになった話](https://developers.freee.co.jp/entry/freee-qa-advent-calendar2026-day9)（2026-12-09）。製品マニュアル向けの考え方を学習教材向けに調整する。既存の技術・数理・出典・構造化・単独可読性の要件を弱めない。

- 文は、読者が誰・何の動作か、対象、条件、結果を判別できるように書く。読者が操作する手順と自動処理を区別する。自動処理でも主体・責任が重要なら主体を明記して能動態を使う。受動態を機械的に強制しない。
- 説明文は原則として述語まで書き、文間の因果・対比・条件を明示する。体言止めは見出し、表の短いセル、項目名、カードの短答など、関係が明白な箇所では使える。
- 抽象的な評価語や仕事上の比喩で説明を終えない。「適切」「有効」「重要」「柔軟」などは何を判断するか、条件、根拠、結果を必要に応じて示す。根拠のない数値・制約を具体化のために作らない。
- 普通の日本語で表せる概念には難解な業務用語や不必要な英語混じりの表現を選ばない。正式な製品名、専門語、定義済みの用語は正確さのため保持し、初出時に意味を説明する。用語の一律禁止や機械的な置換はしない。
- 冗長な名詞化、回りくどい助動表現、意味のない前置きや要約を減らす。ただし、主語・対象・仮定・例外・根拠・判断理由・途中計算は落とさない。段落は一つの説明目的に絞る。比較は表、手順は番号付きリスト、理由は文章など、関係に合う形式を選ぶ。
- 同じ節で同一内容を言い換えて水増ししない。短い説明に形式的なまとめを足さない。単独で学べるための前提の再導入、要点の整理、間隔を空けた復習、問題と解答の対応は必要な反復として認める。
- 直接引用、公式名称、数式、コード、データ、識別子は文章上の好みで変更しない。引用と自分の説明を区別し、翻訳は原文と意味を照合する。
- 新規・改訂時は公開される文章（図表・注記・解答・カードを含む）を通読し、曖昧さ・主体・文間の関係・初出語・重複を点検する。自動検出を使う場合は候補の発見に限定し、語の出現数や文長だけで不合格にしない。監査ではファイル/節/設問ID、問題の理由、修正または例外の判断、未確認範囲を記録する。

- **試験用語は残して教える（必須）**: SAP-C03の問題文・AWS公式資料で使われる技術用語は、難しそうという理由で平易な言葉だけに置き換えない。フェイルオーバー（failover）、フェイルバック（failback）、レプリケーション（replication）、スロットリング（throttling）、冪等性（idempotency）、RTO・RPOなどは、該当する内容で標準的な日本語表記と必要に応じて英語を明示し、初出時に平易な説明を添え、その後も用語自体を使う。例: 「フェイルオーバー（障害時に処理先を正常な系へ切り替えること）」。自動か手動か、切替条件や復旧手順はサービスの仕様に従い区別する。講義・サービス解説・問題文・全肢解説・カードに適用し、監査では用語の説明不足だけでなく、必要な試験用語が言い換えによって消えていないかも確認する。試験で問われる概念の理解と問題文の読解を両立させる。

AWS教材での適用例（説明用、実サービス仕様を追加するものではない）:
- 「適切な構成で可用性を確保する」ではなく、対象の障害、許容停止時間、復旧手順、採用案と他案の差を、一次資料とケースの条件に基づいて説明する。
- 「設定する」と「自動で処理される」を区別し、AWS側と利用者側の責任を明示する。日英設問の条件・主体・選択肢・全肢解説の同値性を保つ。試験で必要な正式名称は残す。

- CHEAT plans own the individual cheatsheet JSON, diagrams and their own index entry; follow docs/cheatsheets/README.md and keep fixed context independent of hidden answers.

## 講義の文体・案件設定と表示規約

- 学習者向けの日本語の説明文は「です・ます」調に揃える。見出し・短い表ラベル・引用・コードは文体統一のために改変しない。既存の採点・学習履歴を保つ。
- 講義と個別サービス解説の冒頭で中心の問いと判断に必要な前提を示す。案件欄は具体的な条件が理解に必要な場合だけ使う。架空の担当者や会話、定型表・チェックリストを埋めること自体を目的にしない。
- **ページ単位の論旨を通読する**：冒頭で読者が答える設計上の問いを示し、各節で前の判断で解決したことと次に決める必要があることをつなぐ。例を切り替えるときは、条件・採用判断の何が変わるかと、本筋の問いにどう関係するかを説明する。結末では何を試せば目的を達成したと言えるか、またはどう選び分けるかを具体的に示す。一文ずつ明瞭でも、問い・理由・結果を通読で再現できなければ要改稿。案件欄や接続詞を足すだけで済ませない。サービス索引は分類と検索を維持し、サービス名を知らなくても実現したい目的から比較候補にたどれるようにする。
- 表示は `DESIGN.md` の近接・整列・反復・対比に従う。定義済みの文字サイズ、余白、配色を再利用し、PC・スマートフォンと明暗テーマの実画面で検証する。

### 教材の論理設計（Day講義・個別サービス解説）

- 執筆前に「中心の問い」「答えるのに必要な概念」「どの概念が次の節の前提か」を並べる。サービス名や試験スキルの一覧を、そのまま表示順にしない。解決策を読む前に、何が未解決か、条件を無視すると何が起きるかを説明する。
- 中核の原理、実装の仕組み、選択を変える条件、例外や補足を区別する。例は原理から選択を導くために用い、判断に無関係な事業設定は入れない。専門語は自然な技術日本語と正式名称を使い、曖昧な一般語に置き換えない。
- 校正とは別に、段落（理由と結論が合うか）、節（前節の理解を使って何を決めるか）、章（冒頭の問いに自力で答えられるか）で通読する。別条件を一つ与えて選択を説明できるかも確認する。表の数や文体、接続詞だけで合格としない。
- 公開の資格対策教材は学習順の、一次資料は技術解説の情報構造と仕様の比較に使う。出典の試験版を区別し、本文は独自に記述。対象はDay本文と個別サービス解説。索引、模試、カードは直接改稿しない。関連する演習・チートシート・内部リンクは本文との整合性を確認し、改稿に起因する矛盾だけを対象を明示して直す。採点・履歴・既存URLは保持する。

- 講義は複数の仕組みから一つの設計を組み立てる場、個別解説は一つのサービスが必要になる理由と構成要素の関係を理解する場とする。同じ章立てを強制しない。「確認する」と指示する前に、何が起き、なぜ起きるかを説明する。競合する選択肢と補完関係を区別し、図表は説明が難しい関係のために使う。前提を省いて短くせず、重複は削る。既存の章立てが理解を妨げる場合、節の移動・統合・分割も選べる。既存の章リンクは互換の入口を残し、改稿の影響を受ける図・設問・チートシートと照合する。
- 完了判定は執筆と別の読み手で行う（難しければ執筆後に独立した工程で再読）。本文だけで仕組みと設計を説明できるか、条件を一つ変えるとどの選択が変わるかを試す。評価軸・根拠・尺度と全体の収束条件は [AUDIT-READING-THREAD](plan_progress/AUDIT-READING-THREAD.md) に従う。重大な欠陥を合計点で相殺しない。完了後の新規・改訂にも適用する。
