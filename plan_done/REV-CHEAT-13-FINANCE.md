# REV-CHEAT-13-FINANCE — RIの起動枠・Cost Explorerの選択判断

- 対象: T13（`docs/cheatsheets/T13.json`）。着手前に同じ教材の REV-CHEAT-13-SCOPE が main の plan_done にあることを確認。独立の公式サービス本文監査で発見した不足を補う（services-integration-finance）。
- EC2: 既存のODCR／Savings Plans／Spotの比較に、EC2 Regional RI・Zonal RIを必要な条件下で足す。割引の適用範囲、ゾーン側の条件付きキャパシティ枠、変更柔軟性と申込期間を混同しない。DBの予約容量とは比較対象が異なると示す。
- 財務: 支出急増を調べる担当が、期間・粒度・サービスやアカウント等の軸を固定してCost Explorerで傾向と予測を調べ、後日確定の元明細から再計算する場合はCUR 2.0を使う場面を分ける。必要な一次資料を確認し、費用予測を確定請求や即時監視として扱わない。
- 完了: 日英の固定前提と採否理由、既存穴・順序・履歴維持、新安定ID、担当外試読、PC/スマホ・印刷、CI、通常マージ、実Pagesと照合。最終監査に根拠を記録。

## 完了記録（2026-12-14 JST）
- 3.1.1 / EC2 Reserved Instances: `T13/purchase/ec2-ri-premise, ec2-ri-scope, ri-offering-class`、新穴 `ec2-regional-ri`・`ec2-zonal-ri`。更新契約の期間、リージョンの割引柔軟性、適合属性とAZ起動枠、Standard／Convertibleの変更方式、ODCRとDB予約容量の違い。対応・交換条件は公式 `ec2-ri-scope`、`ec2-ri-modification`、`ec2-ri-exchange`、`ec2-ri-terms`。
- 3.3.2 / AWS Cost Explorer: `T13/allocation/explorer-investigation, explorer-cases`、新穴 `cost-explorer-trends`・`cost-explorer-amortized`。期間と比較指標、サービスとメンバーアカウント・使用タイプによる切り分け、予測と確定請求、CUR 2.0明細の再計算を分ける。公式 `cost-explorer-chart`、`cost-explorer-filters`、`cost-explorer-forecast`、`cost-explorer-amortized`。
- 担当外が日英4穴すべてを再読。既存21穴の属性、日英相対順、関連ルート、図、索引に変更なし。
- Pythonと実Chromium 360・1280pxで日英全25穴、直接節、既存苦手印・幅・穴埋め版および解答版のA4印刷を検証。最終両CI成功で通常マージし、公開資産と照合。
