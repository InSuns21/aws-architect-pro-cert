# SERVICE-S46 ACM — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S46.json、docs/diagrams/services/S46/、本計画。DAY-11 と関連するが完成待ちは不要。
- 初期要点: 証明書の発行・更新
- 暗記候補: CloudFrontの証明書はus-east-1。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: ACMを使う典型ケース2件以上と、適用しないケース。
2. 理解: 証明書の発行・更新。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: CloudFrontの証明書はus-east-1。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-11 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-14 JST）
- SERVICE-S46の計画、索引ACM、公式AWS Certificate Manager、本文をclaim前/PR前に同定。独立全7節試読、AWS13一次資料。通常198日と更新45日前、ACME45日と2027年予定の鍵種変更、Essentials/Pro、外部配備と管理更新を照合。
- FLASH-11候補：通常管理更新45日前とACME有効45日、Essentials/Pro、外部ACMEと統合AWSサービス、旧証明書と現在のクライアント認証用途の境界。共有カード未編集。
- 公開学習案内は比較の観点のみ参考、AWS仕様は公式のみ、転載なし。
- 公式AWS Architecture Icons 2026-07-31のCloudFront・ELB・ACM 64pxを未改変（SHA-256 664919982792a69058077eaf39240afd320bbcbd082d36a9148184ec32708cd5 / eaaf3465e26d6e7cfae47d2da7bb8d727fe1bd3a118ed06614349e07039f8caa / ec7c5df9ea77015288adcc2cb7c84395c04361c3b0e5f05c68da99e10e6c54da）。
- 全計画スキーマ・構文・差分、実Chrome 1280/360の7節7表、図、目次とDay11、横溢れ・JS例外なし。最終両CI成功後に通常マージ。
