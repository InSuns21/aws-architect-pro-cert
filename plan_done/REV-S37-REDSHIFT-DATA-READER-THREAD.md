# REV-S37-REDSHIFT-DATA-READER-THREAD

依存：SERVICE-S37。改稿前 3/3/3/3/4/3/3/3/4/3。 COPYと外部参照、共有と複製を月報の例で先に説明してから計算・料金を比較。Iceberg時間移動の除外を公式照合。図を近くに配置しモバイル文字を改善。

[公式資料](https://docs.aws.amazon.com/redshift/latest/dg/iceberg-time-travel.html)。独立十軸、PC・スマホ、CI、通常マージ、公開を検証。

## 2026-12-17 独立査読・検証

REV-S37-REDSHIFT-DATA-READER-THREAD

独立の技術指摘を修正し、全十軸4以上。月次売上で内部COPY、外部クエリ、複製しない共有から容量へ。Iceberg時間移動はtimestamp、LF管理など除外。BEGIN/COMMITのDMLを同一表に限定。構成図を縦にして判断位置へ。09-04/36-04維持。

本文確認 02edf1e9c8b61b9c706e59c0215935474b241930。Chromium 360/1280×明暗で表示と図を検証。CI後、通常マージ・公開照合。
