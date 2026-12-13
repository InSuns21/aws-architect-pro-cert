# SERVICE-S07 Site-to-Site VPN — サービス別解説執筆

- 独立タスク。専有: docs/service-details/S07.json、docs/diagrams/services/S07/、本計画。DAY-06 と関連するが完成待ちは不要。
- 初期要点: 暗号化ハイブリッド接続
- 暗記候補: 1接続2トンネル、BGP。
- 公式対象一覧: https://docs.aws.amazon.com/ja_jp/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html。個別サービスのUser/Developer Guide、FAQ、Well-Architected、料金・クォータを必要に応じて確認。

## 執筆内容
1. 役割・責任境界: Site-to-Site VPNを使う典型ケース2件以上と、適用しないケース。
2. 理解: 暗号化ハイブリッド接続。要件→候補→採否の因果を説明、条件変更時の代替も記述。
3. 暗記: 1接続2トンネル、BGP。。上記を分解し、最低6件の具体的な仕様・制約・設定・保証（対象機能や例外を限定）。関連カード FLASH-06 に連携候補を記録するがそのファイルは編集しない。
4. 比較: 競合・補完サービス2件以上、要件/制約/コスト/運用負荷の表。比較対象がない場合は構成方式を比較。
5. 設計例: 権限・通信・可用性・障害時の挙動・料金のうち関連するものを扱う業務ケース2件以上。図が有益なら公式AWSアイコンで構成図を作る。
6. 試験の落とし穴: 誤認と正しい判断を3件以上。C03追加/変更・旧仕様は確認できた場合のみ明記。
7. 公式ソースを具体URL・確認日付きで引用。REFERENCES.md の公開資料も参考として別記し、AWS仕様の根拠と区別。

## 完了条件
- [x] 理解・暗記・比較・ケース・落とし穴をすべて実データに記載（複合名の各サービスを個別に扱う）
- [x] 技術・出典・図・表示・CIを検証し完了記録、plan_doneへ移動

## 検証記録（2026-12-13 JST）

- SAP-C03 1.3/1.4。2トンネルと拠点側冗長、VGW/TGW/Cloud WAN/Concentrator、ECMP、Large、Private IP、内外IPv6、2027-03-01の暗号既定変更予定（新規の未指定のみ・既存は不変）と既存の耐量子鍵交換を公式21件で照合。7節6表2ケース。カード連携候補: 2トンネル、VGW/TGWとECMP、標準/Large、VPN Concentrator、外側と内側IP（既存カードは変更なし）。
- 図 dual-tunnels.svg: AWS Architecture Icons 2026-07-31。AWS Site-to-Site VPN SVG `91db01d9a5b9e40cd1c97c2222386e6cd0d7b36b57f7c83e5d65292bdc017885` とTransit Gateway SVG `91cff23be6eb90b4a27ad6d8bf72790e52853d039817cee22487ccfb3233cea5`（SHA-256）を未加工埋め込み。配布元・利用条件は docs/diagrams/README.md。
- `python3 scripts/validate.py`・`node --check docs/app.js`・`git diff --check` 成功。実Chromium 1280px/360pxで直接リンク、7節/6表/2手順、図の位置と描画、キーボード、カテゴリからの往復、関連TGWリンク、横はみ出し・JS例外なし。AWS実機は未実施、公開Pagesはデプロイ後に確認。
- claim #301。一般公開教材はREFERENCES.mdの学習設計を参照し、仕様根拠はAWS一次資料。本文・図は独自作成。
