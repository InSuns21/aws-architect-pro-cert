# SERVICE-S44 Cognito — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S44.json、docs/diagrams/services/S44/、本計画。DAY-10 と関連するが完成待ちは不要。
- 初期要点: アプリユーザー認証
- 暗記候補: User poolとIdentity pool。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: Cognitoを使う典型ケース2件以上と、適用しないケース。
2. 理解: アプリユーザー認証。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: User poolとIdentity pool。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-10 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-14 JST）
- S44 Cognitoの計画・索引・本文Amazon Cognito・公式SAP-C03対象をclaim前/PR前に照合。担当外全7節試読、AWS一次資料10件。アプリJWTとAWS一時認証情報、PKCE、取消と署名検証、OAuthトークン交換、一つの副レプリカ・切替経路を検証。
- FLASH-10連携候補：交換後の期限と更新トークン無し、MRR既定inactiveと有効化・ルーティング、副側での既存認証のみ・TOTP非対応。共有カードは未変更。
- REFERENCES.mdの公開案内を比較の観点だけに参照、AWS仕様根拠は一次資料、転載なし。
- AWS Architecture Icons 2026-07-31のCognito / API Gateway / S3 64px（SHA-256 cf9c55baa325d5d07aea0054115b1b24d68c1d7e046a4f8a360ccdefbba507e9 / a91afd652b8d3412179d0257a818165149224d521e4e1906ee8ea0cd28666a31 / b92c5101cc6565dd12df37655802279f8fba0c719279f62f93106d26750b36c6）。
- 全計画、スキーマ、構文・差分、Chrome 1280/360で7節7表・公式図・目次・Day10・横溢れ/JS例外なし。最終ValidateとStudy browser成功後に通常マージ。
