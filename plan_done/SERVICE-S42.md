# SERVICE-S42 IAM / STS — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S42.json、docs/diagrams/services/S42/、本計画。DAY-10 と関連するが完成待ちは不要。
- 初期要点: 権限評価・信頼・クロスアカウント
- 暗記候補: 明示的Deny優先、AssumeRole、boundary。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: IAM / STSを使う典型ケース2件以上と、適用しないケース。
2. 理解: 権限評価・信頼・クロスアカウント。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: 明示的Deny優先、AssumeRole、boundary。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-10 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-14 JST）
- SERVICE-S42の計画・索引IAM / STS・公式ガイドのIAM・教材主題をclaim前/PR前に照合。独立全7節試読、12一次資料で明示Deny、境界のセッション直接付与例外、SCP/RCP、信頼と後続権限、External ID、STS期限と地域DNSを精密化。
- FLASH-10連携候補：同一アカウントでのセッション直接付与と暗黙拒否の境界、AssumeRole要求期間とロール上限・チェーン、External IDを割り当てる主体。既存カードは未変更。
- REFERENCES.mdの公開教材案内を比較の観点に参照。技術仕様はAWS公式のみ、転載なし。
- AWS Architecture Icons 2026-07-31のIAM・S3各64pxを未改変で埋込（SHA-256 3135793557c065d0481a3985ccc0574b36278d56a2e2c5d59107d0d28f51b827 / b92c5101cc6565dd12df37655802279f8fba0c719279f62f93106d26750b36c6）。
- 全計画・スキーマ・差分、Chrome 1280/360で7節7表・図・目次・Day10・横溢れ/JS例外なし、最終Validate/Study browserを確認して通常マージ。
