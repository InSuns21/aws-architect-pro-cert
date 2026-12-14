# チートシート対象サービスの本文監査：分析

照合日: 2026-12-14。公開済みの T08・T09 と、T09の追記訂正版（PR #705、main `fe548e02`）で改訂本文を確認。公式対象一覧のAnalytics分類の11件を、掲載タグではなく下記の判断と説明で照合した。この監査で『確認』はシート内の判断を確認したことを意味し、講義・演習・カードの台帳やサービス詳細の全機能を保証しない。

| 公式サービス | 判定と位置 | 本文で再現できる設計判断 | AWSの一次資料 |
| --- | --- | --- | --- |
| Amazon AppFlow | 確認: T09/streaming · appflow | Salesforce連携の夜間定期取込み、S3、コネクタの差分可否。保持して再読するストリームとは異なる。 | [公式](https://docs.aws.amazon.com/appflow/latest/userguide/flow-triggers.html) |
| Amazon Athena | 確認: T09/lake · glue-catalog、athena-iceberg | Glue目録の列型と所在を使うS3 SQL、Icebergの小ファイル統合と古い履歴削除の区別。 | [公式](https://docs.aws.amazon.com/athena/latest/ug/optimize-statement.html) |
| Amazon EMR | 確認: T09/streaming · stream-spark | 既存Spark Structured Streamingをクラスター自営せず実行、連続と日次再処理は別。 | [公式](https://docs.aws.amazon.com/emr/latest/EMR-Serverless-UserGuide/jobs-streaming.html) |
| Amazon Kinesis Data Streams | 確認: T01/delivery · read-again、T09/streaming · kinesis-lambda | 複数の読取位置、保持した履歴の再読、キーのシャード割当。既存Lambdaで別S3オブジェクトを出す。 | [公式](https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html) |
| Amazon MSK | 確認: T09/streaming · managed-kafka | 既存Kafkaクライアントと互換の受け口を残す場合。AWSネイティブAPIでよい場合のKinesisと比較。 | [公式](https://docs.aws.amazon.com/msk/latest/developerguide/what-is-msk.html) |
| Amazon OpenSearch Service | 確認: T08/choose · opensearch | 別の全文索引で関連度検索。索引の更新遅れを正本の確定と混同しない。 | [公式](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/what-is.html) |
| Amazon QuickSight | 確認: T09/bi · spice、quick-rls | 現行AWS Quick Sightの名称、SPICEの取込と直接クエリ、部門別RLSと元データへの許可の境界。 | [公式](https://docs.aws.amazon.com/quick/latest/userguide/row-level-security.html) |
| Amazon Redshift | 確認: T09/warehouse · redshift-spectrum、redshift-datashare | S3を外部表で読んで結合する案と、確定した内部表をコピーせず共有する案の比較。 | [公式](https://docs.aws.amazon.com/redshift/latest/dg/datashare-overview.html) |
| AWS Clean Rooms | 確認: T09/share · clean-rooms-aggregation | 集計関数・結合を許可し、出力の少人数条件を課す。差分プライバシーは独立条件。 | [公式](https://docs.aws.amazon.com/clean-rooms/latest/userguide/analysis-rules-aggregation.html) |
| AWS Glue | 確認: T09/lake · glue-catalog と節の導入 | クローラーとData Catalogはファイルを書き換えず、ETLでParquetへ変換する手順は別。 | [公式](https://docs.aws.amazon.com/glue/latest/dg/components-overview.html) |
| AWS Lake Formation | 確認: T09/share · lf-resource-link | 共有した表を利用側にリソースリンクで名付ける。リンク単独の許可は元データの権限にならない。 | [公式](https://docs.aws.amazon.com/lake-formation/latest/dg/resource-links-about.html) |
