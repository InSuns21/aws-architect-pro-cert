# REV-DAY10-IDENTITY-LIFECYCLE-READER-THREAD

依存：DAY-10。改稿前 5/5/5/4/4/4/3/3/3/4。 既存の評価順とS3削除の条件を維持。IDプールの利用者別S3キーとPod Identityの対象ロールを補い、図2点をスマホ向けに。

[公式資料](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_examples_s3_cognito-bucket.html)。独立十軸、PC・スマホ、CI、通常マージ、公開を検証。

## 2026-12-17 独立査読・検証

独立5/4/4/4/4/4/4/4/4/4。ユーザープールのJWTとIDプールで得る一時認証情報を区別。S3キーを利用者別に制限し、EKS Pod Identityの二つのロールを図で区別。関連設問・アンカーを維持。

査読本文 97a8e0fdd5eed913badd70455c4088915c7f2418。Chromium 360/1280×明暗を検証。CI後に通常マージと公開照合。
