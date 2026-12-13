# SERVICE-S24 S3 — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S24.json、docs/diagrams/services/S24/、本計画。DAY-08 と関連するが完成待ちは不要。
- 初期要点: アクセスパターン・保護・複製
- 暗記候補: Versioning、Object Lock、Lifecycle、CRR。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: S3を使う典型ケース2件以上と、適用しないケース。
2. 理解: アクセスパターン・保護・複製。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: Versioning、Object Lock、Lifecycle、CRR。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-08 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 完了記録（2026-12-13 JST）
- 7節。保存クラス、履歴、保持、暗号化、削除マーカー、継続とBatch複製、複製と切替を一次資料で照合。最新の除外とKMS鍵解決、既定保存クラス、オブジェクト上限、RTCの契約値と設計目標を区別。
- 公式 AWS Architecture Icons 2026-07-31 Amazon S3 SVGを未改変の埋込みで利用（https://aws.amazon.com/architecture/icons/ の利用条件）。境界と線は教材用。
- Python全検証、app.js構文・差分検査、Chromium 1280px/360pxで表、手順、図・TOC・関連リンクとカテゴリ往復を確認。ValidateとStudy browser両CIの成功をマージ条件にする。
- DAY08、DAY34、QZ08、FLASH08の新旧データ複製・削除マーカーの記述は現行ガイドとの矛盾なし。QZ34の宛先KMS鍵指定は単一リージョン鍵を前提とすると明示的で、新機能との区別がより明確（独立改善候補）。AWSリソースは実際には作成していない。

