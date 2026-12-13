# REV-S20 SQSを初見でも追える基礎例

- 対象・専有: docs/service-details/S20.json と本計画。元計画 SERVICE-S20 の完了状態と対象JSONの既存IDは維持。
- 依存: SERVICE-S20 完了。対象を同時に編集する追補がないことをclaim前に確認。

注文1件を送信・受信・処理・削除する流れと、受信と削除の違い、可視性が失効したときの再処理を簡潔に補う。業務の副作用を冪等にする理由と、認可・キュー運用の主体を既存の比較へ接続。

共通出典: [SAP-C03分野1](https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain1.html)、[EventBridgeリージョン間ルーティング](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-region.html)、[Custom Event Bus](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus.html) のうち該当箇所・追加一次資料を使用。技術と表示・履歴の回帰を検証し、確認日・対応本文または設問/カードID・CI/PR・未検証事項を記録。

- [x] 不足本文・出典の追補
- [x] 該当検証・CI・レビュー・plan_doneへの移動

## Claim
- 担当: Dot / REV-S20
- 実装ブランチ予定: `dot/rev-s20-sqs-foundations`
- 着手: 2026-12-13 13:09 JST

## 完了記録
- 着手：2026-12-13 13:09 JST。claim PR [#45](https://github.com/InSuns21/aws-architect-pro-cert/pull/45)、Validate #49065193896 成功後にマージ。成果物ブランチ：`dot/rev-s20-sqs-foundations`。
- 確認日：2026-12-13。対応本文：`docs/service-details/S20.json` の概要と理解4項目（基本用語、注文1件の経路、可視性満了後の再処理、責任分担）。AWS一次資料5本追加（合計30）、SAP-C03 1.1。送信・受信・処理・削除の順序、業務IDと受信ハンドル、最新ハンドル、IAM／キュー／KMSの許可境界を確認。
- 回帰：S20 ID、status complete、元計画のplan_done、全既存出典、暗記・比較・設計例・落とし穴・構成図を維持。設問・カードを変更していない。追補範囲を機械比較。
- `python3 scripts/validate.py`、`node --check docs/app.js`、`git diff --check` 成功。Chromium 1440×920／390×844にてサービス別→SQS検索、追補3箇所、30出典、既存図、横はみ出しなしを確認。実AWS環境と公開Pagesは未検証。成果物の最終CIはPRのValidateを参照。
