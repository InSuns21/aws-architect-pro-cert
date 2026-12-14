# REV-MOCK-A3-LOGS-ESSENTIALS — 模試A3のCloudWatch Logsクラス名称を更新

- 根拠: AWS公式の[CloudWatch Logsのログクラス](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatch_Logs_Log_Classes.html)（2026-12-14照合）。Infrequent Accessの新名称はEssentials。名前のみの変更で、取り込み料金差、Live Tail・購読フィルターの条件、既存ロググループのクラスが変更できない点は不変。
- 対象: `docs/mocks/A3.json` の A3-39 だけ。全Git検索 `f568fd47` では旧称のみのCloudWatch Logs教材はこの設問のみ。Day39とFLASH19の既存の新旧併記、S3/EFSの別クラス、A/A2/B/B2、教材外の履歴記録は編集しない。
- 改訂: 日英の問題文でEssentialsと旧称を一度だけ対応付け、選択肢・解説は正式名称に統一。設問ID・並び・全選択肢の意味と順番・正答・75問・タイマー・採点と保存履歴を維持する。表示テキストの変更前後で保存署名が変わるため、`docs/mock.js` でこのA3以前の署名と更新直後の署名の完全一致ペアだけを例外として受ける。任意のA3差分や別版・不正な状態を許さない。構造検証と採点処理は維持し、旧受験中・旧提出済みを関連テストで確認する。
- 完了: 担当外の日英試読・正答/他設問不変検証、PC/スマホの実Chromeで日英・模試導線・採点と再開・履歴の保持を確認。両CI、通常マージ、Pages実ファイル一致まで記録。
