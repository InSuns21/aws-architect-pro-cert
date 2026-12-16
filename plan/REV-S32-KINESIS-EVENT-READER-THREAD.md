# REV-S32-KINESIS-EVENT-READER-THREAD — 一つの記録を独立処理し、再読と確認応答を区別

依存：SERVICE-S32。車両データの書込みと監視・集計の独立した再読から開始。キューでは確認応答とまれな再配信、シャードと業務の完了順を区別。障害調査の順と既存図・演習を維持。

改稿前：4/3/3/3/4/3/3/4/4/4。[AWS公式](https://docs.aws.amazon.com/streams/latest/dev/queues-how-queues-work.html)。独立10軸・実PC/スマホ・CI・通常マージ・公開・厳格カバレッジを確認。
