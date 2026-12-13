# REV-EBS-MULTIAZ-FLASH-08 Day 08 EBS: 単一AZ・Multi-AttachとMulti-AZの区別

専有: `docs/flashcards/08.json` とこの改訂計画のみ。サービスS25、講義、想定問題、共通UIは別担当。現行の公開デッキは20枚。

## 経緯と範囲
- 08-F14は単一AZ型についての正しい設計判断を問うが、現行版の文面のままでは全EBSに該当するように読める。問いの条件を単一AZ型に絞り、学習目標とIDを維持する。ほかの19枚は変更しない。
- 新機能の学習目標には新規ID 08-F21を付ける。対応するgp3/io2のMulti-AZ型は同一リージョンの稼働AZ・待機AZへの同期複製で、待機EC2を事前接続しても切替前はデータを読み書きできない。明示的なフェイルオーバーで稼働側を切り替えること、同じAZ内のMulti-Attachと異なることを説明する。
- AWSの現行一次資料: [EBS 単一AZ型の接続条件](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-attaching-volume.html)、[EBS Multi-Attach](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes-multi.html)、[EBS Multi-AZ volumes](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-multi-az-volumes.html)、[発表](https://aws.amazon.com/about-aws/whats-new/2026/11/ebs-multi-az-volumes/)。

## 完了条件
- [ ] 既存20のIDが残り、08-F14の条件と出典を修正し新規08-F21を追加。対象外の19枚は完全一致。
- [ ] AWS一次資料・関連教材・スキーマを確認し、実ChromiumのPC/スマートフォン幅で21枚、既存評価が保持され新規カードが未評価であること、答え・出典・未評価のままの自由移動・復帰を確認する。
- [ ] 正式PRの両CIとレビューを確認し、通常マージしてmainへの反映・公開を確認する。
