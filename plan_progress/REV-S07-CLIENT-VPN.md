# REV-S07-CLIENT-VPN — AWS Client VPNの選択・認証・経路・認可

公式試験対象のAWS VPNはSite-to-Site VPNとClient VPNを含みます。S07既刊は前者を扱い、後者の比較は1行のため、独立して補足します。

- 専有: `docs/service-details/S07.json`、必要な場合に限り `docs/diagrams/services/S07/` の新規図、本計画。関連: Day06。既存節・本文・図の参照と画面URL、設問・カードは維持します。
- 社外の社員の個別端末が業務VPCや社内システムに入る例で、AWS Client VPNと拠点ルーター同士のSite-to-Site VPNを選び分けます。
- 対応する認証（相互認証、Active Directory、SAMLフェデレーション）と、初期のターゲットネットワーク関連付け、業務宛先のルート、認可ルール、復路・SG、分割トンネルの関係をAWS公式の一次資料で照合します。
- 「です・ます」調で初出用語を説明し、比較・手順・誤認しやすい点を構造化します。

## 完了条件

- 既刊Site-to-Site内容と既存資産の整合を保ち、独立通読とChromium PC・スマートフォンで表示を確認します。
- 最終ValidateとStudy browser、通常マージ、Pages通常URLを確認します。公式網羅性台帳の更新は別作業とします。

担当: dot（AWS VPNの独立改訂）
