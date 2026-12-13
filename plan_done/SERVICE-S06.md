# SERVICE-S06 Direct Connect — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S06.json、docs/diagrams/services/S06/、本計画。DAY-06 と関連するが完成待ちは不要。
- 初期要点: 専用線・冗長化・VPN併用
- 暗記候補: Private/public/transit VIF。専用線自体は暗号化を保証しない。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: Direct Connectを使う典型ケース2件以上と、適用しないケース。
2. 理解: 専用線・冗長化・VPN併用。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: Private/public/transit VIF。専用線自体は暗号化を保証しない。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-06 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-13 JST）

- SAP-C03 1.3/1.4。VIF三種・DXGW、Private IP VPN・MACsec、マルチサイトSLA・LAG・SiteLink・BGP、2026年追加のBGP経路の可視化と定額課金をAWS公式19件で全文照合。7節6表2ケース。関連カード候補: VIFごとの接続先、LAGと拠点冗長化、MACsec/IPsec、独立VPN（カードは変更しない）。
- 図 dx-transit.svg: AWS Architecture Icons 2026-07-31。未加工のDirect Connect SVG `70487445bcbeef8941e9b815f4523f08de5018d435f44777a62694a0fc855954`、Transit Gateway SVG `91cff23be6eb90b4a27ad6d8bf72790e52853d039817cee22487ccfb3233cea5`（SHA-256）。配布元・利用条件は docs/diagrams/README.md。
- `python3 scripts/validate.py`・`node --check docs/app.js`・`git diff --check` 成功。実Chromium 1280px/360pxで直接リンク、7節/6表/2手順、図の位置・描画、キー操作、カテゴリと関連TGWの往復、横はみ出し/JS例外なし。AWS実機は未実施、公開Pagesはマージ後に確認。
- claim #290。一般公開教材はREFERENCES.mdの学習設計を参照、仕様根拠はAWS一次資料。本文と図は独自作成。
