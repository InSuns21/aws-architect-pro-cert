# REV-EBS-MULTIAZ-DAY-08 Day 08 EBS：単一AZ・Multi-AZ・Multi-Attachの区別

専有: `docs/content/08.json` の第5節、同講義の追加図1件（`docs/diagrams/08/ebs-active-standby.svg`）と本計画。QUIZ、FLASH、個別サービスS25、共通画面と既存図には触れない。依存: DAY-08、SERVICE-S25（既に完了）。

## 経緯と範囲

- 第5節の「元のEBSをAZを越えて直接接続しない」は単一AZ型の構成を指すと明示する。既存の節名・節順・既存図・ID・サービス参照を維持。
- 2026年11月提供開始のMulti-AZ型について、対応するgp3/io2とEC2、同一リージョンの稼働AZ／待機AZの同期複製、待機側の事前アタッチ可・昇格前I/O不可、明示的なフェイルオーバーとアプリ再開を従来方式と比較する。
- Multi-Attachは対応するio1/io2/io2aを同一AZの複数EC2へ接続する機能で、Multi-AZと併用不可。共有書込みを行う場合は対応ファイルシステム・制御が必要。EFS/FSxのファイル共有と混同しない。
- AWS一次資料: [ボリュームの接続](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-attaching-volume.html)、[Multi-AZ](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-multi-az-volumes.html)、[Multi-Attach](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes-multi.html)。

## 完了条件

- [ ] 第5節の表と対比・具体例・注意点を更新し、他5節と既存図が元のまま。S25との用語・現行制約の一致、前提条件、公式出典と確認日を記録。
- [ ] 公式アイコンの改変なし、同期経路・稼働／待機・明示切替を示す図1件を追加。既存の設問・カード・節移動・サービス参照を変更しない。
- [ ] PC・スマートフォンの実Chromiumで第5節、図・目次・サービス遷移を確認し、正式PRの両CI・レビュー後に通常マージ。main・公開状態を確認。
