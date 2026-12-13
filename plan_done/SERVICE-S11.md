# SERVICE-S11 ELB — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S11.json、docs/diagrams/services/S11/、本計画。DAY-03 と関連するが完成待ちは不要。
- 初期要点: L7/L4/アプライアンス検査の選択
- 暗記候補: ALB/NLB/GWLBの対象プロトコル。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: ELBを使う典型ケース2件以上と、適用しないケース。
2. 理解: L7/L4/アプライアンス検査の選択。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: ALB/NLB/GWLBの対象プロトコル。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-03 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-13 JST）

- SAP-C03 1.1。ALB/NLB/GWLB・旧CLB、TLS終端、ヘルスチェックとフェイルオープン、別グループへの加重転送とATW、2026年のNLB verify mTLS・IP版の分岐・TGW統合をAWS一次資料27件で全文照合。地域・ターゲットの制約は採用時に公式資料を確認。設計例2件・判断表6件。
- FLASH-03 連携候補（教材の改変なし）: ALB/NLB/GWLBの受信プロトコルと責務、ALB/NLBのAZをまたぐ分散の既定値、NLBのmTLS検証モードとTCP透過、ALB加重転送に正常グループへの自動切替がないこと。
- 図 nlb-alb.svg: 公式 AWS Architecture Icons 2026-07-31。未加工のResource SVGを埋め込み、NLB SHA-256 `f7a5062131e9764ddc98c571cbffa5670c56d3020024408707614ce15f2cfcef`、ALB SHA-256 `27bea44fffd83cc42ce68411e659761a114d41d6b89efc556afef969f96414aa`。利用条件・配布元は docs/diagrams/README.md。
- `python3 scripts/validate.py`・`node --check docs/app.js`・`git diff --check` 成功。実Chromium 1280px/360pxでサービス直接リンク、7節、表6件、図の節と描画、キーボード目次、カテゴリ往復、関連CloudFrontリンク、画面全体の横はみ出し無し・JavaScript例外無しを確認。実環境への構築および公開Pagesの確認はこのPRの範囲外。
- claim #214。実装PRと最新headの必須CIはGitHub記録を参照。一般公開教材はREFERENCES.mdの学習設計・用語整理のみを参照し、本文と図は独自作成、仕様根拠はAWS資料のみ。
