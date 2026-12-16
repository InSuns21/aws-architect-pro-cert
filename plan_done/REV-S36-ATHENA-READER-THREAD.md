# REV-S36-ATHENA-READER-THREAD

依存：SERVICE-S36。改稿前 3/4/3/3/4/3/3/4/4/4。 集荷ログのSQLを、Catalog→元データの許可→実行とスキャン→結果の保管へ。再利用と24時間保持、結果GetObjectとCTAS等の別出力、入力・出力KMSを分ける。

[公式資料](https://docs.aws.amazon.com/athena/latest/ug/what-is.html)。独立十軸、PC・スマホ、CI、通常マージ、公開を検証。

## 2026-12-17 独立査読・検証

REV-S36-ATHENA-READER-THREAD

独立十軸4以上。集荷ログを図に沿ってCatalog・元の許可・ワークグループとスキャン・結果保管へ。再利用と24時間保持、GetObjectと別出力、入力と結果KMSを区別。既存図と09-01/02/03を維持。

本文確認 39b34aa5c3baed1b62c4968611a816b9ebfe7a25。Chromium 360/1280×明暗で表示と図を検証。CI後、通常マージ・公開照合。
