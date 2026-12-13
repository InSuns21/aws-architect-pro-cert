# REV-DAY-02 イベント駆動講義の基礎とリージョン間配送

- 対象・専有: docs/content/02.json・docs/diagrams/02/ と本計画。元計画 DAY-02 の完了状態と対象JSONの既存IDは維持。
- 依存: DAY-02 完了。対象を同時に編集する追補がないことをclaim前に確認。

イベント・メッセージ、プロデューサー・コンシューマー、キュー/トピック/バスとデータの流れを先に説明。スキル1.1.5のアカウント間・リージョン間を区別し、宛先対応、IAMとバスポリシー、失敗観測を別リージョン例で示す。図は公式AWSアイコン。順序を保証しない旨はClassic/既定バスの文脈に限定し、拡張Custom Event BusのSubscriber、保持、順序付き配送の条件を公式資料で照合。

共通出典: [SAP-C03分野1](https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain1.html)、[EventBridgeリージョン間ルーティング](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-region.html)、[Custom Event Bus](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus.html) のうち該当箇所・追加一次資料を使用。技術と表示・履歴の回帰を検証し、確認日・対応本文または設問/カードID・CI/PR・未検証事項を記録。

- [x] 不足本文・出典の追補
- [x] 該当検証・CI・レビュー・plan_doneへの移動

## 完了監査（2026-12-13 JST）
- 実装PR [#42](https://github.com/InSuns21/aws-architect-pro-cert/pull/42)。
- claim [#38](https://github.com/InSuns21/aws-architect-pro-cert/pull/38) は Validate 49064980931 成功後にマージ。
- Day 02 §0は発行・配送・処理の境界とキュー／トピック／バス／ストリームを説明。§1の比較は既定／Classicに限定。§4と図 cross-region.svg はスキル1.1.5の別アカウント、別リージョン、宛先条件、両側権限、再試行・障害時の判断を記録。拡張Customの保持・購読開始・条件付きFIFOと別リージョン宛event-busv2不可をAWS公式資料で照合。既存ID・status・既存図は保全。
- 公式アイコンバイト一致、SVG XML、Pythonリポジトリ検証、Node構文、実Chromium 390/1280pxのDay 02ナビ、7節・7表・3図のデコード／alt、リンク、キーボード、横はみ出し・JSエラーなしを確認。AWSデプロイはしていない。公開Pagesの反映はマージ後に確認。
