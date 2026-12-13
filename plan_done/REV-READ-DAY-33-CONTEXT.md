# REV-READ-DAY-33-CONTEXT — Day 33を単独の学習資料として再査読

- 対象: DAY-33（完了計画は保持）。専有: `docs/content/33.json`、`docs/diagrams/33/`、本計画。既存の問題・カード・UI・保存IDは変更しない。他のDayとは独立。
- 読む範囲: 1. IAMとSTS：ロールを引き受ける許可と、引受後の許可／2. 人と社外ワークロードのフェデレーション／3. CognitoとVerified Permissions：ログインと注文の操作許可／4. Verified Accessとデータ境界：到達・データ操作・外部検査を分ける／5. KMS・CloudHSM・Private CA：保存・通信・専用機器を分ける／6. SCP・RCP・権限境界・セッション：どこに上限を置くか。関連する公式の試験範囲・一次資料と、既刊の別REVによる仕様訂正は維持する。
- 着手時の観点: 冒頭から末尾まで読み、比較前に不足している状況・仕組み・制約と、他の講義を探さないと分からない用語を、節名と一緒に記録して着手する。
- 基準: [単独試読の手順](../plan/LECTURE-STANDALONE-REVIEW.md)。目的、既存の構成／処理の入口と出口、初出用語、比較軸、採否理由を、その日の中で追えるようにする。必要な例・図を説明の近くに。不要な段落・比較表は水増ししない。
- 完了条件: 担当外の読み手が必要な節の目的・前提・具体的な選択／不採用理由を当日ページだけから言い直せること。問題がなかった節も試読結果を記録する。技術一次資料、PC・スマホ実表示と導線、CI、通常マージ、Pages確認を記録。

## 完了時の検証（2026-12-13 JST）

- 2026-12-13 17:35 JST着手、claim #552（Validate成功、mainへ）。6節の比較前に業務の目的・主体・対象を具体化し、12表、2 AWS公式図、32出典、保存ID・他教材と導線を維持した。
- 担当外の読者は、①ロール引受と引受後の操作、②社員・無人バッチとサインイン・同期、③Cognito・Verified Permissions・AWS API、④Verified Access・資源側制限・Access Analyzerの監査、⑤保存鍵・証明書・HSM、⑥SCP/RCP/許可境界/セッションによる上限と操作権限付与をこの日だけから説明できた。§2のSAML 2.0にはSecurity Assertion Markup Languageの正式表記を追加。
- STS AssumeRole、IAMのクロスアカウント評価、Identity CenterとSCIM、IAM Roles Anywhere、Cognito、Verified Access/Permissions、KMS/Private CA、OrganizationsのSCP/RCPを公式一次資料で照合。
- 正確な本文候補ceab541を実Chromium 1280px/360pxで確認。6節12表、2図の実表示・代替文、記事目次（キー操作）とサービス導線、幅・JS例外なし。CI、通常マージ・Pagesへ。
