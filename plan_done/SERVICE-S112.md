# SERVICE-S112 Amazon ECS Anywhere — サービス別解説

専有: docs/service-details/S112.json、docs/diagrams/services/S112/、本計画。依存なし。DAY-37 と関連。

## 執筆
1. 基本から復習: 何を提供するか、責任分界、構成要素、前提、代表ユースケース。忘れていても読めること。
2. 理解: 外部インスタンス運用。採否・条件変更・運用負荷を含め最低2件。
3. 暗記: 登録・タスク・ネットワーク制約。仕様・例外・制限を最低6件。提供状況・旧称を確認し、古い仕様を現行と混同しない。
4. 競合・補完・構成方式との比較2件以上、設計例2件以上、試験の落とし穴3件以上。
5. 必要ならAWS公式アイコン図。公式ドキュメント・FAQ・料金・クォータの該当URLと確認日。市井教材は説明観点のみ参考。

- [x] 本文執筆 [x] 技術・出典・表示監査 [x] CI [x] 完了記録・plan_doneへ移動

## 検証記録（2026-12-14 JST）
- 計画・索引・本文のS112 Amazon ECS Anywhereをclaim前とPR前に照合。公式SAP-C03対象のAmazon ECSを補完。6節6表2例。担当外試読とAWS一次資料でホスト・実行・タスクの権限、現地実行・リージョンの管理、断線・資格期限、現行Linuxと旧Windowsの扱いを区別。
- AWS Architecture Icons 2026-07-31のECS、Systems Manager、ECS Anywhere各64pxを未改変で埋込（SHA-256 768688ef725e0e02c5817b218d2cb9dda45c1b76921872f607253da91d881552 / 2b8720205ebaa0ab034c512b5e09e15d72bdc808688257e70b58e5a8d0b4d466 / 44c91201b7e8f0ab1c212316eac081ce1778264ffd7d4152eeadea0239f70346）。
- 全計画・スキーマ・構文・差分と、Chrome 1280/360で直リンク、表、図、目次、Day37、横溢れとJS例外なし。最終ValidateとStudy browser成功後に通常マージ。
