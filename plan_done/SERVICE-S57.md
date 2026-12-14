# SERVICE-S57 CloudWatch — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S57.json、docs/diagrams/services/S57/、本計画。DAY-25 と関連するが完成待ちは不要。
- 初期要点: 監視・アラーム・SLO
- 暗記候補: メトリクス・ログ・アラーム・Logs Insights。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: CloudWatchを使う典型ケース2件以上と、適用しないケース。
2. 理解: 監視・アラーム・SLO。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: メトリクス・ログ・アラーム・Logs Insights。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-25 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [ ] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [ ] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

担当: dot（CloudWatch独立担当）

## 完了時の検証

- Claim #1076、教材 #1085。7節、5表、AWS一次資料23件、CloudWatch/Firehose/S3の公式アイコン図。関連Day25との整合も確認しました。
- 担当外の全節通読、初出用語、メトリクス・アラームの欠損、Log Alarms、Essentialsの改名・料金、OAMと独立保管、SLOを一次資料と照合。Chrome 360/1280pxで7節5表、SVG読込、横はみ出しとJS例外がないことを確認しました。旧新クラス値と料金差は再読の指摘で追加し、図は変更していません。AWS実環境への構築は未実施。
- FLASH-25への次回連携候補: Log Alarms対メトリクスフィルター、Essentialsの改名、保存階層とクラスの違い。カード側は変更しません。
- 完了版は最終ValidateとStudy browserで再確認します。
