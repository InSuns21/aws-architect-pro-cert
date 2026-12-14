# SERVICE-S55 CloudTrail — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S55.json、docs/diagrams/services/S55/、本計画。DAY-12 と関連するが完成待ちは不要。
- 初期要点: API監査・組織証跡
- 暗記候補: 管理イベント/データイベント。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: CloudTrailを使う典型ケース2件以上と、適用しないケース。
2. 理解: API監査・組織証跡。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: 管理イベント/データイベント。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-12 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 完了記録（2026-12-14 JST）

- 18:00:30着手、claim [#1080](https://github.com/InSuns21/aws-architect-pro-cert/pull/1080) Validate 49249674935成功・18:00:56通常マージ。試読・実装 [#1087](https://github.com/InSuns21/aws-architect-pro-cert/pull/1087)。S55・CloudTrailは計画、台帳、サービス索引、AWS公式対象一覧（Management and Governance）で一致。
- 4イベント区分、90日履歴・証跡・Lake、組織×リージョン、S3データ選択、暗号化・検証・保持、通知、監査の失敗切り分けを7節7表に記載。設計例2件以上・落とし穴4件。
- AWS公式一次情報を2026-12-14確認。新規CloudTrail Lake受付終了をCloudTrail自体の終了と混同せず、12月21日予告のS3追加イベントは12月14日には未適用と記載。該当スキルは監査・権限境界／継続監視の設計（ドメイン2・5）。一般公開の[学習ガイド](https://brains4cloud.com/en/guides/sap-c03)は「要件で比較する表」の形式のみ参照、AWS仕様の根拠にしない。
- アーキテクチャ図はAWS公式Architecture Icons（2026-07-31）をSVGに未変形で埋め込み。元素材SHA-256: AWS CloudTrail `f7d90eab5dd0fd668a515cc0d5d20df075bd01940549a28b4c26116fa22ffb18`、Amazon S3 `bb0df5b7ca52da7323888ed588baefa1c68a23b5776f325bc8ec29825c185a31`。
- 関連FLASH-12候補（別ファイルは未編集）：イベント履歴で読めないS3 GetObject、オプトインのホームリージョン、整合性検証有効化と検証実行、Lakeの提供境界。
- 担当外全7節試読でS3予定変更の対象・料金、Lake新規受付、監査記録と設定評価・通知の区別を確認し合格。最終版で一般用途S3の対象、ホームリージョン、同一リージョンのKMSキー、EventBridge既定バスと読取専用の専用ルール状態を公式に照合し明記。
- 実Chromium 1280×830・360×830で直URL、7節7表、図デコード、目次キーボード、Day 12導線、横はみ出し・JS例外なしを確認。 `python3 scripts/validate.py`、`node --check docs/app.js`、`git diff --check` 合格。両CIの最終head成功後に通常マージ。
