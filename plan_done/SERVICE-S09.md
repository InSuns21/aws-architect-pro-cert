# SERVICE-S09 CloudFront — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S09.json、docs/diagrams/services/S09/、本計画。DAY-04 と関連するが完成待ちは不要。
- 初期要点: キャッシュとオリジン保護
- 暗記候補: OAC、キャッシュキー、ビヘイビア。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: CloudFrontを使う典型ケース2件以上と、適用しないケース。
2. 理解: キャッシュとオリジン保護。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: OAC、キャッシュキー、ビヘイビア。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-04 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 実装・検証記録
- 担当: Dot / SERVICE-S09。着手 2026-12-13 14:39 JST。claim [#118](https://github.com/InSuns21/aws-architect-pro-cert/pull/118) は Validate 49072651217 成功後にマージ。
- 7節・7表・2設計例・暗記8件・落とし穴5件・確認日付きAWS一次資料30件。キャッシュキーと転送設定、個別応答の非共有、OACと閲覧者認可、VPCによる閉域接続とmTLSによる相互認証を区別。
- 2026年のVPCオリジンWebSocket・デュアルスタックの追加、オリジンmTLSのWebSocket/gRPC対応を公式文書で照合。VPCオリジンでは依然gRPC非対応。CloudFront Functionsの配信元選択とLambda@Edgeの機能差も反映。
- 第5節のS3 OAC図は AWS Architecture Icons 2026-07-31 版（CloudFront、S3）。公式ZIP原本と埋め込みSVGをバイト比較。S3のリージョンとCloudFrontのエッジ、署名要求と直接要求の拒否を分離。
- FLASH-04連携候補: 最小TTLとno-storeの優先、OACと署名付きURL、Webサイト用エンドポイントの制約、GET/HEAD/OPTIONSのみの障害切替。カードは変更していない。公開学習ガイド [Brains4Cloud](https://brains4cloud.com/en/guides/sap-c03) は要件別比較の構成のみ参考、仕様はAWS一次資料。
- `python3 scripts/validate.py`（277計画、サービス6）、`node --check docs/app.js`、`git diff --check`。実Chromium 1280/360pxで7節・7表、図の第5節配置・デコード・alt、目次キーボード、API Gatewayリンクと戻る操作、カテゴリと直リンク、横はみ出し・例外なしを確認。実AWS構成と公開Pagesデプロイは未確認。
