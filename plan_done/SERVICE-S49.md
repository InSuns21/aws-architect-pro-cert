# SERVICE-S49 GuardDuty — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S49.json、docs/diagrams/services/S49/、本計画。DAY-12 と関連するが完成待ちは不要。
- 初期要点: 脅威検知・集約
- 暗記候補: 検知と遮断を区別。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: GuardDutyを使う典型ケース2件以上と、適用しないケース。
2. 理解: 脅威検知・集約。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: 検知と遮断を区別。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-12 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-14 JST）
- S49計画・索引GuardDuty・本文Amazon GuardDuty・公式SAP-C03をclaim前/PR前に照合。独立全7節、11一次資料。基礎の独立信号、保護計画、Runtime、相関・抑制、Custom Detection Rules試行、S3独立検査、バックアップ検査を区別。
- FLASH-12連携候補：S3 data eventsと本文スキャン、独立スキャン/検出器、Dry run14日/指標だけ、復旧点の検査と復元・除去。共有カードは未変更。
- REFERENCES.mdの公開案内を説明観点のみに参照、仕様はAWS一次資料、転載なし。
- 公式AWS Architecture Icons 2026-07-31のGuardDuty / EventBridge 64pxを埋込み（SHA-256 f336f781d32fb90f55fedba5521c7393e5f2b607cca79ef1a6c56dba9ab146a0 / 7e8eed6f3d27692c6abbfa2b04095760b727ba23a37d54129ef3530c001a9a1d）。
- 全計画・構文・差分と、Chrome 1280/360で7節表・公式図・目次・Day12、横溢れ/JS例外なし。最終Validate/Study browser成功をマージ条件とする。
