# SERVICE-S02 Transit Gateway — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S02.json、docs/diagrams/services/S02/、本計画。DAY-07 と関連するが完成待ちは不要。
- 初期要点: 多数VPC・オンプレのハブ、分離ルートテーブル
- 暗記候補: アタッチメントの関連付けとルート伝播は別。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: Transit Gatewayを使う典型ケース2件以上と、適用しないケース。
2. 理解: 多数VPC・オンプレのハブ、分離ルートテーブル。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: アタッチメントの関連付けとルート伝播は別。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-07 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-13 JST）

- SAP-C03 1.3/1.4。関連付け・伝播・経路優先/AZ、TGW間静的ピアリング、2026年追加の1:1 NAT/PBR/GWLBネイティブ検査/Multipathを一次資料19件で全文確認。7節6表2ケース。カード候補: 関連付けと伝播、TGW同士のピアリング、重複時1:1 NAT、両側有効化。
- 図 tgw-inspection.svg: AWS Architecture Icons 2026-07-31。Transit Gateway SVG `91cff23be6eb90b4a27ad6d8bf72790e52853d039817cee22487ccfb3233cea5` とNetwork Firewall SVG `916574de4a2a0c206db2f1613212470ffffe6dbc5d36455e513f9e11b0268f53`（SHA-256）を未加工で埋め込み。配布元・利用条件は docs/diagrams/README.md。
- `python3 scripts/validate.py`・`node --check docs/app.js`・`git diff --check`成功。実Chromium 1280px/360pxで直接リンク、7節/6表/2手順、図の配置と描画、キー操作、カテゴリと関連PrivateLinkの往復、横はみ出し・JS例外がないことを確認。AWS実機は未実施。公開Pagesはマージ後のデプロイで確認する。
- claim #278。一般公開教材はREFERENCES.mdの学習設計を参照し、仕様はAWS一次資料のみ。本文・図は独自作成。
