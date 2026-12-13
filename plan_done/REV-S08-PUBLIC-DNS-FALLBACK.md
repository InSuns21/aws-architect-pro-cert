# REV-S08-PUBLIC-DNS-FALLBACK — Route 53のプライベートゾーンと公開DNSの再検索

S08の互換要約・構造本文で「公開側へ再検索しない」をフォールバック無効時に限定。AWS公式ガイド https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-private-public-dns-fallback.html により、ADVANCEDで明示有効化、NXDOMAINとNODATA、関連VPC・Profile、同一ドメインへの転送規則、DNS Firewall、キャッシュを区別する。

- 専有: docs/service-details/S08.json と本計画。DAY06/32、問題およびフラッシュカードは別計画。
- 必須試験: 本文・互換配列・一次資料を照合し、既存図とID・statusを維持。Python全検証・実Chromium1280/360、Validate・Study browser成功、通常マージ、公開版照合。

## 完了条件
- [x] 既定と例外、同名型なし、運用上の優先順位と伝播を区別。
- [x] 出典、表示、CIを検証して完了を記録。

## 検証記録（2026-12-13 JST）
- 登録 #415（台帳のdayは対象S08から継承）、claim #418。S08完了ID・status・ハイブリッドDNSの既刊図を維持。
- 私設側の名前なしと型なし、既定とADVANCED、対象VPC群、同じ名前のResolver転送、DNS Firewall、正・負キャッシュを一次資料に照合。互換配列と構造本文を同時に修正。DAY06/32ほか関連教材は触れていない。
- Python全検証・JS構文・差分チェック、実Chromium 1280/360（新しい表と原典リンク、条件・キャッシュ文言、既刊図、キーボードTOC、カテゴリ/関連サービス、横幅・例外なし）。AWS実機は未作成。ValidateとStudy browser成功を通常マージの条件とし、公開版をマージ後に照合する。

