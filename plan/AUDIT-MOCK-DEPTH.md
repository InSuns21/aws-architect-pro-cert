# AUDIT-MOCK-DEPTH — 公式問題例に照らした本番形式の判断の深さ

## 一次資料と比較の限界
- [SAP-C03試験ガイド](https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03.html)で形式・範囲を確認。択一4肢、複数選択5肢以上・正答2つ以上。
- [C03公式英語練習問題集](https://skillbuilder.aws/learn/B13NNGQE66/official-practice-question-set-aws-certified-solutions-architect--professional-sapc03--english/5W9Q21STGG)は2026-12-13に公式ページを実ブラウザで確認したが、受講ログインが必要で本文未確認。本文を読めたと報告しない。
- [AWS公式の公開C02サンプル10問](https://d1.awsstatic.com/training-and-certification/docs-sa-pro/AWS-Certified-Solutions-Architect-Professional_Sample-Questions_C02.pdf)は旧版。難易度や実際の出題頻度の根拠にせず、文章と設計判断の作りだけ参照する。英語の本文＋問い（肢除く）の単純な空白区切りの中央値は約86語。既刊A/A2/Bの対応する中央値は48〜51語。長さの参考値であって合否基準ではない。

## 実査の起点
- 既刊3版・225問を集計し、各版×5領域から文章量の異なる計45問を精読。短くても成立する知識・設計問題は残し、既存構成・制約の優先度・候補案の折り合いが足りない問題を優先する。
- 残りも全文・全肢を点検し「既存構成を読まなくても正解できる」「制約が一つの用語に直結する」「全肢が現実的な競合案になっていない」を分けて記録。領域と具体的な弱点を集計する。閲覧者に解答を漏らさないよう、公開記録は集計と手順にとどめる。
- 新版A3/B2の優先分野を定め、各領域の代表的な再設計例を技術・対訳・試験の観点で独立評価し、今後の全模試のチェックリストを確定する。
- C03公式本文が閲覧できたら混ぜずに再照合。未確認ならその事実を明記して旧版比較や媒体上の制約と分ける。
- 完了：レビュー記録、独立レビューチェックリスト、対応する改稿計画、CI、plan_done。本番の文量や難しさを断定しない。
