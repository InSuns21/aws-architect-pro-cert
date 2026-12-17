# REV-S45-KMS-ENVELOPE-READER-THREAD

依存：SERVICE-S45。改稿前 3/3/3/3/4/3/3/4/4/4。 S3で本文を読む許可→KMSでデータ鍵を復号する許可の順に監査事例と図を使う。暗号化主体と共有、キーストア、別リージョンを後続の要件として整理。

[公式資料](https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-key.html)。独立十軸、PC・スマホ、CI、通常マージ、公開を検証。

## 2026-12-17 独立査読・検証

REV-S45-KMS-ENVELOPE-READER-THREAD

独立十軸4以上。別アカウント監査のS3読取→KMSデータ鍵利用、アプリ暗号化は別主体。共有やキーストアや複製は追加要件として区別。Bucket Key付き複製の宛先Decrypt、既存関連設問と図を保持し文字拡大。

査読本文 3b582dcfdb713dd3cd3bd24d6e034fda8e8ad5a9。Chromium 360/1280×明暗を検証。CI後、通常マージ・公開照合。
