# REV-EBS-MULTIAZ-FLASH-08 Day 08 EBS: 単一AZ・Multi-AttachとMulti-AZの区別

専有: `docs/flashcards/08.json` とこの改訂計画のみ。サービスS25、講義、想定問題、共通UIは別担当。現行の公開デッキは20枚。

## 経緯と範囲
- 08-F14は単一AZ型についての正しい設計判断を問うが、現行版の文面のままでは全EBSに該当するように読める。問いの条件を単一AZ型に絞り、学習目標とIDを維持する。ほかの19枚は変更しない。
- 新機能の学習目標には新規ID 08-F21を付ける。対応するgp3/io2のMulti-AZ型は同一リージョンの稼働AZ・待機AZへの同期複製で、待機EC2を事前接続しても切替前はデータを読み書きできない。明示的なフェイルオーバーで稼働側を切り替えること、同じAZ内のMulti-Attachと異なることを説明する。
- AWSの現行一次資料: [EBS 単一AZ型の接続条件](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-attaching-volume.html)、[EBS Multi-Attach](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes-multi.html)、[EBS Multi-AZ volumes](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-multi-az-volumes.html)、[発表](https://aws.amazon.com/about-aws/whats-new/2026/11/ebs-multi-az-volumes/)。

## 完了条件
- [x] 既存20のIDが残り、08-F14の条件と出典を修正し新規08-F21を追加。対象外の19枚は完全一致。
- [x] AWS一次資料・関連教材・スキーマを確認し、実ChromiumのPC/スマートフォン幅で21枚、既存評価が保持され新規カードが未評価であること、答え・出典・未評価のままの自由移動・復帰を確認する。
- 正式PRの両CIとレビューをマージ前に確認し、mainと公開への反映を追跡する。

## 実装と確認（2026-12-13 JST）

- 計画登録 [#374](https://github.com/InSuns21/aws-architect-pro-cert/pull/374)。着手16:34:13、claim [#376](https://github.com/InSuns21/aws-architect-pro-cert/pull/376)。
- 08-F14は単一AZ型の接続範囲の暗記を維持し、条件だけを明示。Multi-Attachは同じAZ内の機能。新08-F21で、同一リージョンの2AZへの同期複製・事前接続した待機側が切替前にデータを読み書きできないこと・自動ではなく明示的に待機を稼働へ昇格することを区別。既存20 IDは順序も維持し、対象外19枚の内容は完全一致。
- `python3 scripts/validate.py`（290計画のスナップショット＋後続カード、508枚）と `node --check docs/app.js` を確認。
- Chromium 360/1280pxで21枚、14/21番の答えと出典、前後・任意移動、学習位置の再読み込み復帰、評価と復習期限19枚、横はみ出しなしを確認。08-F21は未評価の新規カード、既存IDの順序とキーを維持した。
- 旧履歴を注入した追加の実Chromium 360/1280px試験で、08-F14の評価「覚えた」・レベル3・復習期限は変化せず、新08-F21は未評価で期限対象。旧08-F14を次回期日まで除いた復習一覧は20枚。
