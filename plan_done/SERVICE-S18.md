# SERVICE-S18 Fargate — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S18.json、docs/diagrams/services/S18/、本計画。DAY-03 と関連するが完成待ちは不要。
- 初期要点: ノード管理不要のコンテナ実行
- 暗記候補: vCPU・メモリ指定、ECS/EKSの差。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: Fargateを使う典型ケース2件以上と、適用しないケース。
2. 理解: ノード管理不要のコンテナ実行。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: vCPU・メモリ指定、ECS/EKSの差。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-03 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 実装・検証記録
- 担当 Dot / SERVICE-S18、2026-12-13 15:00 JST着手。claim [#142](https://github.com/InSuns21/aws-architect-pro-cert/pull/142) は Validate 49074459062 成功後にマージ。
- 7節・5表・2設計例・暗記11件・落とし穴5・公式一次資料29件。ECS/EKSの資源指定・権限・Spotと、CPU/メモリに基づく費用、一時/EFS/EBSの寿命を比較。EKS FargateでのPod Identity、Spot、区画分散設定、動的な永続領域の制約を公式資料で照合。
- 第5節の定時処理図はAWS Architecture Icons 2026-07-31版（EventBridge Scheduler、ECS、Fargate、S3）をZIP原本とバイト比較。起動要求と成果物の保存・監視を区別。
- FLASH-03連携候補: Linux/Windowsの最低請求時間、CPU・メモリ選択、Spotの振り替えなし、EKSのプロファイルとIRSA、一時領域とサービスのEBS終了時削除。既存カード・講義は未編集。公開学習ガイド [Brains4Cloud](https://brains4cloud.com/en/guides/sap-c03) は要件別比較の構成のみ参考。
- `python3 scripts/validate.py`（277計画、サービス10）、`node --check docs/app.js`、`git diff --check`。実Chromium 1280/360pxで7節・5表、第5節のSVG・alt、目次キー操作、ECSリンクと戻る、カテゴリと直接URL、横はみ出し・例外なしを確認。AWS実リソースと公開Pagesは未確認。
