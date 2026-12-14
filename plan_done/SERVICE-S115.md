# SERVICE-S115 Bedrock Guardrails / Evaluations / Knowledge Bases — サービス別解説

専有: docs/service-details/S115.json、docs/diagrams/services/S115/、本計画。依存なし。DAY-42 と関連。

## 執筆
1. 基本から復習: 何を提供するか、責任分界、構成要素、前提、代表ユースケース。忘れていても読めること。
2. 理解: 生成AI安全性・評価・RAG。採否・条件変更・運用負荷を含め最低2件。
3. 暗記: 各機能の責務と限界。仕様・例外・制限を最低6件。提供状況・旧称を確認し、古い仕様を現行と混同しない。
4. 競合・補完・構成方式との比較2件以上、設計例2件以上、試験の落とし穴3件以上。
5. 必要ならAWS公式アイコン図。公式ドキュメント・FAQ・料金・クォータの該当URLと確認日。市井教材は説明観点のみ参考。

- [x] 本文執筆 [x] 技術・出典・表示監査 [x] CI [x] 完了記録・plan_doneへ移動

## 検証記録（2026-12-14 JST）
- SERVICE-S115の計画・索引・本文と公式SAP-C03のBedrock名称をclaim前・PR前に照合。独立全6節試読と公式一次資料12件で検索、根拠、利用者の許可、稼働中制御、評価、Automated Reasoning（検出型）、新機能の限定プレビューを区別。6表2設計例。
- AWS Architecture Icons 2026-07-31のBedrockとS3各64pxを未改変で埋込（SHA-256 80fa4190bb55bde5c3004ed8d2f16bf25db28d230cf46760813f2171636ea105 / b92c5101cc6565dd12df37655802279f8fba0c719279f62f93106d26750b36c6）。
- 全計画スキーマ・構文・差分、Chrome 1280/360のタイトル、表、図、目次、Day42と横溢れ・JS例外なし。最終ValidateとStudy browserの成功後に通常マージ。
