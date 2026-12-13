# SERVICE-S21 SNS — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S21.json、docs/diagrams/services/S21/、本計画。DAY-02 と関連するが完成待ちは不要。
- 初期要点: ファンアウトと購読フィルタ
- 暗記候補: 専用SQSで購読者ごとに障害隔離。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: SNSを使う典型ケース2件以上と、適用しないケース。
2. 理解: ファンアウトと購読フィルタ。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: 専用SQSで購読者ごとに障害隔離。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-02 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## Claim
- 担当: Dot / SERVICE-S21
- 実装ブランチ予定: `dot/service-s21-sns`
- 着手: 2026-12-13 12:56 JST

## 完了記録
- 着手: 2026-12-13 12:56 JST。claim PR: [#15](https://github.com/InSuns21/aws-architect-pro-cert/pull/15)（Validate 成功・squash merge済み）。成果物PR: `dot/service-s21-sns`。
- SNS解説1件。理解4項目、暗記10項目、比較4項目、設計例3件、落とし穴6項目。SAP-C03の主対応1.1。AWS一次資料24本。学習設計は REFERENCES.md 記載の Brains4Cloud 公開ガイドの要件ベース比較も参照し、仕様の根拠から分離。
- 技術監査：クロスアカウント購読と配信権限を分離。SNS購読DLQとSQS消費DLQ、FIFO→Standardの保証、Raw Deliveryの属性数制限、フィルタ反映待ちを確認。設計例の購読フィルタでは一致、不一致、型違い、キー欠落など5ケースをローカル論理検証（実AWSの動作試験ではない）。FLASH-02連携候補：FilterPolicyScope、購読DLQと消費DLQ、FIFOの重複排除スコープ、Raw Delivery。カードの変更なし。
- 図：2026-07-31公式AWS Architecture IconsのSNS/SQS原本を使用。ZIP原本とのバイト一致とSVG構文確認。ローカルChromium 1440×920・390×844でサービス別→SNS検索、全5節、24出典、図の表示と横スクロールなしを検証。モバイルで判明した図中文字枠と矢印位置を修正。実AWS環境の構築・公開Pagesは未検証。
- `python3 scripts/validate.py`、`node --check docs/app.js`、`git diff --check` 成功。最終CIは成果物PRのValidateを参照。
