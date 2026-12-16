# REV-DAY32-REACHABILITY-READER-THREAD — 接続を経路・許可・必要な接続先に分けて判断

依存：DAY-32。AWS通常IPv4の予約5アドレス、FargateのECR API・レジストリ・S3の違い、GWLBの往復検査を演習につなげる。図と既存アンカーを維持。

改稿前：4/3/4/4/4/3/3/4/3/4。[AWS公式](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html)。独立10軸・実PC/スマホ・CI・通常マージ・公開・厳格カバレッジを確認。

## 2026-12-16：独立再読と検証

独立評定 4/3/4/4/4/3/3/4/3/4 → 全項目4。大域：住所から往復検査へ。局所：名前解決から実通信へ。順序：基本DNSと例外を分ける。日本語：許可と接続の主体を明示。概念：アドレス・経路・SG/NACLを分離。階層：NXDOMAINの補足を後置。負荷：重複削減。図：実機幅360pxで字11.5px、枠外切れなし。試験：IPv4予約・IPAM/RAM・Fargate API/レジストリ/S3が既存6問へ。技術：GWLBとTGWの往復検査を公式照合。

実Chromium 360/1280 × 明暗で本文・図・幅を確認。実AWS未実施。本文pin ba650f67bb24cdd0eb310981e65c6dc8ba978aa7。両CI、通常マージ、公開照合後に完了。
