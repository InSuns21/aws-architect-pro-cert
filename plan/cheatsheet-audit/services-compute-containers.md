# チートシート対象サービスの本文監査：コンピューティング・コンテナ

照合日: 2026-12-14。[公式対象一覧](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html)のCompute 7とContainers 3を、日英本文の条件・選択理由で照合。T06は #727、T17は #725、T14は #728 の改訂までを対象にする。サービス索引や全サイトの別台帳だけでは確認にしない。

| 公式項目 | 判定と位置 | 本文の判断、または不足 | AWS一次資料 |
| --- | --- | --- | --- |
| Amazon EC2 | 確認: T02/compute-state · external-session、boot-pool / T13/purchase · capacity、spot | インスタンス交換に備え状態を切り離す。起動待ちと事前枠、途中停止できる変動処理を別に判断する。 | [ウォームプール](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html)・[容量予約](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html) |
| AWS Application Auto Scaling | 確認: T02/container-placement · ecs-count | ECSサービスの希望タスク数を負荷で調整する。EC2側の空き容量やクラスター作成と別。 | [対象サービスと仕組み](https://docs.aws.amazon.com/autoscaling/application/userguide/what-is-application-auto-scaling.html) |
| AWS Elastic Beanstalk | 確認: T02/beanstalk-environments · beanstalk-standard、beanstalk-cluster | 既存Windows .NETとEC2 Standard、同一サブネットと役割で共有するサービス管理EKSのClusterを比較。既設クラスターや独自タスク定義が必要なら利用者管理のEKS/ECSへ。 | [Elastic Beanstalkの概要とモード](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html) |
| AWS Fargate | 確認: T02/container-placement · spot-workers | EC2ホスト運用不要のECSタスクと、途中停止できる追加のSpot処理を切り分ける。最小業務量は通常枠で持つ。 | [Fargateの容量プロバイダー](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/fargate-capacity-providers.html) |
| AWS Lambda | 確認: T02/lambda-capacity · reserve-limit、warm-version / T01/coordination · async-start | 同時実行上限の確保と初回待ち時間の対策は別。キュー起点で長い耐久処理を非同期開始する際も、受付と完了を区別。 | [Lambdaの同時実行](https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html)・[耐久関数のイベントソース](https://docs.aws.amazon.com/lambda/latest/dg/durable-invoking-esm.html) |
| AWS Local Zones | 確認: T06/placement · city-local-zone | 工場設置と都市圏低遅延を区別し、都市圏の対応サービスと親リージョンへの依存を確認する。 | [Local Zonesの仕組み](https://docs.aws.amazon.com/local-zones/latest/ug/how-local-zones-work.html) |
| AWS Outposts | 確認: T06/placement · factory-outposts、outpost-loss | 工場側へAWS機器を置く条件と、リージョンへの通信障害で現地処理・リージョン管理のどちらが継続するかを分ける。 | [Outpostsの仕組み](https://docs.aws.amazon.com/outposts/latest/userguide/how-outposts-works.html) |
| Amazon ECR | 確認: T02/release-and-network · language-scan、preview-expiration / T17/approved-release · require-valid-signature | OS・言語パッケージの検査、削除されるタグ／イメージの事前確認、署名の強制、S3の配備定義とイメージ本体の取得を区別。 | [イメージスキャン](https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html)・[署名検証](https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-signing-verification.html) |
| Amazon ECS | 確認: T02/container-placement · ecs-count、internal-name / T02/release-and-network · ecs-recover | サービスの維持台数と基盤容量、内部名前解決、ローリング配備が失敗した場合の戻し先をそれぞれ判断。 | [Service Auto Scaling](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-auto-scaling.html)・[配備回路](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html) |
| Amazon EKS | 確認: T02/container-placement · choose-eks、pod-role、hpa-pods / T14/multi-cluster-dr · multi-cluster-choices | Kubernetes互換、ポッドの権限と台数、AZ内可用性と別リージョンで独立したクラスター・データ復旧を区別する。 | [EKS Pod Identity](https://docs.aws.amazon.com/eks/latest/userguide/pod-identities.html)・[複数リージョンでの回復](https://aws.amazon.com/blogs/containers/operating-resilient-workloads-on-amazon-eks/) |

初回は確認9・欠落1。#766（main d0211ccb）のT02でBeanstalk欄を補い、公開JSONのバイトが `2c249faeab8838534530930b873550002ae55a91`（Git blob）と一致。現在は10/10確認。
