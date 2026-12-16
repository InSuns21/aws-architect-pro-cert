# REV-S33-MSK-ORDER-READER-THREAD

依存：SERVICE-S33。改稿前 4/4/3/3/4/3/3/3/3/4。 注文例からKafkaの独立オフセット、容量、接続を導き、EMR SparkとGlueの用途、およびExpress同一クラスタ変更と別クラスタ複製を区別。

[公式資料](https://docs.aws.amazon.com/msk/latest/developerguide/msk-upgrade-standard-to-express.html)。独立十軸、PC・スマホ、CI、通常マージ、公開を検証。

## 2026-12-17 独立査読・検証

REV-S33-MSK-ORDER-READER-THREAD

独立十軸4。注文ログを起点に順序、再読、別グループ、規模、接続を整理。Expressへの同一クラスタ移行は別クラスタ複製と区別。既存のSparkとGlueストリーミング、offsetとcheckpointを補完。図を380幅に変更し実ブラウザ確認。

本文確認 7f0143b2263de0156287fbd8d7f6cf5269ab9277。Chromium 360/1280×明暗で表示と図を検証。CI後、通常マージ・公開照合。
