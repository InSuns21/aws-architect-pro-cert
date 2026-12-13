# SERVICE-S29 Aurora — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S29.json、docs/diagrams/services/S29/、本計画。DAY-08 と関連するが完成待ちは不要。
- 初期要点: クラスタとリージョン間DR
- 暗記候補: Reader Endpoint、Global Database。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: Auroraを使う典型ケース2件以上と、適用しないケース。
2. 理解: クラスタとリージョン間DR。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: Reader Endpoint、Global Database。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-08 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-13 JST）
- AWS一次資料20件、DAY-08・日英QUIZ-08-01/02・FLASH-08-F04〜F06を照合し全5節を再読。Reader接続の例外、Global計画切替/災害、名前とDNS、serverless v2自動停止の制約、PITRとBlue/Greenを区別。
- 暗記9、比較5、ケース2、落とし穴6、公式図2枚。構造、Node、実Chromium 360/1280px、図・関連リンク・目次Enter・横幅を確認。
- FLASH-08連携候補：Reader endpointの例外、0 ACU条件とProxy、PITR新規クラスター。既存カードや日別教材は編集なし。一般公開資料はREFERENCES.mdの学習設計を参考とし、仕様は原典を使用。実AWSの切替・費用は未試行。
