# AWS Architecture Icons

公式配布元: https://aws.amazon.com/architecture/icons/ (2026-07-31 release)
公式参考図: https://docs.aws.amazon.com/reference-architecture-diagrams/

初期サンプルは AWS Labs の公式アイコン由来画像を無改変で埋め込み。出典: https://github.com/awslabs/aws-icons-for-plantuml/tree/v23.1/dist/ApplicationIntegration (SimpleNotificationService.png, SimpleQueueService.png)。Copyright Amazon.com, Inc. or its affiliates; https://github.com/awslabs/aws-icons-for-plantuml/blob/v23.1/LICENSE 。公式ZIPの取得に失敗したため代替使用。最新版のSVGを入手できた段階で差し替える。アイコンの色や形は変更しない。非AWS概念部品は中立の形状とする。

SVGをimgで表示するため外部画像参照を避け、公式画像のバイト列をdata URIとして埋め込む。公式パッケージ版・原典・対象サービス・通信方向を図ごとに監査する。
