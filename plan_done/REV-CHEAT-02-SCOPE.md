# REV-CHEAT-02-SCOPE — サービス間通信の観測とWebSocket購読

- 対象: CHEAT-02 の公開済みチートシート。根拠はAUDIT-CHEATSHEETSのdomain-1の本文照合。補完対象: 1.1.7 / 1.1.12。関連する既刊講義と最新公式一次資料を読み、自動検出やスキルタグだけで網羅と判断しない。
- 改訂: 通信不能の症状からVPC LatticeとService Connectにおける名前・到達・認可・アクセスログや遅延の確認を切り分ける。WebSocketでは接続時認可と注文ごとの購読承認、利用者と接続IDの対応、非同期の配信、切断済みの除去を一つの事例で分ける。Day03・04と公式VPC Lattice monitoring / API Gateway @connectionsを照合。
- 専有: `docs/cheatsheets/T02.json`、必要な同トピックの図、本計画。索引変更が必要な場合はT02の行だけを最新mainに同期し、他の執筆者と調整。既刊の穴ID/正答・関連URL・保存履歴は変えず、新しい内容には新IDを付ける。
- 完了: 前提、採否理由、必要な試験語と初出説明を含む固定本文。日英、全部表示の自然さ、該当公式スキルと根拠の位置、担当外試読、PC/スマホ・印刷、CI、通常マージ、実Pagesの一致を記録。AUDIT-CHEATSHEETSへ証拠を渡す。

## 検証記録（2026-12-14 JST）

- #736で着手。Day03第5節・Day04のWebSocketと公式一次資料を照合。1.1.7の実教材は `T02/release-and-network/mesh-troubleshoot`（`lattice-denial-reason`、`sc-target-latency`）。1.1.12は `T02/ingress/socket-subscription-flow`（`websocket-connect-route`、`websocket-gone`）。SNS購読のLambdaと注文別の許可済み接続を別に扱い、既存接続への通知失敗と再接続後の再取得を記載。
- 既存23穴のID・回答・出典、関連講義/サービスリンク、索引は不変。独立の日英試読で、認可の地点と計測区間、接続許可と注文閲覧許可、切断処理の条件を確認。
- ローカル全計画validator・JS構文確認、実Chromium 360/1280幅で穴のキーボード操作、全表示・非表示、日英、横幅とJS例外、解答・空欄の実A4 PDF生成を確認。最終CI、通常マージ、Pagesは #741 に記録。
