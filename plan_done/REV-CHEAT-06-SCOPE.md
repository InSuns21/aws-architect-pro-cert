# REV-CHEAT-06-SCOPE — ハイブリッド境界の変換と同名DNS

- 対象: CHEAT-06 の公開済みチートシート。根拠はAUDIT-CHEATSHEETSのdomain-1の本文照合。補完対象: 1.3.3 / 1.3.4。関連する既刊講義と最新公式一次資料を読み、自動検出やスキルタグだけで網羅と判断しない。
- 改訂: Day37の根拠からREST APIの要求パラメータ対応、決まった本文形式のマッピングテンプレート、業務検証のLambda、MQの既存プロトコルを区別。本文の変換と業務処理、再処理への備えを同じ条件で説明。同名の内部と公開ゾーンの応答を例示し、ADVANCEDの明示フォールバック・NXDOMAIN/NODATA・転送規則との優先関係は最新公式Route 53で再確認。
- 専有: `docs/cheatsheets/T06.json`、必要な同トピックの図、本計画。索引変更が必要な場合はT06の行だけを最新mainに同期し、他の執筆者と調整。既刊の穴ID/正答・関連URL・保存履歴は変えず、新しい内容には新IDを付ける。
- 完了: 前提、採否理由、必要な試験語と初出説明を含む固定本文。日英、全部表示の自然さ、該当公式スキルと根拠の位置、担当外試読、PC/スマホ・印刷、CI、通常マージ、実Pagesの一致を記録。AUDIT-CHEATSHEETSへ証拠を渡す。

## 検証記録（2026-12-14 JST）

- #724で着手。Day37第1節とDay06・32第3節を読み、実例とAWS一次資料を照合。試験ガイド1.3.3はT06 `transform/transform-choices`、`rest-body-template`。1.3.4は `resolver/same-name-results`、`private-dns-nodata`・`dns-fallback-tier`。DNS FirewallとTTLの条件も記載。
- 既存10穴のID・正答・根拠と関連講義/サービスのリンクを比較して完全一致。新規3穴、6節。索引は変更なし。独立の日英試読でHTTP一般とREST API製品の区別、NODATAとNXDOMAIN、同名転送優先、キューからの再処理対策を確認。
- ローカル `python3 scripts/validate.py` とJS構文確認。実Chromium 360/1280でキーボードによる穴操作、全表示・全非表示、日英、解答/空欄印刷、横はみ出し/JSエラーなしを確認。最終CIと公開照合は #727 に記録。
