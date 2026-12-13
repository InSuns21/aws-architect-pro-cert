# REV-DAY-04-API-JWT — Day 04でAPI Gateway RESTのJWT認可を追補

Day 04の「入口別に使える認可」はHTTP APIだけがJWTをネイティブで検証できるように読める。REST APIのJWTオーソライザー対応が2026年11月17日に追加されたため、公式仕様に合わせて講義を更新。もし古い選択条件が既刊の問題やカードにあれば、対象を別REVへ切り出す。

- [x] REST APIとHTTP APIはどちらもJWTをネイティブ検証できると説明。APIキー、利用量制御、プライベートAPI等の選択基準をJWTの対応有無と混同しない。
- [x] JWTの正式名称、トークンを検証する役割、発行者と対象の違いを日本語で短く定義。WebSocketの接続時認可は別の行のまま維持。
- [x] 一次資料を照合: [比較表](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html)、[REST APIのJWT認可](https://docs.aws.amazon.com/apigateway/latest/developerguide/rest-api-jwt-authorizer.html)、[AWSの変更履歴](https://docs.aws.amazon.com/apigateway/latest/developerguide/history.html)。
- [x] Day 04の既存ID、6節、図表・サービス導線を維持。PC・スマートフォンの表示、CI、計画移動、通常マージ。SERVICE-S12の個別ファイルは対象外。

## 検証（2026-12-13）
Claim #106。公式の比較表・RESTとHTTPのJWT認可、変更履歴を照合。既刊04の問題・暗記カードにREST非対応との記載なし。講義の既存6節・図2枚を維持し、用語表1つと設計上の注意を追加。Chromium 360px/1280pxでREST JWT行、用語表、比較注意、目次、図2枚、サービスリンクと横スクロールを確認。現在のAWSアカウント上での動作再現は行っていない。
