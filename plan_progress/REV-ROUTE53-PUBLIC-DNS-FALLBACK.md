# REV-ROUTE53-PUBLIC-DNS-FALLBACK Day 06 / Day 32：プライベートDNSの公開側フォールバック

専有: `docs/content/06.json` と `docs/content/32.json` の各第3節・追記出典、および本計画。依存: DAY-06・DAY-32（完了）。公式スキル1.3.4を踏まえる。台帳のtargetは主講義DAY-06とし、DAY-32も本計画に含める。SERVICE-S08、問題・カード、共通UI、既存図は別担当。

## 背景と範囲

- 第3節の「公開DNSへ戻らない」を通常（無効時）の挙動として限定する。対応するRoute 53のADVANCED private hosted zoneで明示的に有効化した場合に、存在しない名前（NXDOMAIN）のみ公開DNSで再解決される現行機能を追加。
- 名前はあるが要求タイプがないNODATAではフォールバックしない。設定単位と関連VPC、同名転送ルールの優先、DNS Firewallと応答のレコードTTL・否定応答キャッシュの影響を確認。運用例と比較表を追加または変更し、未有効化の設計も説明する。
- [公開DNSフォールバック](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-private-public-dns-fallback.html)・[ホストゾーン階層](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-tiers.html)を基準にする。既存の構成図は条件付き転送・通信方向の説明であり、個別レコードの応答比較は表で扱う。

## 完了条件

- [ ] Day 06 / Day 32とも第3節で既定値・ADVANCED/明示有効化・NXDOMAIN/NODATA・上書きされる条件・TTLを技術確認し、一次出典と確認日を記録。既存の講義ID、見出し、他節、元の図・導線を保持。
- [ ] PC／スマートフォンの実Chromiumで両教材の第3節・比較表・既存図・サービス参照・キーボード目次を検証し、両CI／レビュー後に通常merge、main／公開を確認。
