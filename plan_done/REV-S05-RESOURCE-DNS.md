# REV-S05-RESOURCE-DNS — リソース側と利用側の入口・名前解決を明確にする

既刊S05の用語表「共有先のVPCに通信を届ける入口」は、共有を受ける利用側VPCと誤解できる。リソースゲートウェイは対象を置く**提供側VPC**の入口で、接続元から利用するエンドポイントとは別。対象からは提供側ゲートウェイのIPに見える。AWS公式の対応するAZ、提供側ゲートウェイと対象での通信許可も現行原典に照らす。

- [AWS公式のリソースゲートウェイ](https://docs.aws.amazon.com/vpc-lattice/latest/ug/resource-gateway.html)に従い、利用側が名前を引く設定と、提供側がリソース設定の対象ドメインを引く既定PUBLIC／IN_VPC設定を区別。IN_VPCでの対応外とDNS通信（UDPのみ・TCP再試行なし）を設計判断に役立つ範囲で説明。
- S05本文と当該サービス図・互換配列のみ編集。Day07の問題正答は変えない。接続、名前の解決、IAMとDB認証がそれぞれ別であることを読者が説明できるよう改稿。
- 公式原典、必要な図・リンク、実Chromium360/1280、Validate/Study browser、plan_done、マージ後公開を確認。

## 検証記録（2026-12-13 JST）

- S05の基礎表・暗記表・DBの事例・落とし穴を修正。利用側リソースエンドポイント、提供側ゲートウェイ、共通AZ、DBから見える送信元、利用側DNSと提供側PUBLIC/IN_VPC、IN_VPCのUDPのみ/8,400バイト、SG/共有管理/DBの認可をAWS一次資料で確認し、追加節に切り分け表2件を掲載。独自の図を追加し、既存図はHTTPサービス経路の第5節に維持。
- 図 resource-dns.svg: AWS Architecture Icons 2026-07-31。未加工のPrivateLink・VPC Lattice・Amazon RDS（SHA-256 `a9946f7cac68f7937f2509fdb3bebdd4bcfd70e845819a09f11fe67d7b01c0b5`、`30c3de67801dcd79e597ad374ff964f26d3f2ebc3bd8d18f377e8246dfaee3a6`、`1b24caf4baf274a12164053f05bf0cba331f4d5e30fdd4164000702c1ec192a6`）。配布元・利用条件は docs/diagrams/README.md。
- `python3 scripts/validate.py`・`node --check docs/app.js`・`git diff --check`成功。実Chromium 1280/360で8節、7表、新旧図、キーボード目次、PrivateLinkとカテゴリの往復、横はみ出し・JS例外なし。S05 ID/statusと既刊のHTTP図は維持。AWS実機は未実施、公開Pagesはマージ・デプロイ後に照合。
- claim #330。
