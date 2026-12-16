# REV-S29-AURORA-CONNECTION-READER-THREAD — 正しい値を読む接続と障害時に戻す接続を区別

依存：SERVICE-S29。注文のWriter、遅延が許されるReader、AZ障害後の再接続、Global Databaseによる別リージョンへの切替の順に解説。PITR・Blue/Green・費用は別の判断とし、既存2図を維持。

改稿前：3/3/3/3/4/3/3/4/3/4。[AWS公式](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.Endpoints.html)。独立10軸・実PC/スマホ・CI・通常マージ・公開・厳格カバレッジを確認。

## 2026-12-16：独立再読と検証

独立評定 3/3/3/3/4/3/3/4/3/4 → 全項目4。大域：通常→AZ→リージョン。局所：別インスタンスで負荷を処理しても反映時刻は別。順序：Writer/Readerを理解してから切り替える。日本語：同一リージョン内の別AZを明示。概念：共有ストレージと接続を分ける。階層：PITR、Blue/Green、費用は別要件。負荷：注文例に戻る。図：二つの接続先と別リージョンの切替。試験：08-02/17-08などの判断を支援。技術：Readerの接続単位、Aurora入出力費用、昇格先のリージョン別Proxyへ接続を変更することを公式照合。

実Chromium 360/1280 × 明暗で本文・図・幅を確認。実AWS未実施。本文pin 3b777760a35e34314f99ac8c934ce8dcc91eb975。両CI、通常マージ、公開照合後に完了。
