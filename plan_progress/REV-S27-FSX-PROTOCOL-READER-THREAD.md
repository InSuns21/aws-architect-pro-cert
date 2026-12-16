# REV-S27-FSX-PROTOCOL-READER-THREAD — 既存クライアントのプロトコル・認証からファイル基盤を選ぶ

依存：SERVICE-S27。既存SMBクライアントを入口に、プロトコル・ID・権限を変えられない条件から選択。別要件のHPCではS3→Lustreの実処理を図と照合。HA・バックアップ・DRと個別仕様の階層を分ける。

改稿前：3/3/3/3/3/3/3/4/4/4。[AWS公式](https://docs.aws.amazon.com/fsx/latest/LustreGuide/fsx-data-repositories.html)。独立10軸・実PC/スマホ・CI・通常マージ・公開・厳格カバレッジを確認。
