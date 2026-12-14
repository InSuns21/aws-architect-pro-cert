# DAY-20 の図

[AWS Architecture Icons](https://aws.amazon.com/architecture/icons/) 2026-07-31版（ZIP SHA-256 `d2d166c453526471749d520e0db022c459abef759d2946cf2dd1d1c992dc6526`）。素材を無改変で埋め込み。MGNの公式素材の旧称ファイルにも図の説明は現行のサービス名を使用。AWSによる認定を示さない。

|素材|ZIPパス|SHA-256|
|---|---|---|
|Amazon-EC2|`Architecture-Service-Icons_07312026/Arch_Compute/64/Arch_Amazon-EC2_64.svg`|`5a7a0cef7a9f44ccdd544564ce9076abec3024090be0d6454504c49d149ce9ec`|
|Amazon-RDS|`Architecture-Service-Icons_07312026/Arch_Databases/64/Arch_Amazon-RDS_64.svg`|`1b24caf4baf274a12164053f05bf0cba331f4d5e30fdd4164000702c1ec192a6`|
|AWS-Database-Migration-Service|`Architecture-Service-Icons_07312026/Arch_Databases/64/Arch_AWS-Database-Migration-Service_64.svg`|`4884a4efb9fe79b23ef96c3fc90c49e4cf5cff682c96447d4f4263926cd596fd`|
|AWS-Application-Migration-Service|`Architecture-Service-Icons_07312026/Arch_Migration-Modernization/64/Arch_AWS-Application-Migration-Service_64.svg`|`627d2c65066f39356fc5c3982223154b343a139ab080c8697dc12a791cb23da9`|

## 独立追補：注文を保ったまま書類生成を分離する

- `replatform-and-extract-outbox.svg`：上と下の責任を分け、確定済み注文と配信待ち記録を同じトランザクションに置く例。AWS配布SVGの原バイトを子画像で埋め込み（上と同じ2026-07-31版）。
- `Architecture-Service-Icons_07312026/Arch_Databases/48/Arch_Amazon-RDS_48.svg` SHA-256 `5ef651fae418df2ceade6bf9cbf779d8c8f2ec35c6ff47b23934b10722b6790e`
- `Architecture-Service-Icons_07312026/Arch_Application-Integration/48/Arch_Amazon-Simple-Queue-Service_48.svg` SHA-256 `5b3f5beb065cd76e4a6ac65a24437aee2bd51000f6b749bce69bbaba45d73b75`
- `Architecture-Service-Icons_07312026/Arch_Compute/48/Arch_AWS-Lambda_48.svg` SHA-256 `4a376abd2d67f8916791458810f3640b12fcfa71079154e0aed0974b92e58cdb`
