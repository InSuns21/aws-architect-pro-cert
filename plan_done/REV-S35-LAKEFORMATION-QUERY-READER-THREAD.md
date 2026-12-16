# REV-S35-LAKEFORMATION-QUERY-READER-THREAD

依存：SERVICE-S35。改稿前 4/3/3/3/4/3/3/4/4/3。 Athenaの最初の成功クエリで主体・認証情報・元のS3と出力を分ける。表の作成と読取り、別アカウントと移行時の例外を階層化。

[公式資料](https://docs.aws.amazon.com/athena/latest/ug/lf-athena-access.html)。独立十軸、PC・スマホ、CI、通常マージ、公開を検証。

## 2026-12-17 独立査読・検証

REV-S35-LAKEFORMATION-QUERY-READER-THREAD

独立十軸すべて4。店長の照会→SELECT→Athenaが一時認証情報で元を読む、出力・履歴は別権限。条件付きDATA_LOCATION_ACCESS、ハイブリッド、別アカウント、利用者の伝播を整理。図の主体を訂正、09-02/15-04維持。

本文確認 aeefd7982021c28df7a3fae266d580537e04ac7a。Chromium 360/1280×明暗で表示と図を検証。CI後、通常マージ・公開照合。
