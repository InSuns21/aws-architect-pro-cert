# REV-S15-LAMBDA-FORM-FACTORS — AWS Lambdaの3つの実行方式と耐久処理を単独解説にする

- 対象: 完了したSERVICE-S15はそのまま保持。専有は `docs/service-details/S15.json`、必要時の `docs/diagrams/services/S15/`、本計画。Day 04・日英問題・カードや既存ID・表示ルートはこの計画で変更しない。
- 不足: 現行S15はEvent Functionsの設計例・仕様・障害対処が中心で、Web FunctionsとMicroVMsは名称・一行の役割説明に留まる。Step Functionsとの比較にLambda Durable Functionsの名前はあるが、当ページだけで判断できる再開・外部処理の例がない。
- 追加する判断: 既存画像処理（イベントごとの短い実行）、HTTPサーバーをそのまま載せるAPI、実行を隔離してセッションを継続する処理を同じ粒度で比較する。起点、状態管理の持ち主、通信・永続化、障害時の扱いと費用の単位を公式範囲で分ける。Managed InstancesはEvent Functionsの容量方式なので別の列として混同しない。上限を書く場合は利用時点・呼出方式・対象条件を日付付き公式資料で確認。
- 耐久処理: チェックポイント（記録した進捗）と外部に反映された結果、長時間待機のコスト、コードによる段階管理とStep Functionsの比較。外部書込みが成立した直後に停止する例で、再開と二重処理防止が別と説明する。
- 一次資料: [Lambda概要](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html)、[実行時間](https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html)、[耐久実行](https://docs.aws.amazon.com/lambda/latest/dg/durable-basic-concepts.html)、[AWS公式のEvent Functions上限変更](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-30-minute-ondemand-event-functions/)、[Lambda公式FAQ](https://aws.amazon.com/lambda/faqs/)を起点に、各方式の現行ドキュメントを確認。三方式すべてが試験で直接問われるとは断定せず、公式ガイド本文と補足を分ける。
- 完了条件: 構造化sectionsと従来互換データの整合、別読者による単独試読、公式資料照合、PC/スマホ実表示・既存導線・CI成功・通常マージ・Pages公開確認を記録。必要な図は公式AWSアイコンを使い該当箇所の近くに配置。未設定の実AWS実行は試験済みと記載しない。

## 検証記録（2026-12-13 JST）
- 担当外の読み手が候補 7248c82 の追加2節を単独試読し、画像イベント／既存HTTPサーバー／隔離セッションの入口・状態・料金、Durableの待機・再開・台帳二重防止とESMの制約を再説明。指摘に基づき、DurableとStep Functionsが公式スキル1.1.4で例示されることを明示し、Web Functions／MicroVMsは現行製品の補足に区別。
- AWS Lambda Developer Guide（Web Functions、MicroVMs、Durable）、公式料金と試験ガイドを照合。Amazon MQ／DocumentDBはManaged Instancesの90分拡張対象外。個別ガイドの14分と関連総覧の15分に差があるため一律の具体値を暗記させない。現行Day04全6節、日英6問と20カードは変更せず整合を確認。
- 新規耐久図のLambda・DynamoDB両SVGは公式2026-07-31 ZIPとバイト一致。既存節番号、注文処理図、日別・カード導線を維持。修正後の構造、Node、Chromium 360/1280pxで全9節・図2枚・目次Enter・横幅・関連導線を再検証。実AWS資源での実行・課金は未検証。
