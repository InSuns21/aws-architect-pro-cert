# SERVICE-S05 VPC Lattice — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S05.json、docs/diagrams/services/S05/、本計画。DAY-07 と関連するが完成待ちは不要。
- 初期要点: VPC/アカウント横断サービス接続
- 暗記候補: サービスネットワーク・認証ポリシー。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: VPC Latticeを使う典型ケース2件以上と、適用しないケース。
2. 理解: VPC/アカウント横断サービス接続。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: サービスネットワーク・認証ポリシー。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-07 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-13 JST）

- 試験関連1.1/1.4。直接関連付けとPrivateLink端点、IAM認可とTCPリソース、TLS透過とHTTPS終端、2026年のECS段階移行とCloudWatchリソース指標を公式22件で照合。7節、判断表5件、設計例2件。FLASH-07候補: VPC関連付けの個数と社内からの入口、サービス認可とTCP資源、TLS透過の制約（既存カードは変更しない）。
- 図 signed-order-api.svg: AWS Architecture Icons 2026-07-31。未加工のVPC Lattice SVG `30c3de67801dcd79e597ad374ff964f26d3f2ebc3bd8d18f377e8246dfaee3a6` とECS SVG `768688ef725e0e02c5817b218d2cb9dda45c1b76921872f607253da91d881552`（SHA-256）。配布元・利用条件は docs/diagrams/README.md。
- `python3 scripts/validate.py`・`node --check docs/app.js`・`git diff --check`成功。実Chromium 1280px/360pxで直接リンク、7節/5表/3手順、図の配置と描画、キー操作、カテゴリと関連PrivateLink往復、横はみ出し・JS例外なし。公開PagesとAWS実機はこのPRでは未検証。
- claim #260。一般公開資料の利用方針はREFERENCES.md、仕様根拠はAWS一次資料。本文と図は独自作成。
