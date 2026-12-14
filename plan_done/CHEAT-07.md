# CHEAT-07 — ストレージ

- 対象: S3/EBS/EFS/FSx、耐久性・可用性、ストレージクラス・ライフサイクル、ロック・複製
- 専有: docs/cheatsheets/T07.json、docs/diagrams/cheatsheets/T07/。
- 公式スキル照合候補: 3.2.1, 3.2.2, 3.2.3, 3.2.4, 3.2.5。関連講義: 08, 17。サービス照合候補: S24, S25, S26, S27, S28, S29, S30, S31。候補は実際の本文の証拠ではない。
- INFRA-CHEATSHEETSとdocs/cheatsheets/README.mdの規約に従う。別読者による前提・採否・日英試読、AWS一次資料、実PC/スマホ、印刷とCIを確認しplan_doneへ。

## 着手（2026-12-14 JST）

担当 dot。S3・EBS・EFS・FSxの選択、階層化、保持、複製を本文と照合する。

## 完了記録

- Claim #658。日英6節・25穴とAWS一次資料。保存形式・接続、S3/EFS階層化、EBSの性能と切替、S3/EBSロック、S3別リージョン複製を扱う。スキルの索引は本文で照合した 1.5.5 / 3.2.3 / 3.4.1 / 3.4.2 / 4.3.4 とした。
- 独立試読後、EFSアクセスポイント、FSx WindowsのVSS、Deep Archiveの復元条件、Intelligent-Tieringの対象サイズ、EBSの運用切替条件を明確化した。
- Chromium 360/1280 px、日英全25穴・キーボード・苦手復習・SVGと代替文・横幅・空欄と解答の印刷、A4 PDF生成を確認。実AWS環境の構築は未実施。最新索引のT07行のみ変更し、最終CI成功後にマージする。
