# REV-DAY04-EDGE-DECISIONS — エッジ処理の選択をDay 04の演習で扱う
- 対象: QUIZ-04・FLASH-04（両旧完了計画を保持）。専有: `docs/questions/04.json`、`docs/flashcards/04.json`、本計画。件数の台帳変更は担当者が最新mainを取得し、ルート作業と順序を調整。既存設問、カードのID・正答・順序・履歴は変更しない。
- 公式1.1.11のうち、Day04第4節は実行場所・制約を説明済み。現行04-04はOACとキャッシュキー、04-F11〜13はオリジンアクセスとキャッシュだけ。CloudFront FunctionsとLambda@Edgeを、イベント位置・外部通信・本文が必要かに応じて選ぶ新規の日英設問とカードを追加。
- 依頼者は6問を最低数としてよいと指定。新規シナリオは、例えば閲覧者から来る同じ種類のURLの軽い整形は速く保ち、キャッシュ再利用の前後で異なる実行地点の意味を問う。外部先や本文読取・オリジン段階を要するケースは、古い「Functionsはネットワーク不可」の丸暗記ではなく、現行の同一配信内の設定済みオリジンへの1回という制約を区別する。サービス名や数字だけの問題にしない。
- 公式資料: [試験ガイド1.1.11](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain1.html)、[CloudFront公式の比較](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/edge-functions-choosing.html)。各実行地点・処理条件と要求の流れは公式資料で確認日を記録する。
- 完了条件: 日英の両方で全選択肢の正誤と理由、唯一解または指定数の複数正解、既刊との非重複、対応する新規技術カード、PC/スマホの実ブラウザ上の追加・解答表示・過去履歴保持、CI・通常マージ・Pages。同スキルの本文証拠を合流後に再判定する。

## 完了記録 2026年12月13日 JST
- 17:34 claim #549、Validate 49087760834成功後通常マージ。日英04-07、04-F21/F22を新規追加。台帳QUIZ-04は7問、FLASH-04は22枚。既存設問・カードのID、正答、順序を変更していない。
- 別読者が全選択肢と日英を一次資料まで確認。CloudFront Functionsの閲覧者リクエストはキャッシュ検索前、Lambda@Edgeのオリジンリクエストは転送前、レスポンスは処理後。Lambda@EdgeにVPC接続が不要な公開HTTPSの条件と、Functionsの対応するJSランタイム・登録済みオリジンへの通信上限を明記。既存キャッシュ動作とパス以外のキーを同条件にした。実AWS未構築。
- 同一候補0423d0dをChrome 360/1280で試験。7問、追加設問の日英問題と全肢／全解説、閉じた初期状態と未回答表示、出典、2肢の採点、既刊の誤答記録維持、追加2カードの全問・答え・出典・再開位置、横幅とJS例外なし。統合バリデータ成功。正確なPR headのCI、通常マージ・公開はPRで確認する。
