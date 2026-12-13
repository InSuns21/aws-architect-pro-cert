# REV-S04-NAT — Cloud WANの1:1 NATと経路設計を追補

2026年10月にAWS Cloud WANとAWS Transit Gatewayで1:1 NATが追加された。既刊S04では未記載。S02の説明も参照し、重複するIPv4の双方向通信をどう成立させるかを、S04単独で判断できるようにする。

- [公式Cloud WAN 1:1 NAT](https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-nat.html)、[公式機能告知](https://aws.amazon.com/about-aws/whats-new/2026/10/aws-transit-gateway-cloud-wan-1-1-nat/)とルーティング・課金の各公式資料を照合。既存のIPを同じ長さの重ならない範囲へ写す方式、戻りと新規着信、IPv4・接続種別・appliance mode等の制約、見える経路・DNS・セグメント許可との関係を具体例または図表で示す。
- S04だけを専有。構造化sectionsと互換配列の整合、適所の表または公式アイコン図。一次資料、S02/Day07との矛盾、実Chromium 360/1280、両CI、マージ後の公開確認を記録。AWS実機は未実施なら明記。
