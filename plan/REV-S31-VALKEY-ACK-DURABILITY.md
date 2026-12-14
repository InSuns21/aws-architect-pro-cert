# REV-S31-VALKEY-ACK-DURABILITY — 非同期耐久で成功済みの書き込みを失う条件を明記

## 対象
- 既刊のAmazon ElastiCache（`docs/service-details/S31.json`）の耐久性説明とセッション例、および対応する互換配列のケース記述のみ。
- 公式サービス監査で、既存の「最大10秒分の未確定の書き込み」が、「クライアントが成功応答を受けた書き込みは失わない」と読める可能性を確認した。書き込み成功の応答、複数AZのログへの耐久保存、ノード／AZ障害後の復旧を区別する。

## 完了条件
- [AWS公式：Durability options](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Durability.Options.html) と [対応条件](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Durability.Limitations.html) を照合。対応する同期方式はログ保存後に成功、非同期方式は保存前に成功し得て障害で最大10秒分の成功済み更新も失い得る。リージョン全体への保証とは分ける。
- 再ログインを許すセッションと成功済み更新を失えない処理で採否を説明。既存の正本、復元、対応デプロイ／エンジン条件、全既存見出し・図・出典・URL・IDを維持。関連講義・問題・カード・共有UI・証拠台帳は変更しない。
- 担当外試読、実ブラウザのPC・スマートフォン、最終headのCI、通常マージ、Pagesの確認を完了し、結果を記録する。公開後のサービス証拠は別途調整。
