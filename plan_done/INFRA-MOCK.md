# INFRA-MOCK

模試UI: 180分の絶対時刻ベース計時、途中保存と再開、設問ナビ・見直し、日英切替時の回答保持、提出まで正解を出さない、分野別成績・全肢解説。固定時刻/ストレージ失敗/期限切れのテスト。

依存: なし。
共有ファイルは他の基盤担当と調整。担当・変更対象をclaim時に記載する。
- [x] 実装/監査 [x] 検証ログ [x] 未実施事項の明記 [x] plan_doneへ移動。CI 結果は実装 PR の Checks を参照。

## 着手
- 2026-12-13 12:56 JST、Dot。
- 対象: `docs/index.html`、`docs/app.js` のナビ接続、模試専用JSとCSS、検証スクリプト、該当計画。データ・台帳は変更しない。

## 実装・検証記録

- claim PR: [#13](https://github.com/InSuns21/aws-architect-pro-cert/pull/13)。Validate に成功して main へマージ。
- 模試A/Bを独立保存する180分計時、再開、見直し、日英切替、自動提出、分野別集計、全肢解説を実装。完了済みの75問データだけを使い、提出前には画面に正誤・解説を出さない。模試の正答率はAWS換算スコアと区別する。試験時間・形式の出典は [AWS公式認定ページ](https://aws.amazon.com/certification/certified-solutions-architect-professional/)（2026-12-13確認）。
- 検証: `python3 scripts/validate.py`、`node --check docs/app.js`、`node --check docs/mock.js`、`node --test scripts/validate-mock.test.cjs`（6件）、`git diff --check` に成功。固定時刻、期限切れ、保存失敗、破損データ、選択肢や正答の変更、複数回答の完全一致を確認。
- Chromium: 360pxと1280pxでルートに入り、日英切替、回答と見直しの保持、再読込・途中再開、提出前の未公開、提出後の集計・全肢解説、再受験、期限切れ、未公開模試の表示、保存失敗時の継続操作を確認。Playwrightを用意し `python3 -m http.server 8781 --bind 127.0.0.1 --directory docs` を起動後、`node scripts/validate-mock-browser.cjs` で再現（任意で `CHROMIUM_EXECUTABLE`、`MOCK_BROWSER_URL` を指定）。
- ブラウザ検証では模試のJSONだけを75問の合成データに差し替えた。正式問題A/Bの教材監査、実端末、公開サイトでの正式問題の通し受験は未実施。保存はブラウザ単位で、計時は端末時計に基づく。クライアント配信のJSONそのものを秘匿する機能・複数タブ同時操作の同期は対象外。
