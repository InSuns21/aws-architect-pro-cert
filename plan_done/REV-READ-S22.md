# REV-READ-S22 — EventBridge解説の機能選択と図を整理

対象・専有: docs/service-details/S22.json と対象専有の図、本計画。SERVICE-S22 完了状態は維持。
依存: SERVICE-S22 完了。対象教材を変更する他計画が未処理なら調整し、重複着手しない。

既定・Classic/拡張Custom/Pipes/Schedulerの起点、保持、順序、運用の比較表。Rule/Target/Subscriber、AWS RAM、EventGroupId、データ項目を補う処理を平易に説明。既存の機能関係図を最初の用語節の近くへ。

INFRA-READ-SERVICE後に着手。カテゴリ・個別URLを守る。公式AWS図を対応説明に近接し、PC/スマホの表示と関連リンクを確認。

- [x] 初出定義・AWS一次資料の裏付け・内容を削らない再構成
- [x] 該当する実ブラウザ確認・CI・レビュー・plan_doneへの移動

## Claim
- 担当: Dot / REV-READ-S22
- 着手: 2026-12-13 14:10 JST
- claim: [#76](https://github.com/InSuns21/aws-architect-pro-cert/pull/76)、Validate 49070225819 成功
- 実装ブランチ: `dot/rev-read-s22`

## 査読と修正
- #57の構造化（元の6節、既存ケース、2図）は再実装しない。既定・Classic・拡張バス・Pipes・Schedulerを起点、設定、保持、順序で選ぶ表を追加。Rule/Target/Subscriber、EventGroupId、AWS RAM、Enrichmentを具体例で定義する。
- AWS一次資料を読み直し、拡張バスのFIFOを発行アカウント・グループ内に限定。発行時の重複排除では本文と付帯情報を比較すること、未グループの扱い、複数アカウント共有時の配送ロールを確認。PipesのSQS選別で条件外メッセージが消えることと誤った同報構成、Schedulerの60秒精度を追記。AWS資料26件、既存ID・完了状態を維持。
- 既存のClassic/拡張比較図を第1節の機能比較表と同じ節へ移し、第6節の障害診断図と合わせて必要箇所で表示する。SVGの公式アイコンは変更なし。既存E2Eの図位置の期待値は、意味のある画像ファイル名と各節との対応で確認。
- `python3 scripts/validate.py`、`node --check docs/app.js`、`git diff --check`。実Chromium（1280px・360px）で9表、画像2点の実デコード/alt、キーボード目次、S20へのリンクと戻る操作、アプリケーション統合カテゴリからの個別URL、横はみ出しなし・JS例外なしを確認。本番AWS環境での実行は未実施。
