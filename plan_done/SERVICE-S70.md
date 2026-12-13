# SERVICE-S70 Amazon OpenSearch Service — サービス別解説

専有: docs/service-details/S70.json、docs/diagrams/services/S70/、本計画。依存なし。DAY-35 と関連。

## 執筆
1. 基本から復習: 何を提供するか、責任分界、構成要素、前提、代表ユースケース。忘れていても読めること。
2. 理解: 検索・ログ分析・ベクトル検索。採否・条件変更・運用負荷を含め最低2件。
3. 暗記: 管理型ドメインとServerless・権限。仕様・例外・制限を最低6件。提供状況・旧称を確認し、古い仕様を現行と混同しない。
4. 競合・補完・構成方式との比較2件以上、設計例2件以上、試験の落とし穴3件以上。
5. 必要ならAWS公式アイコン図。公式ドキュメント・FAQ・料金・クォータの該当URLと確認日。市井教材は説明観点のみ参考。

- [x] 本文執筆 [x] 技術・出典・表示監査 [x] CI [x] 完了記録・plan_doneへ移動

## 完了記録（2026-12-13 JST）
- 7節、6表、2設計手順、図1点。管理型ドメインとServerless NextGen/Classic、接続・検索権限・KMS、DynamoDB全件・変更取り込み、索引と正本を区別。Day35の索引・ネットワーク・データポリシーの講義/問題/カードと照合。
- 図は公式 AWS Architecture Icons 2026-07-31 のDynamoDBとAmazon OpenSearch ServiceのSVGを未改変で埋め込み（https://aws.amazon.com/architecture/icons/ の利用条件）。線と枠は教材用。AWS環境を新規作成していない。
- 全体の静的検証、Chromiumの1280pxと360pxで本文・図・TOC・関連リンク・カテゴリ往復を検証。両CI成功をマージ条件にする。
