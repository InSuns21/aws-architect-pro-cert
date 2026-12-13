# SERVICE-S10 Global Accelerator — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S10.json、docs/diagrams/services/S10/、本計画。DAY-07 と関連するが完成待ちは不要。
- 初期要点: 静的IP、グローバルTCP/UDP接続
- 暗記候補: CDNキャッシュではない。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: Global Acceleratorを使う典型ケース2件以上と、適用しないケース。
2. 理解: 静的IP、グローバルTCP/UDP接続。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: CDNキャッシュではない。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-07 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-13 JST）

- SAP-C03 1.4。標準/カスタム型、二つのネットワークゾーン、ダイヤル/重みと異常時経路、正常性確認の責任、プライベート側への通信、2026-11-23のNLB TLS送信元IP保持をAWS一次資料23件で全文照合。7節、判断表6、設計例2。FLASH-07 連携候補: ダイヤル0%でも切替対象、TCP/UDPとキャッシュの違い、カスタム型に自動切替がないこと（既存カードは変更なし）。
- 図 standard-regions.svg: AWS Architecture Icons 2026-07-31。AWS Global Accelerator `d7fd96d854893b29f4e9d9a00f9167ed0dc2ebb0997afb4f51441dbab27872d5`、Network Load Balancer `f7a5062131e9764ddc98c571cbffa5670c56d3020024408707614ce15f2cfcef`（SHA-256）。未加工公式SVGを埋め込み、利用条件・配布元は docs/diagrams/README.md。
- `python3 scripts/validate.py`・`node --check docs/app.js`・`git diff --check` 成功。実Chromium 1280px/360pxでサービス直接リンク、7節/6表、図の配置・読み込み、キーボード目次、カテゴリ往復、関連CloudFrontリンク、横はみ出し/JS例外なしを確認。注記と矢印の重なりを修正。実AWS構築と公開Pages確認はこのPRの対象外。
- claim #225。公開の一般教材はREFERENCES.mdの学習設計を参照し、仕様はAWS公式のみ。本文と図は独自作成。
