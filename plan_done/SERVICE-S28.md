# SERVICE-S28 RDS — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S28.json、docs/diagrams/services/S28/、本計画。DAY-08 と関連するが完成待ちは不要。
- 初期要点: HAと読取拡張
- 暗記候補: Multi-AZ DB instanceの待機系とRead Replicaを区別。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: RDSを使う典型ケース2件以上と、適用しないケース。
2. 理解: HAと読取拡張。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: Multi-AZ DB instanceの待機系とRead Replicaを区別。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-08 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-13 JST）
- AWS一次資料18件、DAY-08・日英QUIZ-08-01・FLASH-08-F01〜F03と照合し5節を全文再読。Multi-AZインスタンスとクラスタ、非同期読み取り、Proxy、再接続、ポイントインタイム復元、Blue/Greenの境界を確認。
- 暗記9件・比較5方式・設計事例2・誤認6・公式図2枚。構造、Node、Chromium 360/1280で詳細・図・関連リンク・目次Enter・横幅を確認。
- FLASH-08連携候補：クラスタ半同期の受領と適用の違い、PITR新規作成、Proxy接続固定。既存カード・講義・演習は変更していない。一般公開資料はREFERENCES.mdの比較学習を参考とし、技術仕様はAWS一次資料を使用。実稼働DBでの切替・性能・費用は未測定。
