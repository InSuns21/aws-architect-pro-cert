# SERVICE-S98 AWS Verified Access — サービス別解説

専有: docs/service-details/S98.json、docs/diagrams/services/S98/、本計画。依存なし。DAY-33 と関連。

## 執筆
1. 基本から復習: 何を提供するか、責任分界、構成要素、前提、代表ユースケース。忘れていても読めること。
2. 理解: ゼロトラストアプリ接続。採否・条件変更・運用負荷を含め最低2件。
3. 暗記: trust provider・アクセス評価。仕様・例外・制限を最低6件。提供状況・旧称を確認し、古い仕様を現行と混同しない。
4. 競合・補完・構成方式との比較2件以上、設計例2件以上、試験の落とし穴3件以上。
5. 必要ならAWS公式アイコン図。公式ドキュメント・FAQ・料金・クォータの該当URLと確認日。市井教材は説明観点のみ参考。

- [x] 本文執筆 [x] 技術・出典・表示監査 [x] CI [x] 完了記録・plan_doneへ移動

## 検証記録（2026-12-14 JST）
- SERVICE-S98・索引・本文・公式SAP-C03同一名をclaim前とPR前に照合。6節6表2例、Cedar判定とアプリ権限、Web入口とRDS/TCPクライアント、IPv6機能とインターネット回線を区別。担当外の全節試読を反映。
- 公式Architecture-Service-Icons_07312026のVerified AccessとELB各64pxを未改変で埋込（SHA-256 bc603fb41ef15f3fa73884961c0210f8405a88046d0f8550a21c9d912d7c8855 / eaaf3465e26d6e7cfae47d2da7bb8d727fe1bd3a118ed06614349e07039f8caa）。
- 計画・JSON検証とChromiumで1280/360幅、入口タイトル・6節6表・公式図・目次キー操作・Day33リンク・横溢れなし。最終ValidateとStudy browser成功をマージ条件とする。
