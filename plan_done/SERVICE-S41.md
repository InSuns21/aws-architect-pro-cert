# SERVICE-S41 SageMaker AI — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S41.json、docs/diagrams/services/S41/、本計画。DAY-05 と関連するが完成待ちは不要。
- 初期要点: ML基盤とBedrockの選択
- 暗記候補: リアルタイム、非同期、バッチ、サーバーレス推論。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: SageMaker AIを使う典型ケース2件以上と、適用しないケース。
2. 理解: ML基盤とBedrockの選択。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: リアルタイム、非同期、バッチ、サーバーレス推論。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-05 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 実装・検証記録
- 担当 Dot / SERVICE-S41、2026-12-13 15:19 JST着手。claim [#190](https://github.com/InSuns21/aws-architect-pro-cert/pull/190) は Validate 49076045512 成功後にマージ。
- 7節・6表・2設計例・27一次資料。学習・配備・推論、リアルタイム/非同期/バッチ/サーバーレスの制約、非同期のS3/通知/ゼロからの起動、実行コンテナと利用側のVPC接続、Model Registryと監視、モデル品質と料金を分離。
- リアルタイムの説明ページの値を一律化せず、採用APIごとの制約を確認。現行のサーバーレス非対応機能とProvisioned Concurrencyの料金、2026-11のHyperPod Global Inference Gatewayを通常エンドポイントとは別に確認。Day05本文・設問・カードは編集していない。
- FLASH-05連携候補：4方式と入力の起点、非同期のS3、サーバーレス監視・VPC/GPU制約、HyperPodと通常配備。公開学習ガイド [Brains4Cloud](https://brains4cloud.com/en/guides/sap-c03) は条件比較の構成のみ参考。
- 第5節の非同期推論図にAWS Architecture Icons 2026-07-31版（SageMaker AI、S3）を利用し、ZIP原本と埋め込みバイトを比較。
- `python3 scripts/validate.py`（280計画、サービス13）、`node --check docs/app.js`、`git diff --check`。実Chromium 1280/360pxで7節・6表、SVG・alt、目次キー、Bedrockへのリンク/戻る、カテゴリと個別URL、横はみ出し・例外なしを確認。実AWSと公開Pages反映は未検証。
