# DAY-07 構成図の出典

- AWS Architecture Icons 2026-07-31。公式配布・条件・配布ZIPのSHA-256は[親ディレクトリ](../README.md)。公式のSVGバイト列を無変更で使用。AWS公式構成・認定を示すものではありません。
- PrivateLink図の矢印は利用者からの新規通信。AWSサービスのアイコンはPrivateLinkとElastic Load Balancing（NLB利用例）。対称検査図の上下のTransit Gatewayは説明用に同一装置を二度描いている。実配備は必要なAZで経路を対称に設計。

| ZIP 内パス | SVG SHA-256 |
| --- | --- |
| `Architecture-Service-Icons_07312026/Arch_Networking-Content-Delivery/64/Arch_AWS-PrivateLink_64.svg` | `a9946f7cac68f7937f2509fdb3bebdd4bcfd70e845819a09f11fe67d7b01c0b5` |
| `Architecture-Service-Icons_07312026/Arch_Networking-Content-Delivery/64/Arch_Elastic-Load-Balancing_64.svg` | `eaaf3465e26d6e7cfae47d2da7bb8d727fe1bd3a118ed06614349e07039f8caa` |
| `Architecture-Service-Icons_07312026/Arch_Networking-Content-Delivery/64/Arch_AWS-Transit-Gateway_64.svg` | `91cff23be6eb90b4a27ad6d8bf72790e52853d039817cee22487ccfb3233cea5` |
| `Architecture-Service-Icons_07312026/Arch_Security-Identity/64/Arch_AWS-Network-Firewall_64.svg` | `916574de4a2a0c206db2f1613212470ffffe6dbc5d36455e513f9e11b0268f53` |

## 1:1 NAT補足図

同じ公式ZIP（2026-07-31）から次のSVGのバイト列を無改変で埋め込んだ。矢印・境界・表示名は教材独自。

|素材|ZIP内パス|SHA-256|
|---|---|---|
|Amazon-Virtual-Private-Cloud|`Architecture-Service-Icons_07312026/Arch_Networking-Content-Delivery/64/Arch_Amazon-Virtual-Private-Cloud_64.svg`|`4a2c292527ce28a95d9038ab7e6be818751ffef0a91aabb5de2e61045150a98d`|
|AWS-Transit-Gateway|`Architecture-Service-Icons_07312026/Arch_Networking-Content-Delivery/64/Arch_AWS-Transit-Gateway_64.svg`|`91cff23be6eb90b4a27ad6d8bf72790e52853d039817cee22487ccfb3233cea5`|
