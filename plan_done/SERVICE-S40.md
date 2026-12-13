# SERVICE-S40 Bedrock AgentCore — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S40.json、docs/diagrams/services/S40/、本計画。DAY-14 と関連するが完成待ちは不要。
- 初期要点: エージェント実行・ツール・権限
- 暗記候補: Runtime、Gateway、Identity。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: Bedrock AgentCoreを使う典型ケース2件以上と、適用しないケース。
2. 理解: エージェント実行・ツール・権限。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: Runtime、Gateway、Identity。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-14 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 実装・検証記録
- 担当 Dot / SERVICE-S40、2026-12-13 15:26 JST着手。claim [#201](https://github.com/InSuns21/aws-architect-pro-cert/pull/201) は Validate 49076659758 成功後にマージ。
- 7節・5表・2設計例・26一次資料。モデル/エージェント/Harness/Runtime、Gateway/Identity/Memory、入口の認証・外向き権限・操作認可・業務承認、観測と安全制御の区別を扱う。
- 2026-06-17のHarness GA、2026-03-03のPolicy GA、2026-11-29のConnections previewを一次資料で照合。PolicyのLOG_ONLYは拒否しないこと、制御対象の呼び出しがGatewayを通ること、業務側でも許否確認が必要なことを記載。
- 第5節の読み取り図にAWS Architecture Icons 2026-07-31版（AgentCore）を利用し、埋め込みSVGとZIPの原本をバイト比較。実行と認可を図で分離。
- FLASH-14連携候補：Runtime/Harness、Gateway、Identity、ENFORCEとLOG_ONLY、業務承認。日別教材は未変更。公開学習ガイド [Brains4Cloud](https://brains4cloud.com/en/guides/sap-c03) は要件比較の構成のみ参照。
- `python3 scripts/validate.py`（280計画、サービス14）、`node --check docs/app.js`、`git diff --check`。実Chromium 1280/360pxで7節・5表、図・alt、第5節の図配置、目次キー、Bedrockへのリンクと戻る、カテゴリとURL、横はみ出し・JS例外なしを確認。実AWS構成と公開Pagesは未検証。
