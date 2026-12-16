# REV-S29-AURORA-CONNECTION-READER-THREAD — 正しい値を読む接続と障害時に戻す接続を区別

依存：SERVICE-S29。注文のWriter、遅延が許されるReader、AZ障害後の再接続、Global Databaseによる別リージョンへの切替の順に解説。PITR・Blue/Green・費用は別の判断とし、既存2図を維持。

改稿前：3/3/3/3/4/3/3/4/3/4。[AWS公式](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.Endpoints.html)。独立10軸・実PC/スマホ・CI・通常マージ・公開・厳格カバレッジを確認。
