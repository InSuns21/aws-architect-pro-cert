# REV-CHEAT-11-SCOPE — ACMとPrivate CAのTLS証明書の選択

- 対象: CHEAT-11 の公開済みチートシート。根拠はAUDIT-CHEATSHEETSのdomain-2の本文照合。補完対象: 2.2.2。関連する既刊講義と最新公式一次資料を読み、自動検出やスキルタグだけで網羅と判断しない。
- 改訂: インターネット向けALBと社内端末のみが信頼する発行元を比較し、公開ACM証明書とPrivate CAの採否、検証、信頼ルート配布、対応サービスへの関連付けと更新責任を例示。KMSの鍵／耐量子TLSはその代替ではない。AWS公式ACM/Private CAを確認。
- 専有: `docs/cheatsheets/T11.json`、必要な同トピックの図、本計画。索引変更が必要な場合はT11の行だけを最新mainに同期し、他の執筆者と調整。既刊の穴ID/正答・関連URL・保存履歴は変えず、新しい内容には新IDを付ける。
- 完了: 前提、採否理由、必要な試験語と初出説明を含む固定本文。日英、全部表示の自然さ、該当公式スキルと根拠の位置、担当外試読、PC/スマホ・印刷、CI、通常マージ、実Pagesの一致を記録。AUDIT-CHEATSHEETSへ証拠を渡す。

## 検証記録（2026-12-14 JST）

- claim #721、Validate49226058653成功。`tls-certificates/tls-choice` に `public-listener-cert`, `private-listener-trust`, `imported-renewal-owner`, `ssl-policy-version` を追加し、Skill 2.2.2 の固定条件・選択・根拠を提供。公開DNS検証と信頼ルート配布、証明書関連付けとTLSポリシー、ACM更新と配備更新を分けた。AWS公式7文書を照合。
- 既存の13穴・5節・12出典は同一、索引と履歴は変更なし。担当外の日英試読で挙がったACMエクスポート時の更新と再配備の条件を両語に補足。専用スキーマ検証、実Chromium 360/1280pxで日英17穴・6比較表・深い節リンク・苦手保存・2印刷モード／PDF・横溢れなし。実AWSへの証明書発行は不要・未実施。公開はマージ後確認。
