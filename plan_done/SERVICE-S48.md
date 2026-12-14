# SERVICE-S48 WAF / Shield — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S48.json、docs/diagrams/services/S48/、本計画。DAY-07 と関連するが完成待ちは不要。
- 初期要点: L7攻撃・DDoS対策
- 暗記候補: WAFルール、Shieldの責務。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: WAF / Shieldを使う典型ケース2件以上と、適用しないケース。
2. 理解: L7攻撃・DDoS対策。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: WAFルール、Shieldの責務。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-07 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [ ] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [ ] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

担当: dot（AWS WAF / Shield独立担当）

## 完了時の検証

- Claim #1048、実装 #1051。7節・5表・AWS一次資料25件・公式CloudFront/WAF/Shieldの図。WAFのルール評価・HTTP保護と、ShieldのDDoS保護・契約・対応条件を独立して照合。Day04/07のAPI入口、配信元直接接続、ネットワーク検査の記述も確認。
- 担当外でAWS資料と全節を照合。実Chromium 360/1280pxで全節・表5点、公式図の読込と代替文、EnterによるShield節への移動、Day07の入口リンク、横はみ出し/JS例外なしを確認。確認後に現行ALB検査範囲・API Security対応入口・旧自動方式と現行の対応を文面で確定しました。AWS実環境は未構築。
- FLASH-07の連携候補：WAFの早期AllowとCount、本文サイズとgRPC、ShieldのNLB保護対象、旧L7と現行WAF。カードファイルは変更していません。
- 最終CIのValidateとStudy browserを確認します。
