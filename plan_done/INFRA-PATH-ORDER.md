# INFRA-PATH-ORDER 基礎を先に学べる一覧表示

現状の学習一覧がID昇順で、案内文の推奨順と異なる。推奨順 01 → 31〜34 → 02〜26 → 35〜41 → 27〜30 → 42 をUIの実一覧に適用。講義ID、URL、保存済み進捗や誤答・カード履歴は維持し、順序に含まれない今後の追加日も隠さない。モバイル、キーボード、全リンク、進捗表示と履歴の回帰を実ブラウザで確認。

依存: なし。実装前に共有UI・台帳・CIを扱う他計画と調整する。

- [x] 実装、失敗系テスト、検証ログ、未検証範囲
- [x] レビュー・plan_doneへの移動。PR CI は GitHub Checks を参照。

## 着手
- 担当: Dot。変更範囲: 学習一覧の順序、検証テスト、この計画のみ。講義ID・URL・保存キー・模試UIと教材は変更しない。

## 実装・検証記録

- 2026-12-13 13:07 JST 着手。claim PR [#33](https://github.com/InSuns21/aws-architect-pro-cert/pull/33) の Validate 成功と main へのマージ後に実装ブランチを作成。
- 推奨順をホームのカリキュラム描画にだけ適用。未登録の推奨IDは行を生成せず、今後登録される推奨外IDは元のマニフェスト順を保って末尾に表示する。講義ID、URL、保存キー、学習完了・採点・復習期限の処理、教材は変更していない。
- `python3 scripts/validate.py`、`node --check docs/app.js`、`git diff --check`、`node --test scripts/validate-path-order.test.cjs`（3件）成功。全IDの順序・重複なし、入力非破壊、未知IDの末尾表示、空または一部のみのマニフェストを確認。
- Chromium 1280pxで全42件の実リンクをたどり、それぞれのURLと見出しを照合。TabとEnterで推奨順に移動可能。既存の学習完了、誤答復習、フラッシュカードの復習期限と保存値が維持され、進捗分母が42であることを確認。
- Chromium 360pxで未来の1日をテスト時だけマニフェストに追加し、末尾表示、タップ、進捗分母への反映、ページの横はみ出しなしを確認。再現: Playwright/Chromiumを用意し、`python3 -m http.server 8782 --bind 127.0.0.1 --directory docs`、`node scripts/validate-path-order-browser.cjs`。実機および将来追加される実教材の表示は未確認。
