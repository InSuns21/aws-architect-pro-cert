# REV-S25-EBS-RECOVERY-READER-THREAD — 同じボリュームの復旧と過去時点の復元を区別

依存：SERVICE-S25。単一AZ・Multi-AZ・Multi-Attachとスナップショットの目的を先に整理。計画切替は書き込み停止・取り外しが昇格より先、Nitroの適用条件を明記。既存図・演習整合を維持。

改稿前：3/3/3/3/4/3/3/4/4/3。[AWS公式](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-multi-az-volumes.html)。独立10軸・実PC/スマホ・CI・通常マージ・公開・厳格カバレッジを確認。
