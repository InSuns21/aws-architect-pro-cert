# REV-CHEAT-01-CONTEXT — FIFOと失敗の隔離条件

- 独立対象は `docs/cheatsheets/T01.json` の該当節。既存穴IDと正答・関連リンクの意味を維持し、共通索引と他トピックは変更しない。
- retry節のDLQ設問に、FIFOの顧客グループ内順序を崩してもよい条件を固定文で示す。順序が必須なら、失敗した注文を同グループで保留して原因を取り除く。影響を受けない別グループの処理とは区別。部分バッチの動作、既存の同一穴の意味、問題履歴を維持。一次資料 https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html で照合。
- 日英の意味、固定説明による設問の一意性、解答全表示の読みやすさ、担当外試読、PCとスマートフォン実表示・印刷、最終CI、マージと公開照合を記録する。
