# Day 09 図の出典

[AWS Architecture Icons](https://aws.amazon.com/architecture/icons/) の 2026-07-31 パッケージ。ZIP SHA-256: `d2d166c453526471749d520e0db022c459abef759d2946cf2dd1d1c992dc6526`。
公式SVGのバイト列をそのまま data URI に埋め込んだ。境界線、矢印、説明文は教材独自。AWSの推奨構成の認定を意味しない。

| 素材 | ZIP内のパス | SHA-256 |
|---|---|---|
| AWS-Resource-Access-Manager | `Architecture-Service-Icons_07312026/Arch_Security-Identity/64/Arch_AWS-Resource-Access-Manager_64.svg` | `0f36d73566adb5917f385e5e8818d196f182ebb868884a6e676b2fbc902bab62` |
| Amazon-Simple-Storage-Service | `Architecture-Service-Icons_07312026/Arch_Storage/64/Arch_Amazon-Simple-Storage-Service_64.svg` | `b92c5101cc6565dd12df37655802279f8fba0c719279f62f93106d26750b36c6` |
| AWS-Glue | `Architecture-Service-Icons_07312026/Arch_Analytics/64/Arch_AWS-Glue_64.svg` | `ca70fd98e901b5f1862d1e3183f45fff8ea37003e7ec39358c2d65544a729fbc` |
| Amazon-Athena | `Architecture-Service-Icons_07312026/Arch_Analytics/64/Arch_Amazon-Athena_64.svg` | `03844d38ca3ed4fdcd102d9e654c35aa091c1f11b4c04fa4eb76dab864d6deba` |
| AWS-Lake-Formation | `Architecture-Service-Icons_07312026/Arch_Analytics/64/Arch_AWS-Lake-Formation_64.svg` | `c91be3ace19037185acbcd7780e65c6e6fe85fba507d2fdf8a2585047ee36363` |
| Amazon-EMR | `Architecture-Service-Icons_07312026/Arch_Analytics/64/Arch_Amazon-EMR_64.svg` | `8549b81ce32a02f4ff775938e2cbd9bf37be7dc7d03117e376123a3d246f1fb5` |
| Amazon-Kinesis-Data-Streams | `Architecture-Service-Icons_07312026/Arch_Analytics/64/Arch_Amazon-Kinesis-Data-Streams_64.svg` | `a9f6a5b8a3b26404f8057699926b82bd559674d37fcfee02b92f30a5466fb0bf` |
| Amazon-Managed-Streaming-for-Apache-Kafka | `Architecture-Service-Icons_07312026/Arch_Analytics/64/Arch_Amazon-Managed-Streaming-for-Apache-Kafka_64.svg` | `530f5b811c77340d68c5d9047ab130f6b7a0311ea5d9b834a9fc9b65044e0d78` |

`stream-ingest-process.svg` はKafkaを維持する場合とKinesis Data Streamsを採る場合の択一を示す。EMR Serverlessは必要に応じて別途使う計算。集計結果とSparkが再開に使う記録をS3の別パスに保存する例。
