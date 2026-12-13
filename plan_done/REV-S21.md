# REV-S21 SNSの基本用語とEventBridge比較の修正

- 対象・専有: docs/service-details/S21.json と本計画。元計画 SERVICE-S21 の完了状態と対象JSONの既存IDは維持。
- 依存: SERVICE-S21 完了。対象を同時に編集する追補がないことをclaim前に確認。

トピック・購読・エンドポイント・配信の関係を最初に定義。EventBridgeを一律にFIFO代替外とする箇所を改め、既定/Classicと拡張Custom Event BusのSubscriber・保持・条件付き順序を区別。SNS FIFOとSQS FIFOの用途・許可境界を維持し比較表を調整。

共通出典: [SAP-C03分野1](https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain1.html)、[EventBridgeリージョン間ルーティング](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-region.html)、[Custom Event Bus](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus.html) のうち該当箇所・追加一次資料を使用。技術と表示・履歴の回帰を検証し、確認日・対応本文または設問/カードID・CI/PR・未検証事項を記録。

- [x] 不足本文・出典の追補
- [x] 該当検証・CI・レビュー・plan_doneへの移動

## Claim
- 担当: Dot / REV-S21
- 実装ブランチ予定: `dot/rev-s21-sns-foundations`
- 着手: 2026-12-13 13:07 JST

## 完了記録
- 着手：2026-12-13 13:07 JST。claim PR [#35](https://github.com/InSuns21/aws-architect-pro-cert/pull/35)、Validate #49064973280 成功後にマージ。成果物ブランチ：`dot/rev-s21-sns-foundations`。
- 確認日：2026-12-13。対応本文：`docs/service-details/S21.json` の概要、理解2項目（基本用語・最初の1件）、比較「SNS vs EventBridge」。AWS一次資料8本追加（合計32）。SAP-C03 1.1。SNS FIFO→SQS FIFO、購読・権限境界、図、S21 IDと既存完了状態は維持。設問・カードは変更していない。
- 専門用語を先に定義し、発行→購読ごとの配信→キューの消費を具体例で確認。既定／Classicと拡張Custom Event Busを切り分け、FIFO Subscriberと発行アカウント・イベントグループの条件を補記。
- ローカル：`python3 scripts/validate.py`、`node --check docs/app.js`、`git diff --check` 成功。追補範囲と、旧S21のID・完了状態、既存出典・図・設計例等の維持を機械比較。Chromium 1440×920／390×844でサービス別→SNS検索、新旧比較と用語の表示、32出典、既存図の表示、横はみ出しなしを確認。実AWS環境・公開Pagesは未検証。成果物の最終CIはPRのValidateを参照。
