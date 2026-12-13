# REV-FLASH-28-DEDUP Day 28の人手評価カードの重複解消

専有: `docs/flashcards/28.json` と本改訂計画。講義、日別問題、Day 14、共通UI、学習履歴の保存形式は変更しない。

## 経緯と範囲
- `28-F11` と `14-F19` は、社員が自社固有の判断基準で評価する要件からBedrockの人手評価を選ぶ同じ学習目標。仕様の誤りではない。既刊のDay 14カードを残し、Day 28側を独立した学習目標に置き換える。
- 代替はBedrockの検索拡張生成の評価。回答生成を含めず、検索の関連性を切り分けて検証する場合に検索だけの評価（retrieve-only）を選ぶ。生成済みの回答を評価する `29-F11` とも区別する。
- 新カードを `28-F13` とし、表示位置11を維持する。旧 `28-F11` への評価を新目標へ引き継がない。学習履歴から旧キーを消さない。他の11枚は同じ順序・ID・内容のまま、デッキは公開状態の12枚を維持する。
- 公式一次資料: [RAG評価の検索のみ／検索＋回答生成の指標](https://docs.aws.amazon.com/ja_jp/bedrock/latest/userguide/knowledge-base-eval-llm-results.html)、[検索のみ評価のデータセット](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-prompt-retrieve.html)。

## 完了条件
- [ ] 重複、公式範囲、12枚、既存11枚の完全一致、新IDと出典を検証。
- [ ] PCとスマートフォンの実ブラウザで位置11の回答・出典、移動・復習を確認。旧IDの採点履歴を注入して旧キーが保持され、新IDは未評価・復習対象になることを確認。
- [ ] 完了記録を残し、正式PRのCIとレビュー完了後にマージし、公開を確認。
