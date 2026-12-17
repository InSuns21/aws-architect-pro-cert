# REV-S45-KMS-ENVELOPE-READER-THREAD

依存：SERVICE-S45。改稿前 3/3/3/3/4/3/3/4/4/4。 S3で本文を読む許可→KMSでデータ鍵を復号する許可の順に監査事例と図を使う。暗号化主体と共有、キーストア、別リージョンを後続の要件として整理。

[公式資料](https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-key.html)。独立十軸、PC・スマホ、CI、通常マージ、公開を検証。
