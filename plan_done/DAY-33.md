# DAY-33 AWS基礎再構築：IAM・認証・暗号

専有: docs/content/33.json、docs/diagrams/33/、本計画。依存なし。公式タスク 2.1, 2.2, 2.3。全範囲復習方針、plan/README.md のスキーマと完了条件を適用。公式ガイド各分野と REFERENCES.md を参照。

## 執筆目次
- 第1節: IAMポリシー評価と信頼・STS。まず用語・基本構造・適用条件を復習し、業務例、代替構成、選択理由、落とし穴まで解説。 
- 第2節: Identity Center・Directory Service・フェデレーション。まず用語・基本構造・適用条件を復習し、業務例、代替構成、選択理由、落とし穴まで解説。 
- 第3節: Verified PermissionsとCognito認可。まず用語・基本構造・適用条件を復習し、業務例、代替構成、選択理由、落とし穴まで解説。 
- 第4節: Verified Access・データ境界。まず用語・基本構造・適用条件を復習し、業務例、代替構成、選択理由、落とし穴まで解説。 
- 第5節: KMS・CloudHSM・Private CA。まず用語・基本構造・適用条件を復習し、業務例、代替構成、選択理由、落とし穴まで解説。 
- 第6節: SCP/RCP・権限境界・セッション制約。まず用語・基本構造・適用条件を復習し、業務例、代替構成、選択理由、落とし穴まで解説。 

## 完了条件
- [x] 6節、比較表2件以上、必要なAWS公式アイコン構成図、基本事項→Professional設計判断
- [x] 公式出典・確認日、技術レビュー、CI・該当する表示確認、未実施検証記録
- [x] 完了記録を残し plan_done に移動

## 完了記録（2026-12-13 JST）

- 着手 14:36。claim #113 / Validate 49072444741 のmain反映後に執筆。6節・19ブロック・12表で、スキル2.1.1〜2.1.5、2.2.1〜2.2.3を本文で扱い、2.3.4のSCP/RCPを補う。
- 公式一次資料32点。SAMLとSCIMの用途、OIDCとOAuth、IAM Roles Anywhere、EKS Pod Identity、Cognitoの2種のプール、Verified PermissionsとVerified Access、外部共有の分析、KMSのローテーション、TLSと証明書・専用HSM、SCP/RCPと同一アカウントのポリシー評価を全体で再確認。
- 公式AWS Architecture Icons 2026-07-31のZIP・埋め込みSVG実バイトを照合。図中に出典とSHA-256を記録。両図のXML、Python実バリデータ、Node構文検証成功。
- Chromium 360px・1280px（教材候補 41f244e）：6節・12表、節2・3の図のデコードと代替テキスト、キーボード目次とフォーカス、本文サービスリンク、横溢れ・ページJSエラーなし。
