# INFRA-STRICT-SERVICE — 完了サービスの旧形式例外を撤廃

依存: REV-READ-S20、REV-READ-S21 の両方がCI成功後mainにマージ済みで、表示内容と既存互換配列の技術的整合もレビュー済みであること。

- 最新mainの S20/S21/S22 とその他のcompleteサービスが構造化節を満たすことを確認。S20/S21のCI例外を削除し、新たな例外は作らない。既刊の互換配列は削除しない。
- 正常系と、S20またはS21からsectionsを除いて旧形式に戻した失敗系を試し、両方が確実に拒否されることを確かめる。
- 必要に応じStudy browserで既存のS22に加え、S20/S21の構造化節、対応する位置の図、正式なカテゴリへの戻り、サービスへのリンクとPC/スマホ幅を回帰検証。機械検証と技術・表現のレビューを区別する。
- AGENTS.md、plan/README.mdの一時的例外の記述を更新。公開で対象ページを再確認し、PR・CI・検証根拠を記録してplan_doneへ。

## 2026-12-13 実施記録
- [#68](https://github.com/InSuns21/aws-architect-pro-cert/pull/68) S20、[#69](https://github.com/InSuns21/aws-architect-pro-cert/pull/69) S21の双方が、本文レビュー・PC/スマホ表示・CIの成功後にmainへ反映済み。claim [#70](https://github.com/InSuns21/aws-architect-pro-cert/pull/70) の Validate 49067474391も成功。
- 例外を撤廃し全completeサービスへ適用。S20、S21の各sectionsだけを取り除く負の試験はそれぞれ失敗、修復後の全275計画のPython検証は成功。既存互換配列・サービスID・本体データは変更なし。
- Study browserへS20/S21の360/1280px、カテゴリ導線、関係サービス直リンク、図の位置と実デコード、キーボードでサービス内目次を開いた後のフォーカス、横はみ出しなしを追加。既存のサービス名の見出しは本文見出しと取り違えないように狭めた。ローカルChromium全体、Node構文成功。
- GitHub Pages上のS20/S21 JSONが検証したmainのファイルとバイト一致（それぞれ7節、5節）。AWSの実稼働リソースは作成していない。形式・表示の試験は技術・教育内容のレビューと別であり、今後の個別教材も全文レビューする。
