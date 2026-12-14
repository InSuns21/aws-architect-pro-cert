# REV-CHEAT-05-SCOPE — 段階的IPv6移行と配信・接続費用の境界

- 対象: CHEAT-05 の公開済みチートシート。根拠はAUDIT-CHEATSHEETSのdomain-1の本文照合。補完対象: 1.4.4 / 3.2.1 / 3.2.4。関連する既刊講義と最新公式一次資料を読み、自動検出やスキルタグだけで網羅と判断しない。
- 改訂: IPv4/IPv6の両方を残す段階を例示し、A/AAAA、経路・SG、実通信、IPv4直指定の依存によりいつIPv6専用へ進めないかを示す。CloudFrontはキャッシュ、Origin Shield、オリジンフェイルオーバーを採否の軸で分ける。TGWとPrivateLinkを接続対象に加え費用項目（アタッチメント/エンドポイント稼働、データ処理/転送、負荷の量）で比較。Day07/17/32および公式VPC/CloudFront/各価格を確認。
- 専有: `docs/cheatsheets/T05.json`、必要な同トピックの図、本計画。索引変更が必要な場合はT05の行だけを最新mainに同期し、他の執筆者と調整。既刊の穴ID/正答・関連URL・保存履歴は変えず、新しい内容には新IDを付ける。
- 完了: 前提、採否理由、必要な試験語と初出説明を含む固定本文。日英、全部表示の自然さ、該当公式スキルと根拠の位置、担当外試読、PC/スマホ・印刷、CI、通常マージ、実Pagesの一致を記録。AUDIT-CHEATSHEETSへ証拠を渡す。

## 完了記録（2026-12-14 JST）
- 1.4.4: `T05/outbound-paths/dual-stack-migration` と `dual-stack-entrance`、`validate-both-families`、`ipv4-retirement-gate`。同じ名前のA/AAAA、IPv6経路と通信許可、IPv4の後方ターゲット、別々の実通信、IPv4直指定とDNS64の限界を段階で選ぶ。公式ALB/EC2アイコンを無改変で使用した図。
- 3.2.1: `T05/dns-and-edge/cdn-origin-decisions` と `cache-key-fragmentation`、`cloudfront-origin-shield`、`cloudfront-origin-group`。キャッシュキーを直す理由、追加の要求費と配信元負担、既定の優先順の障害時切替とHTTPメソッドを分離。OPTIONSはキャッシュ対象の条件。副への固定切替でも、POSTや復製の代替でもない。
- 3.2.4: `T05/connected-networks/same-region-network-cost` と `privatelink-endpoint-units`、`transit-gateway-units`。同一リージョン・通信の範囲・期間・AZ・往復量を固定。複数サービスへのIP到達の要否と、PrivateLinkのエンドポイントAZ時間／通過GB、TGWのアタッチメント時間／送信元からの処理GB／転送料を比較。
- Day07・Day17・Day32と最新AWS一次資料を照合。日英8穴を独立試読し、CloudFront既定の選択方式と許可メソッドの条件を明記。既存20穴の全属性・相対順、セクションID、関連リンク、索引は維持。
- Python/Chromiumの360・1280pxで全28穴の日英、図、既存の苦手記録、直接節、穴埋め用と解答用のA4印刷を確認。最終両CI成功後に通常マージし、本文と図の公開差分を照合。
