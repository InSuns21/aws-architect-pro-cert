# SERVICE-S97 AWS Directory Service — サービス別解説

専有: docs/service-details/S97.json、docs/diagrams/services/S97/、本計画。依存なし。DAY-33 と関連。

## 執筆
1. 基本から復習: 何を提供するか、責任分界、構成要素、前提、代表ユースケース。忘れていても読めること。
2. 理解: Active Directory統合。採否・条件変更・運用負荷を含め最低2件。
3. 暗記: Managed Microsoft AD・AD Connector・信頼。仕様・例外・制限を最低6件。提供状況・旧称を確認し、古い仕様を現行と混同しない。
4. 競合・補完・構成方式との比較2件以上、設計例2件以上、試験の落とし穴3件以上。
5. 必要ならAWS公式アイコン図。公式ドキュメント・FAQ・料金・クォータの該当URLと確認日。市井教材は説明観点のみ参考。

- [x] 本文執筆 [x] 技術・出典・表示監査 [x] CI（完成PRの成功後にマージ） [x] 完了記録・plan_doneへ移動

## 完了記録

- claim #833、完成PR #838。8節・6表・公式アイコン図1点、AWS公式資料25件。AD Connectorの単一ドメイン中継、Standard／Enterpriseの新規ドメイン、Hybridの同一ドメイン拡張、Simple ADの既存顧客への継続を整理。Enterpriseの複数リージョン、信頼の方向、IAM Identity CenterとADおよびAWS権限の責任分界も照合。
- AWS公式URL25件に到達し、担当外で本文を独立試読・技術照合。Day 33とT10の正規サービスID S97への導線を確認。共有一覧は変更しない。
- 独立Chromium exact `f740c662` の幅360/1280で8節、6表、公式アイコン図のデコード・代替文、Day 33への往復、横溢れ・JS例外なしを確認。全427計画の静的検証に合格。完成教材は試読版から公開状態のみ変更。
