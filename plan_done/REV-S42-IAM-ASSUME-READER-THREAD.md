# REV-S42-IAM-ASSUME-READER-THREAD

依存：SERVICE-S42。改稿前 3/4/3/3/4/3/3/4/4/4。 別アカウントへロールを引き受けてS3へ操作する流れを先に説明。認証情報の発行前と使用時、S3とKMS、セッションARN例外を分ける。

[公式資料](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html)。独立十軸、PC・スマホ、CI、通常マージ、公開を検証。

## 2026-12-17 独立査読・検証

REV-S42-IAM-ASSUME-READER-THREAD

独立5/4/4/4/4/4/4/4/4/4。呼出元許可・信頼→STS認証情報→S3/KMSの独立した許可。直接付与の例外は同一アカウントに限定。図を二段階にして文字を拡大、演習・深いリンク維持。

査読本文 88006b742037ea09234fd75896f27a17975222eb。Chromium 360/1280×明暗を検証。CI後、通常マージ・公開照合。
