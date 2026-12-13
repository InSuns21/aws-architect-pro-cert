# REV-S08-PUBLIC-DNS-FALLBACK — Route 53のプライベートゾーンと公開DNSの再検索

S08の互換要約・構造本文で「公開側へ再検索しない」をフォールバック無効時に限定。AWS公式ガイド https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-private-public-dns-fallback.html により、ADVANCEDで明示有効化、NXDOMAINとNODATA、関連VPC・Profile、同一ドメインへの転送規則、DNS Firewall、キャッシュを区別する。

- 専有: docs/service-details/S08.json と本計画。DAY06/32、問題およびフラッシュカードは別計画。
- 必須試験: 本文・互換配列・一次資料を照合し、既存図とID・statusを維持。Python全検証・実Chromium1280/360、Validate・Study browser成功、通常マージ、公開版照合。

## 完了条件
- [ ] 既定と例外、同名型なし、運用上の優先順位と伝播を区別。
- [ ] 出典、表示、CIを検証して完了を記録。
