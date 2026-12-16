# REV-DAY38-SECURITY-CONTROLS-READER-THREAD — 認証・接続・鍵と監査の証拠を別々に確かめる

依存：DAY-38。共有ADへの参加とブラウザ認可、Private CAのCRL、Bedrockの推論先の監査と本文ログの別経路を演習につなぐ。図は初期配信を表す範囲で維持。

改稿前：3/4/4/4/3/4/4/4/3/4。[AWS公式](https://docs.aws.amazon.com/privateca/latest/userguide/crl-planning.html)。独立10軸・実PC/スマホ・CI・通常マージ・公開・厳格カバレッジを確認。

## 2026-12-17 独立査読・検証

REV-DAY38-SECURITY-CONTROLS-READER-THREAD

独立4/4/4/4/3/3/3/3/3/4→全10軸4。大域：集める・検知・証明から制御へ。局所：CA書込みと検証者の取得。順序：証拠の用途から設定。日本語：検証者を明示。概念：事前対策と監査ログを区別。階層：本文ログは用途を限る別経路。負荷：場面を切り分ける。図：Bedrock図を縦組み、実測スマホ14.6px以上、文字切れなし。試験：38-02/04–08を補強。技術：実推論先、CRL、実行時監視、Scan/Installを公式照合。

本文確認 5d4264802b27286aadb5240bbafc14062e4f1073。Chromium 360/1280×明暗で表示と図を検証。CI後、通常マージ・公開照合。
