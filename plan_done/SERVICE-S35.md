# SERVICE-S35 Lake Formation — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S35.json、docs/diagrams/services/S35/、本計画。DAY-09 と関連するが完成待ちは不要。
- 初期要点: データレイク権限・共有
- 暗記候補: IAM/S3とLake Formation権限の関係。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: Lake Formationを使う典型ケース2件以上と、適用しないケース。
2. 理解: データレイク権限・共有。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: IAM/S3とLake Formation権限の関係。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-09 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-14 JST）
- SERVICE-S35・索引Lake Formation・本文AWS Lake Formation・公式SAP-C03対象をclaim前・PR前に照合。7節7表2例、11一次資料、担当外全節試読でS3登録/SELECT、LF-TBAC/行列、IAM/ハイブリッド、Resource Link、2026年11月拡張TIPを別々に確認。
- FLASH-09の連携候補：DATA_LOCATION_ACCESSと読取、ハイブリッドオプトイン、Resource Linkと元台帳の権限、拡張TIPの2経路。共有カードや他サービスは未変更。
- REFERENCES.mdのBrains4Cloud公開学習案内を比較の観点に参照。仕様根拠はAWS一次資料。転載なし。
- AWS Architecture Icons 2026-07-31のAthena、Lake Formation、S3 64pxを未改変（SHA-256 03844d38ca3ed4fdcd102d9e654c35aa091c1f11b4c04fa4eb76dab864d6deba / c91be3ace19037185acbcd7780e65c6e6fe85fba507d2fdf8a2585047ee36363 / b92c5101cc6565dd12df37655802279f8fba0c719279f62f93106d26750b36c6）。
- スキーマ・全計画・差分、Chrome 1280/360で見出し、7表、図、目次、Day09、横溢れ・JS例外なし。最終ValidateとStudy browser成功後に通常マージ。
