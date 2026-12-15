# REV-S04-CONCEPT-SEQUENCE — Cloud WANでセグメント間の連絡を必要な範囲に限定する

依存：SERVICE-S04。基準：AUDIT-READING-THREAD。

本番／開発を分離したまま開発から共通基盤へ向かう通信だけを検査する問いから始めます。範囲→セグメント表と往復経路→検査挿入→成功・拒否・障害試験。双方向send-viaと検査VPC内の復路、isolate-attachmentsのTGWルートテーブル由来経路の例外を、AWS一次資料と突き合わせます。Multipathは経路障害、NATは重複アドレスの補足とします。

- AWS一次資料・既存図・アンカー・設問との整合を確認します。対象外教材と履歴は変更しません。
- PC・スマートフォン、厳格台帳、両CI、通常マージ、Pagesを確認します。
