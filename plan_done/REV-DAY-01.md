# REV-DAY-01 診断講義の基礎を補う

- 対象・専有: docs/content/01.json と本計画。元計画 DAY-01 の完了状態と対象JSONの既存IDは維持。
- 依存: DAY-01 完了。対象を同時に編集する追補がないことをclaim前に確認。

リージョン・AZ・アカウント・VPCの違い、AWSと利用者の責任分界、IAM/SCP・RTO/RPOの初出定義を確認。Day 31〜34への案内を補い、この診断の設計例を理解できる前提を本文内で完結。用語の丸暗記にせず、既存の比較・設計例・図は維持する。AWS Well-ArchitectedとAWS責任共有モデルを参照。

共通出典: [SAP-C03分野1](https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain1.html)、[EventBridgeリージョン間ルーティング](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-region.html)、[Custom Event Bus](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus.html) のうち該当箇所・追加一次資料を使用。技術と表示・履歴の回帰を検証し、確認日・対応本文または設問/カードID・CI/PR・未検証事項を記録。

- [x] 不足本文・出典の追補
- [x] 該当検証・CI・レビュー・plan_doneへの移動

## 完了監査（2026-12-13 JST）

- 実装: [PR #47](https://github.com/InSuns21/aws-architect-pro-cert/pull/47)。

- Claim: [PR #44](https://github.com/InSuns21/aws-architect-pro-cert/pull/44)、Validate run 49065180563 が成功後にマージ。
- 追加した本文は Day 01 の0-1「AWSの境界」、0-2「責任・IAMとSCP」、0-3「負荷分離と復旧指標」。AWS責任共有モデル、AWSグローバル基盤、VPCサブネット、IAM/Organizations、Well-ArchitectedのAWSアカウント分離と復旧目標を2026-12-13に照合。障害時点14時・RTO60分・RPO15分の例、Day 31〜34からDay 02〜26へ戻る学習順を追加。
- 元の6節・図2枚・出典・レッスンID・完了フラグは同一。問題、カード、保存機構、アプリ本体は差分なし。完成状態を重ねた実ツリーのPython validator（260計画）とNode構文検査、元データとの構造比較に合格。AWS実環境は対象外。
- 実Chromium（390pxと1280px）でDay 01表示、9節・7比較表、既存図2枚のデコードと代替テキスト、参考リンク、Tab操作、はみ出し・JS例外なしを確認。公開反映はマージ後に別途確認。
