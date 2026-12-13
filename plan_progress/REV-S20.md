# REV-S20 SQSを初見でも追える基礎例

- 対象・専有: docs/service-details/S20.json と本計画。元計画 SERVICE-S20 の完了状態と対象JSONの既存IDは維持。
- 依存: SERVICE-S20 完了。対象を同時に編集する追補がないことをclaim前に確認。

注文1件を送信・受信・処理・削除する流れと、受信と削除の違い、可視性が失効したときの再処理を簡潔に補う。業務の副作用を冪等にする理由と、認可・キュー運用の主体を既存の比較へ接続。

共通出典: [SAP-C03分野1](https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain1.html)、[EventBridgeリージョン間ルーティング](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-region.html)、[Custom Event Bus](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus.html) のうち該当箇所・追加一次資料を使用。技術と表示・履歴の回帰を検証し、確認日・対応本文または設問/カードID・CI/PR・未検証事項を記録。

- [ ] 不足本文・出典の追補
- [ ] 該当検証・CI・レビュー・plan_doneへの移動

## Claim
- 担当: Dot / REV-S20
- 実装ブランチ予定: `dot/rev-s20-sqs-foundations`
- 着手: 2026-12-13 13:09 JST
