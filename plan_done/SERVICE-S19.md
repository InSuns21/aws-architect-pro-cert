# SERVICE-S19 ECR — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S19.json、docs/diagrams/services/S19/、本計画。DAY-03 と関連するが完成待ちは不要。
- 初期要点: イメージ配布・保護
- 暗記候補: ライフサイクル、リポジトリポリシー、複製。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: ECRを使う典型ケース2件以上と、適用しないケース。
2. 理解: イメージ配布・保護。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: ライフサイクル、リポジトリポリシー、複製。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-03 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 実装・検証記録
- 担当 Dot / SERVICE-S19、2026-12-13 15:04 JST着手。claim [#147](https://github.com/InSuns21/aws-architect-pro-cert/pull/147) は Validate 49074809125 成功後にマージ。
- 7節・5表・2設計例・暗記13件・落とし穴5・AWS一次資料27件。ID/タグ、IAMとリポジトリ側許可、基本・拡張スキャン、AWS Signerと検証、ライフサイクル、キャッシュと復旧先の配布を比較。
- 2026-11のイメージ削除/タグ外し複製（既定無効、ルールごとに有効化、以後のみ、宛先側ecr:ReplicateImageDelete、非同期・対象一致時のみ）と明示的バックフィル、グローバルトークンの範囲を公式一次資料で検証。Day 03やカードは変えていない。
- 第5節の別アカウント・別リージョン図にAWS Architecture Icons 2026-07-31版（ECR、ECS）を利用し、埋め込みをZIP原本とバイト比較。複製方向と宛先の取得要求を区別。
- FLASH-03連携候補: 削除複製、バックフィル、グローバルトークンと権限、タグ不変と署名・脆弱性検査。公開学習ガイド [Brains4Cloud](https://brains4cloud.com/en/guides/sap-c03) は比較構成のみ参考。
- `python3 scripts/validate.py`（277計画、サービス11）、`node --check docs/app.js`、`git diff --check`。実Chromium 1280/360pxで7節・5表、SVG・altの第5節配置、目次と関連するECS・戻る、カテゴリ/直接リンク、横はみ出しもJS例外もないことを確認。実AWS構成と公開Pagesの反映は未確認。
