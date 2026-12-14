# CHEAT-16 — 監視・オブザーバビリティ

- 対象: CloudWatch/X-Ray/OTel、ログ・メトリクス・トレース、SLO、監視とアラーム、障害調査
- 専有: docs/cheatsheets/T16.json、docs/diagrams/cheatsheets/T16/。
- 公式スキル照合候補: 2.3.2, 2.3.6, 2.4.3, 2.4.5, 5.2.3, 5.2.5。関連講義: 24, 38。サービス照合候補: S60, S94, S104。候補は実際の本文の証拠ではない。
- INFRA-CHEATSHEETSとdocs/cheatsheets/README.mdの規約に従う。別読者による前提・採否・日英試読、AWS一次資料、実PC/スマホ、印刷とCIを確認しplan_doneへ。

## 完了検証
- claim #680。日英6節6表12穴・15AWS一次資料。実際の本文から5.3.1（信号、X-RayとOpenTelemetry）、5.3.2（Container Insights）、5.3.3（クロスアカウント監視とログのコピー/購読）、5.3.4（アラームの欠測・SNS）、5.3.5（Bedrock遅延、SageMaker Model Monitor）、5.3.6（Synthetics/RUM）、5.3.7（Application SignalsのSLO）を照合。図は表の重複回避のためなし。索引T16行のみ。
- 独立日英試読に合格。ログ購読の送信ロググループと論理宛先は同一リージョン、ターゲットstreamは別リージョン可。Model Monitorの新規顧客受付終了・代替、最後のトークンまでのInvocationLatency、X-Ray SDK保守とサービスの区別を公式資料で確認。
- 最終本文232b612でローカルvalidatorとJS構文、実Chrome 360/1280（日英、深いリンク、キーボード開閉、全表示/全非表示、両印刷、横幅/JS例外なし）合格。既刊は対象外。CI・通常マージ・Pagesへ。
