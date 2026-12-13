# SERVICE-S03 PrivateLink — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S03.json、docs/diagrams/services/S03/、本計画。DAY-07 と関連するが完成待ちは不要。
- 初期要点: サービス単位の接続、重複CIDR
- 暗記候補: Interface EndpointはENI。汎用VPC間ルーティングではない。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: PrivateLinkを使う典型ケース2件以上と、適用しないケース。
2. 理解: サービス単位の接続、重複CIDR。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: Interface EndpointはENI。汎用VPC間ルーティングではない。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-07 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-13 JST）

- AWS公式対象と関連スキル1.3/1.4。各エンドポイントの役割、DNS・承諾・IAM、CIDR重複、複数AZとリージョン障害、S3との組合せ、2026-09トンネル型とプロトコルを21件の一次資料で照合。7節、判断表5、設計例2。関連カードの候補はS3の入口の違い、許可と認可、クロスリージョンとリージョン切替、外側GENEVEと内側TCP。該当カードは編集しない。
- 図 partner-service.svg: AWS Architecture Icons 2026-07-31。未加工のAWS PrivateLink SVG `a9946f7cac68f7937f2509fdb3bebdd4bcfd70e845819a09f11fe67d7b01c0b5` とNetwork Load Balancer SVG `f7a5062131e9764ddc98c571cbffa5670c56d3020024408707614ce15f2cfcef`（SHA-256）。配布元・利用条件は docs/diagrams/README.md。
- `python3 scripts/validate.py`・`node --check docs/app.js`・`git diff --check` 成功。実Chromium 1280px/360pxで直接リンク、7節/5表/3手順、図の配置と描画、キー操作、カテゴリと関連ELBリンクの往復、横はみ出し・JS例外なし。AWS実機・公開Pages確認はこのPRの対象外。
- claim #245。公開の一般教材はREFERENCES.mdの学習設計を参照し、AWS仕様は一次資料のみ。教材本文と図は独自作成。
