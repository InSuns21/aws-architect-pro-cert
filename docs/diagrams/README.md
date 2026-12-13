# AWS Architecture Icons

- 公式配布元: [AWS Architecture Icons](https://aws.amazon.com/architecture/icons/)
- 使用版: 2026-07-31 リリース（2026-12-13 確認）。[公式配布ZIP](https://d1.awsstatic.com/onedam/marketing-channels/website/public/shared/architecture-icon-release/Icon-package_07312026.5846e92413caa21490223536cc97f1269e44fa92.zip)
- ZIP SHA-256: `d2d166c453526471749d520e0db022c459abef759d2946cf2dd1d1c992dc6526`
- 公式参考図: [AWS Reference Architecture Diagrams](https://docs.aws.amazon.com/reference-architecture-diagrams/)

## 利用条件

AWS 公式配布ページは、AWS のお客様・パートナーによる構成図の作成、および技術資料などでの利用を案内しています。[AWS 商標ガイドライン](https://aws.amazon.com/trademark-guidelines/)も参照してください。ZIP 内に独立したライセンス文書は確認できませんでした。本リポジトリがアイコンに独自の再配布ライセンスを付与することはありません。AWS の公式教材・認定を示すものではありません。

構成図に実際に使用するアイコンだけ、公式 SVG のバイト列を変更せず data URI に埋め込みます。配布 ZIP は同梱しません。AWS サービスでないアプリ・ワーカーには中立の形状を使用します。

## 図ごとの出典

`02/fanout.svg` は Amazon SNS・Amazon SQS の公式アイコンを使用します。請求・配送それぞれの DLQ も Amazon SQS のキューです。矢印はイベントの進行方向であり、ワーカーが SQS をポーリングする API 呼び出し方向ではありません。「上限到達」は、SQS の再処理ポリシーで指定した受信回数の上限への到達を示します。SNS の配信不能を扱う購読 DLQ とは別です。[Amazon SQS の DLQ](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html)

| ZIP 内パス | SVG の SHA-256 |
| --- | --- |
| `Architecture-Service-Icons_07312026/Arch_Application-Integration/64/Arch_Amazon-Simple-Notification-Service_64.svg` | `f0781cd57174dd2ddfe2d2033566c73f5c0bf8192610eec5194e7a7756187dfe` |
| `Architecture-Service-Icons_07312026/Arch_Application-Integration/64/Arch_Amazon-Simple-Queue-Service_64.svg` | `bbab2545dccba2e11aff74e42c7f8078a9051b14b16114e539da1c4b09bdbdcd` |
