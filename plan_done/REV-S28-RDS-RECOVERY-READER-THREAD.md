# REV-S28-RDS-RECOVERY-READER-THREAD — 書込み接続・読取り分散・誤更新からの復元を分ける

依存：SERVICE-S28。書込みの復旧、読取り負荷の分散、接続数の削減、誤更新から別DBへ復元を別の問いに。準同期ACKと読取りの鮮度、Proxyのピン留め、08-01の根拠と既存2図を維持。

改稿前：3/3/3/3/4/2/3/4/4/4。[AWS公式](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html)。独立10軸・実PC/スマホ・CI・通常マージ・公開・厳格カバレッジを確認。

## 2026-12-16：独立再読と検証

独立評定 3/3/3/3/4/2/3/4/4/4 → 全項目4。大域：注文を確定できる接続と読み取りを分ける。局所：失敗した操作と接続を区別。順序：同期を説明後に切替。日本語：準同期の受領と適用を区別。概念：Proxyが減らせる接続とDBの処理能力。階層：PITRは別事故、Blue/Greenは計画変更。負荷：9つの同格仕様を整理。図：HA、Proxyの既存2図。試験：08-01の選択肢根拠を維持。技術：PITRは別DBで、保持期間内かつLatestRestorableTime以前の時点。

実Chromium 360/1280 × 明暗で本文・図・幅を確認。実AWS未実施。本文pin b9c499cd9cdf13daa5e4db3b30d9843268d0e317。両CI、通常マージ、公開照合後に完了。
