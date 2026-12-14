# REV-CHEAT-08-ENGINES — 専用DBの選択を比較

- 対象: T08の公開本文。公式データベース監査で部分だったMemoryDBと未掲載だったDocumentDB、Keyspaces、Neptune、Timestreamを扱う。
- 現行公式一次資料と既刊のサービス解説を使う。既存MongoDB API／Cassandra CQL、グラフの複数段探索、時刻列集計、永続インメモリ正本の各前提を明示。互換性の検証を要する条件、関連方式を選ばない理由、レプリカの見え方と耐久性の違いを切り分ける。TimestreamはLiveAnalyticsの新規利用条件とInfluxDBを混同しない。候補比較と具体の業務再開条件を固定本文に残す。
- 既存穴・URL・履歴を維持し、公式のサービスIDにリンク。日英の正答が一意、実画面PC/スマホと両印刷、担当外試読、両CI、通常マージと公開一致まで。監査に本文の根拠位置を戻す。

## 実装・検証記録（2026-12-14 JST）

- claim #772（Validate 49228262367）。T08の既存15穴、本文、図、復習履歴を維持し、日英8穴と固定条件・不採用理由を追加。公式S81/S82/S84/S85をT08の索引に追加し、既存S83導線は維持。
- 公式一次資料と担当外試読: DocumentDBのバージョン別互換、Keyspacesの読取整合性、Neptuneのデータモデル、MemoryDBの複製読取と書込み耐久性、Timestreamの既存支払アカウント条件を照合。最終行の日英の冗長さを除去。
- 実本文根拠: `specialized-engines/engine-matches`（document-compatibility、keyspaces-cql、keyspaces-fresh、neptune-path、neptune-rdf-query）と `durable-and-timeseries/durable-timeseries-options`（memorydb-primary、timestream-new、timestream-continuity）。独立試読済み。PC/スマホ、日英23正答、キーボード、図、両A4モードを確認。
- 最終CIと通常マージ・Pagesの照合はPR #777に記録する。
