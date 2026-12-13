# REV-FLASH-02 リージョン間イベント配送の想起を追加

- 対象・専有: docs/flashcards/02.json と本計画。元計画 FLASH-02 の完了状態と対象JSONの既存IDは維持。
- 依存: FLASH-02 完了。対象を同時に編集する追補がないことをclaim前に確認。

F11〜F13はアカウント間のみ。別リージョンの宛先選択と権限に関する新規カードを足し、既存IDと復習履歴は維持する。台帳の20枚は最低数のまま。カードを1事実に分離し、SAP-C03スキル1.1.5とAWS公式一次資料を記す。

共通出典: [SAP-C03分野1](https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain1.html)、[EventBridgeリージョン間ルーティング](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-region.html)、[Custom Event Bus](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus.html) のうち該当箇所・追加一次資料を使用。技術と表示・履歴の回帰を検証し、確認日・対応本文または設問/カードID・CI/PR・未検証事項を記録。

- [x] 不足本文・出典の追補
- [x] 該当検証・CI・レビュー・plan_doneへの移動

## 完了監査（2026-12-13 JST）

- Claim [#34](https://github.com/InSuns21/aws-architect-pro-cert/pull/34)。従来の20枚とJSONの `status: complete` を保持し、02-F21〜F23を追記。既存カードの順序、設問、解答、出典、IDは変更なし。台帳の最低20枚も維持。
- スキル1.1.5を追補。02-F21は送信側ルールと宛先ARN、02-F22は別リージョン宛てevent-busv2の制約、02-F23は受信側で送信元ルールARNを照合する権限条件。対応リージョンを前提とし、同一リージョンのアカウント間転送と `events:eventBusInvocation` の値を区別。AWS公式一次資料を2026-12-13に照合し全3枚に記録。
- 現行の `python3 scripts/validate.py`（候補チェックアウトに最終変更を重ねたローカル検査、260計画）および `node --check docs/app.js` に成功。データ比較で先頭20枚の完全一致を確認。CI結果は、この計画を `plan_done/` に移した実装PRのChecks参照。AWS実環境へのイベント送信はしていない。
- Chromiumのモバイルビューポート（プレビュー3ee8141）で23枚、解答・出典表示、3段階自己評価と再読み込み後の保存を確認。後続差分はF21の地名を一般化した表現変更のみ。
