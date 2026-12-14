# CHEAT-18 — 分野横断設計パターン

- 対象: 複数制約と代替案、責任共有、Well-Architected、C03の追加・廃止/新規受付制限の整理、頻出誤認
- 専有: docs/cheatsheets/T18.json、docs/diagrams/cheatsheets/T18/。
- 公式スキル照合候補: 全分野の横断確認。関連講義: 27, 28, 42。サービス照合候補: S115。候補は実際の本文の証拠ではない。
- INFRA-CHEATSHEETSとdocs/cheatsheets/README.mdの規約に従う。別読者による前提・採否・日英試読、AWS一次資料、実PC/スマホ、印刷とCIを確認しplan_doneへ。

## 完了記録

- claim #688（2026-12-14 15:04:26 JST着手）、完成PR #695。5節19穴、公式一次資料18件、AWS公式EC2・S3アイコン図1点。
- 共有責任、Well-Architectedの6柱、復旧・データ所在地・費用、生成AIの検索権限・根拠確認・承認・評価、試験範囲と提供状況を横断。Migration Hub／Application Discovery Serviceの2027-03-31終了予定を新規受付終了・既存利用・名称変更と区別。
- AWS一次資料18件に到達し、各穴・記述を照合。全19穴の日英構造・意味、設計条件・誤認・例外を独立試読・修正。候補skillsは横断復習の対応先であり、公式範囲全体の網羅性判定ではない。
- sampleの exact `b60c80e4` で静的検証とPC／スマートフォン実Chromium（幅1280／360、日英各19答え、キーボード、図と代替文、横溢れ／例外なし）・A4穴埋め／解答印刷を独立検証。公開本文は状態フラグのみ変更し、完成PRのexact CIを成功後にマージ。
