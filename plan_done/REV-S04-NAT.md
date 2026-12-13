# REV-S04-NAT — Cloud WANの1:1 NATと経路設計を追補

2026年10月にAWS Cloud WANとAWS Transit Gatewayで1:1 NATが追加された。既刊S04では未記載。S02の説明も参照し、重複するIPv4の双方向通信をどう成立させるかを、S04単独で判断できるようにする。

- [公式Cloud WAN 1:1 NAT](https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-nat.html)、[公式機能告知](https://aws.amazon.com/about-aws/whats-new/2026/10/aws-transit-gateway-cloud-wan-1-1-nat/)とルーティング・課金の各公式資料を照合。既存のIPを同じ長さの重ならない範囲へ写す方式、戻りと新規着信、IPv4・接続種別・appliance mode等の制約、見える経路・DNS・セグメント許可との関係を具体例または図表で示す。
- S04だけを専有。構造化sectionsと互換配列の整合、適所の表または公式アイコン図。一次資料、S02/Day07との矛盾、実Chromium 360/1280、両CI、マージ後の公開確認を記録。AWS実機は未実施なら明記。

## 検証記録（2026-12-13 JST）

- 実アドレスが等しい2 VPCのIPv4（各/24）、送信元と宛先変換、返信と新規着信、変換後のDNSと許可を独自例・表2件に整理。Cloud WAN固有のSYSTEMルートの完全一致条件、BGP/静的VPN、トンネルなしConnect、VPC appliance mode、設定主体と切替影響・課金をAWS一次資料で全文照合。S02のTGWの説明とDAY-07の一般論を確認し、通常の未変換ルートだけで重複を解消しないという点で一致。S02とDay07には変更なし。
- AWS公式アイコン2026-07-31のバイトを未加工使用。Cloud WAN SHA-256 `559e676510b709f60a63f5f5cbea0e8bde58736fe6a5cb87b5626cc74a7edd2f`、Amazon VPC `7b842e6a64b2238b159d2470e9dc2389f0d1d373a2236abe20aed971b1f69ded`。配布元は docs/diagrams/README.md。
- Validateスクリプト、Node構文、diff check成功。実Chromium 1280/360で8節、8表、3手順、新旧の図の配置、キーボード目次、関連PrivateLinkリンク・カテゴリの往復、横はみ出しとJS例外がないことを確認。S04のID/statusと既存の第6節の図を維持。AWS実機は未実施、公開はマージ後に照合。
- claim #324。
