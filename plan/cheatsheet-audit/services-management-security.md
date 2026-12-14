# チートシート対象サービスの本文監査：管理・セキュリティ

照合日: 2026-12-14。[公式対象一覧](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html) の管理10・セキュリティ15。T10–T14・T16–T17の本文と、Directory Service関連語の全18検索で確認した。製品名称やメタデータではなく、選択と不採用の理由を示す固定文または穴を採用する。

| 公式項目 | 判定と位置 | 本文で再現できる設計判断、または不足 | AWS一次資料 |
| --- | --- | --- | --- |
| Amazon CloudWatch | 確認: T16/aggregation · oam-view、T16/slo · application-signals | 一元閲覧とログのコピーを分け、業務SLOをエラー率・遅延の指標で追う。 | [クロスアカウント監視](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Cross-Account-Methods.html) |
| AWS CloudTrail | 確認: T12/central-logging · org-trail、object-auditing | 組織でAPIの証跡を集めることと、S3個別データ操作を対象指定して記録することを区別。 | [組織証跡](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/creating-trail-organization.html) |
| AWS Compute Optimizer | 確認: T13/measurement · lookback | 日々の使用量から処理容量候補を得る際、観測窓が特殊期間を含むかと、有料拡張が必要かを判断。 | [観測メトリクス](https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html) |
| AWS Config | 確認: T12/central-logging · config-deploy、config-collect / T17/governed-remediation · recheck-config | 準拠を評価するルール、結果の集約、既に直っていないか再取得してから修復を分ける。 | [アグリゲーター](https://docs.aws.amazon.com/config/latest/developerguide/aggregate-data.html)・[自動修復の注意点](https://docs.aws.amazon.com/config/latest/developerguide/setup-autoremediation.html) |
| AWS Control Tower | 確認: T12/account-controls · account-factory、control-preventive、control-proactive、control-detective | 管理下のアカウント作成と、設定の予防・配備前評価・既存状態の検出を分ける。 | [統制の挙動](https://docs.aws.amazon.com/controltower/latest/controlreference/control-behavior.html) |
| AWS Organizations | 確認: T12/org-boundary · group-prod、principal-ceiling、resource-ceiling | OUでアカウントを分類し、SCPによる主体の上限とRCPによる資源側の上限を権限付与から分ける。 | [Organizationsの概要](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_introduction.html) |
| AWS Resilience Hub | 確認: T14/verification · resilience-hub | 復旧目標に対する評価と、FIS等による実測を分ける。報告は回復時間・失われるデータの量の実証ではない。 | [評価結果の確認](https://docs.aws.amazon.com/resilience-hub/latest/userguide/review-assessment.html) |
| AWS RAM | 確認: T12/org-boundary · ram-supported | 対応資源を他アカウントに複製せず共有。共有サービスの制約と実処理する主体の権限を確認する。 | [資源共有の作成](https://docs.aws.amazon.com/ram/latest/userguide/working-with-sharing-create.html) |
| Service Quotas | 確認: T17/operations · quota-request | 上限接近時の申請自動化と、申請が承認され新上限が有効になった状態を区別。 | [自動管理FAQ](https://docs.aws.amazon.com/servicequotas/latest/userguide/automatic-management-faq.html) |
| AWS Systems Manager | 確認: T17/operations · runbook-threshold、T17/operational-controls · patch-stage / T14/routing · runbook-decision-choices | 対象への新規実行停止と実行済み処理、ScanとInstall、本番外からの復旧手順を分ける。 | [Automationの実行制御](https://docs.aws.amazon.com/systems-manager/latest/userguide/running-automations-scale-controls.html) |
| Amazon Cognito | 確認: T10/employees-customers · customer-token、customer-aws | 一般利用者のサインインとトークン、AWSへ一時認証情報でアクセスする役割を分ける。 | [Cognitoの概要](https://docs.aws.amazon.com/cognito/latest/developerguide/what-is-amazon-cognito.html) |
| Amazon GuardDuty | 確認: T12/security-signals · detect-threat | 環境内の不審な活動に関する検出結果と、構成の準拠評価・調査用データ保管を分ける。 | [GuardDutyの概要](https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html) |
| Amazon Inspector | 確認: T11/evidence · package-finding / T17/supply-chain · image-scan | OSやパッケージの既知の脆弱性を検査し、署名・稼働時の脅威検知とは用途を分ける。 | [InspectorScan](https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-InspectorScan.html) |
| Amazon Security Lake | 確認: T12/security-signals · lake-query | 対応するセキュリティ関連データを集約して調査する。検知ルールやアラームを設定する仕組みとは別。 | [Security Lakeの概要](https://docs.aws.amazon.com/security-lake/latest/userguide/what-is-security-lake.html) |
| Amazon Verified Permissions | 確認: T10/app-access · business-action | ログイン済みの利用者に、個別の業務リソースと操作を許可するかをアプリから照会。ネットワーク入口の認可ではない。 | [Verified Permissions](https://docs.aws.amazon.com/verifiedpermissions/latest/userguide/what-is-avp.html) |
| AWS Certificate Manager | 確認: T11/tls-certificates · tls-choice、tls-renewal | DNS検証した公開証明書、社内信頼ルートへ連なる証明書、持込証明書の再インポート、リスナーのTLSポリシーを区別。 | [ACM公開証明書の検証](https://docs.aws.amazon.com/acm/latest/userguide/dns-validation.html)・[管理更新](https://docs.aws.amazon.com/acm/latest/userguide/renew-private-cert.html) |
| AWS CloudHSM | 確認: T11/keys · dedicated-hsm | 検証条件を満たす場合に、自分が管理する専用HSMとKMS連携を選ぶ。通常のKMS鍵だけを選ぶ条件とは別。 | [CloudHSMキーストア](https://docs.aws.amazon.com/kms/latest/developerguide/keystore-cloudhsm.html) |
| AWS Directory Service | 確認: T10/directory-service · directory-choices | AD Connectorの既存単一ドメイン中継、AWS管理ドメイン、Identity Centerの双方向信頼、Simple ADの新規利用条件を区別。 | [Directory Serviceの方式](https://docs.aws.amazon.com/directoryservice/latest/admin-guide/what_is.html) |
| IAM | 確認: T10/policy · trust、deny、boundary、resource-direct | 引き受ける側を決める信頼ポリシー、実行権限、明示拒否、境界により許可範囲がどう変わるか。 | [ポリシー評価](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html) |
| AWS KMS | 確認: T11/keys · cross-account-key、key-rotation | 鍵ポリシーと相手アカウントのIAM権限をそろえ、ローテーション後も既存データが自動再暗号化されないことを区別。 | [別アカウントの鍵利用](https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html) |
| AWS Secrets Manager | 確認: T11/keys · two-db-users | DB資格情報のローテーションでアプリが更新を継続できるよう、交互ユーザーとアプリ側再取得を検討。鍵のローテーションとは別。 | [交互ユーザー方式](https://docs.aws.amazon.com/secretsmanager/latest/userguide/tutorials_rotation-alternating.html) |
| AWS Security Hub | 確認: T12/security-signals · hub-controls、exposure-rank | CSPMの中央設定と、露出に関するリスクを集め優先順位を付ける役割を区別。 | [Security Hubの機能](https://docs.aws.amazon.com/securityhub/latest/userguide/what-are-securityhub-services.html) |
| AWS Shield | 確認: T11/traffic · web-acl | 対応ALBでShield AdvancedのL7自動DDoS緩和を使うにはWeb ACLの関連付け等が必要。契約自体は自動緩和の設定ではない。 | [DDoS自動緩和](https://docs.aws.amazon.com/waf/latest/developerguide/ddos-automatic-app-layer-response.html) |
| AWS Verified Access | 確認: T10/app-access · private-entry | 社内Webアプリへのアクセスを利用者・端末条件から判断。アプリ内の業務操作認可は別。 | [Verified Access](https://docs.aws.amazon.com/verified-access/latest/ug/what-is-verified-access.html) |
| AWS WAF | 確認: T11/traffic · web-acl / T05/inspection · web-filter | HTTP要求の条件による制限と、通信経路のステートフル検査やDDoS緩和を分離。 | [AWS WAFの概要](https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html) |

初回は管理確認10、セキュリティ確認14・欠落1。#794（main de72b8e8）のT10は公開JSON blob 174ae88126d026be1ad00007f18bebd3d80927e4 と一致。現在は両分類25/25確認。
