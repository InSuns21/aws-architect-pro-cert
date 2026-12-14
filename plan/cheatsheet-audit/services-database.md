# チートシート対象サービスの本文監査：データベース

照合日: 2026-12-14。[公式対象一覧](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html) のDatabase 9項目。T08の本文・T13の料金補強 #735 を使用。未掲載判定では全18ファイルの本文と穴を確認し、サービス解説の有無や出典欄だけで本文の学習機会を代替しない。

| 公式項目 | 判定と位置 | 本文の判断、または不足 | AWS一次資料 |
| --- | --- | --- | --- |
| Amazon Aurora | 確認: T08/choose · choose-aurora、T08/relational · switchover、T13/storage · aurora-serverless-capacity | 既存の特定エンジン方言とMySQL/PostgreSQL互換を分ける。計画切替と障害昇格、ACUと固定DBインスタンスをそれぞれ比較。 | [Auroraの概要](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html)・[Global Database復旧](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-disaster-recovery.html) |
| Amazon DocumentDB | 確認: T08/specialized-engines · document-compatibility | 入れ子の文書を既存MongoDBドライバーで扱う場合に候補とし、版ごとの演算・集計・索引が移行できるか確認。 | [公式AWS](https://docs.aws.amazon.com/documentdb/latest/devguide/compatibility.html) |
| Amazon DynamoDB | 確認: T08/dynamodb · strong-item、gsi、conditional / T08/global · mrsc | 主キーでの強い整合性とGSI、再送時の条件付き書込、リージョン間整合性の選択を分ける。 | [読取整合性](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html)・[Global Tablesの整合性](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_HowItWorks.html) |
| Amazon ElastiCache | 確認: T08/cache · elasticache、durability | キャッシュを業務の正本と別に置く。失効・更新後の古い値と、対応Valkey構成の書込耐久性を別の前提で見る。 | [キャッシュ戦略](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html)・[耐久性設定](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Durability.Options.html) |
| Amazon Keyspaces | 確認: T08/specialized-engines · keyspaces-cql、keyspaces-fresh | 既存のCQLを維持する場合の互換性と、同一リージョンで最後の成功済み書込みを読むLOCAL_QUORUMを選ぶ。 | [公式AWS](https://docs.aws.amazon.com/keyspaces/latest/devguide/consistency.html) |
| Amazon MemoryDB | 確認: T08/durable-and-timeseries · memorydb-primary | Valkey互換かつ耐久性のある正本のプライマリを読み、稼働レプリカの読取から最新値が見えるとは限らない理由を示す。 | [公式AWS](https://docs.aws.amazon.com/memorydb/latest/devguide/consistency.html) |
| Amazon Neptune | 確認: T08/specialized-engines · neptune-path、neptune-rdf-query | 複数段の関係をたどる用途。属性を持つグラフとRDFの表現、SPARQLとGremlin/openCypherの違いを教える。 | [公式AWS](https://docs.aws.amazon.com/neptune/latest/userguide/intro.html) |
| Amazon RDS | 確認: T08/choose · rds-oracle、T08/relational · standby、replica | Oracle互換を維持する場合のRDS、Multi-AZ DBインスタンスの待機系と読み取り負荷分散を比較。 | [Multi-AZ DBインスタンス](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html)・[読取レプリカ](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html) |
| Amazon Timestream | 確認: T08/durable-and-timeseries · timestream-new、timestream-continuity | 新規顧客はInfluxDBを評価し、既存の利用中支払アカウントはLiveAnalytics継続条件を満たすか確認。API互換と同一ではない。 | [公式AWS](https://docs.aws.amazon.com/timestream/latest/developerguide/AmazonTimestreamForLiveAnalytics-availability-change.html) |

初回は確認4・部分1・欠落4。#777（main 67e09292）のT08本文で上記5項目を再確認し、通常Pagesのバイトが `3764e82fc48419a457e3d3dde35b6c069f228916`（Git blob）と一致。現在は9/9確認。
