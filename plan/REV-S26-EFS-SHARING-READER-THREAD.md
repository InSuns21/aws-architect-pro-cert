# REV-S26-EFS-SHARING-READER-THREAD — 複数タスクでファイルを共有する条件を説明

依存：SERVICE-S26。タスクを作り直しても共有するPOSIXファイルを起点に、AZ・経路・IAM・POSIXの順で失敗を切り分ける。ライフサイクルや独立した復元を後置し、図の接続先表示と演習条件を確認。

改稿前：3/3/3/3/4/3/3/3/3/4。[AWS公式](https://docs.aws.amazon.com/efs/latest/ug/efs-networking.html)。独立10軸・実PC/スマホ・CI・通常マージ・公開・厳格カバレッジを確認。
