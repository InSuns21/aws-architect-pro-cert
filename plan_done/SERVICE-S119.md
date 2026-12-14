# SERVICE-S119 Amazon EC2 Auto Scaling — サービス別解説

専有: docs/service-details/S119.json、docs/diagrams/services/S119/、本計画。依存なし。DAY-31 と関連。

## 執筆
1. 基本から復習: 何を提供するか、責任分界、構成要素、前提、代表ユースケース。忘れていても読めること。
2. 理解: EC2群の容量・障害交換。採否・条件変更・運用負荷を含め最低2件。
3. 暗記: ASG・ヘルスチェック・スケーリングポリシー。仕様・例外・制限を最低6件。提供状況・旧称を確認し、古い仕様を現行と混同しない。
4. 競合・補完・構成方式との比較2件以上、設計例2件以上、試験の落とし穴3件以上。
5. 必要ならAWS公式アイコン図。公式ドキュメント・FAQ・料金・クォータの該当URLと確認日。市井教材は説明観点のみ参考。

- [x] 本文執筆 [x] 技術・出典・表示監査 [x] CI [x] 完了記録・plan_doneへ移動

## 検証記録（2026-12-14 JST）
- SERVICE-S119の計画・索引・本文と公式SAP-C03対象Amazon EC2をclaim前とPR前に照合。S14は需要の増減方式を扱い、S119はDay31の可用性・異常交換を扱う。6節6表2例とAWS一次資料14件。担当外試読でALB/ASG、EC2 Application status checks、猶予・ウォームアップ、保守ポリシー、ゾーンシフトを確認。
- AWS Architecture Icons 2026-07-31のELB、EC2 Auto Scaling、EC2 64pxを未改変埋込（SHA-256 eaaf3465e26d6e7cfae47d2da7bb8d727fe1bd3a118ed06614349e07039f8caa / 5b29692d2607450f8b52bfd0d6d1912e30199d6b7a668487e5fe42355db4e43d / 5a7a0cef7a9f44ccdd544564ce9076abec3024090be0d6454504c49d149ce9ec）。
- スキーマ・構文・差分、Chrome 1280/360で見出し、公式図、表、目次、Day31/S14導線、横溢れ・JS例外なし。最終ValidateとStudy browser成功をマージ条件とする。
