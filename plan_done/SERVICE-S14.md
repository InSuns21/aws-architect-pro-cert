# SERVICE-S14 Auto Scaling — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S14.json、docs/diagrams/services/S14/、本計画。DAY-26 と関連するが完成待ちは不要。
- 初期要点: 負荷追従・異常交換
- 暗記候補: ターゲット追跡、ステップ、予測、スケジュール。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: Auto Scalingを使う典型ケース2件以上と、適用しないケース。
2. 理解: 負荷追従・異常交換。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: ターゲット追跡、ステップ、予測、スケジュール。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-26 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-13 JST）

- 希望容量と稼働状態、各増減方式、フックの猶予・ウォームアップ、AMI更新、2026年の先行起動のアカウント既定・予約優先AZ分散をAWS一次20件で照合。7節5表2ケース。DAY31既刊のALBと補充・予測併用の説明と一致。DAY26該当説明とFLASH26/31は未刊のため既刊としての照合対象なし。カード候補: ターゲット追跡の増加/減少、予測、ライフサイクル待機・猶予・ウォームアップ、保守政策。
- 図 scale-vs-health.svg: AWS Architecture Icons 2026-07-31。未加工のCloudWatch `a84b5b88172ab39170eaa6154345332d755758a37cda6a5580981cf679e01c0b`、EC2 Auto Scaling `5b29692d2607450f8b52bfd0d6d1912e30199d6b7a668487e5fe42355db4e43d`、ALB `27bea44fffd83cc42ce68411e659761a114d41d6b89efc556afef969f96414aa`、EC2 `5a7a0cef7a9f44ccdd544564ce9076abec3024090be0d6454504c49d149ce9ec`（SHA-256）。配布元・利用条件は docs/diagrams/README.md。
- `python3 scripts/validate.py`・`node --check docs/app.js`・`git diff --check`成功。実Chromium 1280/360で7節・5表・3手順、新図の描画と位置、サービス直接リンク・キーボード・カテゴリ/EC2往復、横はみ出しとJS例外なし。AWS実機未実施、公開はマージ後のデプロイを確認。
- claim #355。一般公開資料はREFERENCES.md、仕様はAWS一次資料。本文と図は独自作成。
