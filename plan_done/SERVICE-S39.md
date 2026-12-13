# SERVICE-S39 Bedrock — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S39.json、docs/diagrams/services/S39/、本計画。DAY-05 と関連するが完成待ちは不要。
- 初期要点: FM・RAG・推論費用・データ境界
- 暗記候補: Knowledge Bases、Guardrails、Agents、クロスリージョン推論。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: Bedrockを使う典型ケース2件以上と、適用しないケース。
2. 理解: FM・RAG・推論費用・データ境界。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: Knowledge Bases、Guardrails、Agents、クロスリージョン推論。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-05 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 実装・検証記録
- 担当 Dot / SERVICE-S39、2026-12-13 15:08 JST着手。claim [#161](https://github.com/InSuns21/aws-architect-pro-cert/pull/161) は Validate 49075166293 成功後にマージ。
- 8節・6表・2ケース・AWS一次資料32件。FM・RAG・Knowledge Bases・Guardrails・AgentCore、推論費用と地理範囲、保持とログ、社内規程の認可と繁忙期の設計。Day05の日別教材は編集していない。
- 2026-07-30のAgents Classic変更、2026-10-20のGuardrails根拠照合Standard、地理別推論とGlobalの権限差、現行の保持モードnone/default（store=false単独はゼロ保持でない）を公式一次資料で確認。FLASH-05連携候補は検索認可、保持判定、地域プロファイル。
- 第6節の社内規程図ではAWS Architecture Icons 2026-07-31版（Bedrock、S3）を公式ZIP内とバイト比較。同期と実行時検索、回答検査を区別。
- 公開学習ガイド [Brains4Cloud](https://brains4cloud.com/en/guides/sap-c03) は要件比較の構成のみ参照。仕様はAWS一次資料に基づく。
- `python3 scripts/validate.py`（278計画、サービス12）、`node --check docs/app.js`、`git diff --check`。実Chromium 1280/360pxで8節・6表、図の実デコード・altと第6節配置、目次キー操作、Step Functionsへのリンク・戻る、カテゴリと個別URL、横はみ出しとJS例外なしを確認。実AWS環境と公開Pagesの反映は未確認。
