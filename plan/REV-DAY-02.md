# REV-DAY-02 イベント駆動講義の基礎とリージョン間配送

- 対象・専有: docs/content/02.json・docs/diagrams/02/ と本計画。元計画 DAY-02 の完了状態と対象JSONの既存IDは維持。
- 依存: DAY-02 完了。対象を同時に編集する追補がないことをclaim前に確認。

イベント・メッセージ、プロデューサー・コンシューマー、キュー/トピック/バスとデータの流れを先に説明。スキル1.1.5のアカウント間・リージョン間を区別し、宛先対応、IAMとバスポリシー、失敗観測を別リージョン例で示す。図は公式AWSアイコン。順序を保証しない旨はClassic/既定バスの文脈に限定し、拡張Custom Event BusのSubscriber、保持、順序付き配送の条件を公式資料で照合。

共通出典: [SAP-C03分野1](https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain1.html)、[EventBridgeリージョン間ルーティング](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-region.html)、[Custom Event Bus](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus.html) のうち該当箇所・追加一次資料を使用。技術と表示・履歴の回帰を検証し、確認日・対応本文または設問/カードID・CI/PR・未検証事項を記録。

- [ ] 不足本文・出典の追補
- [ ] 該当検証・CI・レビュー・plan_doneへの移動
