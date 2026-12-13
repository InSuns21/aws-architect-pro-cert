# SERVICE-S16 ECS — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S16.json、docs/diagrams/services/S16/、本計画。DAY-03 と関連するが完成待ちは不要。
- 初期要点: EC2/Fargate、タスク・サービス
- 暗記候補: task roleとexecution role。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: ECSを使う典型ケース2件以上と、適用しないケース。
2. 理解: EC2/Fargate、タスク・サービス。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: task roleとexecution role。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-03 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 実装・検証記録
- 担当 Dot / SERVICE-S16、2026-12-13 14:47 JST着手。claim [#133](https://github.com/InSuns21/aws-architect-pro-cert/pull/133) は Validate 49073364309 成功後にマージ。
- 7節・7表・2設計例・暗記事項8・落とし穴5・公式一次資料31件。タスク定義・タスク・サービス、Fargate/Managed Instances/自己管理EC2、Task role/Execution role、タスク数/ホスト容量、awsvpc/ALBを比較。
- ECRのAPIとレジストリ接続口、S3の層の取得経路、ログ/秘密情報の到達性を分離。Spotの自動通常切替がない点、種類別に異なる限界と終了時の再処理、2026-10のVPC LatticeにおけるECSのネイティブな切替を一次資料で照合。
- 第5節の2区画構成図はAWS Architecture Icons 2026-07-31版（ALB、Fargate）を公式ZIPとのバイト比較後に掲載。VPC・区画・公開/非公開サブネットを区別。
- FLASH-03連携候補: 2つのIAMロール、awsvpcターゲットip、Spot容量とメッセージ再処理。既存教材を編集していない。公開学習ガイド [Brains4Cloud](https://brains4cloud.com/en/guides/sap-c03) は比較構成のみ参考、AWSの仕様は一次資料。
- `python3 scripts/validate.py`（277計画、サービス8）、`node --check docs/app.js`、`git diff --check`。実Chromium 1280/360pxで7節・7表、第5節のSVG・alt、目次のキー操作、SQSリンクと戻る、カテゴリと直接URL、横はみ出し・例外なしを確認。AWS実リソースと公開Pagesへの反映は未確認。
