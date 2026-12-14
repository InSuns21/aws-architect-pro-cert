# REV-CHEAT-16-SCOPE — ログ費用・エージェント観測と異常判定

- 対象: CHEAT-16 の公開済みチートシート。根拠はAUDIT-CHEATSHEETSのdomain-5の本文照合。補完対象: 3.4.5 / 5.3.3 / 5.3.5。関連する既刊講義と最新公式一次資料を読み、自動検出やスキルタグだけで網羅と判断しない。
- 改訂: 取り込み前の選別、集約、転送時フィルター、監査原文保管、検索・復元の期限を別コストとして設計する。エージェントのモデル応答時間、検索、ツール、承認待ちを工程別に観測し、成功・再試行・待ち時間から運用判断する。監査証拠や個人情報は削減しない例にする。
- 専有: `docs/cheatsheets/T16.json`、必要な同トピックの図、本計画。索引変更が必要な場合はT16の行だけを最新mainに同期し、他の執筆者と調整。既刊の穴ID/正答・関連URL・保存履歴は変えず、新しい内容には新IDを付ける。
- 完了: 前提、採否理由、必要な試験語と初出説明を含む固定本文。日英、全部表示の自然さ、該当公式スキルと根拠の位置、担当外試読、PC/スマホ・印刷、CI、通常マージ、実Pagesの一致を記録。AUDIT-CHEATSHEETSへ証拠を渡す。

## 完了記録（2026-12-14 JST）
- 3.4.5: `T16/aggregation/log-cost-context, logging-cost-decisions` と `filter-before-ingest`、`aggregate-metric-cardinality`、`archive-retention-sla`。取り込み前後、少数の分類軸によるメトリクス、転送、短期検索、S3保持・復元の違いを費用と要件で比較。Day19/25とAWS一次資料を照合。
- 5.3.3: 同節の `archive-cross-account` と `archive-flow`。送信元Standardロググループ／同一リージョンの論理宛先／監査側Firehose・S3。監査アーカイブ側の読み取り制限を送信元の閲覧権限と区別し、配信失敗・欠落と取り出しを確認。公式CloudWatch/S3アイコンは無改変。
- 5.3.5: `T16/ml-quality/agent-workflow-context, agent-workflow-diagnosis` と `agent-stage-traces`、`agent-approval-wait`、`agent-health-vs-quality`。遅延・検索・ツール再試行と人の承認待ち、依頼の実成否を分離。RUMのユーザー端末側計測・既刊のドリフト判定は変更なし。
- 担当外が日英新規7穴を読み、アーカイブ権限と送信元の権限を明確化。既存12穴の全属性と相対順、既存URL、索引を維持。Python/Chromium 360・1280実画面で全19穴、図、既存苦手印、A4の穴埋め版/解答版を確認し、最終両CI成功後に通常マージ・公開確認する。
