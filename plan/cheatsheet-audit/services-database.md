# チートシート対象サービスの本文監査：データベース

照合日: 2026-12-14。[公式対象一覧](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html) のDatabase 9項目。T08の本文・T13の料金補強 #735 を使用。未掲載判定では全18ファイルの本文と穴を確認し、サービス解説の有無や出典欄だけで本文の学習機会を代替しない。

| 公式項目 | 判定と位置 | 本文の判断、または不足 | AWS一次資料 |
| --- | --- | --- | --- |
| Amazon Aurora | 確認: T08/choose · choose-aurora、T08/relational · switchover、T13/storage · aurora-serverless-capacity | 既存の特定エンジン方言とMySQL/PostgreSQL互換を分ける。計画切替と障害昇格、ACUと固定DBインスタンスをそれぞれ比較。 | [Auroraの概要](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html)・[Global Database復旧](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-disaster-recovery.html) |
| Amazon DocumentDB | 欠落 | 文書の入れ子を検索する例とMongoDB API互換の範囲・移行前検証の選択肢がない。DynamoDBのアクセスパターンを設計する場面と区別する。 | [MongoDBとの差異](https://docs.aws.amazon.com/documentdb/latest/devguide/compatibility.html) |
| Amazon DynamoDB | 確認: T08/dynamodb · strong-item、gsi、conditional / T08/global · mrsc | 主キーでの強い整合性とGSI、再送時の条件付き書込、リージョン間整合性の選択を分ける。 | [読取整合性](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html)・[Global Tablesの整合性](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_HowItWorks.html) |
| Amazon ElastiCache | 確認: T08/cache · elasticache、durability | キャッシュを業務の正本と別に置く。失効・更新後の古い値と、対応Valkey構成の書込耐久性を別の前提で見る。 | [キャッシュ戦略](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html)・[耐久性設定](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Durability.Options.html) |
| Amazon Keyspaces | 欠落 | 既存CassandraのCQL・パーティション設計を継続する例がない。DynamoDBとの違いを、名前ではなく既存API互換・整合性・容量要件から選ぶ題材が必要。 | [AWSデータベース選択ガイド](https://docs.aws.amazon.com/decision-guides/latest/decision-guides/databases-on-aws-how-to-choose.html) |
| Amazon MemoryDB | 部分: T08/cache · durability（解説文） | 耐久性を持つインメモリDBの説明はあるが、正本として使う条件や、書込みの確定とレプリカ読取の違いを能動的に選ぶ前提はない。 | [MemoryDB整合性](https://docs.aws.amazon.com/memorydb/latest/devguide/consistency.html) |
| Amazon Neptune | 欠落 | グラフを何段もたどる要件、グラフモデルと言語、通常のSQLや全文検索では満たしにくい条件がない。 | [AWSデータベース選択ガイド](https://docs.aws.amazon.com/decision-guides/latest/decision-guides/databases-on-aws-how-to-choose.html) |
| Amazon RDS | 確認: T08/choose · rds-oracle、T08/relational · standby、replica | Oracle互換を維持する場合のRDS、Multi-AZ DBインスタンスの待機系と読み取り負荷分散を比較。 | [Multi-AZ DBインスタンス](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html)・[読取レプリカ](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html) |
| Amazon Timestream | 欠落 | 機器の測定値等を時刻で集計する例がなく、既存LiveAnalytics利用者と新規構成で利用できる製品の違いもない。 | [AWSデータベース選択ガイド](https://docs.aws.amazon.com/decision-guides/latest/decision-guides/databases-on-aws-how-to-choose.html) |

確認4・部分1・欠落4。T08の単独改訂で、データの形と読取・更新の仕方、既存互換、主DBかキャッシュか、製品利用可否を固定して比較し、公開後にこの証拠を更新する。
