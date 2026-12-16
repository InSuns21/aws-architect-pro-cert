# REV-S23-STEPFUNCTIONS-READER-THREAD — 成功・拒否・結果不明から処理の選択を説明

依存：SERVICE-S23。注文と決済結果が不明な場面から開始し、受付と完了、待機、再試行、補償の役割を区別。実行方式の比較は選択理由の後。RedriveでStates.DataLimitExceededの場合に成功済み分も再実行される例外を扱う。

改稿前独立評価：3/3/3/4/4/3/3/4/4/4。[公式資料](https://docs.aws.amazon.com/step-functions/latest/dg/redrive-executions.html)。独立再査読、実PC/スマホ、CI・通常マージ・公開、厳格カバレッジを確認します。
