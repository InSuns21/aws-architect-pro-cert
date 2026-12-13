# REV-READ-S20 — SQS解説の手順、図、比較を整理

対象・専有: docs/service-details/S20.json と対象専有の図、本計画。SERVICE-S20 完了状態は維持。
依存: SERVICE-S20 完了。対象教材を変更する他計画が未処理なら調整し、重複着手しない。

長い事例（最大392字）を条件・手順・採用理由に分け、送信→受信→業務確定→削除／可視性満了で再受信を状態遷移図に。Standard/FIFO/Fair Queuesの違いを比較表。DLQ、冪等、KMS・SSEを説明。

INFRA-READ-SERVICE後に着手。カテゴリ・個別URLを守る。公式AWS図を対応説明に近接し、PC/スマホの表示と関連リンクを確認。

- [ ] 初出定義・AWS一次資料の裏付け・内容を削らない再構成
- [ ] 該当する実ブラウザ確認・CI・レビュー・plan_doneへの移動

## Claim
- 担当: Dot / REV-READ-S20
- 実装ブランチ予定: `dot/rev-read-s20-sqs`
- 着手: 2026-12-13 13:31 JST
- 依存判断: 依頼者がS20/S21を優先。構造化節・図配置の表示基盤は既にmainにあり、INFRA-READ-SERVICEの追加改善は待たない。
