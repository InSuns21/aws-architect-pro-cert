# SERVICE-S37 Redshift — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S37.json、docs/diagrams/services/S37/、本計画。DAY-09 と関連するが完成待ちは不要。
- 初期要点: DWH・BI・共有
- 暗記候補: Serverless、Spectrum、データ共有。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: Redshiftを使う典型ケース2件以上と、適用しないケース。
2. 理解: DWH・BI・共有。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: Serverless、Spectrum、データ共有。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-09 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-14 JST）
- 計画・索引Redshift、本文Amazon Redshiftと公式SAP-C03対象をclaim前・PR前に照合。独立全7節試読とAWS一次資料11件で、COPY/外部、Serverless/RG/RA3の料金、Iceberg複数文と過去参照、書込可能なデータ共有を確認。7表2例。
- FLASH-09連携候補：RGネイティブ外部参照費、ServerlessのRPU時間、Iceberg AS OF TIMESTAMPの表単位・読取りのみ。カードファイルは変更しない。
- REFERENCES.mdにあるBrains4Cloud公開案内を比較の観点で参照。AWS仕様はAWS公式一次資料のみ。
- 公式AWS Architecture Icons 2026-07-31のS3とRedshift各64pxを埋込み（SHA-256 b92c5101cc6565dd12df37655802279f8fba0c719279f62f93106d26750b36c6 / 3f56419f1a7853e3abd86c1b5c5ec6019ffce8e83cdd371176a1fb4a78a3d9ef）。
- 全計画・構文・差分、Chrome 1280/360で7節7表、図・目次、Day09・横溢れ/JS例外なし。最終ValidateとStudy browser成功後に通常マージ。
