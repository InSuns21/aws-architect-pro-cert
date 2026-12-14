# SERVICE-S32 Kinesis Data Streams — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S32.json、docs/diagrams/services/S32/、本計画。DAY-09 と関連するが完成待ちは不要。
- 初期要点: 連続処理・順序・再読込
- 暗記候補: シャード、パーティションキー。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: Kinesis Data Streamsを使う典型ケース2件以上と、適用しないケース。
2. 理解: 連続処理・順序・再読込。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: シャード、パーティションキー。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-09 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-14 JST）
- SERVICE-S32の計画・索引・本文と公式SAP-C03対象をclaim前とPR前に同定。7節・7表、通常読取りと2026年11月Queues、既定キーと2026年9月AUTO、再読取・保持期限の分離を担当外試読とAWS一次情報で確認。
- FLASH-09連携候補：USER_PARTITION_KEY/AUTOと厳密な順序、10 MiB上限と定常枠/Lambda、Queues ACK/順序/元ストリーム保持、顧客管理KMSの送受信。FLASH-09には変更なし。
- REFERENCES.mdの一般公開学習ガイドは設問・表の観点のみ参照（Brains4Cloud SAP-C03案内）。AWS仕様は公式を基準。転載なし。
- 公式AWS Architecture Icons 2026-07-31のKinesis Data Streams 64pxを未改変埋込（SHA-256 a9f6a5b8a3b26404f8057699926b82bd559674d37fcfee02b92f30a5466fb0bf）。
- 全計画・スキーマ・構文・差分、Chrome 1280/360で7節7表、図、目次、Day09、横溢れ・JS例外なし。最終Validate・Study browser成功をマージ条件とする。
