# QUIZ-02 イベント駆動・非同期処理 — 日英6問の執筆

専有: docs/questions/02.json と本計画。DAY-02やFLASH-02の完成を待たない。公式 https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain1.html

## 作問ブループリント（必ず6件、各独立ケース）

| ID | 形式 | シナリオ・判断点 | 要件の焦点 |
|---|---|---|---|
| 02-01 | 択一（4択） | 注文ファンアウトと障害隔離 | 最小運用負荷と既存制約 |
| 02-02 | 択一（4択） | FIFOの順序と重複排除 | 高可用性と性能 |
| 02-03 | 複数選択（2つ、5択以上） | Visibility timeout・DLQ再処理 | 複数施策の組合せ |
| 02-04 | 択一（4択） | EventBridgeクロスアカウント | 最小費用と制約充足 |
| 02-05 | 択一（4択） | Kinesisパーティションと再読込 | 既存構成の改修・移行 |
| 02-06 | 複数選択（2つ、5択以上） | 冪等性と再試行の設計 | 権限・障害・運用の複合制約 |

## 執筆手順・監査
- 公式 Practice Question Set の公開範囲と市井教材の構成を参考にし、実試験問題・復元問題は使わない。すべて新規ケース。企業背景、現状、必須要件、最適化目的を含め、単なる用語問題を除外。目標はProfessional水準、6問約14〜15分。
- 4択1正答×4、5択以上2正答×2。現実的な誤答（部分充足、費用/運用/境界の違反）を用意し、他の合理的解が残らないよう条件を明示。
- 日本語と英語の stem/options/rationales を同じID・同じ選択肢順・同じcorrectで作成。英語の MUST / MOST cost-effective / LEAST operational overhead のニュアンスを維持。選択数・数値・否定・制約・正答の翻訳対照をレビュー。
- 全肢の採否理由、設問の決め手、公式タスクID、AWS公式URLと確認日。正答位置の偏り・意図せぬ文体ヒント・他設問の答え露出を確認。
- [x] 6問の日英原稿・正答・全肢解説作成 [x] 技術・翻訳レビュー [x] CIとUI切替検証 [x] 完了記録・移動

## 完了記録（2026-12-13）

- クレーム: [#17](https://github.com/InSuns21/aws-architect-pro-cert/pull/17)（`824e16d2`）。実装: [content/quiz-02](https://github.com/InSuns21/aws-architect-pro-cert/compare/main...content/quiz-02)。
- タスク 1.1 の独立した日英6ケース（択一4、2肢選択2）。SNS のファンアウト、FIFO の順序範囲と重複排除、SQS/Lambda の障害隔離、EventBridge のクロスアカウント認可、Kinesis の再読込、アウトボックスと副作用の冪等性を扱う。
- 各問の AWS 一次資料と確認日を収録。すべて独自作問。日英の必須条件、順序、数値、選択数、正誤と全肢理由を対照。正答位置は A/B/C/D/E に 2/2/1/2/1 回。公式の択一・複数選択形式を参照し、問題文の引用・実試験の復元はなし。
- 構造と各言語の選択肢・全肢解説を静的検査。Chromium（390 px）で Day 02 の6問表示、キーボード入力、日英切替による選択・採点維持、択一正答、複数選択の不完全選択が不正解・完全一致が正解、日英とも横はみ出し・ページエラーなしを確認。
- リポジトリ全体の `python3 scripts/validate.py` と `node --check docs/app.js` は実装 PR の Validate ワークフローで検証。公開環境の配信はマージ後に確認。
