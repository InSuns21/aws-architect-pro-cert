# REV-S21-DLQ — SNS購読DLQの種類と復旧境界

対象: SERVICE-S21（Amazon SNS、既刊）。横断監査で、購読と隔離先のアカウント・リージョン条件は明記されていたが、FIFO／Standardごとに使えるキュー種別と、配信先のエラーで再試行されない場合が説明されていないことを確認。サービス一覧、ID、過去の完了計画を維持。

- [ ] 表で標準トピックの購読→標準の隔離先、FIFOトピックの購読→FIFOの隔離先を説明する。アカウント・リージョン条件と暗号化時のKMS権限も示す。
- [ ] 配信失敗と消費失敗を分け、HTTPSの一時失敗と、購読先権限などの直さない限り再試行されないエラーを対比。購読DLQへ移った後の再処理・重複対策を説明する。
- [ ] 一次資料の [SNS DLQ](https://docs.aws.amazon.com/sns/latest/dg/sns-dead-letter-queues.html) と [配信再試行](https://docs.aws.amazon.com/sns/latest/dg/sns-message-delivery-retries.html) を照合。旧互換配列と公開本文を一致させ、PC・スマホ表示、CI、通常マージ。
