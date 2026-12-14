# REV-CHEAT-17-CODEDEPLOY — 配備先ごとのCodeDeployの選択

- 対象: T17、REV-CHEAT-17-SCOPEの完了を確認して着手。CodeCommit、CodeBuild、CodePipelineの説明と混同せず、実際のリビジョンを配備する役割を説明する。
- 既存のEC2／オンプレミスと、対応するECSやLambdaの例で、更新方式と切替・監視・ロールバックを比較する。新規ECS構成で利用できるECSネイティブ方式、既存CodeDeploy方式の制約は公式で照合し、誤った採用理由や一律適用にしない。
- 完了: 日英固定前提・正答・採否理由を確認。新規IDだけ追加し既存教材・索引の他行・履歴は維持。公式資料、担当外試読、実PC/スマホおよびA4両モード、両CI、通常マージ、実Pages一致と監査への位置記録まで。

## 検証記録（2026-12-14 JST）

- 先行 `REV-CHEAT-17-SCOPE` 完了を確認。claim #798（Validate 49229470913、main `35cdf34`）。既存21穴・7節・索引不変。新規5穴、全26穴。
- 公式サービス監査への位置: `codedeploy-platforms/codedeploy-choices` の `deploy-site-in-place`（社内サーバーを含む順次更新）、`deploy-ec2-switch`（EC2に限定した別群とDB副作用）、`deploy-lambda-alias`（公開版と監視）、`deploy-ecs-existing`（AppSpec、任意検証、NLB一括切替）、`deploy-ecs-native`（ECS管理型と移行に伴う設定見直し）。
- AWS一次資料で更新方式と制約を確認し、担当外の日英試読で前提・正答・不採用理由を照合。
- Chromium実測360/1280px：全26穴の日英回答、深いリンクへの直接移動と焦点、弱点の再読込、横はみ出し無し、A4空欄/回答PDFを本文の最終版で確認。
- 両CIのexact head成功を確認して通常マージし、Pages配信後の本文の一致を確認する。PRに実績を記録。
