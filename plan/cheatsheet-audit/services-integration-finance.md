# チートシート対象サービスの本文監査：アプリケーション統合・財務管理

照合日: 2026-12-14。[公式対象一覧](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html)の2分類、11項目。T01は #708 のFIFO順序訂正後、T06は #727 の本文、T13は既刊本文の初回監査後、#751の改訂を通常Pagesと同一確認した。確認は条件を読んで実装選択を説明できる範囲をいう。教材タグ、別資料へのリンク、名称だけでは確認にしない。

| 公式項目 | 判定と位置 | 本文の判断、または不足 | AWS一次資料 |
| --- | --- | --- | --- |
| Amazon EventBridge | 確認: T01/route · route-decision | 送信ロールと受信バスの発行許可を分ける。別リージョンの場合は拡張CustomとClassicの制約を比較。 | [イベントのクロスアカウント送受信](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-account.html)・[クロスリージョン](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-region.html) |
| Amazon MQ | 確認: T01/delivery · legacy、T06/transform · transform-choices | ActiveMQ Classicの既存クライアント互換が必要ならブローカー。RabbitMQも含め、Lambdaで注文本文を変える場合の接続・処理境界と冪等性を説明する。 | [MQ](https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/welcome.html)・[Lambda統合](https://docs.aws.amazon.com/lambda/latest/dg/with-mq.html) |
| Amazon SNS | 確認: T01/delivery · fanout、T16/alerts · sns-alert | プッシュ通知を複数購読へ分配し、購読ごとのSQSで独立処理する。一つのキューを複数業務で取り合う案は不適切。監視アラームの通知にも使用。 | [SNS](https://docs.aws.amazon.com/sns/latest/dg/welcome.html) |
| Amazon SQS | 確認: T01/queue-order · group-choice、T01/retry · retry-decision/retry-boundary | グループ内順序、送信の重複排除窓、部分バッチ再試行、DLQへ移せる条件と業務上の冪等性はそれぞれ別。 | [グループID](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagegroupid-property.html)・[DLQ](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html) |
| AWS Step Functions | 確認: T01/coordination · approval、T13/measurement · standard | 数日間の人の承認とコールバックならStandard。短時間で再実行による重複を処理できる場合は非同期Expressを比較。 | [ワークフロー種別](https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html) |
| AWS Budgets | 確認: T13/allocation · alert | 月額閾値通知と異常検知を分け、請求集計の遅れがあるため即時停止条件にしない。 | [予算で費用管理](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html) |
| AWS Cost and Usage Report | 確認: T13/allocation · cur | 部署台帳と結合して再現可能な裏付けを残す用途は、Data ExportsのCUR 2.0からS3に元明細を取得する。 | [標準エクスポート](https://docs.aws.amazon.com/cur/latest/userguide/dataexports-create-standard.html) |
| AWS Cost Categories | 確認: T13/allocation · split | 共通費の配賦結果をカテゴリ詳細画面・そのCSVで確認。CURやCost Explorerの明細は変えず、コンテナ使用量の明細化とは別。 | [カテゴリの分割配賦](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/splitcharge-cost-categories.html) |
| AWS Cost Explorer | 確認: T13/allocation · explorer-cases（cost-explorer-trends、cost-explorer-amortized） | 同じ日数と費用指標で、サービス→メンバーアカウント等へ掘り下げる。推定と確定を分け、明細照合ならCUR 2.0へ。 | [Cost Explorerの概要](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html) |
| Reserved Instances | 確認: T13/purchase · ec2-ri-scope（ec2-regional-ri、ec2-zonal-ri）、ri-offering-class | Regionalの条件付きサイズ柔軟性・AZをまたぐ割引と、Zonalの適合する起動枠を分離。Standard／Convertibleは別軸。 | [EC2 RIの適用範囲](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-scope.html) |
| Savings Plans | 確認: T13/purchase · compute-plan（rank-purchase） | EC2からFargate/Lambdaへの変更を許容する時間当たり支出と、対象の型・リージョンを絞るEC2 Instance Savings Plansを比較。必要な起動枠は別途確保。 | [Savings Plansの種別](https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html) |

初回は統合5、財務確認4・部分1・欠落1。#751後は統合5・財務6を確認。通常PagesのT13 JSONでmain 880a309dとのバイト一致を2026-12-14に確認（ハッシュの先頭: 31a7ccdc、SHA-256）。
