# FLASH-02 イベント駆動・非同期処理 — 暗記カード20枚執筆

専有: docs/flashcards/02.json と本計画。DAY-02、QUIZ-02、サービス執筆と並行。公式 https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain1.html

## 実際に書くカードの配分

- 02-F02・F03・F05（3枚）: 注文ファンアウトと障害隔離。制約・選択基準・混同・条件変更を分けて一事実一枚。
- 02-F01・F06・F07（3枚）: FIFOの順序と重複排除。制約・選択基準・混同・条件変更を分けて一事実一枚。
- 02-F04・F08〜F10（4枚）: Visibility timeout・DLQ再処理。制約・選択基準・混同・条件変更を分けて一事実一枚。
- 02-F11〜F13（3枚）: EventBridgeクロスアカウント。制約・選択基準・混同・条件変更を分けて一事実一枚。
- 02-F14〜F16（3枚）: Kinesisパーティションと再読込。制約・選択基準・混同・条件変更を分けて一事実一枚。
- 02-F17〜F20（4枚）: 冪等性と再試行の設計。制約・選択基準・混同・条件変更を分けて一事実一枚。

## 書き方と完了条件
- 問いは単独で意味が通る具体的な条件、答えは短文、distinctionは誤認との違い。数字の暗記は試験判断に必要な安定値のみ、必ず公式根拠を確認。日ごとの指定枠に、少なくとも制約・選択条件・比較・障害/権限/コストの該当項目を含める。
- サービスID（該当時）と公式タスク、公式出典URL・日付。複数サービスを比較するカードは主対象と比較対象を明示。別日のカードと同義重複を避け、復習日は横断的な判断基準・条件逆転を扱う。
- [x] 20枚の実データ、出典、重複・曖昧性レビュー [x] 間隔反復・表示・CI [x] 完了記録を残し plan_done へ

## 完了監査（2026-12-13 JST）

- Claim [#12](https://github.com/InSuns21/aws-architect-pro-cert/pull/12)。実装PRは本計画を `plan_done/` に移した履歴に対応する。
- 指定6分野を3・3・4・3・3・4枚、計20枚。既存サンプル4枚は問いを具体化したが、学習履歴（端末のカードID）を他の概念に付け替えないよう、同じ概念とIDを維持した。元計画のカテゴリ別ID範囲のみ修正。Day 01の12枚との同義重複なし。
- 公式のSQS、SNS、EventBridge、Kinesis、Lambda、DynamoDBの資料とAWS Well-Architectedを全カードで照合。FIFO送信時の重複排除と処理の冪等性、EventBridgeの両アカウント側の権限を区別。用語は表示時にMarkdown記号が残らないプレーンテキスト。
- リポジトリのPythonバリデーター（最終計画移動とJSONを重ねたローカル検査）、`node --check docs/app.js` に成功。最終CIは実装PRの Checks 参照。
- [CloudCampのSAP-C03公開教材](https://cloud-camp.net/sap-c03-cloud-architecture-01/)は、順序・再試行・ファンアウトを設計判断として分ける観点の参考に限った。設問と解説は転載せず、技術的根拠はAWS公式資料とした。
- Chromium実ブラウザー（モバイル・実装プレビュー ddc9521）でDay 02の20枚、解答・補足・AWS出典表示、3段階評価の保存と再読み込み後の保持を確認。後続の教材差分はFIFOの例の表現とKinesisの既定動作を問う明示のみでID、件数、UIやデータ形式の変更なし。
