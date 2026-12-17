# REV-S46-ACM-TLS-READER-THREAD

依存：SERVICE-S46。改稿前 4/4/4/4/4/3/3/3/4/4。 公開通信の二つのTLS区間と社内ALBでの信頼・発行・更新を主軸に整理し、日付やプランは補足、図はモバイル改善。

[公式資料](https://docs.aws.amazon.com/acm/latest/userguide/renew-private-cert.html)。独立十軸、PC・スマホ、CI、通常マージ、公開を検証。

## 2026-12-17 独立査読・検証

独立十軸4以上。クライアント側とCloudFrontからオリジン側の証明書を分け、オリジン側検証失敗時の502、社内の信頼、ACMで扱うプライベート証明書の更新条件を整理。

査読本文 d992b14144f4a56309266bcdba5d53610e0bc641。Chromium 360/1280×明暗を検証。CI後に通常マージと公開照合。
