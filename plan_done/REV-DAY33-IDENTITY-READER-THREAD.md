# REV-DAY33-IDENTITY-READER-THREAD — 誰の操作かを追跡し、委任を権限境界に収める

依存：DAY-33。SourceIdentityのロール連鎖、Identity Centerの既存ADとAD Connector、KMSカスタムキーストア、作成後も権限境界を強制する判断を補う。図は外部IdPの例と明示。

改稿前：4/4/4/4/3/4/4/4/3/4。[AWS公式](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_control-access_monitor.html)。独立10軸・実PC/スマホ・CI・通常マージ・公開・厳格カバレッジを確認。

## 2026-12-16：独立再読と検証

独立評定 4/4/4/4/3/4/4/4/3/4 → 全項目4。大域：身元から操作権限へ。局所：既存ADと外部IdPを分ける。順序：権限を得たあとで操作を追跡。日本語：呼出元・宛先の信頼を明示。概念：SourceIdentityとRoleSessionName、カスタムキーストアと直接HSM。階層：例外別置。負荷：既存説明へ短く補う。図：SAML/SCIMとアプリ認可の2図。試験：33-01/02/05/06との整合。技術：同一・別アカウントのロール連鎖でも両ポリシーの許可と権限境界の維持を確認。

実Chromium 360/1280 × 明暗で本文・図・幅を確認。実AWS未実施。本文pin b8e8b2cd96096d71296a086f4341ce606679e9e5。両CI、通常マージ、公開照合後に完了。
