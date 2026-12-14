# REV-MOCK-PRECISE-PREMISES — 現行模試の前提・用語・解説の対応を明確にする

横断試読で確認したA3とB2だけを対象とします。旧A/BとA2レビュー版は無変更とし、A2の人間による全問レビュー要件を終了扱いしません。A3/B2は各75問のまま、ID・順番・正答・分野・配点を変えません。

- A3-53：汎用バケットというバケット種別とオブジェクトのストレージクラスを区別し、検証対象が対応クラス（例：S3 Standard）であることを日英に同じように明記。差分転送 CHANGED と Basic の全体検証 POINT_IN_TIME_CONSISTENT を分離し、全体検証が採用できない条件を公式資料で確認。
- A3-74：「入隊」をSQS受理に訂正。配信の遅延を測る時刻と、ワーカー側で新しい処理を開始させない期限を日英で同じ起点（予定時刻）から述べる。予定回ごとの原子的な取得という既存の判断、配送と処理完了の境界、全選択肢と正答は維持。新しい採否条件は足さない。
- B2-66：CodeArtifactのインターフェイスエンドポイントと別に、資産取得経路とその対象へのs3:GetObjectをAWS公式資料で確認し、日英を同じ具体度にする。正答だけにサービス名を足すのではなく、比較の中心が権限・実行時シークレット・失敗処理に残るよう該当肢を揃える。
- B2-75：Aの解説でEventBridgeの配送再試行と、受理後に非同期で失敗した処理の再実行を日英で区別する。Bの安全な引継ぎ・排他は維持。

本文・選択肢の署名に変更がある場合は、他の差分がないことと採否の同値性を独立確認し、現行A3/B2のexact旧署名と、既に許可された旧A3のみを、対応する版のexact新版へ受け入れる。全版の署名検証を緩めない。旧開始時刻・期限・位置・選択・見直し印・提出時刻と理由・得点を維持し、通常の期限切れ処理以外は読出し時に保存内容を書き換えない。実質的に答えを選ぶ条件が変わる場合は、この互換を使わず別版として扱う。

AWS一次資料: https://docs.aws.amazon.com/datasync/latest/apireference/API_Options.html 、https://docs.aws.amazon.com/scheduler/latest/UserGuide/managing-schedule-context-attributes.html 、https://docs.aws.amazon.com/codeartifact/latest/ug/create-s3-gateway-endpoint.html 、https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rule-retry-policy.html 。

PC・スマホで日英両方、改訂前の進行中・提出済み・期限切れの再現、未知署名の拒否、他版の初期化・混線なしを確認。該当全肢を独立再読し、CI・マージ・通常Pagesを確認する。
