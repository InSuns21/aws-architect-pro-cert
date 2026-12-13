# REV-S21 SNSの基本用語とEventBridge比較の修正

- 対象・専有: docs/service-details/S21.json と本計画。元計画 SERVICE-S21 の完了状態と対象JSONの既存IDは維持。
- 依存: SERVICE-S21 完了。対象を同時に編集する追補がないことをclaim前に確認。

トピック・購読・エンドポイント・配信の関係を最初に定義。EventBridgeを一律にFIFO代替外とする箇所を改め、既定/Classicと拡張Custom Event BusのSubscriber・保持・条件付き順序を区別。SNS FIFOとSQS FIFOの用途・許可境界を維持し比較表を調整。

共通出典: [SAP-C03分野1](https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain1.html)、[EventBridgeリージョン間ルーティング](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-region.html)、[Custom Event Bus](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus.html) のうち該当箇所・追加一次資料を使用。技術と表示・履歴の回帰を検証し、確認日・対応本文または設問/カードID・CI/PR・未検証事項を記録。

- [ ] 不足本文・出典の追補
- [ ] 該当検証・CI・レビュー・plan_doneへの移動

## Claim
- 担当: Dot / REV-S21
- 実装ブランチ予定: `dot/rev-s21-sns-foundations`
- 着手: 2026-12-13 13:07 JST
