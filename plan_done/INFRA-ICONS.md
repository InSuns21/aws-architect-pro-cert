# INFRA-ICONS

AWS公式配布ZIPから現在のアイコンセットを取得し、出典・バージョン・ライセンスを記録。初期図も公式最新版に差し替え、拡大・モバイル表示を確認。

依存: なし。
共有ファイルは他の基盤担当と調整。担当・変更対象をclaim時に記載する。
- [x] 実装/監査 [x] 検証ログ [x] 未実施事項の明記 PR CI は GitHub Checks に記録 [x] plan_doneへ移動

## 着手
- 2026-12-13 12:50 JST、Dot。
- 対象: `docs/diagrams/README.md`、既存の `docs/diagrams/02/fanout.svg`、必要な資産の出典記録のみ。アプリ・台帳・講義JSONは変更しない。

## 実装・検証記録

- claim PR: [#7](https://github.com/InSuns21/aws-architect-pro-cert/pull/7)。Validate 成功後に main にマージ。
- 2026-12-13、公式配布ページがリンクする 2026-07-31 版 ZIP を取得。全 ZIP のハッシュと、埋め込む SNS/SQS SVG 2 点の ZIP 内位置・SHA-256・使用条件を `docs/diagrams/README.md` に記録。デコード結果の全バイトが ZIP 収録ファイルと一致した。
- 既存の Day 02 ファンアウト図を縦型に整理し、請求・配送の各キューと DLQ を区別。AWS 公式 SQS 資料と受信回数上限の記述を照合。右側のラベルが図の境界に寄り過ぎる問題を修正した。
- ローカルの学習サイト `#day-02` に対して Chromium を使用。1280px、360px、390px（2倍密度）で代替テキスト、画像デコード、横はみ出しがないことと、5箇所のアイコン描画を確認。ローカルの `python3 scripts/validate.py`、`node --check docs/app.js`、`git diff --check` は成功。
- 実端末および本番 GitHub Pages の確認は未実施。本番の検証は全体公開の確認時に行う。PR CI は GitHub 上で確認してからマージする。
