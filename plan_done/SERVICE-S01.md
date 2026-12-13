# SERVICE-S01 VPC — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S01.json、docs/diagrams/services/S01/、本計画。DAY-07 と関連するが完成待ちは不要。
- 初期要点: 経路・到達性・障害境界
- 暗記候補: SGはステートフル、NACLはステートレス。Gateway EndpointはS3/DynamoDB。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: VPCを使う典型ケース2件以上と、適用しないケース。
2. 理解: 経路・到達性・障害境界。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: SGはステートフル、NACLはステートレス。Gateway EndpointはS3/DynamoDB。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-07 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-13 JST）

- SAP-C03 1.3/1.4。リージョン・AZ・サブネット、SG/NACL・経路、NAT/IPv6/DNS64/S3端点、BPAと暗号化の統制を公式20件で照合。7節5表2ケース、診断手順。関連カード候補: SGとNACL、公開IPv4の要件、Regional NATとAZ料金、IPv6出口とNAT64（既存カードは変更しない）。
- 図 ipv4-egress.svg: AWS Architecture Icons 2026-07-31。未加工のNAT Gateway SVG `dcb6c564523dd54b0a7475e99f926d92001b7295413b598f766922efc07bd768` とInternet Gateway SVG `d31cd837a33508372a7d43a556daa0138b6e2004c94a76e2f7f8b977409659aa`（SHA-256）。配布元・利用条件は docs/diagrams/README.md。
- `python3 scripts/validate.py`・`node --check docs/app.js`・`git diff --check`成功。実Chromium 1280px/360pxで7節/5表/3手順、直接リンク、図の位置と描画、キーボード目次、カテゴリと関連TGWリンクの往復、横はみ出し・JS例外なしを確認。AWS実機は未実施。公開Pagesはデプロイ後に確認。
- claim #312。一般公開の参考資料はREFERENCES.mdの利用方針に従い、技術根拠はAWS公式のみ。本文と図は独自作成。
