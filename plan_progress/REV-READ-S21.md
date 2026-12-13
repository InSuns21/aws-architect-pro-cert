# REV-READ-S21 — SNS解説の構成、境界とDLQを整理

対象・専有: docs/service-details/S21.json と対象専有の図、本計画。SERVICE-S21 完了状態は維持。
依存: SERVICE-S21 完了。対象教材を変更する他計画が未処理なら調整し、重複着手しない。

425字の比較項目をSNS Standard/SNS FIFO/既定・Classic/拡張Customの表に整理。跨る境界とSNS配信DLQ/SQS消費DLQ、フィルター非一致は配送失敗ではないことを図表で示す。FIFO、ARN、配信時のメタデータとフィルターを初出で説明。

INFRA-READ-SERVICE後に着手。カテゴリ・個別URLを守る。公式AWS図を対応説明に近接し、PC/スマホの表示と関連リンクを確認。

- [ ] 初出定義・AWS一次資料の裏付け・内容を削らない再構成
- [ ] 該当する実ブラウザ確認・CI・レビュー・plan_doneへの移動
