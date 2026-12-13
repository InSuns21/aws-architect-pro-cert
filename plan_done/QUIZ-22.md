# QUIZ-22 事業継続・耐障害性 — 日英6問の執筆

専有: docs/questions/22.json と本計画。DAY-22やFLASH-22の完成を待たない。公式 https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain4.html

## 作問ブループリント（必ず6件、各独立ケース）

| ID | 形式 | シナリオ・判断点 | 要件の焦点 |
|---|---|---|---|
| 22-01 | 択一（4択） | Backupポリシーと復元 | 最小運用負荷と既存制約 |
| 22-02 | 択一（4択） | Vault Lockと隔離 | 高可用性と性能 |
| 22-03 | 複数選択（2つ、5択以上） | クロスアカウント/Regionバックアップ | 複数施策の組合せ |
| 22-04 | 択一（4択） | ランサムウェア復旧 | 最小費用と制約充足 |
| 22-05 | 択一（4択） | FIS障害実験 | 既存構成の改修・移行 |
| 22-06 | 複数選択（2つ、5択以上） | Resilience Hubと復旧演習 | 権限・障害・運用の複合制約 |

## 執筆手順・監査
- 公式 Practice Question Set の公開範囲と市井教材の構成を参考にし、実試験問題・復元問題は使わない。すべて新規ケース。企業背景、現状、必須要件、最適化目的を含め、単なる用語問題を除外。目標はProfessional水準、6問約14〜15分。
- 4択1正答×4、5択以上2正答×2。現実的な誤答（部分充足、費用/運用/境界の違反）を用意し、他の合理的解が残らないよう条件を明示。
- 日本語と英語の stem/options/rationales を同じID・同じ選択肢順・同じcorrectで作成。英語の MUST / MOST cost-effective / LEAST operational overhead のニュアンスを維持。選択数・数値・否定・制約・正答の翻訳対照をレビュー。
- 全肢の採否理由、設問の決め手、公式タスクID、AWS公式URLと確認日。正答位置の偏り・意図せぬ文体ヒント・他設問の答え露出を確認。
- [x] 6問の日英原稿・正答・全肢解説作成 [ ] 技術・翻訳レビュー [ ] CIとUI切替検証 [ ] 完了記録・移動

Claim #200。オリジナル日英6問：Organizations管理のバックアップと復元、Vault Lockと隔離、KMSを含む複数アカウント／リージョン、ランサムウェア安全復元、FISの実験境界、Resilience Hubと実測。日英全肢・AWS一次資料17件を照合。validate.py（280計画／132日別問）、node --check、Chrome幅390/1280で全問の日英切替・回答保持・採点・履歴・横溢れなしを検証。
