# SERVICE-S52 Organizations — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S52.json、docs/diagrams/services/S52/、本計画。DAY-12 と関連するが完成待ちは不要。
- 初期要点: アカウント境界・OU・統制
- 暗記候補: SCP/RCPは権限付与しない。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: Organizationsを使う典型ケース2件以上と、適用しないケース。
2. 理解: アカウント境界・OU・統制。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: SCP/RCPは権限付与しない。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-12 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 完了記録（2026-12-14 JST）

- 17:52:11着手、claim [#1065](https://github.com/InSuns21/aws-architect-pro-cert/pull/1065) Validate 49248297931成功・17:52:30通常マージ。試読・実装 [#1071](https://github.com/InSuns21/aws-architect-pro-cert/pull/1071)。S52・Organizationsは計画、台帳、サービス索引、AWS公式対象一覧（Management and Governance）で一致。
- アカウント/組織ルート/OU、SCPとRCPの適用先・例外・既定、招待/新設/委任、請求/割引とControl Towerを7節7表で解説。二つの業務ケースと条件変更時の選択、3つ以上の落とし穴を収録。
- AWS公式一次資料を2026-12-14確認。12月8日の招待OTPは要求された場合の本人確認で、新設とは別。現行のSCP添付数・文書長は旧上限を転用せず、RCPの既定ポリシーの枠消費と区別。対象スキルは組織・アカウントの設計と権限境界（ドメイン2）、請求の設計（ドメイン3）。
- 一般公開の[学習ガイド](https://brains4cloud.com/en/guides/sap-c03)は「要件から候補を比較する表」の体裁のみを参考にした。仕様・問題・図の出典扱いはしない。
- 公式Architecture Icons（2026-07-31）をSVG内に未変形埋め込み。元素材SHA-256: AWS Organizations `f049a5f29536f8fcfcacd19baa197b6af175ff235ebf7451726b469c088629c9`、Amazon S3 `bb0df5b7ca52da7323888ed588baefa1c68a23b5776f325bc8ec29825c185a31`。
- 関連FLASH-12候補（ファイル変更なし）: 管理側主体と管理側リソースの場合分け、Organizations委任とサービス委任、SCP/ RCP添付枠、OTP有無とOrganizationAccountAccessRoleの新設／招待差。
- 担当外全7節試読でSCP/RCPの境界、各階層のSCP評価、OTP・招待と新設、委任を一次資料に照合し合格。同階層と階層間の例、直接のクォータ資料を追記。
- 実Chromium 1280×830・360×830: 直URL、7節7表、図のデコード、目次キー操作、Day 12導線、横はみ出しなし・JS例外なし。`python3 scripts/validate.py`、`node --check docs/app.js`、`git diff --check`成功。PR最終ヘッドのValidateとStudy browser成功を確認してから通常マージ。
