# REV-QUIZ-02 アカウント間とリージョン間を問う日英設問

- 対象・専有: docs/questions/02.json と本計画。元計画 QUIZ-02 の完了状態と対象JSONの既存IDは維持。
- 依存: QUIZ-02 完了。対象を同時に編集する追補がないことをclaim前に確認。

Q04は同一リージョンしか問わないため、既存ID・4択一/2複数/6問の構成を保ちつつ、リージョン間で異なる要件、構成と権限を問うケース・全肢解説へ改訂する。日英で意味・条件・正答・選択順・解説を照合。保存済みスコアと整合するよう、可能なら同じ正答位置のまま条件と誤答理由を明確化し、履歴への影響を記録する。

共通出典: [SAP-C03分野1](https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain1.html)、[EventBridgeリージョン間ルーティング](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-region.html)、[Custom Event Bus](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus.html) のうち該当箇所・追加一次資料を使用。技術と表示・履歴の回帰を検証し、確認日・対応本文または設問/カードID・CI/PR・未検証事項を記録。

- [x] 不足本文・出典の追補
- [x] 該当検証・CI・レビュー・plan_doneへの移動

## 完了記録（2026-12-13）

- クレーム: [#36](https://github.com/InSuns21/aws-architect-pro-cert/pull/36)（`ebdeabeb`）。実装: [content/rev-quiz-02](https://github.com/InSuns21/aws-architect-pro-cert/compare/main...content/rev-quiz-02)。
- `02-04`（SAP-C03 1.1）だけを改訂。オレゴンの製品アカウントからバージニア北部の別アカウントの既存 Classic バスへ転送する設計で、送信ロールの宛先限定、受信側のアカウント・`aws:SourceArn` 限定を問う。別リージョンの `event-busv2` を直接指定できないこと、およびリージョン間転送で `events:eventBusInvocation` が false になることを誤答理由に明記。一次資料の照合日を設問に記録。実 AWS サービスを使った動作実験は行っていない。
- 既存 `complete`、6問、択一4/複数2、全IDと全正答位置を保持。Q04 は引き続き C。日英の条件・選択順・正答・全肢理由を照合し、他の5問の内容が変わらないことも機械確認した。
- Chromium（390 px）で従来の誤答履歴 `02:02-04` を保存済みとして再現し、誤答復習に改訂問題が表示され、日英切替で選択・採点が維持され、C を正答すると履歴が通常どおり消えることを確認。6問表示、日英の横はみ出し・ページエラーなし。
- リポジトリ全体の `python3 scripts/validate.py` と `node --check docs/app.js` は実装PRのValidateで検証。公開環境の配信はマージ後に確認。
