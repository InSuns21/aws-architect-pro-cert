# SERVICE-S23 Step Functions — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S23.json、docs/diagrams/services/S23/、本計画。DAY-04 と関連するが完成待ちは不要。
- 初期要点: ワークフロー・例外・補償
- 暗記候補: Standard/Expressの保証と料金差。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: Step Functionsを使う典型ケース2件以上と、適用しないケース。
2. 理解: ワークフロー・例外・補償。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: Standard/Expressの保証と料金差。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-04 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 実装・検証記録
- 担当 Dot / SERVICE-S23、2026-12-13 14:43 JST着手。claim [#127](https://github.com/InSuns21/aws-architect-pro-cert/pull/127) は Validate 49073030972 成功後にマージ。
- 7節・8表、注文時の補償とS3大量入力の2設計例、公式出典28件。Standard・非同期/同期Expressの保証と料金、サービス統合の待機、Retry/Catch/Redrive、補償と外部副作用の分離、JSONPath/JSONata、入力256 KiB、Inline/Distributed Mapの選び分けを記載。
- 現行のエラー仕様として、States.ALLがStates.RuntimeとStates.DataLimitExceededを捕捉しないこと、後者の明示指定が可能なことを照合。同期Express実行の失敗はHTTP 200でも本文のstatus等を見る。技術内容はAWS一次資料に基づく。
- 注文の状態遷移図はAWS Architecture Icons 2026-07-31版（Step Functions、DynamoDB、Lambda）を使用し、埋め込みSVGと公式ZIPの原本をバイト比較。決済不明と拒否確定を明示し、AWS上のネットワーク経路ではない。
- FLASH-04連携候補: Standard/Expressの保証・課金、.syncと識別子待ち、Redriveと補償、Distributed Mapの親子制約。カード・講義は編集していない。比較の構成は公開学習ガイド [Brains4Cloud](https://brains4cloud.com/en/guides/sap-c03) も参照した。
- `python3 scripts/validate.py`（277計画、サービス7）、`node --check docs/app.js`、`git diff --check`。実Chromium 1280/360pxで7節・8表、図の配置とalt、キーボード目次、Lambdaリンクと戻る動作、カテゴリ/個別URL、横はみ出し・JS例外なしを確認。実AWS構成と本番Pagesへの反映は未確認。
