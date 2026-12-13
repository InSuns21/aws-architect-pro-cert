# REV-DAY07-NAT — Day 07の重複アドレス設計に新しい選択肢を追加

既刊Day 07では「先にアドレス重複を解消して Transit Gateway」およびPrivate NAT、PrivateLinkを説明するが、2026年10月追加のTransit Gateway／Cloud WANの1:1 NATを扱っていない。重複CIDRのまま経路登録することと、接続元で重複しない見せ方に変換することを分け、旧説明を残すべき場面と新方式を整理する。

- [公式機能告知](https://aws.amazon.com/about-aws/whats-new/2026/10/aws-transit-gateway-cloud-wan-1-1-nat/)、[公式Cloud WAN](https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-nat.html)、Transit Gatewayの現行一次資料を確認。アプリ単位のPrivateLink、番号振り直し、Private NAT Gateway、1:1 NATを要件で選び分ける。1:1 NATはIPv4・同じプレフィックス長・ポート変換なし、対応する接続と経路・許可設定が必要。機能追加だけで07-01の正答を変えない理由も照合。
- 専有は講義と講義専用図。日別8問やカード・その他の完成素材は編集せず、矛盾や設問不足を発見したら別途記録。章構造・出典・関連サービスリンク、実ブラウザ両幅、両CI・公開を確認。

## 作業継続メモ
- 講義と図の修正案を作業ブランチに保存。日英07-01の正答・理由は不変。ブラウザとCI検証中。
