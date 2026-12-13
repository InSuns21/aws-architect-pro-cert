# SERVICE-S20 SQS — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S20.json、docs/diagrams/services/S20/、本計画。DAY-02 と関連するが完成待ちは不要。
- 初期要点: 負荷平準化・順序・DLQ
- 暗記候補: Standardは重複あり、FIFOはグループ内順序。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: SQSを使う典型ケース2件以上と、適用しないケース。
2. 理解: 負荷平準化・順序・DLQ。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: Standardは重複あり、FIFOはグループ内順序。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-02 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## Claim
- 担当: Dot / SERVICE-S20
- 実装ブランチ予定: `dot/service-s20-sqs`
- 着手: 2026-12-13 12:50 JST

## 完了記録
- 着手: 2026-12-13 12:50 JST。claim PR: [#5](https://github.com/InSuns21/aws-architect-pro-cert/pull/5)（Validate 成功・squash merge済み）。成果物PR: `dot/service-s20-sqs`。
- SQS サービス解説1件。理解4項目、暗記10項目、比較4項目、設計例3件、落とし穴7項目。AWS一次資料25本を題材別に列挙。対象タスク1.1。C03追加機能とする断定や未検証の価格・上限値は避けた。学習設計は REFERENCES.md にある Brains4Cloud 公開ガイドの要件ベース比較も参照。仕様と判断の根拠は AWS 一次情報。
- 技術レビュー：Standard の Fair Queues と FIFO の MessageGroupId を区別。送信重複排除と処理の冪等性、SNS/SQSのDLQ、SSE-KMS権限と復号、FIFOの隔離による順序破壊を見直し。FLASH-02候補：Fair Queues、5分重複排除、受信ハンドル、部分バッチ応答、DLQ保持期間。カード自体の編集なし。
- 図：2026-07-31公式 AWS Architecture Icons（SNS/SQS/Lambda SVG）の原本を1図に7箇所そのまま埋込。公式配布ZIPとのバイト一致、SVG構文、矢印・境界・説明を確認。
- 検証：`python3 scripts/validate.py`、`node --check docs/app.js`、`git diff --check` 成功。ローカルChromium（1440×920と390×844）で入口画面→サービス別→SQS検索、全5節、全25出典リンクの表示、構成図の読み込みと視認性、横スクロールなしを確認。実AWS環境での構築・公開Pagesは未検証。最終CI結果は成果物PRのValidateを参照。
