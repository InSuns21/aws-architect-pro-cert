# QUIZ-04 サーバーレス・エッジ・SaaS — 日英6問の執筆

専有: docs/questions/04.json と本計画。DAY-04やFLASH-04の完成を待たない。公式 https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain1.html

## 作問ブループリント（必ず6件、各独立ケース）

| ID | 形式 | シナリオ・判断点 | 要件の焦点 |
|---|---|---|---|
| 04-01 | 択一（4択） | Step Functions Standard/Express | 最小運用負荷と既存制約 |
| 04-02 | 択一（4択） | Lambda同時実行・再試行 | 高可用性と性能 |
| 04-03 | 複数選択（2つ、5択以上） | API Gateway認証とWebSocket | 複数施策の組合せ |
| 04-04 | 択一（4択） | CloudFront OACとキャッシュキー | 最小費用と制約充足 |
| 04-05 | 択一（4択） | SaaSテナント分離 | 既存構成の改修・移行 |
| 04-06 | 複数選択（2つ、5択以上） | ステート管理と耐久実行 | 権限・障害・運用の複合制約 |

## 執筆手順・監査
- 公式 Practice Question Set の公開範囲と市井教材の構成を参考にし、実試験問題・復元問題は使わない。すべて新規ケース。企業背景、現状、必須要件、最適化目的を含め、単なる用語問題を除外。目標はProfessional水準、6問約14〜15分。
- 4択1正答×4、5択以上2正答×2。現実的な誤答（部分充足、費用/運用/境界の違反）を用意し、他の合理的解が残らないよう条件を明示。
- 日本語と英語の stem/options/rationales を同じID・同じ選択肢順・同じcorrectで作成。英語の MUST / MOST cost-effective / LEAST operational overhead のニュアンスを維持。選択数・数値・否定・制約・正答の翻訳対照をレビュー。
- 全肢の採否理由、設問の決め手、公式タスクID、AWS公式URLと確認日。正答位置の偏り・意図せぬ文体ヒント・他設問の答え露出を確認。
- [x] 6問の日英原稿・正答・全肢解説作成 [ ] 技術・翻訳レビュー [ ] CIとUI切替検証 [ ] 完了記録・移動

Claim #86。新規6ケース：Step Functionsの承認待機、Lambdaの検索枠と非同期失敗、WebSocketの接続認証と操作ごとの認可、CloudFront OACとキャッシュ、SaaSの共有テーブルでの顧客隔離、Lambda耐久実行のチェックポイントと外部処理の重複防止。日英全肢・4択×4と5択×2・AWS一次資料19件を照合。`python3 scripts/validate.py`、`node --check docs/app.js`、Chrome 390/1280pxで全問の日英切替・回答保持・採点・誤答履歴の更新・横はみ出しなしを検証。
