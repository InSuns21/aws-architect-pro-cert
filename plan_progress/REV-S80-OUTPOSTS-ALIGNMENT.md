# REV-S80-OUTPOSTS-ALIGNMENT — S80の公開本文をAWS Outpostsに揃える

## 不一致
- `docs/services.json`、SAP-C03の公式サービス台帳および `plan_done/SERVICE-S80.md` のS80はAWS Outposts。現行本文 `docs/service-details/S80.json` はPR #660で誤ってAWS Wavelengthを主題として公開したため、索引の題名と本文が一致しない。Wavelengthの成果はPR #660の履歴に残す。S80 ID、既存URL、計画台帳上の公式対応を変更しない。

## 専有
- `docs/service-details/S80.json`、必要なら `docs/diagrams/services/S80/`、本計画。関連Day37と他サービス索引の内容は照合するが不要変更しない。未解決の別サービスは独立計画へ。

## 受入
- AWS一次資料で、ラックとサーバー、リージョンとのサービスリンク、現地ゲートウェイ（ラック）とローカルネットワークインターフェイス（サーバー）、切断時の既存処理・管理操作、配置先と復旧境界を照合する。Outposts・Local Zones・Wavelengthの採否を既存設備と規制に基づき対比する。
- 互換配列と構造化本文・公式図・出典を一致させる。S80の索引名・公式範囲台帳・本文の例がすべてOutpostsを指すことを、担当外が技術面と併せて確認。PCとスマートフォンの実表示、Day37導線、最終headの両CI、通常マージ、公開本文の一致を記録する。
