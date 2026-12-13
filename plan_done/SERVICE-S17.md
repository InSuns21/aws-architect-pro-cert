# SERVICE-S17 EKS — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S17.json、docs/diagrams/services/S17/、本計画。DAY-03 と関連するが完成待ちは不要。
- 初期要点: Kubernetes運用責任と権限分離
- 暗記候補: Pod Identity/IRSAとノードIAMロール。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: EKSを使う典型ケース2件以上と、適用しないケース。
2. 理解: Kubernetes運用責任と権限分離。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: Pod Identity/IRSAとノードIAMロール。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-03 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 実装・検証記録
- 担当 Dot / SERVICE-S17、2026-12-13 14:56 JST着手。claim [#138](https://github.com/InSuns21/aws-architect-pro-cert/pull/138) は Validate 49074143024 成功後にマージ。クラウド実行環境の切断は再アタッチで解消。
- 7節・6表・2設計例・暗記事項7・落とし穴5・一次資料31件。Kubernetesの制御部分、Pod/Service/Ingress、Auto Mode・マネージドノード・自己管理・Fargate、管理者アクセスとPod用IAM、ネットワーク、更新を整理。
- 2026年12月のAWS一次資料で、Auto ModeのPod Identity Agent組み込み、FargateのPod Identity/DaemonSet非対応、IRSAとの選び分けと私設クラスタの接続先、バージョンサポート期間と更新分担を照合。公式Kubernetes文書は配置と中断制御の仕様に参照。
- 第5節の管理・業務経路図はAWS Architecture Icons 2026-07-31版（EKS、ALB）の公式SVGをZIP原本とバイト照合。AWS管理の制御部分と利用者側VPC、非公開の管理APIと公開ALBを分離。
- FLASH-03連携候補: 管理者アクセスとPod IAM、Auto ModeとFargate、Pod水平調整とノード容量、制御部分とノードの更新。カード・講義は編集していない。公開学習ガイド [Brains4Cloud](https://brains4cloud.com/en/guides/sap-c03) は比較の構成のみ参考。
- `python3 scripts/validate.py`（277計画、サービス9）、`node --check docs/app.js`、`git diff --check`。実Chromium 1280/360pxで7節・6表、SVGの第5節配置とalt、目次のキー操作、ECSリンクと戻る、カテゴリ/個別URL、横はみ出し・例外なしを確認。AWS実リソースおよび公開Pagesの反映は未確認。
