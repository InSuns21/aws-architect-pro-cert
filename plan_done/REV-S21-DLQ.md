# REV-S21-DLQ — SNS購読DLQの種類と復旧境界

対象: SERVICE-S21（Amazon SNS、既刊）。横断監査で、購読と隔離先のアカウント・リージョン条件は明記されていたが、FIFO／Standardごとに使えるキュー種別と、配信先のエラーで再試行されない場合が説明されていないことを確認。サービス一覧、ID、過去の完了計画を維持。

- [x] 表で標準トピックの購読→標準の隔離先、FIFOトピックの購読→FIFOの隔離先を説明する。アカウント・リージョン条件と暗号化時のKMS権限も示す。
- [x] 配信失敗と消費失敗を分け、HTTPSの一時失敗と、購読先権限などの直さない限り再試行されないエラーを対比。購読DLQへ移った後の再処理・重複対策を説明する。
- [x] 一次資料の [SNS DLQ](https://docs.aws.amazon.com/sns/latest/dg/sns-dead-letter-queues.html) と [配信再試行](https://docs.aws.amazon.com/sns/latest/dg/sns-message-delivery-retries.html) を照合。旧互換配列と公開本文を一致させ、PC・スマホ表示、CI、通常マージ。

## 検証（2026-12-13）
Claim #153。SNS公式の購読DLQとHTTP/S再試行資料を照合。標準/FIFOの行、KMSの鍵、再試行可否と隔離後復旧を公開本文と互換配列に追補。Chromium 360px・1280pxで表、目次フォーカスの移動、横あふれなしを確認。以前からの構成図、本文見出し、サービスIDは維持した。実AWS資源の作成は行っていない。
