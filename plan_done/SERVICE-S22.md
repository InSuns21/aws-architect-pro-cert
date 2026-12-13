# SERVICE-S22 EventBridge — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S22.json、docs/diagrams/services/S22/、本計画。DAY-02 と関連するが完成待ちは不要。
- 初期要点: 属性ベースルーティング
- 暗記候補: バス・ルール・ターゲット・リプレイ。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: EventBridgeを使う典型ケース2件以上と、適用しないケース。
2. 理解: 属性ベースルーティング。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: バス・ルール・ターゲット・リプレイ。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-02 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## Claim
- 担当: Dot / SERVICE-S22
- 実装ブランチ予定: `dot/service-s22-eventbridge`
- 着手: 2026-12-13 13:03 JST

## 完了記録
- 着手：2026-12-13 13:03 JST。claim PR [#26](https://github.com/InSuns21/aws-architect-pro-cert/pull/26) は Validate 成功後にマージ。成果物ブランチ：`dot/service-s22-eventbridge`。
- EventBridgeサービス解説1件。基本用語・責任境界から始め、理解5、暗記11、比較4、設計例3、落とし穴6。AWS公式25出典、SAP-C03の主対応1.1。Brains4Cloud公開ガイドは要件別の比較観点のみ参照し、仕様根拠はAWS一次資料。
- 2026-09-24発表の拡張Custom Event BusとClassicを区分。Subscriber・保持からの再生・発行アカウントごとのFIFOグループ・RAM共有を照合。ClassicのPutEvents部分失敗とターゲットDLQ、Pipes/Schedulerとの責任境界を確認。FLASH-02候補：既定／Classic／拡張バス、再生先、ターゲット配送失敗、FIFOグループ、タイムゾーン。カード変更なし。
- AWS公式 Architecture Icons 2026-07-31のEventBridgeとSQS原本を図に使用。SVG構文、原本4配置のバイト一致、説明・矢印を検証。Classicパターンの5入力をローカル論理検証。
- `python3 scripts/validate.py`、`node --check docs/app.js`、`git diff --check` 成功。ローカルChromium 1440×920・390×844で「サービス別→EventBridge検索」、全5節・25出典リンク・構成図表示、横はみ出しなしを確認。実AWS環境と公開Pagesは未検証。最終CIは成果物PRのValidateを参照。
