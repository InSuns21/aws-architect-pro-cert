# REV-S31-CACHE-READER-THREAD — キャッシュに古い値が戻る理由から設計を選ぶ

依存：SERVICE-S31。商品表示と更新の競合を一つの流れで説明。TTLと鮮度、エンジン互換性と配置、レプリカとリージョン、耐久性を階層化し、既存図とDay34演習を維持。

改稿前：4/3/3/3/4/3/3/4/4/4。[AWS公式](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html)。独立10軸・実PC/スマホ・CI・通常マージ・公開・厳格カバレッジを確認。
