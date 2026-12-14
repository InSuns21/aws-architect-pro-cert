# REV-DAY41-MOBILE-FIGURES — 図だけでも配備と観測の関係を読めるようにする

依存：REV-DAY41-CONCEPT-SEQUENCE。対象：Day41の既存§1・§4の図と、必要な図注・指紋のみ。

360px幅では両図が328pxで表示され、現行SVGの幅684に対して注記の実効文字サイズは約5.8–7.2pxです。本文で話の流れは追えますが、図を参照して検査・署名・許可の順、または定期試験・実端末・サービス側の違いをスマートフォンで独立に読み取れません。

- 2図を図として追える配置にし、本文から拡大を求めず表示幅360で注記の実効12px以上を目安に読めることを確認します。PCでの余白と読み順も目視します。
- 公式AWSアイコン、既存の図パス／節位置／アンカー、検査→配備の関係と三つの観測対象、および代替テキストを維持します。図に内容を増やすだけで済ませません。
- 360/1280の実ブラウザ、全注記と矢印、横あふれと縮小なし、厳格台帳（該当時）、両CI、マージ、Pagesを確認します。

## 実施・検証（2026-12-15 JST、#1146）

- §1ではCodeCommitの変更から構築・ECR保管までを縦に並べました。検査と署名は同じダイジェストに対応する別の証拠として並列にし、配備側での検証へ合流させました。[InspectorScan](https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-InspectorScan.html)・[ECRのイメージ署名](https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-signing.html)。
- §4では、定期カナリア／実ブラウザー／アプリと依存先を別々の段にし、各測定をCloudWatchで見比べます。[Synthetics](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries.html)・[RUM](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-RUM-get-started.html)・[Application Signals](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Application-Monitoring-Sections.html)。
- 日本語字形のあるChromiumで360pxと1280px、明色と暗色の計8表示。360pxでは配備図328×361px・観測図328×286px（最小14.6px）、1280pxでは440×484px・440×384px（最小19.6px）。全ラベルの描画・範囲、図注との8px、意図しない横あふれとページ例外がないことを確認しました。担当外の読み手も両幅でフローを確認し、指摘された配備図のSignerラベルの右余白を確保して再検証しました。
- 公式AWSアイコン6個の埋め込みデータと素材記録を保持。SVGのパス、節、本文JSON、代替文、図注、アンカーは無変更です。既存公式範囲台帳は対象SVGを直接参照せず指紋変更は不要です。`python3 scripts/validate.py` と `node --check docs/app.js` 成功。最終CIと公開の証跡は #1146。
