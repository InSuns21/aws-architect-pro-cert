# REV-S108-ECS-SERVICE-CONNECT-PROXY-READER-THREAD

依存：SERVICE-S108。改稿前 4/4/3/4/4/3/3/3/4/4。注文が在庫へ到達する一つの経路で、接続名と受信ポート、再試行、名前の追加と同名更新の違いを説明します。

AWS公式資料、独立十軸、PC・スマホ、CI、通常マージ、公開を検証します。

## 2026-12-19 JST 独立査読・表示検証

査読対象 `9ea66815d97b402286dc1d7a0cebb35116d8c333`、独立十軸はすべて4、重大な残指摘なし。

| 評価軸 | 点 | 根拠 |
|---|---:|---|
| 大域的一貫性 | 4 | §1の在庫照会から§2の通信経路、§3の名前追加、§4の再試行、§6の同名更新へと同じ通信を追う。 |
| 局所的一貫性 | 4 | §3の「呼ばれる側の登録」と「呼ぶ側の再デプロイ」を、既存タスクに追加名が伝わらない理由で接続。 |
| 学習順序 | 4 | §1でタスク・プロキシを定義し、§2でポートの責務を示してから§3で経路・受信許可を確認する。 |
| 技術日本語 | 4 | §2で待受ポート・タスク間ポート、§4でIAMロール・処理IDを使用位置に沿って説明。 |
| 概念理解 | 4 | §4の応答喪失の例で、通信エラーと業務上の引当結果を区別し、二重処理を防ぐ。 |
| 情報階層 | 4 | §2の例を80→15080→8080に絞り、IPv6や別アカウントの条件は該当節内で補足する。 |
| 認知負荷 | 4 | 一つの注文→在庫経路を保ち、§5で要件を変えた場合のみDNS、Lattice、ALBへ比較を広げる。 |
| 図表品質 | 4 | §2の縦型図でCloud Mapの登録と要求の流れ、三つのポートを別に表示。公式アイコンを保持。 |
| 試験対策 | 4 | §5で複数実行基盤のIAM認可はLatticeの採用理由になることを明示、03-05の日英全肢と整合。 |
| 技術的正確性 | 4 | 新しい接続名ではクライアント再デプロイ、同名のECS内蔵切替では不要。HTTP系のテスト経路とTCPの専用ポートをAWS資料と照合。 |

資料：[導入とプロキシの動作](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect-concepts-deploy.html)、[ECSネイティブ移行での通信資源](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect-blue-green.html)。AWS Containers Blogの[サービス間接続とデプロイ](https://aws.amazon.com/blogs/containers/streamline-service-to-service-communication-during-deployments-with-amazon-ecs-service-connect/)の説明構造を比較。

Chromium 360/1280 px × 明暗の4条件、§2の図と全7節、目次フォーカス、全体横スクロールなしを確認。S108を参照する網羅性証跡はなく、厳格検証は既存の115技能・105対象のまま通過。
