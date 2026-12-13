# QUIZ-03 コンテナ・マイクロサービス — 日英6問の執筆

専有: docs/questions/03.json と本計画。DAY-03やFLASH-03の完成を待たない。公式 https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain1.html

## 作問ブループリント（必ず6件、各独立ケース）

| ID | 形式 | シナリオ・判断点 | 要件の焦点 |
|---|---|---|---|
| 03-01 | 択一（4択） | ECSタスク権限とイメージ取得 | 最小運用負荷と既存制約 |
| 03-02 | 択一（4択） | EKS Pod Identityと分離 | 高可用性と性能 |
| 03-03 | 複数選択（2つ、5択以上） | Fargate/EC2運用費比較 | 複数施策の組合せ |
| 03-04 | 択一（4択） | ALB/NLBとヘルスチェック | 最小費用と制約充足 |
| 03-05 | 択一（4択） | Service Connect/Lattice通信 | 既存構成の改修・移行 |
| 03-06 | 複数選択（2つ、5択以上） | ECR複製と安全なリリース | 権限・障害・運用の複合制約 |

## 執筆手順・監査
- 公式 Practice Question Set の公開範囲と市井教材の構成を参考にし、実試験問題・復元問題は使わない。すべて新規ケース。企業背景、現状、必須要件、最適化目的を含め、単なる用語問題を除外。目標はProfessional水準、6問約14〜15分。
- 4択1正答×4、5択以上2正答×2。現実的な誤答（部分充足、費用/運用/境界の違反）を用意し、他の合理的解が残らないよう条件を明示。
- 日本語と英語の stem/options/rationales を同じID・同じ選択肢順・同じcorrectで作成。英語の MUST / MOST cost-effective / LEAST operational overhead のニュアンスを維持。選択数・数値・否定・制約・正答の翻訳対照をレビュー。
- 全肢の採否理由、設問の決め手、公式タスクID、AWS公式URLと確認日。正答位置の偏り・意図せぬ文体ヒント・他設問の答え露出を確認。
- [x] 6問の日英原稿・正答・全肢解説作成 [x] 技術・翻訳レビュー [x] CIとUI切替検証 [x] 完了記録・移動

## 完了記録（2026-12-13）

- クレーム: [#25](https://github.com/InSuns21/aws-architect-pro-cert/pull/25)（`4e5bff29`）。実装: [content/quiz-03](https://github.com/InSuns21/aws-architect-pro-cert/compare/main...content/quiz-03)。
- 新規日英6問（択一4、複数2、全肢解説）。公式タスク1.1のうち、ECS/Fargate と EKS の実行・権限境界（1.1.6）、Service Connect と VPC Lattice の通信（1.1.7）、ECR の検査・保持（1.1.8）、ALB/NLB の入口設計（1.1.10）を具体的な要件判断として演習。
- タスク、Pod、ServiceAccount、ターゲットグループ、ダイジェストを解説中で導入してから採否を説明。AWS一次資料を確認し、各問にURLと確認日を記録。日英の用語、前提、制約、選択数・順序・正答・全肢理由を対照。正答位置 A/B/C/D/E は 2/2/1/2/1。
- Python の形式検証と `node --check docs/app.js` を実行。Chromium の390 pxで Day 03 の6問表示、キーボード、日英切替後の選択・採点維持、択一正答、部分選択の不正解と完全一致の正解、日英で横はみ出しとページエラーがないことを検証。
- リポジトリ全体の `python3 scripts/validate.py` と `node --check docs/app.js` は実装PRのValidateで検証。公開環境の配信はマージ後に確認。
