# 公式対象サービス：チートシート本文の初回照合と補修追跡

2026-12-14時点の[公式一覧](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/sap-03-in-scope-services.html)に載る105項目を、実際の日英本文の条件・判断・出典で照合。識別情報だけは数えない。表は初回の判定を残し、確認後に変わった行は各証跡で別に記録する。本表は全サイトの公式技能・サービス台帳と別であり、チートシートでも対象試験技能115件の完了を保証しない。

| 初回証跡 | 対象 | 確認 | 部分 | 欠落 |
| --- | ---: | ---: | ---: | ---: |
| [分析](services-analytics.md) | 11 | 11 | 0 | 0 |
| [統合・財務](services-integration-finance.md) | 11 | 9 | 1 | 1 |
| [計算・コンテナ](services-compute-containers.md) | 10 | 9 | 0 | 1 |
| [データベース](services-database.md) | 9 | 4 | 1 | 4 |
| [ネットワーク・AI/ML・試験](services-network-ai-testing.md) | 16 | 16 | 0 | 0 |
| [開発・移行・ストレージ](services-developer-migration-storage.md) | 23 | 18 | 1 | 4 |
| [管理・セキュリティ](services-management-security.md) | 25 | 24 | 0 | 1 |
| 合計 | 105 | 91 | 3 | 11 |

- #751のT13改訂を公開確認後、AWS Cost ExplorerとEC2 Reserved Instancesを確認へ更新。初回以後の状態は確認93、部分2、欠落10（この追加監査時点）。
- #766（Beanstalk 1件）・#777（専用DB 5件）を実Pagesと照合し、現在は確認99、部分1、欠落5。
- #787（移行サービス3件）と #786（DLM 1件）を実Pagesと照合。現在は確認103、部分0、欠落2。
- #794（Directory Service）と #805（CodeDeploy）を通常Pagesの各ファイルおよび全18トピック横断のバイト照合で確認し、2026-12-14 JSTの最終確認は105/105（部分0・欠落0）。各項目の代表的な設計判断を実際の教材で確認した意味であり、公式一覧以外の全機能、または別台帳で管理する学習サイト全体の完全性を保証しない。
