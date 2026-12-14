# REV-QUIZ40-MIGRATION-WAVE-EN — 40-01の英語の移行単位を修正する

- 公式Skill 4.1.2。専有は `docs/questions/40.json` の40-01英語設問文だけと本計画。英語 “in AWS Transform migration groups, called waves” は移行グループと、それをまとめて同時期に進めるウェーブの意味を同じものにしている。
- 現行の日本語の意味を保つ “in waves planned with AWS Transform” などに変更する。選択肢・解説、日本語、正答、ID、件数、履歴は変更しない。AWS Transform公式の波計画と20-F03を照合。
- 日本語との突き合わせ、正答・履歴の差分不変、Chromium 360/1280で当該英語と出題、両CI、通常マージ・公開データ一致を確認。

## 完了記録（2026-12-14 JST）

- 登録 #972（main 5cb3c3b0）。17:02着手・claim #982（Validate 49240406749、通常マージ b62e3325）。
- [AWS Transformのウェーブ計画](https://docs.aws.amazon.com/transform/latest/userguide/transform-vmware-review-groupings-and-waves.html)で、同時期に移すウェーブと、依存等でまとめる移行グループは別と確認（2026-12-14確認）。40-01英語の冒頭を「in waves planned with AWS Transform」にし、日本語「移行単位（ウェーブ）」と一致。
- 担当外が40-01の en.stem だけの差分、正答[1]・日本語・全肢説明・他設問・件数不変を検証。Python450計画・Node構文、実Chromium360/1280で日英往復、非採点の解説、B採点、既存誤答の保存と横溢れ・JSエラーなしを確認。
