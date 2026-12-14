# REV-DAY38-BEDROCK-CLOUDTRAIL-CLASS — Day38のCloudTrailでConverseのイベント種別を明示する

- 対象はDay38の第6節末尾の注記のみ。公式技能2.4.3および2.3.2の相互点検で、生成AIの例の直後に「必要なデータイベント」とだけ書かれており、同じ例の `bedrock-runtime` の `Converse` もデータイベントだと誤読し得ることが分かった。
- `Converse` はCloudTrailの管理イベント、S3の `GetObject` は別途対象を選ぶデータイベント。モデル入出力の原文を保管する設定はCloudTrailではなく、対応するBedrockモデル呼び出しログである。原文保存禁止のケースと推論の実行先を確認する手順は維持する。
- AWS一次資料、担当外試読、講義への直接リンクと実PC/スマホ、通常CIとStudy browser、通常マージ、実Pagesバイト一致。講義の他節・図・問題・カード・索引、技能台帳は変更しない。変更した指紋は監査担当へ渡す。
