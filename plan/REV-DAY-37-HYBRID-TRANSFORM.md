# REV-DAY-37-HYBRID-TRANSFORM Day 37：ハイブリッド環境でのAPI・メッセージ変換

専有: `docs/content/37.json` 第1節、`docs/diagrams/37/hybrid-format-boundary.svg`、本計画。依存: DAY-37（完了）。公式スキル 1.3.3。既存の講義ID、節順、見出し、図、関連先、QUIZ/FLASHは維持する。

## 背景と範囲

- Day 37のAmazon MQ移行説明は既存クライアントとプロトコルの互換性を扱うが、HTTP境界でのデータ変換、Lambdaを用いる複雑な検証・変換、既存MQメッセージをクラウド側のドメイン形式へ写す設計の境界が十分でない。
- API Gateway RESTのパラメータ変換、非プロキシ統合の要求／応答VTLマッピング、基本的な要求検証、Lambdaでの業務検証とテストを比較する。RESTとHTTP API、プロキシと非プロキシの対応範囲を混同しない。
- Amazon MQのActiveMQ/RabbitMQ互換性を保つ場合、Lambdaイベントソースマッピングで対応するキューから読み、Lambdaで検証と変換を行い、クラウド側の業務イベントを渡す。少なくとも1回、失敗時のバッチ再試行、正規化ID、重複制御、失敗の隔離を説明する。
- 一次資料: [API Gateway RESTのデータ変換](https://docs.aws.amazon.com/apigateway/latest/developerguide/rest-api-data-transformations.html)、[RESTのリクエスト検証](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-method-request-validation.html)、[LambdaとAmazon MQ](https://docs.aws.amazon.com/lambda/latest/dg/with-mq.html)。

## 完了条件

- [ ] 第1節の既存移行説明を保持し、3つの方式の適用条件・制約・切替例と一次出典・確認日を追加。両境界を比較する無改変AWSアイコンの図1枚を追加し、第1節以外と既存図は保持。
- [ ] QUIZ/FLASH担当には独立候補を共有、既存問題・カード・共通UIは変更せず。本文の全箇所・既存節維持を再読し、実Chromium PCとスマートフォン、リンク、図decode、目次キーボード、並行CIとレビューを検証。
- [ ] plan_done・正式PR・CI成功・通常merge・main／公開確認を記録。
