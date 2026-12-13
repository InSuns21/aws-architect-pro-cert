# SERVICE-S66 Resilience Hub / FIS — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S66.json、docs/diagrams/services/S66/、本計画。DAY-22 と関連するが完成待ちは不要。
- 初期要点: 回復力評価と障害実験
- 暗記候補: RTO/RPO目標と実験テンプレート。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: Resilience Hub / FISを使う典型ケース2件以上と、適用しないケース。
2. 理解: 回復力評価と障害実験。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: RTO/RPO目標と実験テンプレート。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-22 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [ ] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [ ] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 完了時の検証（2026-12-13 JST）

- 17:50:21着手、claim #593（Validate成功、17:50:50にmainへ）。6節・5比較表、理解2／暗記7／比較2／設計例2／落とし穴5の互換配列と、21一次出典を用意。設計の目標・評価・実測に加え、v1のアプリ評価と次世代のサービス・依存関係・複合方針、FISの対象・実験ロール・CloudWatch停止・安全レバー・後処理を区別。
- 一次資料はSAP-C03 4.2.3 / 4.2.5 / 4.3.2 / 4.3.5、Resilience Hubの両世代、FIS、料金、AWS Backup、ARC。公開学習資料Brains4Cloud（REFERENCES.md）から要件別比較の観点だけを参考、AWS仕様の根拠・転載には不使用。FLASH-22連携候補は「RTO/RPO、構成の推定と実測、CloudWatch中止と後処理、Account/Region安全レバー」の比較。カードは未変更。
- 担当外の試読により、回復目標・構成評価・実測、評価とARC切替・AWS Backup復元の選び方、FISの対象・中止・復旧をケースから説明できることを確認。ケースで残存台数・DBの実疎通・負荷は実験の計測であると明記。
- AWS Architecture Icons 2026-07-31公式ZIPのSHA-256 d2d166c453526471749d520e0db022c459abef759d2946cf2dd1d1c992dc6526に一致。SVGをXMLとして検査し、埋め込みアイコン3点のバイト列・各SHA-256も確認。使用内容: Architecture-Service-Icons_07312026/Arch_Management-Tools/64/Arch_AWS-Resilience-Hub_64.svg: bdea01c535090c597b9dc89d7f75546d134b8318afc9cf1f67169e9644ecab39 | Architecture-Service-Icons_07312026/Arch_Developer-Tools/64/Arch_AWS-Fault-Injection-Service_64.svg: 851e1fb1fcc8f4e42091995e47b323c694aa01e021500340955f879ab28382bf | Architecture-Service-Icons_07312026/Arch_Management-Tools/64/Arch_Amazon-CloudWatch_64.svg: a84b5b88172ab39170eaa6154345332d755758a37cda6a5580981cf679e01c0b。
- 実Chromium 360px/1280pxで独立レビューと最終本文候補c235614の再試験。6節5表・節4図の表示/デコード/alt・キーボード目次とフォーカス・Day 22導線・横あふれなし・ページ例外なし。CI、通常マージとPagesへ。
