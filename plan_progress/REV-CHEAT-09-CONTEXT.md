# REV-CHEAT-09-CONTEXT — S3への出力と追記の違い

- 独立対象は `docs/cheatsheets/T09.json` の該当節。既存穴IDと正答・関連リンクの意味を維持し、共通索引と他トピックは変更しない。
- streaming節の日英で、LambdaはS3の汎用バケットに結果を別オブジェクトとして保存する、と明示。オブジェクトIDは再処理や上書きの挙動を考慮した決定的なキーの例を説明。既存オブジェクトへの本当の追記とは別で、S3 Express One Zoneのディレクトリバケットの対応機能を一般化しない。一次資料 https://docs.aws.amazon.com/AmazonS3/latest/userguide/directory-buckets-objects-append.html とS3基本の文書で照合。
- 日英の意味、固定説明による設問の一意性、解答全表示の読みやすさ、担当外試読、PCとスマートフォン実表示・印刷、最終CI、マージと公開照合を記録する。
