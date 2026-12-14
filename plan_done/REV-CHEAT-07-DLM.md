# REV-CHEAT-07-DLM — EBSスナップショット／AMIのライフサイクル

- 対象: T07。EBS資源を対象にしたポリシーで作成・保持・削除を管理するAmazon Data Lifecycle Managerを、広範なAWS Backup、EBS Snapshot Lock、S3 Lifecycleと区別する。既存タグ、アカウントとリージョン、保持・復元の責任範囲を明示し、対応する場合のAMIを含めて現行公式資料と照合する。
- 完了: 日英固定前提・正答・採否理由を確認。新規IDだけ追加し既存教材・索引の他行・履歴は維持。公式資料、担当外試読、実PC/スマホおよびA4両モード、両CI、通常マージ、実Pages一致と監査への位置記録まで。

## 検証記録（2026-12-14 JST）

- #781で着手。公式対象サービス Amazon Data Lifecycle Manager の根拠は `T07/ebs-lifecycle/dlm-decisions`、穴 `dlm-tagged-snapshot`・`dlm-ebs-ami`。タグ付き日次・個数保持と既定ポリシー、EBS-backed AMIの登録解除、AWS Backup、Snapshot Lock、S3 Lifecycle、別アカウント/リージョンと復元試験を公式一次資料およびDay34と照合。
- 既存25穴・回答と関連URLを維持。新2穴。索引は最新mainのT08・T10等の変更を維持し、T07のservicesへS99だけを追加。S99の正規導線は現在、本文が未刊のため「詳細執筆前」を表示する。
- 日英担当外試読済み。ローカルvalidator・JS構文、実Chromium 360/1280で日英、全表示・非表示、キーボード、両方式A4 PDF、Day34リンク、S99の正規遷移、横幅、JS例外なしを確認。最終CI、通常マージ、Pagesは #786 に記録。
