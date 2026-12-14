# SERVICE-S34 Glue — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S34.json、docs/diagrams/services/S34/、本計画。DAY-09 と関連するが完成待ちは不要。
- 初期要点: ETL・メタデータ
- 暗記候補: Data Catalog、クローラー、ジョブ。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: Glueを使う典型ケース2件以上と、適用しないケース。
2. 理解: ETL・メタデータ。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: Data Catalog、クローラー、ジョブ。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-09 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-14 JST）
- SERVICE-S34・索引Glue・本文AWS Glue・公式SAP-C03をclaim前/PR前に照合。7節7表2例。担当外試読と公式一次資料14件で、カタログ/クローラー、ブックマーク対チェックポイント、RTMの条件、Glue 6.1の来歴・システム表・Iceberg更新の範囲、権限を検証。
- FLASH-09連携候補：ブックマークは書出し済み結果を戻さない、ストリーミングチェックポイント、RTM容量不足とKinesis/PySpark対象外、6.1増分更新の条件（共有のFLASH-09未変更）。
- REFERENCES.mdのBrains4Cloud公開ガイドを比較例の観点に参照。AWS仕様は一次資料のみを判断根拠とし、転載なし。
- AWS Architecture Icons 2026-07-31のS3とGlue 64pxを未改変で埋込（SHA-256 b92c5101cc6565dd12df37655802279f8fba0c719279f62f93106d26750b36c6 / ca70fd98e901b5f1862d1e3183f45fff8ea37003e7ec39358c2d65544a729fbc）。
- 全計画・構文・差分、Chrome 1280/360でタイトル、7節7表、公式図、目次、Day09導線、横溢れ・JS例外なし。最終ValidateとStudy browser成功後に通常マージ。
