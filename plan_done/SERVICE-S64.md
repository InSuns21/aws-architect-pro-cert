# SERVICE-S64 Storage Gateway — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S64.json、docs/diagrams/services/S64/、本計画。DAY-06 と関連するが完成待ちは不要。
- 初期要点: オンプレとクラウドストレージ連携
- 暗記候補: File/Volume/Tape Gateway。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: Storage Gatewayを使う典型ケース2件以上と、適用しないケース。
2. 理解: オンプレとクラウドストレージ連携。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: File/Volume/Tape Gateway。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-06 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-13 JST）
- AWS公式15資料、DAY-06 §4・日英06-04・FLASH-06-F12を照合。初回と差分の一方向移行はDataSync、既存SMBの継続入口はS3 File Gatewayのまま。FILE／Volume cached・stored／Tapeを入口・主データ・非同期・復元別に比較。
- 担当外の読み手が本文候補 37ab6a9 の全5節を単独試読し、一覧更新と本体のS3保存、主データの位置と復元、Tapeの取出しと業務復旧、DataSync・Transfer Family・FSxとの採否を説明。指摘に基づきNFS／SMB／iSCSIの正式名を最初に追加。暗記8、比較4方式、ケース3、注意5、公式図2枚。
- 構造、Node、実Chromium 360/1280px、両図、目次Enter、横幅、Day06とカード導線、公式アイコン埋込のZIPバイト同一を確認。実AWSのバックアップ・回線障害・課金は未試行。
- FLASH-06連携候補: RefreshCacheとアップロード完了、cached／storedの主データ、テープの取出し時間。カードは既刊を維持。REFERENCES.mdの一般公開学習資料は学習構成の参考にし、仕様はAWS一次資料を使用。
