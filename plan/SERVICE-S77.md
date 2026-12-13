# SERVICE-S77 AWS Application Auto Scaling — サービス別解説

専有: docs/service-details/S77.json、docs/diagrams/services/S77/、本計画。依存なし。DAY-31 と関連。

## 執筆
1. 基本から復習: 何を提供するか、責任分界、構成要素、前提、代表ユースケース。忘れていても読めること。
2. 理解: 非EC2サービスのスケーリング。採否・条件変更・運用負荷を含め最低2件。
3. 暗記: scalable target・target tracking・scheduled scaling。仕様・例外・制限を最低6件。提供状況・旧称を確認し、古い仕様を現行と混同しない。
4. 競合・補完・構成方式との比較2件以上、設計例2件以上、試験の落とし穴3件以上。
5. 必要ならAWS公式アイコン図。公式ドキュメント・FAQ・料金・クォータの該当URLと確認日。市井教材は説明観点のみ参考。

- [ ] 本文執筆 [ ] 技術・出典・表示監査 [ ] CI [ ] 完了記録・plan_doneへ移動
