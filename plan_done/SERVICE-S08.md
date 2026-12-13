# SERVICE-S08 Route 53 — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S08.json、docs/diagrams/services/S08/、本計画。DAY-07 と関連するが完成待ちは不要。
- 初期要点: DNSルーティングとハイブリッド名前解決
- 暗記候補: Alias/CNAME、Resolver inbound/outbound、TTL。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: Route 53を使う典型ケース2件以上と、適用しないケース。
2. 理解: DNSルーティングとハイブリッド名前解決。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: Alias/CNAME、Resolver inbound/outbound、TTL。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-07 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-13 JST）

- SAP-C03 1.3/1.4。権威DNS・再帰、TTLとAlias/CNAME、地域選択、2026年追加のPrivate Endpoint Health ChecksとAZ-affinity、VPC ResolverとGlobal Resolver・Cloud WAN対応を公式24件で全文照合。7節、判断表6、設計例2。FLASH-07連携候補: Aliasとゾーン頂点、Inbound/Outbound、TTLと切替、プライベート監視元の要件。
- 図 hybrid-resolver.svg: AWS Architecture Icons 2026-07-31。Amazon Route 53の未加工SVG（SHA-256 `24c50725731048a342c329ad400a08e820b5832af04e5890a7b93d7f39e7fc56`）。利用条件・配布元は docs/diagrams/README.md。
- `python3 scripts/validate.py`・`node --check docs/app.js`・`git diff --check` 成功。実Chromium 1280px/360pxでサービス直接リンク、7節/6表、図の配置と描画、キーボード目次、カテゴリ往復、Global Acceleratorへの関連リンク、横はみ出し・JS例外なし。実AWS構築・公開Pages確認はこのPRの対象外。
- claim #235。公開の一般教材はREFERENCES.mdの学習設計を参照し、仕様根拠はAWS公式のみ。本文と図を独自作成。
