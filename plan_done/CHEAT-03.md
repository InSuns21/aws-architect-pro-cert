# CHEAT-03 — マルチテナント・SaaS

- 対象: silo/pool/bridge、テナント分離、認証と認可、データ・ネットワーク・コスト配賦、VPC Lattice/Service Connect
- 専有: docs/cheatsheets/T03.json、docs/diagrams/cheatsheets/T03/。
- 公式スキル照合候補: 2.3.1, 2.3.3, 2.3.4, 2.3.5。関連講義: 10, 12。サービス照合候補: S42, S43, S44, S49, S50, S51, S52, S53, S54, S55, S56。候補は実際の本文の証拠ではない。
- INFRA-CHEATSHEETSとdocs/cheatsheets/README.mdの規約に従う。別読者による前提・採否・日英試読、AWS一次資料、実PC/スマホ、印刷とCIを確認しplan_doneへ。

## 検証記録（2026-12-14 JST）
- 日英5節・12穴。公式スキル1.1.13の設計を、本人確認と所属確認、Silo/Pool/Bridge、DynamoDBキー/RLS、暗号化、ネットワーク接続、利用量計測の判断に対応。AWS一次11件を照合。
- 別読者が全穴の前提と回答を単独試読。VPC Latticeは複数サービスを一つのサービスネットワークで検出・振り分ける前提を追加。RLSの一次資料と所属の区別、費用配賦の主体を修正。
- Chromium 360/1280px：深い節リンク・フォーカス、日英の穴、意味のある公式図、全表示、印刷2モードとPDF、画面幅。図の公式Cognito/DynamoDBバイトを既存の同一版チェックサムと照合。実AWS配備は未実施。

- 最初のブラウザCIは既刊トピックの検索取得を未刊と誤判定した共通テストで失敗。CHEAT-01 #646 の索引状態に基づくテストを取り込み再検証。
