# REV-READ-S20 — SQS解説の手順、図、比較を整理

対象・専有: docs/service-details/S20.json と対象専有の図、本計画。SERVICE-S20 完了状態は維持。
依存: SERVICE-S20 完了。対象教材を変更する他計画が未処理なら調整し、重複着手しない。

長い事例（最大392字）を条件・手順・採用理由に分け、送信→受信→業務確定→削除／可視性満了で再受信を状態遷移図に。Standard/FIFO/Fair Queuesの違いを比較表。DLQ、冪等、KMS・SSEを説明。

INFRA-READ-SERVICE後に着手。カテゴリ・個別URLを守る。公式AWS図を対応説明に近接し、PC/スマホの表示と関連リンクを確認。

- [x] 初出定義・AWS一次資料の裏付け・内容を削らない再構成
- [x] 該当する実ブラウザ確認・CI・レビュー・plan_doneへの移動

## Claim
- 担当: Dot / REV-READ-S20
- 実装ブランチ予定: `dot/rev-read-s20-sqs`
- 着手: 2026-12-13 13:31 JST
- 依存判断: 依頼者がS20/S21を優先。構造化節・図配置の表示基盤は既にmainにあり、INFRA-READ-SERVICEの追加改善は待たない。

## 完了記録
- 着手：2026-12-13 13:31 JST。claim [#65](https://github.com/InSuns21/aws-architect-pro-cert/pull/65) は Validate #49066998650 成功後にマージ。成果物ブランチ：`dot/rev-read-s20-sqs`。
- S20に構造化7節・8表を追加。用語、注文1件の正常・再受信経路、Standard/FIFO/Fair Queuesと関連サービス比較、重要仕様、3設計例、失敗・復旧を分離。旧5配列、教材ID・status complete、出典30本、既存構成図の画像は維持し、表示側の内容との差を見直した。
- 受信と削除、Visibility Timeout、最新の受信ハンドル、業務ID、冪等性、IAM／SSE／KMS、Fair Queuesの最新仕様をAWS一次資料と照合（2026-12-13）。注文メッセージの状態遷移図を追加し、2026-07-31公式AWSアイコンと格納バイトが一致することを検証。図の節番号は状態遷移 2、既存ファンアウト 5。
- `python3 scripts/validate.py`、`node --check docs/app.js`、`git diff --check`、旧配列・アイコンの機械比較は成功。Chromium 1440×920、360×820で直接URL、全7節・8表、両図の位置と描画、目次のEnter操作と見出しフォーカス、SNS/EventBridgeリンク、カテゴリ往復・全角検索、横はみ出しなしを確認。実AWSと公開Pagesは未検証。最終CIは成果物PRのValidateを参照。
