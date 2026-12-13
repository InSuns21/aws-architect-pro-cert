# SERVICE-S15 Lambda — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S15.json、docs/diagrams/services/S15/、本計画。DAY-04 と関連するが完成待ちは不要。
- 初期要点: イベント源・再試行・同時実行
- 暗記候補: 予約済みとプロビジョンド同時実行の違い。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: Lambdaを使う典型ケース2件以上と、適用しないケース。
2. 理解: イベント源・再試行・同時実行。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: 予約済みとプロビジョンド同時実行の違い。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-04 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 実装・検証記録
- 担当: Dot / SERVICE-S15。着手 2026-12-13 14:28 JST。[claim #91](https://github.com/InSuns21/aws-architect-pro-cert/pull/91) は Validate 49071778782 成功後にマージ。
- 7節・比較/用語表7点、実務ケース2件、暗記仕様8件、落とし穴5件、確認日付きAWS一次資料28件。独立教材として、同期・非同期・読み取り型の失敗、同時実行の4設定、SQS部分失敗、実行権限とネットワークを分けて説明。
- 2026年11月にオンデマンドEvent Functionsの上限が旧15分から30分へ変更。Managed Instancesの非同期/ESM上限と例外、Web FunctionsのHTTP上限、API Gatewayの待ち時間を区別。
- 第5節の注文処理図は AWS Architecture Icons 2026-07-31 版（Lambda、API Gateway、SQS、DynamoDB）。ZIP SHA-256は docs/diagrams/README.md 記載値と一致し、各アイコンの埋め込みSVGをZIP原本とバイト比較。図中の矢印は注文データの流れ。
- FLASH-04連携候補: 予約済み同時実行と初期化済み環境、SQS読み取り枠との違い、非同期・SQSの失敗隔離先、旧15分から30分への変更。既存カードは編集していない。
- 公開学習ガイド [Brains4Cloud](https://brains4cloud.com/en/guides/sap-c03) は要件別の比較構成のみ参考。正誤の根拠はAWS一次資料。転載・試験ダンプなし。
- `python3 scripts/validate.py`（275計画、サービス4）、`node --check docs/app.js`、`git diff --check`。実Chromium 1280/360pxで7節・7表、SVGのデコード・配置とalt、PC/スマホ幅、目次のキー操作、SQS→戻る、カテゴリ一覧→直接URL、横はみ出し・例外なしを確認。AWS実アカウントでの作成と公開Pagesデプロイは未実施。
