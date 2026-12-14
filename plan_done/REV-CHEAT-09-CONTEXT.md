# REV-CHEAT-09-CONTEXT — S3への出力と追記の違い

- 独立対象は `docs/cheatsheets/T09.json` の該当節。既存穴IDと正答・関連リンクの意味を維持し、共通索引と他トピックは変更しない。
- streaming節の日英で、LambdaはS3の汎用バケットに結果を別オブジェクトとして保存する、と明示。オブジェクトIDは再処理や上書きの挙動を考慮した決定的なキーの例を説明。既存オブジェクトへの本当の追記とは別で、S3 Express One Zoneのディレクトリバケットの対応機能を一般化しない。一次資料 https://docs.aws.amazon.com/AmazonS3/latest/userguide/directory-buckets-objects-append.html とS3基本の文書で照合。
- 日英の意味、固定説明による設問の一意性、解答全表示の読みやすさ、担当外試読、PCとスマートフォン実表示・印刷、最終CI、マージと公開照合を記録する。

## 完了時の検証
- claim #702。日英のstreaming節の設問と理由: 汎用S3へ別オブジェクト、イベントIDを基に決定的キー、If-None-Match: *による現行オブジェクト上書き防止、既存の別内容を成功扱いしない。節内の注記でS3 Express One Zone／ディレクトリバケットの追記機能（現サイズと同値の書込み位置）と区別。公式資料2件を本文の出典に追加。
- 担当外の日英試読合格。既存の穴ID・正答・関連先・索引・図はそのまま。最終本文5e907b7の全体validator、JS構文、実Chrome 360/1280、日英・Enter・全開閉・両印刷・横幅・JS例外なしを確認。CIと通常マージ、Pagesへ。
