# REV-S22-EVENTBRIDGE-DELIVERY-READER-THREAD — 通常配信から失敗・再読・リージョン制約を理解する

依存：SERVICE-S22。注文例で通常の発行・選別・送信・処理を先に追う。失敗箇所と保存済みイベントの再読を説明してからClassic・拡張バスを比べる。購読設定というリソースとチームを区別。2図と02-04の制約・配信前後の権限を維持。

改稿前の独立評価：3/4/3/3/4/3/3/4/4/4。[公式資料](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-target-bus.html)。独立査読、実PC/スマホ、CI・通常マージ・公開、厳格カバレッジを確認します。
