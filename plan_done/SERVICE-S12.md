# SERVICE-S12 API Gateway — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S12.json、docs/diagrams/services/S12/、本計画。DAY-04 と関連するが完成待ちは不要。
- 初期要点: REST/HTTP/WebSocket選択
- 暗記候補: REST APIのキャッシュ・プライベートAPI。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: API Gatewayを使う典型ケース2件以上と、適用しないケース。
2. 理解: REST/HTTP/WebSocket選択。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: REST APIのキャッシュ・プライベートAPI。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-04 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 実装・検証記録
- 担当: Dot / SERVICE-S12。着手 2026-12-13 14:34 JST。claim [#104](https://github.com/InSuns21/aws-architect-pro-cert/pull/104) は Validate 49072255174 成功後にマージ。
- 7節・6表、社内在庫APIとWebSocket注文通知の2ケース、暗記7件・落とし穴5件、公式一次資料31件。入口の公開範囲、認証、統合先への閉域経路、WebSocket再接続を分けて説明。
- 2026-11-17にREST APIもネイティブJWTオーソライザー対応。RESTのVPC Link V2でALB/NLBへの非公開統合ができること、HTTP APIのAWS Cloud Map対応、REST Streamingと通常待ち時間の差、呼び出す側とバックエンド側の相互TLSの差を公式資料で照合。Day 04側には触れていない。
- 第5節の入口・処理先図は AWS Architecture Icons 2026-07-31 版（API Gateway、VPC Endpoint、Application Load Balancer）。ZIP原本と埋め込みSVGのバイト照合。利用側VPCと処理側VPC、サービス境界を区別。
- FLASH-04連携候補: REST/HTTPのJWT、Private RESTとVPC Link、キャッシュTTL、利用プラン非保証、WebSocket再接続。既存カード未編集。
- 公開学習ガイド [Brains4Cloud](https://brains4cloud.com/en/guides/sap-c03) は要件別比較の構成のみ参考。仕様はAWS一次資料を採用し、転載・試験ダンプなし。
- `python3 scripts/validate.py`（277計画、サービス5）、`node --check docs/app.js`、`git diff --check`。実Chromium 1280/360pxで7節・6表、図の読み込み/配置・alt、目次キー操作、Lambdaへのリンクと戻る操作、カテゴリと直リンク、横はみ出し・例外なしを確認。AWS実アカウントでの構成および公開Pagesの再デプロイ検証は未実施。
