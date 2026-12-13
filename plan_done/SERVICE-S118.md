# SERVICE-S118 Gateway Load Balancer — サービス別解説

専有: docs/service-details/S118.json、docs/diagrams/services/S118/、本計画。依存なし。DAY-32 と関連。

## 執筆
1. 基本から復習: 何を提供するか、責任分界、構成要素、前提、代表ユースケース。忘れていても読めること。
2. 理解: 透過的ネットワーク検査。採否・条件変更・運用負荷を含め最低2件。
3. 暗記: GENEVE・経路・アプライアンス。仕様・例外・制限を最低6件。提供状況・旧称を確認し、古い仕様を現行と混同しない。
4. 競合・補完・構成方式との比較2件以上、設計例2件以上、試験の落とし穴3件以上。
5. 必要ならAWS公式アイコン図。公式ドキュメント・FAQ・料金・クォータの該当URLと確認日。市井教材は説明観点のみ参考。

- [x] 本文執筆 [x] 技術・出典・表示監査 [x] CI [x] 完了記録・plan_doneへ移動

## 検証記録（2026-12-13 JST）

- SAP-C03 1.4。利用側GWLBE/提供側GWLB、GENEVEの内外、IPv6、AZ、MTUとフロー、再配分・TCP RST、フェイルオープン、2026-11のTGWネイティブ統合を公式18件で全文確認。7節5表2ケース。S11/S02と仕様・構成の整合を確認し、他教材は変更なし。
- 図 gwlb-ingress.svg: AWS Architecture Icons 2026-07-31。未加工のGateway Load Balancer SVG `fc541bcc8066b3a8797ed3b659b7bea1b801271203cb12f2ff60a4ffc81436b9` とInternet Gateway SVG `d31cd837a33508372a7d43a556daa0138b6e2004c94a76e2f7f8b977409659aa`（SHA-256）。配布元・利用条件は docs/diagrams/README.md。
- `python3 scripts/validate.py`・`node --check docs/app.js`・`git diff --check` 成功。実Chromium 1280/360で7節、5表、3手順、直接リンク、図の配置・描画、キーボード目次、カテゴリとTGWリンク往復、横はみ出しとJS例外なし。AWS実機は未実施。公開Pagesはデプロイ後に照合。
- claim #338。一般公開教材の扱いはREFERENCES.md、技術根拠はAWS資料。本文と図は独自作成。
