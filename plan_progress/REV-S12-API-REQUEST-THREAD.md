# REV-S12-API-REQUEST-THREAD — APIの入口とバックエンドまでの経路をつなぐ

依存：SERVICE-S12。基準：AUDIT-READING-THREAD。

在庫照会の要求を入口、認証と認可、ルート、VPC Link、転送先までたどり、REST・HTTP・WebSocketを要件の違いで説明します。既存のWebSocketの流れを維持し、公開入口から私設統合に進む場合を区別します。API応答待ち時間とLambdaの実行時間を区別する例を、公式上限に反しない前提に改めます。

- 公式資料、全節・図、実ブラウザ、厳格台帳、両CI、通常マージ、公開を確認し、既存アンカーと対象外教材を維持します。
