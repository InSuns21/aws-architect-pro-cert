# REV-S28-RDS-RECOVERY-READER-THREAD — 書込み接続・読取り分散・誤更新からの復元を分ける

依存：SERVICE-S28。書込みの復旧、読取り負荷の分散、接続数の削減、誤更新から別DBへ復元を別の問いに。準同期ACKと読取りの鮮度、Proxyのピン留め、08-01の根拠と既存2図を維持。

改稿前：3/3/3/3/4/2/3/4/4/4。[AWS公式](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html)。独立10軸・実PC/スマホ・CI・通常マージ・公開・厳格カバレッジを確認。
