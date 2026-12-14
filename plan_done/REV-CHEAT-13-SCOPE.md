# REV-CHEAT-13-SCOPE — 推論費の配賦とDB費用の比較

- 対象: CHEAT-13 の公開済みチートシート。根拠はAUDIT-CHEATSHEETSのdomain-3（補完計画。公式本文と再照合してから採否を確定）の本文照合。補完対象: 3.3.4 / 3.4.3。関連する既刊講義と最新公式一次資料を読み、自動検出やスキルタグだけで網羅と判断しない。
- 改訂: 共有基盤の概算配賦と実際の利用量を区別し、Bedrock推論プロファイルのコスト配分タグと要求別入出力トークンの記録（限界とログのアクセス権）を関連付ける。DynamoDBの同じ負荷でのオンデマンド／容量指定・索引／予約、対応する場合のAurora Serverless選択を費用と性能で比較。最新公式の割引適用範囲と例外を確認。
- 専有: `docs/cheatsheets/T13.json`、必要な同トピックの図、本計画。索引変更が必要な場合はT13の行だけを最新mainに同期し、他の執筆者と調整。既刊の穴ID/正答・関連URL・保存履歴は変えず、新しい内容には新IDを付ける。
- 完了: 前提、採否理由、必要な試験語と初出説明を含む固定本文。日英、全部表示の自然さ、該当公式スキルと根拠の位置、担当外試読、PC/スマホ・印刷、CI、通常マージ、実Pagesの一致を記録。AUDIT-CHEATSHEETSへ証拠を渡す。

## 完了記録（2026-12-14 JST）
- 3.3.4: `T13/allocation/inference-cost-context` の費用目的・運用条件と `inference-cost-sources` の `bedrock-billed-attribution` / `bedrock-request-tokens` を追加。モデル別アプリ推論プロファイルと有効配分タグで見るアプリ集計請求と、Converseの要求別メタデータ＋ログで得るトークン数を分離。ログへの本文出力に備えた閲覧・保持・暗号化も明記。公式 `bedrock-cost-aip`、`bedrock-cost-request`、`bedrock-logs-access`。
- 3.4.3: `T13/storage/database-workload` と `database-billing` の `ddb-auto-capacity` / `ddb-regional-reservation` / `aurora-serverless-capacity`、`database-discounts`。表／GSIの負荷、方式と予約条件、ServerlessのACU・上下限、RIとDatabase Savings Plansの重複不可を比較。公式 `ddb-mode`、`ddb-reserved`、`aurora-runtime`、`aurora-terms`。
- 対応する既刊Day18/Day19・公式一次資料を参照。担当外が日英5穴と固定条件を独立再読し、候補の言語フィールド位置と英語の基準負荷表現を修正。既存16穴の全属性・日英相対順・章ID・関連リンク・図・共有索引は変更なし。
- Python検証、実Chromium 360/1280pxで21穴の日英、直接節、既存苦手記録、横溢れなし、穴埋め版/解答版A4印刷を検証。最終ValidateとStudy browserの両CI成功後に通常マージし、公開資産を照合。
