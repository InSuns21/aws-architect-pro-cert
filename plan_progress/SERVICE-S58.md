# SERVICE-S58 Systems Manager — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S58.json、docs/diagrams/services/S58/、本計画。DAY-26 と関連するが完成待ちは不要。
- 初期要点: パッチ・運用自動化
- 暗記候補: Session Manager、Automation、Run Command。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: Systems Managerを使う典型ケース2件以上と、適用しないケース。
2. 理解: パッチ・運用自動化。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: Session Manager、Automation、Run Command。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-26 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [ ] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [ ] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 作業継続メモ
- 5節・暗記9・比較4・設計例2・落とし穴5、公式図2、一次資料18件。sample。最終レビュー、実Chromium、2CIが残る。
