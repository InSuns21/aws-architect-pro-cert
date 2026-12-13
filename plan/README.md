# SAP-C03 30日集中教材 — 実行計画 v2

対象: 更新受験者。1日90〜120分（模試日追加180分）。公式ガイド: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03.html 。分野配分25/25/15/15/20%、75問180分、換算750（正答率75%とは別）。独自目標は模試80%以上を2回、各分野70%以上。

## 独立した執筆トラック

| 種類 | 計画数 | 成果物 | 完了基準 |
|---|---:|---|---|
| DAY | 30 | docs/content/XX.json・図 | 6つの詳細テーマ、比較表、構成図、公式出典 |
| QUIZ | 30 | docs/questions/XX.json | 各6問、計180問、全問日英・全肢解説 |
| FLASH | 30 | docs/flashcards/XX.json | 通常24日×20＋復習6日×12＝552枚 |
| SERVICE | 68 | docs/service-details/SXX.json | 理解・暗記・比較・ケース・落とし穴、個別出典 |
| MOCK | 2 | docs/mocks/A.json・B.json | 75問ずつ、計150問、日英、本番形式 |
| INFRA/AUDIT | 5 | 指定成果物 | 模試UI、公式アイコン、対象範囲、横断監査、E2E |

合計165計画。出題数330問（毎日6問を優先。以前の12問/混合40問等は6問に改訂、75問模試2回は維持）。英語は翻訳対応であり問題数に二重計上しない。SERVICE初期68項目はAUDIT-SCOPEで拡張可能。完成教材数と計画数を混同しない。

## 並行実行

plan/tasks.json を固定の台帳とし、各IDの計画を plan → plan_progress → plan_done に移動。最初にclaim PRをmerge、最新mainから実装branch。DAY/QUIZ/FLASH/SERVICE/MOCKは独立したファイルのみ編集でき、相互の完成を待たない。共有app・manifest・台帳は基盤/範囲監査担当のみ。レビュー前のサンプルはstatus sample、完了はstatus complete＋対応計画の移動。同一計画の二重claimは禁止。CIと技術監査、必要な表示テストを実施し、未実施項目を記録。全体監査は最後。学習日順序と開発順序は別。

## 日別計画

- 01: 診断・C02からC03への差分（全域） — DAY-01 / QUIZ-01 6問 / FLASH-01 12枚
- 02: イベント駆動・非同期処理（1.1） — DAY-02 / QUIZ-02 6問 / FLASH-02 20枚
- 03: コンテナ・マイクロサービス（1.1） — DAY-03 / QUIZ-03 6問 / FLASH-03 20枚
- 04: サーバーレス・エッジ・SaaS（1.1） — DAY-04 / QUIZ-04 6問 / FLASH-04 20枚
- 05: 生成AI・ML統合（1.2） — DAY-05 / QUIZ-05 6問 / FLASH-05 20枚
- 06: ハイブリッド接続・DNS（1.3） — DAY-06 / QUIZ-06 6問 / FLASH-06 20枚
- 07: ネットワーク設計（1.4） — DAY-07 / QUIZ-07 6問 / FLASH-07 20枚
- 08: データベース・ストレージ（1.5） — DAY-08 / QUIZ-08 6問 / FLASH-08 20枚
- 09: 分析・データレイク（1.1, 1.5） — DAY-09 / QUIZ-09 6問 / FLASH-09 20枚
- 10: ID・認証認可（2.1） — DAY-10 / QUIZ-10 6問 / FLASH-10 20枚
- 11: 暗号化・鍵管理（2.2） — DAY-11 / QUIZ-11 6問 / FLASH-11 20枚
- 12: マルチアカウント統制（2.3） — DAY-12 / QUIZ-12 6問 / FLASH-12 20枚
- 13: コンプライアンス・データ境界（2.4） — DAY-13 / QUIZ-13 6問 / FLASH-13 20枚
- 14: 責任あるAI・セキュリティ（2.5） — DAY-14 / QUIZ-14 6問 / FLASH-14 20枚
- 15: 中間試験・前半復習（全域） — DAY-15 / QUIZ-15 6問 / FLASH-15 12枚
- 16: 購入オプション・コンピュート費用（3.1） — DAY-16 / QUIZ-16 6問 / FLASH-16 20枚
- 17: ネットワーク・転送費用（3.2） — DAY-17 / QUIZ-17 6問 / FLASH-17 20枚
- 18: FinOps・コスト配賦（3.3） — DAY-18 / QUIZ-18 6問 / FLASH-18 20枚
- 19: ストレージ・DB費用（3.4） — DAY-19 / QUIZ-19 6問 / FLASH-19 20枚
- 20: 移行・モダナイゼーション（4.1） — DAY-20 / QUIZ-20 6問 / FLASH-20 20枚
- 21: DR・マルチリージョン（4.2） — DAY-21 / QUIZ-21 6問 / FLASH-21 20枚
- 22: 事業継続・耐障害性（4.3） — DAY-22 / QUIZ-22 6問 / FLASH-22 20枚
- 23: IaC・ポリシー自動化（5.1） — DAY-23 / QUIZ-23 6問 / FLASH-23 20枚
- 24: CI/CD・安全なリリース（5.2） — DAY-24 / QUIZ-24 6問 / FLASH-24 20枚
- 25: 監視・オブザーバビリティ（5.3） — DAY-25 / QUIZ-25 6問 / FLASH-25 20枚
- 26: 運用・キャパシティ自動化（5.4） — DAY-26 / QUIZ-26 6問 / FLASH-26 20枚
- 27: 総合模試A（全域） — DAY-27 / QUIZ-27 6問 / FLASH-27 12枚 / 75問模試
- 28: 弱点集中・比較表（全域） — DAY-28 / QUIZ-28 6問 / FLASH-28 12枚
- 29: 総合模試B（全域） — DAY-29 / QUIZ-29 6問 / FLASH-29 12枚 / 75問模試
- 30: 最終確認・試験戦略（全域） — DAY-30 / QUIZ-30 6問 / FLASH-30 12枚

## スキーマ

すべてUTF-8 JSON。出典は sources:[{title,url,checked:"YYYY-MM-DD"}]。公式資料が正誤の根拠、REFERENCES.mdの一般サイトは学習設計・比較観点に使用。ダンプ・転載禁止。完成要件は各計画に従う。

- DAY: {id:"02",status:"complete",summary,sections:[{title,body,rows:[[見出し...],[値...]]}],diagrams:[{src:"diagrams/02/...",alt,caption}],sources}。問題・カード・サービス詳細は別ファイル。
- QUIZ: {id:"02",status:"complete",questions:[{id:"02-01",stem,options:[...],correct:[0],rationales:[...],en:{stem,options:[...],rationales:[...]},task:"1.1",sources}]}。日本語が既存のトップレベル、英語はen。選択肢の順序・数・意味を一致。択一4択、複数は5択以上2正答以上。全肢理由。複数選択は完全一致で採点。
- FLASH: {id:"02",status:"complete",flashcards:[{id:"02-F01",prompt,answer,distinction,task,serviceIds:["S20"],sources}]}。1事実1枚。自己評価で当日/翌日/1→3→7→14日復習。
- SERVICE: {id:"S20",status:"complete",overview,understanding:[...],memorization:[...],comparisons:[...],cases:[...],pitfalls:[...],diagrams:[{src:"diagrams/services/S20/...",alt,caption}],sources}。各配列は具体的な文章（比較は「候補: 条件・制約・費用/運用」、ケースは「要件→構成→理由」）。最低理解2、暗記6、比較2、ケース2、落とし穴3。図は必要に応じて。
- MOCK: QUIZと同形式、id:"A"/"B"、question.id:"A-01" 等、taskは実際のタスク番号。分野配分19/19/11/11/15。

日英切替は同じ設問ID・解答・採点状態を保持し、UIの説明文ではなく選択コントロールで切替。公式解答形式: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03.html 。AWS公式Practice Question Setの公開範囲を参考に難易度・文体を揃える。模試比率・難度は独自設計で公式同等保証ではない。
