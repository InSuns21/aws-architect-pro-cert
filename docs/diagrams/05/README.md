# DAY-05 構成図の出典

- AWS Architecture Icons の2026-07-31版。公式配布元・利用条件・ZIPのSHA-256は [親ディレクトリ](../README.md) を参照。AWSサービスアイコンは公式SVGのバイト列を無変更で埋め込み。AWS公式の構成・認定を示すものではありません。
- `rag-boundaries.svg` の矢印はデータの流れであり、API呼出しの向きとは異なります。S3→索引は取り込み時、索引→アプリは質問時。復号の鍵とポリシーは第6節に記載。 `agentcore-tools.svg` の矢印は呼び出し順で、Lambdaの業務データ権限は別に評価します。

| 公式 ZIP 内パス | SVG の SHA-256 |
| --- | --- |
| `Architecture-Service-Icons_07312026/Arch_Storage/64/Arch_Amazon-Simple-Storage-Service_64.svg` | `b92c5101cc6565dd12df37655802279f8fba0c719279f62f93106d26750b36c6` |
| `Architecture-Service-Icons_07312026/Arch_Artificial-Intelligence/64/Arch_Amazon-Bedrock_64.svg` | `80fa4190bb55bde5c3004ed8d2f16bf25db28d230cf46760813f2171636ea105` |
| `Architecture-Service-Icons_07312026/Arch_Artificial-Intelligence/64/Arch_Amazon-Bedrock-AgentCore_64.svg` | `09596bda3e7cd42288deec94d3b4647bcc951c3b8855236e8a88d31e1766636f` |
| `Architecture-Service-Icons_07312026/Arch_Compute/64/Arch_AWS-Lambda_64.svg` | `5818c80cd8e7d08891a2492c7694f472ca914fb3a99d9ef8e597db0b37ad7f13` |
