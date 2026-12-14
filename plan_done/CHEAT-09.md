# CHEAT-09 — データ分析

- 対象: データレイク、Glue/Lake Formation/Athena/Redshift/EMR、ストリーミング、共有・BI
- 専有: docs/cheatsheets/T09.json、docs/diagrams/cheatsheets/T09/。
- 公式スキル照合候補: 1.1.3, 1.5.1, 1.5.2, 1.5.7。関連講義: 09, 36。サービス照合候補: S32, S33, S34, S35, S36, S37, S38, S69, S71, S72。候補は実際の本文の証拠ではない。
- INFRA-CHEATSHEETSとdocs/cheatsheets/README.mdの規約に従う。別読者による前提・採否・日英試読、AWS一次資料、実PC/スマホ、印刷とCIを確認しplan_doneへ。

## 完了検証
- claim #655。5節・5比較表・12穴・14一次資料。実際の設計判断をスキル1.1.3（S3／Glue／Athena、Kinesis／Lambda）、1.5.1（S3外部表・Iceberg）、1.5.2（MSK／Kinesis／EMR／AppFlow／Redshift）、1.5.7（Lake Formation・Redshift共有、AWS Clean Rooms）に対応付けた。QuickSightの現行名・SPICE鮮度・RLS/所有者も復習。図は固定前提と比較表との繰り返しを避け採用なし。
- 独立の日英全文・12穴レビュー後、Athena OPTIMIZEでWHEREにパーティション列のみ、Clean Roomsの構成可能な集計/結合と承認SQLとの差、Lambdaの既存コード再利用と常駐処理不要を明記して公式直接URLで照合。索引はT09行のみ、既刊・カード未変更。
- 最終本文30bb54fでローカルvalidator・JS構文、実Chrome 360/1280で深いリンク、日英切替、Enterと全開閉、両印刷モード、横幅、ページ例外なし。最終CI・通常マージ・Pagesへ。
