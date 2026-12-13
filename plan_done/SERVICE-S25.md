# SERVICE-S25 EBS — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S25.json、docs/diagrams/services/S25/、本計画。DAY-08 と関連するが完成待ちは不要。
- 初期要点: ブロックストレージ、性能
- 暗記候補: AZ単位、スナップショット、gp3/io2。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: EBSを使う典型ケース2件以上と、適用しないケース。
2. 理解: ブロックストレージ、性能。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: AZ単位、スナップショット、gp3/io2。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-08 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 完了記録（2026-12-13 JST）
- 単一AZ、Multi-AZの稼働/待機、および同一AZ内Multi-Attachを分離。対象AZ・Nitro、作成API、フェイルオーバー準備/拒否、アプリ側復旧、同期書き込み性能、コピーと料金を一次資料と照合。
- 公式 AWS Architecture Icons 2026-07-31 EC2およびEBS SVGを改変せず埋め込み（https://aws.amazon.com/architecture/icons/ の利用条件）。図の線と説明は教材用。
- Python全検証、JS構文、diffチェック。Chromium 1280px/360pxで7節、表5、手順3、図・TOC・相互リンク・カテゴリ・戻る・横幅・例外なしを確認。CIは本PRのValidate・Study browserを成功確認してから通常マージ。
- 既刊比較: DAY34/QZ08のMulti-Attachと共有ファイルの区別は有効。FLASH-08 08-F14は単一AZ型に条件を限定すべきため、別計画の候補として報告。本対応では編集しない。

