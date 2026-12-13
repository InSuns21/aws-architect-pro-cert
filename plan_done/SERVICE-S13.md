# SERVICE-S13 EC2 — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S13.json、docs/diagrams/services/S13/、本計画。DAY-16 と関連するが完成待ちは不要。
- 初期要点: 購入方式・性能・可用性
- 暗記候補: EBS/instance store、RI/SP/Spot。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: EC2を使う典型ケース2件以上と、適用しないケース。
2. 理解: 購入方式・性能・可用性。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: EBS/instance store、RI/SP/Spot。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-16 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-13 JST）

- EC2の責任、EBS/インスタンスストア・停止/終了、購入方式の費用とAZ容量、配置グループ、Spotの再試行、Capacity Blocks/Capacity Manager等をAWS一次資料21件で照合。7節6表2ケース。関連カード候補: Regional/Zonal RIとODCR、Spot、EBSとインスタンスストア（カードは変更しない）。
- 図 multi-az-capacity.svg: AWS Architecture Icons 2026-07-31。AWS EC2、EC2 Auto Scaling、ALBの未加工SVG（SHA-256 `5a7a0cef7a9f44ccdd544564ce9076abec3024090be0d6454504c49d149ce9ec`、`5b29692d2607450f8b52bfd0d6d1912e30199d6b7a668487e5fe42355db4e43d`、`27bea44fffd83cc42ce68411e659761a114d41d6b89efc556afef969f96414aa`）。配布元・利用条件は docs/diagrams/README.md。
- `python3 scripts/validate.py`・`node --check docs/app.js`・`git diff --check` 成功。実Chromium 1280/360で7節・6表・2手順、直接リンク、図の表示と位置、キーボード、カテゴリとLambdaの相互導線、横はみ出し・JS例外なし。AWS実機は未実施、公開Pagesはデプロイ後に確認。
- claim #346。一般公開教材の扱いはREFERENCES.md、仕様はAWS公式のみ。本文・図は独自作成。
