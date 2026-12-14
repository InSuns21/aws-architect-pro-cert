# SERVICE-S106 AWS Cost Anomaly Detection — サービス別解説

専有: docs/service-details/S106.json、docs/diagrams/services/S106/、本計画。依存なし。DAY-39 と関連。

## 執筆
1. 基本から復習: 何を提供するか、責任分界、構成要素、前提、代表ユースケース。忘れていても読めること。
2. 理解: 予期しないコスト増の検知。採否・条件変更・運用負荷を含め最低2件。
3. 暗記: モニターとサブスクリプション。仕様・例外・制限を最低6件。提供状況・旧称を確認し、古い仕様を現行と混同しない。
4. 競合・補完・構成方式との比較2件以上、設計例2件以上、試験の落とし穴3件以上。
5. 必要ならAWS公式アイコン図。公式ドキュメント・FAQ・料金・クォータの該当URLと確認日。市井教材は説明観点のみ参考。

- [x] 本文執筆 [x] 技術・出典・表示監査 [x] CI [x] 完了記録・plan_doneへ移動

## 検証記録（2026-12-14 JST）
- SERVICE-S106の計画・索引・本文の名称をclaim前とPR前に照合。公式ガイド掲載のAWS Budgetsを補う教材。6節・6表・2設計例・9公式出典。
- 担当外試読と公式照合でAWS管理/顧客管理、個別/集約、通知の条件と異常検出、使用・料金の調査、Marketplace例外、Billing Transferを区別。影響額・割合は公式式を掲載。
- AWS Architecture Icons 2026-07-31 のCost ExplorerとAmazon SNS 64pxを未改変で埋込み（SHA-256 b2756fddae73d6a24135ca2da32934b00cd4b992cf2456e6f0ce3eac95e32af8 / f0781cd57174dd2ddfe2d2033566c73f5c0bf8192610eec5194e7a7756187dfe）。
- 全計画スキーマ・差分、Chromium 1280/360で見出し・目次・表・公式図・Day39・横溢れ/例外なし。最終ValidateとStudy browser成功をマージ条件とする。
