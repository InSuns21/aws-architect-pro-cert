# REV-QUIZ-14-DEPTH — 組織横断の生成AI統制の設計判断を増補

既刊Day 14は危険な入出力の対策、評価、根拠、権限を扱い、27-06はIAMによる単一ロールでの強制を扱う。異なるメンバーアカウントでモデルを呼ぶ既存アプリに、組織単位でAmazon Bedrock Guardrailsを強制する場合の選択と制約は別の判断なので、2.5の日英1問を追加する。

- Amazon Bedrockの組織レベル強制・AWS OrganizationsのBedrockポリシーと、IAMのbedrock:GuardrailIdentifierの違いを現行公式資料で確認。必要な共有・リソースポリシー、対応リージョンや対象APIなどの適用条件を設問と解説で曖昧にしない。
- 独立claim。対象はdocs/questions/14.json、共有のcountとDay 14表示数は基盤担当と調整。14-01〜06のID・順序・本文・正答を保持し、14-07を追加してcountと表示を6→7へ更新。予定名だけで公式スキル確認済みとしない。
- 日英の条件・全肢・解説と一次資料、既刊・模試との実質重複、実Chromium両幅、既刊誤答履歴の回帰、Validate/Study browser、マージ後の公開を確認。

## 完了記録
- 14-07 に、組織単位の Guardrails 強制、継承後の確認、共有とIAMの要件を追加。既刊14-01〜06は変更せず、台帳と表示を7問へ更新。
- AWS一次資料と日英全肢を再照合。両幅Chromium、既刊復習の回帰、Validate/Study browser は実装PRで確認する。
