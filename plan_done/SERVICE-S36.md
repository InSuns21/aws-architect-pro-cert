# SERVICE-S36 Athena — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S36.json、docs/diagrams/services/S36/、本計画。DAY-09 と関連するが完成待ちは不要。
- 初期要点: S3へのアドホックSQL
- 暗記候補: 列指向、パーティション、スキャン量。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: Athenaを使う典型ケース2件以上と、適用しないケース。
2. 理解: S3へのアドホックSQL。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: 列指向、パーティション、スキャン量。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-09 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-14 JST）
- S36の計画、索引Athena、本文Amazon Athena、公式SAP-C03をclaim前/PR前に照合。担当外7節試読、7表2例と13一次資料。入力・出力、Athena管理結果と再利用、システムテーブル、CTAS等の出力権限を検証。
- FLASH-09連携候補：Athena管理結果24時間と再利用不可、Expected bucket ownerの適用範囲、出力S3の直接権限、システムテーブルの対象範囲。既存カードは変更なし。
- REFERENCES.mdのBrains4Cloud公開学習案内を比較の観点に参照。AWS仕様は一次資料、転載なし。
- 公式AWSアイコン2026-07-31 Glue / S3 / Athena 64pxを埋込み（SHA-256 ca70fd98e901b5f1862d1e3183f45fff8ea37003e7ec39358c2d65544a729fbc / b92c5101cc6565dd12df37655802279f8fba0c719279f62f93106d26750b36c6 / 03844d38ca3ed4fdcd102d9e654c35aa091c1f11b4c04fa4eb76dab864d6deba）。
- 全計画・構文・差分、Chrome 1280/360の7節、図、目次、Day09、横溢れ/JS例外なし。最終Validate・Study browserを通して通常マージ。
