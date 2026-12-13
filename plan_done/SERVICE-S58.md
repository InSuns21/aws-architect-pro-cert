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
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-13 JST）
- 18の一次資料、DAY-26・既存日英QUIZ-26の運用条件と照合し全5節を再読。接続と監査、タスク幅、承認と実行ロール、パッチの再起動と復帰を区別。
- 暗記9件、比較4件、ケース2件＋修復補足、落とし穴5件、公式図2枚。構造、Node、Chromium（360/1280px）の詳細画面・索引/Day26リンク・図・目次Enter・横幅を確認。
- FLASH-26は検証時点でJSON未発行。連携候補は通常シェルと転送の監査差、MaxConcurrency/MaxErrors、NoRebootとサービス再起動。カードは本PRで編集しない。
- 一般資料はREFERENCES.mdの「要件別のサービス選択表」を構成の参考とした。仕様判断はAWSの一次資料のみ。実AWS環境での接続・パッチ適用・運用費用は未試行。
