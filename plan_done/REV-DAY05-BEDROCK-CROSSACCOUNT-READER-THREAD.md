# REV-DAY05-BEDROCK-CROSSACCOUNT-READER-THREAD

依存：DAY-05。改稿前 5/4/5/4/4/4/4/4/4/4。 既存の構成を維持し、別アカウントからManaged Knowledge Baseを使う検索をRetrieveに限定し、呼出元IAM・リソースポリシーの区別を明示。

[公式資料](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-managed-cross-account.html)。独立十軸、PC・スマホ、CI、通常マージ、公開を検証。

## 2026-12-17 独立査読・検証

REV-DAY05-BEDROCK-CROSSACCOUNT-READER-THREAD

独立十軸4以上。Managed KBのクロスアカウント直接検索は同じARNのbedrock:Retrieveを呼出元IAMと資源ポリシーの双方で許可。AgenticRetrieveStream等と区別し、既存図2点の文字を拡大。既存演習と章構成を維持。

査読本文 f2e5be0c70f2fa4d2e2a5d7513362d3b31dacc01。Chromium 360/1280×明暗を検証。CI後、通常マージ・公開照合。
