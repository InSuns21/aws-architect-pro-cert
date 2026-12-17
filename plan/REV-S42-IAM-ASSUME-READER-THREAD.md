# REV-S42-IAM-ASSUME-READER-THREAD

依存：SERVICE-S42。改稿前 3/4/3/3/4/3/3/4/4/4。 別アカウントへロールを引き受けてS3へ操作する流れを先に説明。認証情報の発行前と使用時、S3とKMS、セッションARN例外を分ける。

[公式資料](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html)。独立十軸、PC・スマホ、CI、通常マージ、公開を検証。
