# REV-S41-SAGEMAKER-ASYNC-READER-THREAD

依存：SERVICE-S41。改稿前 3/4/3/3/4/3/3/4/4/3。 200MBの非同期推論から方式を選ぶ。小さいinline入力とS3の排他、キュー待ちと実行時間と受付を区別し、大容量図と演習を維持。

[公式資料](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_runtime_InvokeEndpointAsync.html)。独立十軸、PC・スマホ、CI、通常マージ、公開を検証。

## 2026-12-17 独立査読・検証

REV-S41-SAGEMAKER-ASYNC-READER-THREAD

独立全十軸4。大容量画像はS3、128,000バイト以下なら直接入力可、同時指定不可。HTTP 202と完了、キュー待ちと実行の各上限を説明。演習05-04の200MBと図を維持。

査読本文 6de4eadd3929077c3420f5dc0e984b94477efdb0。Chromium 360/1280×明暗を検証。CI後、通常マージ・公開照合。
