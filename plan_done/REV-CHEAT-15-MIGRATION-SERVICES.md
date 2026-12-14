# REV-CHEAT-15-MIGRATION-SERVICES — 物理転送・ファイル受け口・スキーマ変換

- 対象: T15。公式サービス監査のData Transfer Terminal・AWS SCT・Transfer Familyの不足を補う。
- 回線が間に合わず記録機器を施設に持ち込める案件、複数取引先から既存SFTP等で継続受信する案件、異種DB移行の定義変換を別前提にする。予約・場所・現行利用条件、送信プロトコルと保管先・権限、AWS SCTとDMS Schema Conversionの実行形態・対象・手動修正を公式で照合。AWS DataSyncやStorage Gateway、DMSのデータ転送そのものを選ばない理由も固定文に置く。
- 完了: 日英固定前提・正答・採否理由を確認。新規IDだけ追加し既存教材・索引の他行・履歴は維持。公式資料、担当外試読、実PC/スマホおよびA4両モード、両CI、通常マージ、実Pages一致と監査への位置記録まで。

## 検証記録（2026-12-14 JST）

- claim: #779（Validate 49228639306、main `38d6568`）。旧16穴・5節と索引は不変。新規5穴、全21穴。
- 公式サービス監査への本文位置：Data Transfer Terminal は `physical-transfer/physical-transfer-choices: physical-terminal`（東京、施設の予約と事前条件、対応機器と権限）。Transfer Family は `file-ingress/file-ingress-choices: partner-sftp / managed-copy`（SFTP認証と保管先権限、DataSyncおよびS3 File Gatewayとの違い）。AWS SCT は `schema-tools/schema-tools-choices: local-schema / managed-schema`（自社端末と管理型の選び分け、対応条件・手動修正とデータ転送の分離）。
- 最新AWS一次資料と日英の条件・採否・解答を照合。担当外試読を受け、POSIXの初出を両言語で補完。Data Transfer Terminalの担当者登録と予約手順、および期限に間に合う回線が使える場合との比較を明示。
- Chromium実機360/1280px：全21穴の日英回答、直接移動と焦点、弱点フラグ再読込、横はみ出し無し、A4空欄/回答PDF出力を最終本文で確認。
- 両CIのexact head成功を確認して通常マージし、Pages配信後の本文一致を確認する。本計画のPRに実績を記録。
