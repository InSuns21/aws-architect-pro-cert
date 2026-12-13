# SAP-C03 42日・全範囲復習教材 — 実行計画 v3

対象: 2027年4月受験予定の更新受験者。既習事項を忘れている前提で基礎から再確認し、Professional水準まで到達。公式記載事項の網羅を日数より優先。1日90〜120分（模試日追加180分）。公式ガイド: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03.html 。分野配分25/25/15/15/20%、75問180分、換算750（正答率75%とは別）。独自目標は模試80%以上を2回、各分野70%以上。

## 独立した執筆トラック

| 種類 | 計画数 | 成果物 | 完了基準 |
|---|---:|---|---|
| DAY | 42 | docs/content/XX.json・図 | 6つの詳細テーマ、比較表、構成図、公式出典 |
| QUIZ | 42 | docs/questions/XX.json | 各6問、計252問、全問日英・全肢解説 |
| FLASH | 42 | docs/flashcards/XX.json | 通常36日×20＋復習6日×12＝792枚 |
| SERVICE | 119 | docs/service-details/SXX.json | 理解・暗記・比較・ケース・落とし穴、個別出典 |
| MOCK | 2 | docs/mocks/A.json・B.json | 75問ずつ、計150問、日英、本番形式 |
| INFRA/AUDIT | 11 | 指定成果物 | 模試UI、公式アイコン、対象範囲、横断監査、E2E、本文証拠、学習順、読みやすさ監査、カード導線、サービス表示、旧形式例外の撤廃 |
| REV | 17 | 既刊の追補 | 元計画と教材IDを維持し、基礎・不足機能・設問を補う |

合計275計画（v3当初252＋前回追補8＋横断読みやすさ監査1＋関連修正14）。出題数402問（252日別問題＋150模試問題）。英語は翻訳対応。SERVICE 119項目（公式一覧105項目を全件対応付け、追加機能も収録）。plan/coverage.json は公式全115スキルと全対象サービスの計画上の対応表であり、実際の教材完成を意味しない。plan/official-scope-snapshot.json は公式の現行識別子を照合した基準。公式改訂に合わせ台帳と同時にレビュー・更新する。公式一覧は非網羅的で変更される。完成教材数と計画数を混同しない。記載数は基準値で、追補する問題・カードなどにより増える。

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

- 31: AWS基礎再構築：コンピュート・可用性（1.1, 4.3, 5.4） — DAY-31 / QUIZ-31 6問 / FLASH-31 20枚
- 32: AWS基礎再構築：VPC・DNS・接続（1.3, 1.4） — DAY-32 / QUIZ-32 6問 / FLASH-32 20枚
- 33: AWS基礎再構築：IAM・認証・暗号（2.1, 2.2, 2.3） — DAY-33 / QUIZ-33 6問 / FLASH-33 20枚
- 34: AWS基礎再構築：ストレージ・データベース（1.5, 3.4） — DAY-34 / QUIZ-34 6問 / FLASH-34 20枚
- 35: 目的別データベース・検索（1.5） — DAY-35 / QUIZ-35 6問 / FLASH-35 20枚
- 36: 分析・データ連携・BIの全体設計（1.1, 1.5） — DAY-36 / QUIZ-36 6問 / FLASH-36 20枚
- 37: ハイブリッド・エッジ・データ移行（1.3, 4.1） — DAY-37 / QUIZ-37 6問 / FLASH-37 20枚
- 38: セキュリティ・監査・ガバナンス深化（2.1, 2.2, 2.3, 2.4） — DAY-38 / QUIZ-38 6問 / FLASH-38 20枚
- 39: FinOps・購入方式・容量最適化の再確認（3.1, 3.2, 3.3, 3.4） — DAY-39 / QUIZ-39 6問 / FLASH-39 20枚
- 40: 移行・DR・復旧の実践深化（4.1, 4.2, 4.3） — DAY-40 / QUIZ-40 6問 / FLASH-40 20枚
- 41: DevSecOps・監視・運用の実践深化（5.1, 5.2, 5.3, 5.4） — DAY-41 / QUIZ-41 6問 / FLASH-41 20枚
- 42: 総仕上げ：全分野横断・弱点と仕様更新（全域） — DAY-42 / QUIZ-42 6問 / FLASH-42 20枚

## 推奨学習順（IDは維持）

01 → 31〜34（基礎復習）→ 02〜26（専門分野）→ 35〜41（補完・深化）→ 27〜30（模試・弱点）→ 42（最終確認）。既存のID、着手中・完了済み計画は変更しない。2027年4月受験に向け、年内〜1月に基礎復習、2月に主要領域、3月に補完・演習、4月直前に模試と弱点復習を目安とする。42日を連続で消化する必要はない。

## 網羅性の受入基準

- plan/coverage.json の全スキルを対応する講義の本文で実際に確認する。講義への割当だけで完成としない。複数スキルを含む章は不足分を追補し、既存完了成果物も必要に応じ再監査する。
- 公式対象サービス全件を個別の機能・制約・選択基準まで検証。複合索引（例 CodePipeline/CodeBuild/CodeDeploy）では各名称を個別に扱う。各スキルの出題形式・カード適性を監査し、不足問題やカードは必要に応じ追加の独立計画を作る。
- 基本用語、責任共有、構成要素、通信・データ・権限の流れを省略しない。基礎の暗記とProfessionalの複合設計問題を区別。現行試験ガイドの更新を試験前に再照合し、変更点を反映。

## スキーマ

すべてUTF-8 JSON。出典は sources:[{title,url,checked:"YYYY-MM-DD"}]。公式資料が正誤の根拠、REFERENCES.mdの一般サイトは学習設計・比較観点に使用。ダンプ・転載禁止。完成要件は各計画に従う。

- DAY: {id:"02",status:"complete",summary,sections:[{title,body,rows:[[見出し...],[値...]]}],diagrams:[{src:"diagrams/02/...",alt,caption}],sources}。問題・カード・サービス詳細は別ファイル。
- QUIZ: {id:"02",status:"complete",questions:[{id:"02-01",stem,options:[...],correct:[0],rationales:[...],en:{stem,options:[...],rationales:[...]},task:"1.1",sources}]}。日本語が既存のトップレベル、英語はen。選択肢の順序・数・意味を一致。択一4択、複数は5択以上2正答以上。全肢理由。複数選択は完全一致で採点。
- FLASH: {id:"02",status:"complete",flashcards:[{id:"02-F01",prompt,answer,distinction,task,serviceIds:["S20"],sources}]}。1事実1枚。自己評価で当日/翌日/1→3→7→14日復習。
- SERVICE: {id:"S20",status:"complete",overview,understanding:[...],memorization:[...],comparisons:[...],cases:[...],pitfalls:[...],sections:[{key,title,body,blocks:[...]}],diagrams:[{src:"diagrams/services/S20/...",alt,caption,section}],sources}。各配列は具体的な文章（比較は「候補: 条件・制約・費用/運用」、ケースは「要件→構成→理由」）。最低理解2、暗記6、比較2、ケース2、落とし穴3。図は必要に応じて。
- MOCK: QUIZと同形式、id:"A"/"B"、question.id:"A-01" 等、taskは実際のタスク番号。分野配分19/19/11/11/15。

日英切替は同じ設問ID・解答・採点状態を保持し、UIの説明文ではなく選択コントロールで切替。公式解答形式: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03.html 。AWS公式Practice Question Setの公開範囲を参考に難易度・文体を揃える。模試比率・難度は独自設計で公式同等保証ではない。

## 既刊の追補・本文の証拠

REVは元計画を再オープンせず、対象IDを明記した別計画をclaimする。元教材は修正後もcompleteと既存IDを維持。本文・問題・カードの対応箇所と不足を識別し、継続作業中は未検証項目を完了扱いしない。INFRA-COVERAGE-EVIDENCEで証拠を扱う仕組みを整え、最終のAUDIT-CORPUSで全公式項目を照合する。

## 表示・暗記品質の追加基準
講義・サービス解説では比較、権限、経路、障害・状態遷移を表やAWS公式アイコン構成図で説明し、本文の該当節の近くに配置する（講義の図に任意の section: 1始まりの節番号）。技術節は図表の必要性を個別に判断し、文字の羅列を避ける。試験の問題数・採点・配点・タスク番号等は試験案内にだけ記載し、フラッシュカードにしない。既存分も監査し、技術カードへの差替えでは新IDを使用。サービス名からサービス個別ページへのリンクを確認する。

## 講義の構造化・用語説明
各節の body は短い導入・因果説明とし、列挙は blocks を使用する。blocks は表示順の配列。
- {type:"table",title:"基本用語",rows:[["用語","意味"],["Pod","Kubernetesの最小配置単位"]]}
- {type:"list",title:"設計手順",ordered:true,items:["手順1","手順2"]}（orderedは任意）
- {type:"note",title:"落とし穴",text:"混同しやすい事項"}
- {type:"paragraph",title:"なぜそうなるか",text:"短い因果説明"}
既存の rows（設計比較表）は維持。新規・追補の各技術節は適切な構造化ブロックを少なくとも1つ含め、図は関連節に配置。初出の略語・カタカナ用語・英語は平易な日本語で定義し、必要に応じ正式英語名と具体例を添える。公式サービス名を不自然に翻訳せず、実際の役割を説明する。単なる短文化ではなく、知識を削らずに読みやすく整理する。既刊の未対応分はAUDIT-READABILITYで修正計画を作成。

## サービス別教材の構造化（必須）
SERVICE は既存の overview / understanding / memorization / comparisons / cases / pitfalls / sources を互換・網羅性の証拠として維持しつつ、実際に表示する sections を追加する。各節は {key,title,body,blocks}、key は understanding, memorization, comparisons, cases, pitfalls を必ず含む（追加可、重複不可）。blocks は講義と共通。図は diagrams[].section に1始まりの節番号を指定する。単なる長文の箇条書きにせず、用語表・判断表・手順・注意事項を分離する。S22を参考に、既存配列と表示内容に矛盾がないことを確認する。S20/S21は移行済みで、完了済みの全サービスに同じCI要件を適用する。例外は設けない。形式の検証とは別に、前提から理解できるか、技術・選択理由が正確か、図表が判断に役立つかを本文のレビューとPC・スマホ画面の操作で確認する。
