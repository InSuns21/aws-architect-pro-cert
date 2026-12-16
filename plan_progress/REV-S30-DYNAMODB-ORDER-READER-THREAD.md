# REV-S30-DYNAMODB-ORDER-READER-THREAD — 候補検索と正本の読み書きから整合性を学ぶ

依存：SERVICE-S30。GSIの候補、完全な主キーでの読取、条件付き更新の順に解説。負荷の偏り、リージョン、誤削除時のPITRを独立した要件変更として比較。MRSCのレプリカ・証人とMRECの同一リージョン条件を明示。

改稿前：3/3/3/3/4/3/3/4/4/4。[AWS公式](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html)。独立10軸・実PC/スマホ・CI・通常マージ・公開・厳格カバレッジを確認。
