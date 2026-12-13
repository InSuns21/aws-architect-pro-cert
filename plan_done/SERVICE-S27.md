# SERVICE-S27 FSx — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S27.json、docs/diagrams/services/S27/、本計画。DAY-08 と関連するが完成待ちは不要。
- 初期要点: ファイルシステムの用途別選択
- 暗記候補: Windows、ONTAP、OpenZFS、Lustre。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: FSxを使う典型ケース2件以上と、適用しないケース。
2. 理解: ファイルシステムの用途別選択。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: Windows、ONTAP、OpenZFS、Lustre。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-08 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 完了記録（2026-12-13 JST）
- 4ファイルシステム、EFS/S3比較、Windows移行・Lustre計算の8節。利用プロトコル、権限、障害境界、Scratch 1/2とDRA、対応するバックアップ、最新のONTAP第3世代、FSx向けS3 Access Pointの同一リージョン内コピーを一次資料で照合。
- 公式 AWS Architecture Icons 2026-07-31 Amazon FSx for Lustre、Amazon EC2、Amazon S3を未改変の埋込みで利用（https://aws.amazon.com/architecture/icons/ の利用条件）。経路、境界、ラベルは教材用。
- Python全検証、app.js構文・差分検査、Chromium 1280px/360pxで8節、7表、2手順、図・TOC・関連リンクとカテゴリ往復を確認。ValidateとStudy browser両CIの成功をマージ条件にする。
- DAY08・DAY34・QZ08/34・FLASH08のFSx記述に矛盾なし。FSx for Windows File ServerとLustreの対応を維持し、ONTAP/OpenZFSの要点を独立教材で補った。AWSリソースの実作成はなし。

