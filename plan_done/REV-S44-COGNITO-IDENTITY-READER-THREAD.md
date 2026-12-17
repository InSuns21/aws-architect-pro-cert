# REV-S44-COGNITO-IDENTITY-READER-THREAD

依存：SERVICE-S44。改稿前 5/4/5/4/4/4/4/3/3/4。 ユーザープールのJWTとIDプールで発行されるAWS一時資格情報、利用者別S3権限を演習につなぐ。図の文字を拡大。

[公式資料](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_examples_s3_cognito-bucket.html)。独立十軸、PC・スマホ、CI、通常マージ、公開を検証。

## 2026-12-17 独立査読・検証

REV-S44-COGNITO-IDENTITY-READER-THREAD

独立全十軸4。IDプールで発行する利用者識別子とユーザープールJWT subを分け、共有ロールで本人キーだけを書ける条件を10-04に接続。図を縦型へ。

査読本文 1c23ea9d7ff2d4f1b60cff294a897442292b3909。Chromium 360/1280×明暗を検証。CI後、通常マージ・公開照合。
