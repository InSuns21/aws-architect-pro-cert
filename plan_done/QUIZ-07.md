# QUIZ-07 ネットワーク設計 — 日英6問の執筆

専有: docs/questions/07.json と本計画。DAY-07やFLASH-07の完成を待たない。公式 https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain1.html

## 作問ブループリント（必ず6件、各独立ケース）

| ID | 形式 | シナリオ・判断点 | 要件の焦点 |
|---|---|---|---|
| 07-01 | 択一（4択） | Peering/TGW/PrivateLink/Lattice比較 | 最小運用負荷と既存制約 |
| 07-02 | 択一（4択） | Cloud WANセグメント | 高可用性と性能 |
| 07-03 | 複数選択（2つ、5択以上） | IPAM・CIDR重複・IPv6 | 複数施策の組合せ |
| 07-04 | 択一（4択） | 集中検査Network Firewall/GWLB | 最小費用と制約充足 |
| 07-05 | 択一（4択） | Route 53/Global Accelerator切替 | 既存構成の改修・移行 |
| 07-06 | 複数選択（2つ、5択以上） | VPC endpointとWAFの境界 | 権限・障害・運用の複合制約 |

## 執筆手順・監査
- 公式 Practice Question Set の公開範囲と市井教材の構成を参考にし、実試験問題・復元問題は使わない。すべて新規ケース。企業背景、現状、必須要件、最適化目的を含め、単なる用語問題を除外。目標はProfessional水準、6問約14〜15分。
- 4択1正答×4、5択以上2正答×2。現実的な誤答（部分充足、費用/運用/境界の違反）を用意し、他の合理的解が残らないよう条件を明示。
- 日本語と英語の stem/options/rationales を同じID・同じ選択肢順・同じcorrectで作成。英語の MUST / MOST cost-effective / LEAST operational overhead のニュアンスを維持。選択数・数値・否定・制約・正答の翻訳対照をレビュー。
- 全肢の採否理由、設問の決め手、公式タスクID、AWS公式URLと確認日。正答位置の偏り・意図せぬ文体ヒント・他設問の答え露出を確認。
- [x] 6問の日英原稿・正答・全肢解説作成 [ ] 技術・翻訳レビュー [ ] CIとUI切替検証 [ ] 完了記録・移動

Claim #116。オリジナル日英6問：重複CIDRとPrivateLink、Cloud WAN分離共有、IPAMとIPv6、中央での両方向検査、Global Acceleratorの固定IPと切替、WAFとS3エンドポイント権限。全肢の根拠・順序・選択数とAWS一次資料17件を照合。ローカルvalidate.py（277計画／42問）、node --check、Chrome幅390/1280で全問の日英切替、回答保持、採点、誤答履歴、横はみ出しなしを確認。
