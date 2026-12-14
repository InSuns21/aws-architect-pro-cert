# CHEAT-08 — データベース

- 対象: RDS/Aurora/DynamoDB、キャッシュ・目的別DB・検索、整合性・レプリケーション・フェイルオーバー
- 専有: docs/cheatsheets/T08.json、docs/diagrams/cheatsheets/T08/。
- 公式スキル照合候補: 1.5.4, 1.5.5, 1.5.6。関連講義: 08, 34。サービス照合候補: S24, S25, S26, S27, S28, S29, S30, S31, S83, S99, S107。候補は実際の本文の証拠ではない。
- INFRA-CHEATSHEETSとdocs/cheatsheets/README.mdの規約に従う。別読者による前提・採否・日英試読、AWS一次資料、実PC/スマホ、印刷とCIを確認しplan_doneへ。

## 完了記録（2026-12-14 JST）

- 日英5節・15穴。検索形態、RDS/AuroraのAZ・地域障害、強い読取と条件付き更新、DynamoDBの地域間整合性と復元、キャッシュと正本の耐久性。実証するガイド技能は 1.5.3 / 1.5.4 / 1.5.6 に限定。
- AWS一次資料でRDS待機系と非同期レプリカ、Auroraの計画切替と障害切替、GSI/LSI、MRSCの3リージョン、PITRの復元条件、DAXと対応するElastiCache構成を照合。図は公式アイコンを無改変で使用。
- 担当外の全15穴・両言語の試読で、分析専用のデータウェアハウスと全文索引を選ぶ条件、事前のPITR有効化、DAX名称の改善を反映。
- 実Chromium 360/1280pxで直接リンク、全15穴の日英表示、図、穴埋め版・解答版の印刷を検証。最終差分は Validate / Study browser の両CIで確認してからマージ。
