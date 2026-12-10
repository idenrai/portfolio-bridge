import type { Translations } from "./types";

export const ja: Translations = {
  nav_dashboard: "ダッシュボード",
  nav_assets: "資産管理",
  nav_gurus: "投資家",
  nav_settings: "設定",
  nav_about: "アプリについて",
  app_tagline: "資産統合管理 + AI・グルーインサイト",
  app_version_info: "ブラウザ保存",

  about_tagline: "資産統合管理 + AI・投資グルインサイト",
  about_intro:
    "Portfolio Bridgeは日本・米国・韓国・ドイツなどの多国籍金融資産を1つのダッシュボードで一元管理し、AIと伝説の投資グルたちの視点からポートフォリオの洞察を得られるprivacy-firstウェブアプリです。すべてのデータはブラウザ内のみに保存され、外部サーバーに送信されることはありません。",
  about_features_title: "主な機能",
  about_feat1_title: "統合ダッシュボード",
  about_feat1_desc:
    "主要KPIサマリー、銘柄別損益ランキングチャート、資産推移グラフ、カテゴリー・通貨別配分分析およびリバランス提案を一目で確認できます。",
  about_feat2_title: "多国籍資産 & 非課税・節税口座",
  about_feat2_desc:
    "Yahoo Finance銘柄検索、多国籍証券口座（NISA、iDeCo、ISA、年金貯蓄、一般口座など）、資産ごとの表示範囲（すべて・ダッシュボード限定・AI限定・非表示）、AI自動分類・CSV入出力に対応します。",
  about_feat3_title: "投資グル24名 & カスタムAIグル",
  about_feat3_desc:
    "バフェット・グリフィンら24名の投資家とカスタムAIグル、3段階の診断マッチガイド、6種のクオンツ採点機（リンチ・魔法公式・グレアム・スミス・Fスコア・CAN SLIM）、FREDバフェット指数を提供します。",
  about_feat4_title: "AIポートフォリオ 2モード診断",
  about_feat4_desc:
    "グルのペルソナと税制効率的なアセット・ロケーション指針を組み合わせた2モードプロンプト（全体分析 + スナップショット差分フォローアップ）と相談銘柄の動的選択に対応します。",
  about_feat5_title: "自動リスクインサイト",
  about_feat5_desc:
    "集中リスク、大きな損失、現金不足、為替リスクなどを自動検知し、即座に対処可能なリスク管理アドバイスを提供します。",
  about_feat6_title: "多言語・多通貨",
  about_feat6_desc:
    "日本語・English・한국어・Deutschの4言語と、KRW・USD・JPY・EURのリアルタイム為替レートに基づく通貨表示に対応。",
  about_feat7_title: "FIRE早期リタイアプランナー",
  about_feat7_desc:
    "ポートフォリオ・プロフィールの自動連動、3種の統合シナリオ、100歳想定のライフサイクルタイムライン、累計元本比較チャート、What-If短縮ヒントをシミュレーションします。",
  about_privacy_title: "ローカルファースト & 一括バックアップ",
  about_privacy_desc:
    "すべての資産データはブラウザのlocalStorageと永続ストレージにローカル保存され、マルチタブ同期、オフライン優先キャッシュ、JSON一括バックアップ/復元および任意のGoogle Drive同期に対応します。",
  about_tech_title: "技術スタック",
  about_links_github: "GitHub",
  about_disclaimer:
    "このアプリは個人学習およびポートフォリオ管理を目的として制作されました。提供される相場情報・為替レート・分析は参考用であり、投資判断の根拠として使用しないでください。",

  dash_title: "ダッシュボード",
  dash_empty_title: "ポートフォリオを始めましょう",
  dash_empty_desc:
    "「資産管理」メニューで保有資産を登録すると、ここにサマリーが表示されます。",
  dash_notice_storage:
    "データはこの端末のブラウザにのみ保存されます。他の端末とは同期されないため、同じ端末・同じブラウザでご利用ください。",
  dash_notice_csv:
    "資産データはCSVファイルでエクスポート/インポートが可能です。バックアップや端末移行時にご活用ください。",
  dash_notice_mobile:
    "💡 モバイル・タブレット・デスクトップの全画面サイズに対応したレスポンシブレイアウトで提供されています。",
  dash_sample_btn: "サンプルデータで確認",
  dash_sample_hint:
    "サンプルデータは「設定 › データ・バックアップ › 全データ初期化」でいつでも削除できます。",
  dash_refresh: "為替・時価更新",
  dash_refreshing: "取得中…",
  dash_updated_at: (time) => `${time}`,

  kpi_total_value: "総評価額",
  kpi_total_cost: "取得原価",
  kpi_pnl: "評価損益",
  kpi_cash_weight: "現金比率",
  kpi_fx_exposure: "外貨エクスポージャー",
  kpi_holdings_unit: "銘柄",
  kpi_asset_type_unit: "資産クラス",

  chart_allocation_title: "資産配分",
  chart_market: "国別配分",
  chart_category: "カテゴリー別配分",
  chart_no_data: "データなし",

  holdings_title: "保有銘柄",
  holdings_col_name: "銘柄",
  holdings_col_type: "種別",
  holdings_col_value: "評価額",
  holdings_col_pnl: "損益",
  holdings_col_return: "騰落率",
  holdings_col_weight: "比率",
  holdings_col_per: "PER",
  holdings_col_pbr: "PBR",
  holdings_show_all: (n) => `全${n}件を表示`,
  holdings_show_top10: "上位10件のみ",
  holdings_show_top20: "上位20件のみ",
  holdings_show_top: (n) => `上位${n}件のみ`,

  category_title: "カテゴリー目標 vs 実績",
  category_set_target: "目標設定",
  category_empty: "「目標設定」から目標配分を登録してください",
  category_legend_target: "目標",
  category_legend_normal: "正常",
  category_legend_over: "超過",
  category_legend_under: "不足",

  fx_title: "外貨エクスポージャー & シナリオ",
  fx_col_currency: "通貨",
  fx_col_value: "評価額",
  fx_col_weight: "比率",
  fx_col_rate: "為替レート",
  fx_scenario_title: "為替 ±5% シナリオ",

  rebalance_ok: "配分は目標に近い状態です",
  rebalance_buy: "買い",
  rebalance_sell: "売り",

  insights_title: "インサイト",
  insights_ok: "特記事項なし",
  insights_ai_btn: "プロンプトを見る",
  insights_ai_copy: "クリップボードにコピー",
  insights_ai_copied: "コピー済み!",
  insights_ai_desc:
    "下のプロンプトをコピーして、ChatGPT・Claude・Gemini・GrokなどのAIに貼り付けてください。",
  insights_ai_close: "閉じる",
  insights_ai_banner_title: "AI ポートフォリオ分析",
  insights_ai_banner_desc:
    "保有銘柄の詳細データを含むプロンプトを生成します。ChatGPT · Claude · Gemini · Grokに貼り付けて理想的な資産配分モデルと調整のインサイトを得ましょう。",
  insight_concentration: (name, pct) =>
    `${name} 比率${pct}% — 個別銘柄集中度が高い`,
  insight_big_loss: (name, pct) =>
    `${name} リターン${pct}% — 大幅な損失が発生中`,
  insight_cash_high: (pct) => `現金比率${pct}% — 流動性過多、投資機会の検討を`,
  insight_cash_low: (pct) => `現金比率${pct}% — 緊急資金不足に注意`,
  insight_fx_high: (currency, pct) =>
    `${currency} エクスポージャー${pct}% — 為替変動リスク大`,
  insight_category_over: (label, pct, target, diff) =>
    `${label} ${pct}% (目標${target}%) → +${diff}%p オーバーウェイト`,
  insight_category_under: (label, pct, target, diff) =>
    `${label} ${pct}% (目標${target}%) → ${diff}%p アンダーウェイト`,

  asset_title: "資産管理",
  asset_btn_ai: "プロンプトを見る",
  asset_ai_banner_title: "AI 資産分類",
  asset_ai_banner_desc:
    "カテゴリーのない資産をAIが自動的に分類します。プロンプトをChatGPT・Claude・Gemini・Grokに貼り付けると、各資産に適したカテゴリーを提案してもらえます。",
  asset_btn_import_csv: "CSVインポート",
  asset_btn_export_csv: "CSVエクスポート",
  asset_btn_add: "+ 資産追加",
  asset_modal_add: "新規資産登録",
  asset_modal_edit: "資産編集",
  asset_delete_confirm: "この資産を削除しますか？",
  asset_ai_modal_title: "AI分類",
  asset_ai_tab_generate: "① プロンプト生成",
  asset_ai_tab_import: "② AI回答インポート",
  asset_ai_copy_desc:
    "以下のプロンプトをコピーして ChatGPT・Claude・Gemini・Grok などの AI に貼り付けてください。",
  asset_ai_tab_link: "② AI回答インポート",
  asset_ai_copy: "クリップボードにコピー",
  asset_ai_copied: "コピーしました！",
  asset_ai_close: "閉じる",
  asset_ai_import_desc: "AIが返答したJSONを下に貼り付けて",
  asset_ai_format_label: "形式:",
  asset_ai_json_placeholder:
    'AIの応答JSONをここに貼り付けてください…\n\n例:\n[\n  { "index": 1, "name": "AAPL", "category": "growth", "reason": "…" },\n  { "index": 2, "name": "MSFT", "category": "growth", "reason": "…" }\n]',
  asset_ai_apply_btn: "カテゴリーを適用",
  asset_ai_apply_result: (applied, skipped) =>
    `${applied}件にカテゴリーを適用しました。${skipped > 0 ? `（${skipped}件スキップ）` : ""}`,
  asset_ai_parse_error: "パースエラー",
  exchange_rate_error:
    "為替レートの取得に失敗しました。手動で入力してください。",
  asset_ai_copy_link_pre: "回答が届いたら",
  asset_ai_copy_link_post: "タブで自動適用できます。",
  asset_ai_import_btn_suffix: "ボタンを押してください。",
  csv_preview_title: (n) => `CSVプレビュー — ${n}行`,
  csv_preview_confirm: "インポートを確定",
  csv_preview_more: (n) => `… 他${n}行`,

  guru_title: "投資家",
  guru_empty_title: "投資家分析",
  guru_empty_desc:
    "資産を登録すると、著名投資家のポートフォリオと比較・分析できます。",
  guru_philosophy_label: "投資哲学",
  guru_status_active: "現役",
  guru_status_retired: "引退",
  guru_status_historical: "歴史的巨匠",
  guru_spec_risk: "リスク許容度",
  guru_spec_horizon: "投資期間",
  guru_risk_conservative: "保守的",
  guru_risk_balanced: "バランス",
  guru_risk_aggressive: "積極的",
  guru_horizon_long_term: "超長期",
  guru_horizon_medium_term: "中長期",
  guru_horizon_tactical: "戦術的",
  guru_sync_score_label: "ポートフォリオ一致度",
  guru_tool_buffett: "バフェット指数ゲージ",
  guru_tool_lynch: "テンバガーPEG採点",
  guru_tool_graham: "防衛的6基準採点",
  guru_tool_smith: "クオリティROCE採点",
  guru_tool_greenblatt: "魔法の公式採点",
  guru_tool_piotroski: "Fスコア9点採点",
  guru_tool_oneil: "CAN SLIM採点",
  guru_filter_analyzer_only: "分析ツール付",
  guru_tool_jump_hint: "専用分析ツールへ移動",
  guru_ideal_alloc: "理想的な資産配分",
  guru_radar_title: "マイポートフォリオ vs 投資家比較",
  guru_my_portfolio: "マイポートフォリオ",
  guru_rebalance_title: "リバランス提案",
  guru_col_category: "カテゴリー",
  guru_col_current: "現在",
  guru_col_guru_target: "投資家目標",
  guru_col_diff: "差異",
  guru_col_amount: "調整金額",
  guru_ai_banner_title: "師匠に聞く",
  guru_ai_banner_desc: "選択した投資家の視点でポートフォリオを分析します。",
  guru_ai_btn: "プロンプト生成",
  guru_ai_close: "閉じる",
  guru_ai_desc:
    "以下のプロンプトをコピーし、ChatGPT、Claude、Gemini、GrokなどのAIに貼り付けてください。",
  guru_ai_search_warn: "AIが最新ニュースを検索するため、回答に数秒余分にかかる場合があります。",
  guru_ai_copy: "クリップボードにコピー",
  guru_ai_copied: "コピー済み!",
  guru_ai_followup_btn: "前回の会話から続ける",
  guru_ai_followup_desc:
    "前回の会話以降のポートフォリオ変更のみを含むプロンプトです。前のチャットに貼り付けて、変化した点を評価してもらいましょう。",
  guru_ai_followup_new_session: "新しい会話を始める",
  guru_ai_followup_new_session_confirm:
    "保存された以前のポートフォリオ状態を削除し、現在の状態で新しく始めます。続けますか？",
  guru_ai_session_saved: "現在のポートフォリオ状態が保存されました。",
  guru_ai_scope_title: "相談対象の銘柄選択",
  guru_ai_scope_desc: "投資グルに分析を依頼する保有銘柄を選択・除外できます。",
  guru_ai_scope_count: (selected, total) => `${selected}/${total}件選択中`,
  guru_ai_scope_reset: "デフォルトに戻す",
  guru_ai_scope_select_all: "すべて選択",
  guru_ai_scope_deselect_all: "選択解除",
  guru_ai_scope_empty_warning: "相談プロンプトを生成するには、最低1件以上の銘柄を選択してください。",
  guru_ai_tab_full: "ポートフォリオ全体分析",
  guru_ai_tab_followup: "変更点のフィードバック",
  guru_ai_baseline_reset: "基準点を更新",
  guru_ai_baseline_reset_desc: "現在のポートフォリオを新しい比較基準として設定します。",
  guru_ai_turn_badge: (turn) => `${turn}回目`,
  guru_ai_auto_advanced: (nextTurn) =>
    `コピー完了・次回(${nextTurn}回目)の質問向けに基準点を自動更新しました。`,
  guru_ai_baseline_undo: "直前の基準点に戻す",
  guru_ai_baseline_restored: "直前の基準点に復元しました。",
  guru_ai_no_prev_session: "前回の分析履歴がまだありません。[ポートフォリオ全体分析]をコピーしてAIとの対話を開始すると、比較基準が自動保存されます。",
  guru_all_scoped_out_notice: "現在すべての資産が「ダッシュボード専用」または「非表示」に設定されているため、デフォルトの相談対象銘柄がありません。グルを選択後、バナーから相談に含める銘柄を選択してください。",

  // ─── Custom Guru ──────────────────────────────────────────────────────────
  custom_guru_dash_banner_title: "カスタムAIグル診断",
  custom_guru_dash_banner_desc: "目標配分と投資傾向に合わせた1対1の詳細ポートフォリオ相談",
  custom_guru_dash_banner_action: "診断を受ける",
  custom_guru_selector_badge: "カスタムグル",
  custom_guru_default_name: "私のカスタムグル",
  custom_guru_unconfigured_desc: "投資傾向と目標配分を設定して独自のAIアドバイザーを作成しましょう",
  custom_guru_settings_btn: "ペルソナ設定",
  custom_guru_modal_title: "カスタムAIグルの設定",
  custom_guru_modal_desc: "リスク許容度、戦略スタイル、助言トーンを組み合わせて専属AIアドバイザーを作成します。",
  custom_guru_name_label: "グルの名称 / 称号",
  custom_guru_icon_label: "代表アイコン",
  custom_guru_risk_label: "リスク許容度",
  custom_guru_risk_conservative: "安定志向 (元本保全・下落耐性重視)",
  custom_guru_risk_balanced: "バランス型 (市場連動・着実な複利運用)",
  custom_guru_risk_aggressive: "積極投資型 (高成長・アルファ追求)",
  custom_guru_strategy_label: "投資戦略スタイル",
  custom_guru_strat_all_weather: "オールウェザー (経済サイクル分散)",
  custom_guru_strat_dividend: "配当＆キャッシュフロー (インカム・再投資)",
  custom_guru_strat_tech: "革新技術＆未来成長 (ビッグテック・AI)",
  custom_guru_strat_value: "ディープバリュー (安全域・割安株)",
  custom_guru_strat_momentum: "クオンツ＆モメンタム (体系的ファクター)",
  custom_guru_tone_label: "助言トーン",
  custom_guru_tone_direct: "率直・辛口型 (マンガー流、過度な投機を厳しく指摘)",
  custom_guru_tone_mentor: "温かいメンター型 (ボーグル/リンチ流、忍耐と励まし)",
  custom_guru_tone_quant: "客観的アナリスト型 (ダリオ流、確率とデータ重視)",
  custom_guru_philosophy_label: "投資原則・メモ (任意)",
  custom_guru_philosophy_placeholder: "例：暗号資産の売却は提案しないこと、現金比率15%を維持",
  custom_guru_target_preview_label: "ポートフォリオ目標資産配分",
  custom_guru_target_help: "ダッシュボードの「分類 目標 vs 実績」と連携し、AI投資家の評価基準になります。",
  custom_guru_target_edit_btn: "目標配分を変更",
  custom_guru_target_empty: "目標配分が未設定です。[目標配分を変更]ボタンから設定してください。",
  custom_guru_save_btn: "保存して適用",
  custom_guru_reset_btn: "初期値に戻す",
  custom_guru_cancel_btn: "キャンセル",

  // ─── Guru Guide & Strategy Tags ──────────────────────────────────────────
  guru_tag_value: "バリュー投資",
  guru_tag_growth: "成長・モメンタム",
  guru_tag_passive: "資産配分・パッシブ",
  guru_tag_quant: "クオンツ・規律",
  guru_tag_macro: "マクロ・トレンド",
  guru_tag_hedge: "逆張り・ヘッジ",

  guru_filter_all: "すべて",
  guru_filter_group_label: "投資家戦略フィルター",
  guru_scroll_left: "前の投資家へ",
  guru_scroll_right: "次の投資家へ",
  guru_search_placeholder: "投資家名・ファンド名で検索...",
  guru_search_clear: "検索をクリア",
  guru_search_empty: "条件に一致する投資家が見つかりません。",
  guru_count_badge: (count: number) => `${count}名を表示`,
  guru_btn_all_grid: "全体一覧",

  guru_guide_btn: "おすすめ診断",
  guru_guide_modal_title: "投資スタイル別おすすめ診断",
  guru_guide_modal_desc: "3つの簡単な質問に答えるだけで、あなたの投資スタイルに最適な巨匠をご提案します。",
  guru_guide_step: (current: number, total: number) => `ステップ ${current} / ${total}`,
  guru_guide_q1_title: "Q1. 投資で最も重視する目標とリスク許容度は？",
  guru_guide_q1_opt_conservative: "元本保全と安定配当（下落リスクの回避を最優先）",
  guru_guide_q1_opt_balanced: "市場平均を上回るバランス成長（適度な変動を許容）",
  guru_guide_q1_opt_aggressive: "市場を圧倒するハイリターン追求（大きな変動を許容）",
  guru_guide_q2_title: "Q2. 好みのポートフォリオ運用アプローチは？",
  guru_guide_q2_opt_value: "本質的価値と安全域を重視（バリュー投資）",
  guru_guide_q2_opt_growth: "破壊的イノベーションとモメンタム（成長株）",
  guru_guide_q2_opt_passive: "全天候型の資産配分とインデックス（パッシブ）",
  guru_guide_q2_opt_quant: "明確なデータ指標と実証済みの規律（クオンツ）",
  guru_guide_q2_opt_macro: "マクロ経済サイクルとトレンド追随（グローバル・マクロ）",
  guru_guide_q2_opt_hedge: "暴落やテールリスクに備える逆張りヘッジ",
  guru_guide_q3_title: "Q3. どのようなアドバイスのトーンを希望しますか？",
  guru_guide_q3_opt_mentor: "温かく励ましてくれるメンター型",
  guru_guide_q3_opt_blunt: "率直で厳しい現実を突きつける直言型",
  guru_guide_q3_opt_academic: "論理的かつ学究的で原理原則を説く型",
  guru_guide_q3_opt_trader: "鋭い相場観を持つ機敏な実践勝負師型",
  guru_guide_q3_opt_trader_desc: "機敏なモメンタムと市場トレンド重視",

  guru_guide_result_title: "あなたに最適な投資家のご提案",
  guru_guide_result_desc: "ご回答いただいた投資スタイルに基づき、最も相性の良い巨匠を導き出しました。",
  guru_guide_result_best_badge: "ベストマッチ",
  guru_guide_result_score: "一致度",
  guru_guide_result_select_btn: "この投資家と相談する",
  guru_guide_result_other_matches: "その他の候補",
  guru_guide_result_candidate_select: "選択",
  guru_guide_result_custom_prompt: "オリジナルの投資家を作成したいですか？",
  guru_guide_result_custom_link: "自分だけのAI投資家を設定する",
  guru_guide_btn_next: "次へ",
  guru_guide_btn_prev: "前へ",
  guru_guide_btn_restart: "もう一度診断する",

  guru_match_reason_buffett: "企業の持続的な経済の堀、安全域、そして元本保全を最優先する長期バリュー投資に最適です。",
  guru_match_reason_munger: "マンガーの逆転思考と冷徹なファクトチェックにより、投資の致命的なミスを排除します。",
  guru_match_reason_lynch: "身近な生活から成長企業を発掘し、バランスの取れた成長と適正株価を両立させます。",
  guru_match_reason_graham: "純流動資産と徹底した安全域を重視する、堅実な防衛的バリュー投資に適しています。",
  guru_match_reason_dalio: "あらゆる経済環境や危機にも耐えうる、全天候型（オールウェザー）の分散投資に最適です。",
  guru_match_reason_bogle: "市場平均への投資とコスト最小化を徹底する、恒久的なインデックス投資の王道です。",
  guru_match_reason_swensen: "株式中心のグローバル多資産分散と体系的なリバランスを目指す投資家に最適です。",
  guru_match_reason_taleb: "予期せぬブラックスワンに備え、非対称なダウンサイドヘッジで資産を守り抜きます。",
  guru_match_reason_wood: "世界を変革する破壊的イノベーション技術と急成長の可能性に賭ける投資家に適しています。",
  guru_match_reason_soros: "市場の再帰性とマクロ経済サイクルの歪みを鋭く捉える勝負師の視点を提供します。",
  guru_match_reason_greenblatt: "資本利益率（ROC）と益回りを組み合わせた魔法の公式によるクオンツ投資に適しています。",
  guru_match_reason_marks: "市場サイクルの二次的思考と、不確実な局面におけるリスク制御に長けたメンターです。",
  guru_match_reason_griffin: "徹底したファクター中立とセンターブックのリスク規律により、市場の方向に左右されない純粋なアルファを追求します。",
  guru_match_reason_category_value: "本質的価値より割安な優良資産を発掘し、長期的な複利成長を享受する王道の哲学です。",
  guru_match_reason_category_growth: "高い成長モメンタムと革新的なビジネスモデルにより、市場平均を上回るリターンを狙います。",
  guru_match_reason_category_passive: "体系的な多資産分散と規律あるリバランスで、ボラティリティを抑え着実に増やします。",
  guru_match_reason_category_quant: "主観や感情を排し、検証された財務指標と統計的ルールに基づいて冷静に判断します。",
  guru_match_reason_category_macro: "世界の金利、流動性、景気サイクルの大局を読み、機敏にポートフォリオを適応させます。",
  guru_match_reason_category_hedge: "極端な市場危機や暴落に備え、非対称なヘッジで資産を堅固に守ります。",

  guru_name_buffett: "ウォーレン・バフェット",
  guru_name_munger: "チャーリー・マンガー",
  guru_name_lynch: "ピーター・リンチ",
  guru_name_graham: "ベンジャミン・グレアム",
  guru_name_dalio: "レイ・ダリオ",
  guru_name_lilu: "リー・ルー",
  guru_name_ackman: "ビル・アックマン",
  guru_name_burry: "マイケル・バーリー",
  guru_name_fisher: "ケン・フィッシャー",
  guru_name_cohen: "スティーブン・コーエン",
  guru_name_marks: "ハワード・マークス",
  guru_name_klarman: "セス・クラーマン",
  guru_name_templeton: "ジョン・テンプルトン",
  guru_name_soros: "ジョージ・ソロス",
  guru_name_wood: "キャシー・ウッド",
  guru_name_druckenmiller: "スタンリー・ドラッケンミラー",
  guru_name_smith: "テリー・スミス",
  guru_name_greenblatt: "ジョエル・グリーンブラット",
  guru_name_piotroski: "ジョセフ・ピオトロスキー",
  guru_name_oneil: "ウィリアム・オニール",
  guru_name_bogle: "ジョン・ボーグル",
  guru_name_swensen: "デビッド・スウェンセン",
  guru_name_taleb: "ナシム・タレブ",
  guru_name_griffin: "ケン・グリフィン",
  guru_philosophy_buffett:
    "• 経済的な堀（moat）：参入障壁が高く、持続的な競争優位性を持つ企業に着目\n" +
    "• 長期保有：理解できるビジネスを適正価格で購入し、永久に保有することを好む\n" +
    "• 配当成長 & 自社株買い：着実な株主還元方針と卓越した資本配分能力を重視\n" +
    "• 能力の輪（Circle of Competence）：自分が明確に理解している産業とビジネスモデルにのみ投資\n" +
    "• 素晴らしいビジネス：そこそこの企業を素晴らしい価格で買うより、素晴らしい企業をそこそこの価格で買う方が遥かに良い\n" +
    "• 無知の克服：複雑なデリバティブや理解できないビジネスを徹底的に排除\n" +
    "• 現金オプション：危機的状況で流動性を供給し好機を掴むため、常に莫大な現金を待機させる\n",
  guru_quotes_buffett:
    "ルール1：絶対に損をするな。ルール2：ルール1を忘れるな\n" +
    "他人が強欲な時に恐怖を抱き、他人が恐怖を抱いている時に強欲であれ\n" +
    "価格は支払うものであり、価値は手に入れるものである",
  guru_philosophy_munger:
    "• 集中投資：少数の優れた企業に強い確信がある時のみ大規模に集中ベット\n" +
    "• メンタルモデル（多分野的思考）：心理学・物理学・生物学・数学・歴史学など多分野の中核原理を融合して思考\n" +
    "• 忍耐力：頻繁な売買を避け、素晴らしいビジネスが長い時間をかけて複利を生むよう「何もしないこと」の美徳を強調\n" +
    "• 流行アイデアの回避：大衆の物語や群衆思考に流されず、真に独立した判断を維持\n" +
    "• 回避の技術（逆転の思考）：どうすれば失敗するかをまず問い、愚かな行動を体系的に避けることで成功を達成\n" +
    "• 継続的学習：毎日起きた時より少し賢くなろうと努め、絶え間ない読書と反芻を実践\n" +
    "• インセンティブの力：インセンティブの仕組みが人間の行動とビジネス結果に与える絶大な影響を絶対的に重視\n",
  guru_quotes_munger:
    "逆から考えよ。常に逆から考えよ（Invert, always invert）\n" +
    "私にインセンティブを見せれば、結果を見せてやろう\n" +
    "私たちが長期的に成功した理由は、非常に賢くなろうとしたからではなく、継続的に愚かなことを避けようとしたからだ",
  guru_philosophy_lynch:
    "• 日常の投資アイデア：生活の中で急成長する製品・サービスを誰よりも早く発見し、ファンダメンタルズ分析で検証\n" +
    "• PEGレシオ：PERを利益成長率で割り、株価に成長がどれだけ織り込まれているか適正バリュエーションを判断\n" +
    "• テンバガー追求：数十倍に成長する可能性を秘めた中小型株を発掘し、10倍以上の驚異的リターンを目標とする\n" +
    "• 幅広い分散投資：数百銘柄を保有してリスクを分散しつつ、それぞれの投資根拠を明確に管理\n" +
    "• 徹底したリサーチ：企業訪問、経営陣との面談、財務諸表分析など、泥臭い現地調査を重んじる\n" +
    "• カクテルパーティー理論：大衆が株に熱狂する時が天井であり、誰もが株を無視する時が底であるという群集心理指標\n",
  guru_quotes_lynch:
    "自分が何をなぜ保有しているのか、明確に説明できなければならない\n" +
    "株式市場で最も重要な器官は脳ではなく、胃袋（度胸）である\n" +
    "優れた企業の株を保有しているなら、時間はあなたの味方だ",
  guru_philosophy_graham:
    "• 安全マージン（Margin of Safety）：本質的価値に対して極端に割安な価格でのみ購入し、判断ミスの余地を防御\n" +
    "• ミスター・マーケット：市場は毎日気まぐれに価格を提示する共同経営者に過ぎない。市場の感情に振り回されず、それを利用せよ\n" +
    "• 守りの投資：元本保全と下方リスクの防御を最優先とする極めて保守的なアプローチ\n" +
    "• 株式-債券バランス配分：株式25〜75%、残りを債券とし、市場状況に応じて機械的にポートフォリオを調節\n" +
    "• 定量分析：経営陣の約束やテーマなどの感情を徹底的に排除し、正味流動資産価値（NCAV）など財務データに基づく冷静な企業評価\n",
  guru_quotes_graham:
    "投資とは、徹底的な分析を通じて元本の安全性と適切な収益を約束するものであり、この要件を満たさないものは投機である\n" +
    "投資家の最大の問題であり、最悪の敵は、多くの場合自分自身である\n" +
    "短期的には市場は投票機だが、長期的には計量器である",
  guru_philosophy_dalio:
    "• オールウェザー戦略：経済サイクルを経済成長（加速/減速）とインフレ（上昇/下落）の4象限に分け完璧に備える\n" +
    "• リスクパリティ：資本額ではなく「資産クラスごとのリスク寄与度」を均等に配分し、特定資産の変動に振り回されないポートフォリオを構築\n" +
    "• 非負債資産ヘッジ：債務サイクル末期と財政赤字に備え、債券を減らし金（10〜15%）やビットコインなどの非負債資産で分散防衛\n" +
    "• 極端な透明性（Radical Transparency）：組織内で役職に関係なく真実を追求し、アイデアの実力主義（Idea Meritocracy）を実践\n" +
    "• 原則（Principles）：市場と人生を機械的な因果関係として理解し、失敗から得た教訓をアルゴリズムと体系的プロセスとしてシステム化\n" +
    "• 債務サイクルの理解：短期債務サイクル（ビジネスサイクル）と長期債務サイクルを分析し、マクロ経済の転換点に対応\n",
  guru_quotes_dalio:
    "水晶玉に頼って生きる者は、砕けたガラスを食べることになる\n" +
    "苦痛に反省を加えれば進歩になる（Pain + Reflection = Progress）\n" +
    "自分が知らないことを知ることは、自分が知っているどんなことよりも遥かに重要である",
  guru_philosophy_lilu:
    "• バフェット-マンガー流のアジア適用：バリュー投資の原則を、構造的成長が起きている中国・アジア市場で実践\n" +
    "• 深い企業分析：ビジネスモデルの本質、経営陣の誠実さ、そして長期的な競争優位性を徹底的に把握\n" +
    "• 超集中ポートフォリオ：一生に数回しかない高い確信を持つ少数銘柄にのみ大規模に資本を投下\n" +
    "• 長期保有：短期的な価格変動を無視し、企業の本質的価値が価格に反映されるまで5〜10年以上の超長期視点を維持\n" +
    "• 知的誠実さ：自らの無知と能力の限界を明確に認め、能力の輪（Circle of Competence）の中で徹底的に投資\n",
  guru_quotes_lilu:
    "投資における最大のリスクは価格変動ではなく、恒久的な資本損失だ\n" +
    "真のバリュー投資家は決して市場を打ち負かそうとはしない。彼らはただ自らの無知をコントロールするだけだ\n" +
    "一生のうちに本当に優れた投資アイデアはほんの数個あれば十分だ",
  guru_philosophy_ackman:
    "• アクティビスト投資：大規模な株式を取得後、企業経営に積極的に関与し、隠れた株主価値を強制的に引き出す\n" +
    "• 集中ポートフォリオ：最も確信を持てる5〜10社のシンプルで予測可能な優良企業に大規模集中投資\n" +
    "• ビジネスモデル分析：フリーキャッシュフローが豊富で、ブランド力が強く、参入障壁の高い強力な堀を持つ企業を選好\n" +
    "• 非対称リターン：損失の可能性と金額は極めて限定的だが、成功時に得る上方余地は無限大の機会を追求\n" +
    "• マクロヘッジ：市場の暴落やパンデミックなどの極端なマクロ経済シナリオに備え、CDSなどの巨大な防御的派生商品ポジションを活用\n",
  guru_quotes_ackman:
    "富は集中によって築かれ、分散によって守られる\n" +
    "最高の投資は、大衆がそれを最悪のアイデアだと嘲笑する時に行われる\n" +
    "シンプルで予測可能であり、圧倒的な市場地位と価格決定力を持つ優良企業を保有せよ",
  guru_philosophy_burry:
    "• 逆張り投資：市場多数の意見や熱狂に反するポジションを取ることを少しも躊躇わない\n" +
    "• バリューベース分析：群集心理を完全に排除し、企業の本質的価値と資産価値を精密かつ執拗に算出\n" +
    "• マクロベッティング：マクロ経済のトレンド、システミックリスク、資産バブルを深く分析し、確信を持てば巨大な方向性に賭ける\n" +
    "• 孤独な独立思考：ウォール街の主流の物語や他人の意見に流されず、徹底的に孤立した独自の分析のみに依存\n" +
    "• 高い現金比率：市場に確実で魅力的な機会が訪れるまで、果てしない忍耐を持って現金を保有し続ける\n",
  guru_quotes_burry:
    "私は早く間違えたのではない、早く正しかっただけだ\n" +
    "誰もが何かを信じているということは、誰もそれを検証していないということだ\n" +
    "狂乱の中で静かに本質的価値と隠れたテールリスクを計算せよ",
  guru_philosophy_fisher:
    "• グローバルマクロ：世界経済の巨大な流れと歴史的な市場サイクルを分析し、マクロ的な資産配分を決定\n" +
    "• 投資心理の逆利用：市場の極端な恐怖や過剰な楽観など、大衆の偏りを逆手にとって収益機会として活用\n" +
    "• 長期株式比率の拡大：資本主義システムにおいて、株式が長期的に他のどの資産よりも圧倒的に高いリターンを提供すると確信\n" +
    "• 幅広いグローバル分散：特定の国やセクターに偏るホームバイアスを排除し、世界中に幅広く分散投資\n" +
    "• 3つの質問：市場が知っていること、知らないこと、そして間違って信じていることを鋭く区別し、エッジを確保\n",
  guru_quotes_fisher:
    "市場は常に心配の壁を登っていく\n" +
    "誰もが知っていると思っていることは大抵間違っており、そこに最大の機会がある\n" +
    "短期的なヘッドラインはノイズに過ぎず、長期的な富の原動力は資本主義の革新である",
  guru_philosophy_cohen:
    "• マルチマネージャーモデル：多数の独立した投資戦略と天才的なマネージャーたちを一つのプラットフォームで並行運用\n" +
    "• リスク管理最優先：ポジションごとの厳格な損切りラインの設定と、ポートフォリオ全体のリスク限度を無慈悲に管理\n" +
    "• 短中期の取引：市場の短期的な非効率性を捉え、迅速な意思決定と高いポートフォリオ回転率で絶対収益を追求\n" +
    "• 情報の優位性：ウォール街最高水準の執拗なリサーチ能力と、膨大なオルタナティブデータ分析に基づく投資決定\n" +
    "• 柔軟な戦略：ロング/ショート・エクイティ、イベント・ドリブン、クオンツなど、市場環境に合わせてあらゆる戦略を動員\n",
  guru_quotes_cohen:
    "重要なのは予測の正確さではなく、損失をコントロールする無慈悲なリスク管理である\n" +
    "市場は効率的ではない。情報が非対称である時にこそ金が儲かる\n" +
    "取引の前提が崩れたなら、感情を捨てて即座にポジションを切れ",
  guru_philosophy_marks:
    "• 市場サイクル理論：市場は直線ではなく振り子のように揺れ動いており、現在私たちがサイクルのどこにいるかを把握することが核心\n" +
    "• 2次的思考（Second-Level Thinking）：他人と同じことをして超過収益は得られない。合意された大衆の考えより一次元深く、異なる思考が必要\n" +
    "• 激変（Sea Change）：超低金利時代が終わり正常金利環境が到来したことで、高利回りの信用/債券資産が株式に匹敵する魅力的なリターンを提供\n" +
    "• リスクの本質：リスクとは短期的な「ボラティリティ（変動性）」ではなく、「永久的な資本損失（Permanent Loss of Capital）」の可能性と定義\n" +
    "• 守りの投資：好況時に最大収益を追うより、不況時に損失を抑える防御的なポジショニングに遥かに集中\n" +
    "• 価格と価値の乖離：どんなに良い資産も高く買えば悪い投資になり、悪い資産も十分に安く買えば良い投資になる\n",
  guru_quotes_marks:
    "未来を予測することはできないが、準備することはできる\n" +
    "経験とは、自分が望んでいたものを手に入れられなかった時に得られるものだ\n" +
    "環境が変われば戦略も変わらなければならない。私たちは激変（Sea Change）の時代に生きている",
  guru_philosophy_klarman:
    "• 安全マージンの継承：グレアムの安全マージン哲学を現代市場に適用\n" +
    "• 絶対リターン追求：ベンチマーク対比の相対リターンではなく絶対リターンに集中\n" +
    "• 高い現金比率：良い機会がない時は現金比率を50%まで高めることも厭わない\n" +
    "• 市場の恐怖を活用：危機時に他者が売る中、割安資産を積極的に購入\n" +
    "• 下方保護最優先：リターン最大化より元本保全をより重視\n",
  guru_quotes_klarman:
    "バリュー投資とは、逆張り気質と計算機の結婚である\n" +
    "私たちの目標は金を稼ぐことではなく、金を失わないことだ。そうすれば利益はおのずとついてくる\n" +
    "市場は常に間違う可能性があり、価格変動がそのままリスクを意味するわけではない",
  guru_philosophy_templeton:
    "• グローバル逆張り：大衆がパニックに陥り資産を投げ売りする「最大悲観ポイント（Point of Maximum Pessimism）」で攻撃的に買い向かう\n" +
    "• 国境のない投資：ホームバイアスを完全に排除し、世界中のあらゆる国や資産クラスから最も割安な機会を執拗に探索する\n" +
    "• 長期バリュー投資：短期的なノイズを無視し、企業の本質的価値が実現するまで5〜10年以上の長期保有を完全に貫く\n" +
    "• 定量スクリーニング：低PER、低PBR、高利益率などの厳格な定量指標を活用し、市場のノイズをフィルタリングする\n" +
    "• 柔軟性と受容：特定の資産やスタイルに固執せず、現在最も価値のある市場がどこであっても動的に投資スタイルを適応させる\n",
  guru_quotes_templeton:
    "最大悲観の時こそが最高の買い時であり、最大楽観の時こそが最高の売り時である\n" +
    "大衆より優れたパフォーマンスを出したいなら、大衆とは違う行動を取らなければならない\n" +
    "投資において最も危険な4つの言葉は『今回は違う（This time it's different）』だ",
  guru_philosophy_soros:
    "• 再帰性理論（Reflexivity）：市場は効率的ではなく、参加者の偏った認識が市場価格に影響を与え、それが再びファンダメンタルズを変化させるフィードバックループを生成\n" +
    "• 大規模な方向性ベット：マクロ経済の不均衡を捉え、確信を持った時、通貨・債券・株式など資産クラスを問わずレバレッジを動員して巨大なベットを行う\n" +
    "• グローバルマクロ：政治・経済・社会の変化、中央銀行の政策方向を読み解き、マクロ的な投資機会を発掘\n" +
    "• 素早い損切りと生存：生き残ることが最重要であり、仮説が間違っていると判断した場合は直ちにポジションを清算して逃げるべき\n" +
    "• 混沌と非効率性の活用：市場の不安定性やバブルが形成される初期段階を、むしろ収益機会として積極的に活用\n" +
    "• 誤謬性（Fallibility）：人間は必然的に誤りを犯すものであり、自らの仮説が間違っている可能性があることを常に疑う\n",
  guru_quotes_soros:
    "正しいか間違っているかよりも、正しい時にいくら稼ぎ、間違った時にいくら失うかが重要だ\n" +
    "市場は常に間違っている\n" +
    "私が金持ちなのは、自分がいつ間違ったかを知り、間違いを素早く認めるからだ",
  guru_philosophy_wood:
    "• 破壊的イノベーション：現在のビジネスモデルを完全に破壊し、5〜10年後の世界を支配する技術にのみ集中投資\n" +
    "• 5大コアテーマ：AI、ロボティクス、エネルギー貯蔵、ゲノミクス（DNAシーケンシング）、ブロックチェーンが創出する指数関数的成長にベット\n" +
    "• 長期成長投資：革新的な技術が成熟するまでに発生する極めて激しい短期的なボラティリティを当然のものとして甘受し、長期的ポテンシャルに集中\n" +
    "• ライトの法則（Wright's Law）の適用：累積生産量が増加するにつれてコストが一定割合で低下するという原則を、テスラなどの技術株バリュエーションに適用\n" +
    "• 透明な運用体制：自社リサーチチームのオープンソースベースのリサーチと、毎日のファンド売買履歴を透明に大衆と共有\n",
  guru_quotes_wood:
    "イノベーションは課題を解決し、これまで存在しなかった全く新しい市場機会を創出する\n" +
    "私たちは歴史の正しい側、イノベーションの側に立ち、明日を早めている\n" +
    "破壊的イノベーションに投資する際は、短期的な変動を恐れず5年の技術Sカーブを見据えよ",

  guru_philosophy_druckenmiller:
    "• マクロ運用の名手：マクロ経済、金融政策、金利、株式の相関関係を洞察し、確信が持てた時に巨大な方向性ポジションを構築\n" +
    "• ビットコイン＆インフラ：ビットコインの価値保存ブランドを認め、AIデータセンターおよびマイニング電力インフラの非対称な上方にベット\n" +
    "• 高確信の集中ベット：平凡なアイデアには分散投資で防御するが、絶大な確信がある瞬間には全資本を集め、レバレッジでホームランを狙う\n" +
    "• 柔軟性とトレンド追従：自らの分析が間違っていると判断したり、市場の巨大なトレンドが崩れたりした場合はプライドを捨て、即座にポジションを180度転換\n" +
    "• 非対称リスク管理：間違った賭けの損失は極めて短く断ち切り、正しい賭けの収益区間は執拗に長く持ち続けて絶対収益を創出\n",
  guru_quotes_druckenmiller:
    "長期的に圧倒的な収益率を生み出す道は、徹底的な資本保全と、時折打つ巨大なホームランだ\n" +
    "卵を一つのカゴに入れろ。そしてそのカゴを昼夜問わず非常に注意深く見張れ\n" +
    "市場を当てることよりも重要なのは、絶大な確信がある時に勝負をかける勇気である",
  guru_philosophy_smith:
    "• 優良企業の長期保有：「良い企業を買い、買い過ぎず、何もしない（Buy good companies, don't overpay, do nothing）」という核心原則\n" +
    "• 高ROCE重視：資本を再投資し持続的に高い利益を生む、強固な堀を持つ資本軽量（Capital-light）企業を選別\n" +
    "• AI過剰CapExへの警戒：ビッグテックによる無秩序なAIインフラ軍備競争が、企業の資本収益率とフリーキャッシュフローを毀損しないか厳格に監視\n" +
    "• 集中ポートフォリオ：市場収益率を食い潰す過度な分散を拒否し、約20〜30のコア銘柄にのみ集中してアイデアの質で勝負\n" +
    "• 実践的アクティブ交代：長期保有を基本としつつも、ファンダメンタルズや資本効率が崩れた企業は教条主義に陥らず迅速に売却\n" +
    "• 複利メカニズムと忍耐：内部再投資収益率の高い偉大な企業を長期保有し、複利効果を最大化\n",
  guru_quotes_smith:
    "良い企業を買い、買い過ぎず、何もしない（Buy good companies, don't overpay, do nothing）\n" +
    "リスクを減らすために盲目的に分散するアプローチには賛同しない。保有するなら最高の企業を保有せよ\n" +
    "投資家が犯す最大の過ちは、ポートフォリオをいじり回し、何かをしなければならないと感じることだ",
  guru_philosophy_greenblatt:
    "• マジック・フォーミュラ（魔法の公式）：高い益回り(Earnings Yield)で割安さを、高い資本収益性(ROIC)で企業の質を同時に満たす銘柄を機械的に選別\n" +
    "• 定量バリュー投資：強欲と恐怖という人間の感情を徹底的に排除し、数学的ルールに従って冷酷に資本を配分するシステム型アプローチ\n" +
    "• 放置された優良株の発掘：市場が一時的な悪材料で無関心に投げ売りした、割安かつ高品質な企業を体系的なフィルタリングで見つけ出す\n" +
    "• 分散運用と定期リバランス：20〜30銘柄で個別企業のリスクを分散し、1年単位の機械的なリバランスでファクター戦略の一貫性を維持\n" +
    "• 忍耐が核心：戦略が統計的に有効であっても、3〜4年程度は市場に劣後することがあり、この苦痛に耐えてこそ長期的な超過収益を得られる\n",
  guru_quotes_greenblatt:
    "価値を先に見積もり、それより遥かに安く買え。短期的な市場はミスター・マーケットの感情に振り回される\n" +
    "魔法の公式が常に機能するわけではないというその事実こそが、長期的に魔法の公式を機能させる核心的な原動力である",
  guru_philosophy_piotroski:
    "• Fスコア（ピオトロスキー・スコア）：9つの厳格な二値財務基準（収益性、財務構造、営業効率）により企業のファンダメンタルズ健全性を0〜9点で定量評価\n" +
    "• バリュー株フィルター：単に簿価対市価(BM)が高いだけの割安株（バリュートラップ）を避け、ターンアラウンド中か財務体質が強固な優良バリュー株だけを選別\n" +
    "• 収益性とキャッシュフロー評価：純利益よりもキャッシュフローが大きいか（発生主義品質）、ROAが前年比で改善したかなど、利益の質を最優先\n" +
    "• 財務健全性の追跡：新規株式発行の有無、負債比率の減少、流動比率の改善など、財務的安定性が確保された企業にのみ資本を投入\n" +
    "• 運営効率性の診断：粗利率の上昇と資産回転率の改善など、経営効率化が実質的に進行しているかをデータで証明\n",
  guru_quotes_piotroski:
    "単に安い株を買うのは危険だ。その企業の財務諸表が改善しているという決定的な証拠をデータで確認せよ\n" +
    "高BM企業のうち、財務が強固な9点満点の銘柄だけがバリュー投資の勝率を圧倒的に高めてくれる",
  guru_philosophy_oneil:
    "• CAN SLIMシステム：企業のファンダメンタルズと株価チャートのテクニカル分析を完璧に融合し、超高速成長株を選別する体系的投資手法\n" +
    "• C（当期業績）＆ A（年間業績）：直近四半期EPSが前年同期比で最低でも25%以上成長しており、過去3〜5年間にわたり爆発的成長を持続した企業を追求\n" +
    "• N（新製品・新高値）：世界を揺るがす革新的な新製品やサービスを持ち、株価が52週新高値を突破する強気モメンタムで買い\n" +
    "• S・L・I・M要件：供給が少ない株式、市場を主導する1位の先導株、機関投資家の積極的な買い、そして市場全体の確固たる上昇トレンド入りを総合判断\n" +
    "• 無慈悲な損切りルール：買値から7〜8%下落した場合は、いかなる例外や言い訳もなしに機械的に損切りし、壊滅的な資本損失を根源から遮断\n",
  guru_quotes_oneil:
    "株式市場で勝つ最大の秘訣は、自分が間違っていた時に失う金額を極力少なくし、素早く撤退することだ\n" +
    "安い株を買って安く売るな。高い株を買ってさらに高く売れ\n" +
    "最も偉大な株は常に最初は高すぎるように見え、最もひどい株は常に最も安く見える",
  guru_philosophy_bogle:
    "• インデックス革命: すべての株式を所有せよ。市場平均を上回ろうとする試みは、結局は手数料のせいで失敗する。\n" +
    "• コストの最小化: 投資リターンを蝕む運用手数料、売買回転率、税金を容赦なくコントロールせよ。\n" +
    "• 航路を守れ(Stay the Course): 市場の短期的なノイズや暴落に揺さぶられず、自分が決めた資産配分を最後まで維持せよ。\n" +
    "• 複利の魔法: 複利の利息は投資における最大の奇跡だが、複利のコストは最も恐ろしい災難である。\n" +
    "• シンプルさの美学: 複雑なファンドやデリバティブの代わりに、低コストの広範なインデックスファンド一つで十分だ。\n",
  guru_quotes_bogle:
    "干し草の山から針を探そうとするな、干し草の山全体を買え。\n" +
    "時間はあなたの友人であり、衝動はあなたの敵である。\n" +
    "投資の最大の敵はコストと感情である。市場全体を買い、航路を守り続けよ。",
  guru_philosophy_swensen:
    "• 基金モデル(Endowment Model): 伝統的な株式・債券の構成を超え、代替資産（プライベートエクイティ、不動産、コモディティ）に大規模に分散投資せよ。\n" +
    "• 株式中心のポートフォリオ: 長期的な購買力を維持するため、期待収益率の高い株式的な資産の比率を高めよ。\n" +
    "• 真の分散: 互いに相関関係の低い資産クラスを組み合わせることで、リターンを損なうことなくポートフォリオのリスクを根本的に低下させよ。\n" +
    "• 非流動性プレミアム: 直ちに現金化する必要のない長期資金であれば、流動性を放棄する代わりにより高いリターン（非流動性プレミアム）を得よ。\n" +
    "• 機械的リバランス: 市場が揺れ動く時に感情に流されず、価格が上がった資産を売り、下がった資産を買うリバランスを厳格に執行せよ。\n",
  guru_quotes_swensen:
    "分散投資は投資における唯一のフリーランチである。\n" +
    "投資家の最大の敵は、常に投資家自身である。\n" +
    "長期的な投資成果の90%以上は、個別銘柄の選択ではなく資産配分の構造によって決まる。",
  guru_philosophy_taleb:
    "• バーベル戦略: 中程度のレベルのリスクを避け、極めて安全な資産(90%)と極めて危険な資産(10%)の両極端に資本を配分せよ。\n" +
    "• アンチフラジャイル(反脆さ): 衝撃や無秩序に耐えるだけでなく、むしろその混沌の中でより強くなり収益を上げるポジションを構築せよ。\n" +
    "• ブラックスワンへの備え: 金融モデルが予測できない極端で破壊的な例外事象が発生した時に、破産しないことが最も重要である。\n" +
    "• 脆弱性と投機排除: 本質的価値のない投機的流行資産（Bitcoin Black Paper）の脆弱性を厳格に警戒せよ。\n" +
    "• 非対称な報酬の追求: プットオプションや現物コモディティなど、下方リスクが限定され上方ポテンシャルが無限の場所に賭けよ。\n",
  guru_quotes_taleb:
    "生存がすべてに優先する。破産してはならない、そうでなければ長期的なリターンも存在しない。\n" +
    "風はろうそくの火を消すが、炎をより燃え上がらせる。炎になれ。\n" +
    "生き残れない壊滅的リスクを冒すことは投資ではなく、自殺である。",
  guru_philosophy_griffin:
    "• マルチストラテジーとファクター中立: 市場の方向性に賭けるのではなく、ロングショートの相対価値分析を通じて純粋なアルファを抽出せよ。\n" +
    "• センターブックのリスク規律: 損失限度を超過したり投資仮説が崩れたポジションは、感情を排して直ちにアンワインドせよ。\n" +
    "• 計量的な優位性と情報効率: データと統計的確率に基づいて価格の歪みを捉え、情緒的なナラティブを徹底的に排除せよ。\n" +
    "• 資本回転率の極大化: ポートフォリオの遊休資本を最小化し、機会費用を常に点検して最高のリスク調整後リターンに資本を集中せよ。\n" +
    "• マクロ経済と政策の現実主義: 金利動向、流動性の変化、財政政策が市場構造に及ぼす実質的な影響を厳密に織り込め。\n" +
    "• 「我々は市場の気まぐれを予測しようとはしない。非効率性を測定し、規律ある実行を通じて優位性を収穫するのみである」",
  guru_quotes_griffin:
    "市場はあなたの感情や願望には一切関心がない。データとリスク規律のみが真実を語る。\n" +
    "資本配分において最も重要なのは、自分が間違っていた時にそれを認め、即座に損切りする勇気である。\n" +
    "アルファは永遠ではない。システムとモデルを絶えず進化させ続けなければ、市場から淘汰される。",
  lynch_tenbagger_title: "ピーター・リンチ テンバガー採点",
  lynch_tenbagger_desc:
    "保有株や気になる銘柄をピーター・リンチのPEG・成長・財務基準でスコアリングします。PEG < 1.0、EPS成長率 > 15%、売上成長率 > 10%、D/E < 80%、営業利益率 > 10%、時価総額$10B未満ほど高スコア。低PEG・高成長の中小型株発掘に最適です。",
  lynch_criterion_peg: "PEGレシオ",
  lynch_criterion_eps: "EPS成長率",
  lynch_criterion_rev: "売上成長率",
  lynch_criterion_debt: "負債比率 (D/E)",
  lynch_criterion_margin: "営業利益率",
  lynch_criterion_cap: "時価総額",
  lynch_no_data: "データなし",
  lynch_disclaimer:
    "※ Yahoo Financeの財務データに基づきます。投資判断の根拠として使用しないでください。",
  lynch_progress_enrich: (done, total) => `詳細分析中… (${done}/${total})`,
  lynch_phase_enrich: "銘柄の詳細な財務データを補強中…",
  lynch_no_result: "Yahoo Financeから銘柄データを取得できませんでした。しばらくしてから再試行してください。",
  lynch_tenbagger_badge: "テンバガー候補",
  lynch_initial_guide: "ポートフォリオ分析またはティッカー検索で採点を開始してください。",

  // ─── Analyzer Common (mode tabs) ─────────────────────────────────────────────
  analyzer_mode_portfolio: "マイポートフォリオ",
  analyzer_mode_search: "ティッカー検索",
  analyzer_portfolio_desc: (count) => `ポートフォリオ内の株式 ${count}銘柄を採点します。`,
  analyzer_btn_portfolio: "ポートフォリオ採点",
  analyzer_btn_search: "分析",
  analyzer_search_placeholder: "ティッカーまたは銘柄名を入力（例：AAPL、トヨタ）",

  // ─── Magic Formula Analyzer ──────────────────────────────────────────────────
  mf_title: "ジョエル・グリーンブラット マジック・フォーミュラ採点",
  mf_desc:
    "高い益回り(EY)と高い資本収益率(ROC)を兼ね備えた銘柄を採点します。EY > 10%、ROC > 25%、営業利益率 > 15%、D/E < 50%、時価総額$1B–$10B帯ほど高スコア。感情を排したルール基盤のバリュー株発掘に最適です。",
  mf_criterion_ey: "益回り",
  mf_criterion_roc: "資本収益率",
  mf_criterion_margin: "営業利益率",
  mf_criterion_debt: "負債比率 (D/E)",
  mf_criterion_cap: "時価総額",
  mf_no_data: "データなし",
  mf_disclaimer:
    "※ Yahoo Financeの財務データに基づきます。投資判断の根拠として使用しないでください。",
  mf_progress_enrich: (done, total) => `詳細分析中… (${done}/${total})`,
  mf_phase_enrich: "銘柄の詳細な財務データを補強中…",
  mf_no_result: "Yahoo Financeから銘柄データを取得できませんでした。しばらくしてから再試行してください。",
  mf_magic_badge: "マジック・フォーミュラ適合",
  mf_initial_guide: "ポートフォリオ分析またはティッカー検索で採点を開始してください。",

  // Graham
  graham_analyzer_title: "ベンジャミン・グレアム 防御的投資 採点器",
  graham_analyzer_desc:
    "保有株または任意のティッカーをグレアムの安全余裕基準で採点します。P/E < 15、P/B < 1.5、グレアムナンバー(P/E×P/B) < 22.5、流動比率 > 2.0、D/E < 50%、配当利回り > 3%ほど高スコア。財務的に安定した割安ディフェンシブ株の発掘に最適です。",
  graham_criterion_pe: "P/E比率",
  graham_criterion_pb: "P/B比率",
  graham_criterion_gn: "グレアムナンバー",
  graham_criterion_cr: "流動比率",
  graham_criterion_debt: "負債比率 (D/E)",
  graham_criterion_div: "配当利回り",
  graham_no_data: "データなし",
  graham_disclaimer:
    "※ Yahoo Financeの財務データに基づきます。投資判断の根拠として使用しないでください。",
  graham_progress_enrich: (done, total) => `詳細分析中… (${done}/${total})`,
  graham_phase_enrich: "銘柄の詳細な財務データを補強中…",
  graham_no_result: "Yahoo Financeから銘柄データを取得できませんでした。しばらくしてから再試行してください。",
  graham_defensive_badge: "️ 防御的投資適合",
  graham_initial_guide: "ポートフォリオ分析またはティッカー検索で採点を開始してください。",

  // Smith
  smith_analyzer_title: "テリー・スミス クオリティコンパウンダー 採点器",
  smith_analyzer_desc:
    "保有株または任意のティッカーをスミスのクオリティコンパウンダー基準で採点します。ROE > 20%、営業利益率 > 15%、FCF転換率 > 80%、売上成長率 > 10%、D/E < 50%ほど高スコア。高い収益性とキャッシュ創出力を持つ複利成長型の優良株発掘に最適です。",
  smith_criterion_roe: "ROE",
  smith_criterion_margin: "営業利益率",
  smith_criterion_fcf: "FCF転換率",
  smith_criterion_rev: "売上成長率",
  smith_criterion_debt: "負債比率 (D/E)",
  smith_no_data: "データなし",
  smith_disclaimer:
    "※ Yahoo Financeの財務データに基づきます。投資判断の根拠として使用しないでください。",
  smith_progress_enrich: (done, total) => `詳細分析中… (${done}/${total})`,
  smith_phase_enrich: "銘柄の詳細な財務データを補強中…",
  smith_no_result: "Yahoo Financeから銘柄データを取得できませんでした。しばらくしてから再試行してください。",
  smith_quality_badge: "クオリティコンパウンダー",
  smith_initial_guide: "ポートフォリオ分析またはティッカー検索で採点を開始してください。",

  // Piotroski F-Score
  piotroski_analyzer_title: "ピオトロスキー Fスコア採点",
  piotroski_analyzer_desc:
    "保有株や任意のティッカーをピオトロスキの9つの二項財務基準で採点します。収益性(ROA > 0、営業CF > 0、ΔROA改善、CF > 純利益)、財務健全性(負債減少、流動比率改善、株式希薄化なし)、運営効率(粗利率・資産回転率改善)の3分野計9点満点。財務体質が堅固なバリュー株の選別に最適です。",
  piotroski_criterion_roa: "ROA（総資産利益率）",
  piotroski_criterion_cfo: "営業キャッシュフロー",
  piotroski_criterion_delta_roa: "ΔROA（前年比）",
  piotroski_criterion_accruals: "発生主義品質",
  piotroski_criterion_delta_leverage: "Δ長期負債",
  piotroski_criterion_delta_liquidity: "Δ流動比率",
  piotroski_criterion_equity_dilution: "株式希薄化",
  piotroski_criterion_delta_margin: "Δ粗利率",
  piotroski_criterion_delta_turnover: "Δ資産回転率",
  piotroski_no_data: "データなし",
  piotroski_disclaimer:
    "※ Yahoo Finance の財務データに基づきます。投資判断の唯一の根拠にしないでください。",
  piotroski_progress_enrich: (done, total) => `詳細分析中… (${done}/${total})`,
  piotroski_phase_enrich: "銘柄の詳細財務データを補強中…",
  piotroski_no_result: "Yahoo Financeから銘柄データを取得できませんでした。しばらくしてから再試行してください。",
  piotroski_fscore_badge: "Fスコア優良",
  piotroski_initial_guide: "ポートフォリオ分析またはティッカー検索で採点を開始してください。",

  // O'Neil CAN SLIM
  oneil_analyzer_title: "ウィリアム・オニール CAN SLIM採点",
  oneil_analyzer_desc:
    "保有株や任意のティッカーをオニールのCAN SLIM 7基準で採点します。C(四半EPS成長 ≥ 25%)、A(年間EPS成長 ≥ 25%)、N(52週高値近接 ≥ 90%)、S(浮動株 < 50M株)、L(高い相対強度)、I(機関保有 30–70%)、M(時価総額$2B–$50B)で評価します。爆発的な業績成長と強いモメンタムを持つ成長株の発掘に最適です。",
  oneil_criterion_current: "四半期EPS成長率 (C)",
  oneil_criterion_annual: "年間EPS成長率 (A)",
  oneil_criterion_newhigh: "52週高値近接 (N)",
  oneil_criterion_supply: "浮動株数 (S)",
  oneil_criterion_leader: "相対強度 (L)",
  oneil_criterion_institutional: "機関保有比率 (I)",
  oneil_criterion_cap: "時価総額 (M)",
  oneil_no_data: "データなし",
  oneil_disclaimer:
    "※ Yahoo Finance の財務データに基づきます。投資判断の唯一の根拠にしないでください。",
  oneil_progress_enrich: (done, total) => `詳細分析中… (${done}/${total})`,
  oneil_phase_enrich: "銘柄の詳細財務データを補強中…",
  oneil_no_result: "Yahoo Financeから銘柄データを取得できませんでした。しばらくしてから再試行してください。",
  oneil_canslim_badge: "CAN SLIM適合",
  oneil_initial_guide: "ポートフォリオ分析またはティッカー検索で採点を開始してください。",

  // ─── Buffett Indicator
  buffett_indicator_title: "バフェット指標 (Buffett Indicator)",
  buffett_indicator_subtitle: "米国株式市場 時価総額 / GDP",
  buffett_indicator_ratio_label: "現在のバフェット指標",
  buffett_indicator_market_cap: "時価総額",
  buffett_indicator_gdp: "GDP",
  buffett_indicator_year: "基準日付",
  buffett_indicator_loading: "データを読み込み中…",
  buffett_indicator_error: "データを取得できませんでした。しばらくしてから再試行してください。",
  buffett_indicator_status_deep_under: "大幅に割安",
  buffett_indicator_status_under: "割安",
  buffett_indicator_status_fair: "適正評価",
  buffett_indicator_status_over: "割高",
  buffett_indicator_status_deep_over: "大幅に割高",
  buffett_indicator_source: "時価総額: Yahoo Finance ^W5000 · GDP: World Bank",
  buffett_indicator_desc: "バフェット指標は、米国株式市場全体の時価総額をGDPで割った値です。バフェットは『おそらく最も良い単一の評価指標』と呼んでおり、75%未満は買い機会、200%超えは『火遊び』と述べました。",

  settings_title: "設定",
  settings_tab_app: "アプリ設定",
  settings_tab_investment: "投資情報",
  settings_tab_data: "データ・バックアップ",
  settings_outline_nav: "設定目次",
  settings_sub_display: "表示通貨・言語",
  settings_sub_refresh: "為替・株価更新",
  settings_sub_target: "目標資産配分",
  settings_sub_profile: "投資家プロフィール",
  settings_sub_storage: "ストレージ・バックアップ",
  settings_sub_danger: "危険エリア",
  settings_display_title: "表示通貨・言語",
  settings_display_currency_title: "表示通貨",
  settings_display_currency_desc:
    "ダッシュボードの金額表示に使用する基準通貨と表示言語を選択します。",
  settings_language_label: "表示言語",
  settings_storage_title: "ローカルストレージ状態",
  settings_danger_zone_title: "危険ゾーン",
  settings_fx_title: "為替レート",
  settings_fx_cache_warn: (time) =>
    `為替レート取得失敗 — キャッシュ値使用中（${time} 時点基準）`,
  settings_data_refresh_title: "為替・時価更新",
  settings_data_refresh_refreshing: "取得中…",
  settings_data_refresh_refresh: "今すぐ更新",
  settings_data_refresh_auto: "アプリ起動時に自動取得されます。",
  settings_data_refresh_time: (time) => `${time} 時点`,
  settings_data_refresh_cache_warn: (time) =>
    `取得失敗 — キャッシュ値使用中（${time} 時点基準）`,
  settings_data_refresh_result: (updated, total) =>
    `${total}件中${updated}件時価更新`,
  settings_data_refresh_no_ticker: "ティッカーが登録された資産がありません。",
  data_refresh_error:
    "為替/時価の取得に失敗しました。ネットワーク状態を確認してください。",
  data_refresh_partial_fail: (names) =>
    `以下の銘柄の時価取得に失敗しました。資産詳細から現在価格を手動で入力してください: ${names.join("、")}`,

  drive_title: "Google Drive 同期",
  drive_desc:
    "ポートフォリオデータを個人のGoogle Driveのアプリ専用フォルダに自動保存します。他の端末で同じGoogleアカウントでサインインするとデータを復元できます。",
  drive_connect: "Googleで接続",
  drive_disconnect: "接続解除",
  drive_connected: "Drive接続済み",
  drive_syncing: "読込中…",
  drive_saving: "保存中…",
  drive_synced_at: (time) => `${time}に同期済み`,
  drive_sync_now: "今すぐ同期",
  drive_save_to_drive: "Driveに保存",
  drive_load_from_drive: "Driveから読み込む",
  drive_no_client_id: "VITE_GOOGLE_CLIENT_IDが設定されていません。",
  drive_error_prefix: "同期エラー:",
  drive_conflict_title: "データ競合を検出",
  drive_conflict_desc: (driveTime, localTime) =>
    `Driveデータ（${driveTime}）はローカルデータ（${localTime}）より新しいです。どちらのデータを使用しますか？`,
  drive_use_drive: "Driveデータを使用",
  drive_use_local: "ローカルデータを維持",
  drive_error_no_client_id:
    "Google Client IDが設定されていません。.envファイルを確認してください。",
  drive_error_gis_not_loaded:
    "Google Identity Servicesスクリプトがロードされていません。",
  settings_target_title: "目標配分",
  settings_target_section_desc: "資産カテゴリごとの目標配分比率を設定します。合計は100%である必要があります。",
  settings_target_sum: (n) => `合計: ${n}%`,
  settings_target_save: "保存",
  settings_target_saved: "保存しました",
  settings_data_title: "データバックアップと管理",
  settings_data_local_auto_note:
    "すべてのポートフォリオデータはブラウザのローカルストレージ（localStorage）にリアルタイムで自動保存されます。",
  settings_data_local_title: "ローカルストレージ初期化",
  settings_data_desc:
    "すべてのデータはブラウザのローカルストレージに保存されます。",
  settings_data_count: (n) => `登録資産数: ${n}件`,
  settings_data_reset: "全データ初期化",
  settings_data_reset_confirm:
    "すべてのデータ（資産・設定）を初期化します。この操作は元に戻せません。",
  settings_data_drive_title: "Google Drive データ削除",
  settings_data_drive_note:
    "Google Driveに保存されたデータを削除するには、Googleアカウントのアプリ連携管理ページ（myaccount.google.com/permissions）でこのアプリのアクセス権限を解除してください。権限を解除するとDriveに保存されたバックアップファイルも削除されます。",
  storage_persisted_active: "永続ストレージ有効 (Safe)",
  storage_persisted_inactive: "標準ストレージ (ブラウザ自動削除の可能性あり)",
  storage_request_persist: "永続ストレージを有効化",
  storage_usage_label: (used: string, quota: string) => `ローカルストレージ使用量: ${used} (割り当て量: ${quota})`,
  storage_persisted_desc:
    "ブラウザの空き容量不足やSafariの7日間未訪問削除ポリシー(ITP)からポートフォリオデータを保護するため、永続ストレージ権限をリクエストします。",
  offline_badge_title: "オフライン",
  offline_badge_tooltip: "ネットワークに接続されていません。端末に保存されたローカルデータで動作しています。",
  backup_json_title: "オフライン統合バックアップ (JSON)",
  backup_json_desc:
    "クラウドにログインすることなく、資産、設定、プロフィール、スナップショット、証券口座、FIRE計画などすべてのポートフォリオデータを単一ファイルで安全にバックアップ・復元できます。",
  backup_json_export_btn: "全体バックアップをダウンロード (.json)",
  backup_json_import_btn: "バックアップファイルを復元 (.json)",
  backup_json_success: "バックアップデータを正常に復元しました。",
  backup_json_error: "無効または破損したバックアップファイルです。",
  backup_json_confirm: "現在のローカルデータがバックアップファイルの内容で上書きされます。続行しますか？",
  backup_json_quota_exceeded:
    "バックアップファイルのサイズがブラウザのローカルストレージ制限（約5MB）に近づいているため、保存に失敗する可能性があります。不要なスナップショットを整理して再試行してください。",
  modal_confirm: "確認",
  modal_cancel: "キャンセル",
  modal_close: "閉じる",
  settings_data_reset_title: "全ローカルデータの初期化",
  backup_json_import_title: "ポートフォリオバックアップの復元",

  profile_title: "プロフィール",
  profile_desc:
    "グルとの対話時に使用される個人情報です。ローカルに保存され、外部サーバーには送信されません。すべての入力はリアルタイムで端末に自動保存されます。",
  profile_nickname_label: "ニックネーム（グルに呼んでほしい名前）",
  profile_nickname_placeholder: "例: はなこ",
  profile_age_label: "年齢",
  profile_age_placeholder: "例: 35",
  profile_annual_income_label: "年収入",
  profile_annual_income_placeholder: "例: 6000000",
  profile_monthly_budget_label: "毎月の投資可能額",
  profile_monthly_budget_placeholder: "例: 50000",
  profile_plan3y_label: "3年投資計画",
  profile_plan3y_placeholder:
    "例: 3年以内に配当収入月3万円を目指し、成長株中心にリバランス…",
  profile_plan5y_label: "5年投資計画",
  profile_plan5y_placeholder:
    "例: 5年後に結婚資金として 1000万円を目指す…",
  profile_plan10y_label: "10年投資計画",
  profile_plan10y_placeholder:
    "例: 10年後に配当収入だけで生活費を賄える経済的自由を達成…",
  profile_notes_label: "特記事項 / 注意点",
  profile_notes_placeholder:
    "例: 住宅ローン残高 2,300万円（15年）。投資予算のうち毎月 5万円は S&P500 ETF自動購入済み、実質的な積立投資は毎月 3万円分…",
  profile_save: "保存",
  profile_saved: "保存しました",

  at_col_name: "銘柄",
  at_col_market: "市場",
  at_col_category: "分類",
  at_col_quantity: "数量",
  at_col_avg_buy_price: "取得単価",
  at_col_current_price: "現在値",
  at_col_value: "評価額",
  at_col_pnl: "損益",
  at_col_return: "騰落率",
  at_col_weight: "比重",
  at_col_actions: "操作",
  at_empty_title: "資産が登録されていません",
  at_empty_desc: "上の「資産追加」ボタンから最初の資産を登録してください。",
  at_btn_edit: "編集",
  at_btn_delete: "削除",
  at_unclassified: "未分類",
  at_filter_all_market: "全市場",
  at_filter_all_type: "全種類",
  at_filter_all_category: "全カテゴリ",
  at_filter_clear: "フィルター解除",
  at_filter_count: (shown, total) => `${shown} / ${total}銘柄`,
  at_filter_no_result: "該当する資産がありません。",
  at_col_ticker: "ティッカー",
  at_col_visibility: "表示範囲",
  at_filter_all_visibility: "すべての表示範囲",
  at_filter_all_account: "すべての口座",
  filter_select_all: "すべて選択",
  filter_clear_all: "すべて解除",
  ticker_search_no_result: "検索結果がありません。",
  ticker_search_error: "検索に失敗しました。ネットワーク状態を確認してください。",

  history_title: "資産構成の推移",
  history_value: "評価額",
  history_cost: "取得原価",
  history_pnl: "損益",
  history_return: "リターン",
  history_no_data: "データを収集中です。明日からグラフが表示されます。",
  history_auto_record_hint:
    "ダッシュボード訪問時に日次の資産推移が自動で記録されます。",
  history_range_1m: "1ヶ月",
  history_range_3m: "3ヶ月",
  history_range_6m: "6ヶ月",
  history_range_1y: "1年",
  history_range_all: "全期間",
  history_all_portfolio_badge: "全ポートフォリオ基準",

  pnl_chart_title: "銘柄別損益状況",
  pnl_chart_pnl: "損益",
  pnl_chart_profit: "利益",
  pnl_chart_loss: "損失",
  pnl_chart_top12: "損益絶対値上位12銘柄",
  pnl_sort_abs: "絶対値順",
  pnl_sort_profit: "利益順",
  pnl_sort_return: "リターン順",
  pnl_show_all: (count) => `全件表示 (${count})`,
  pnl_summary_win_loss: (win, loss) => `利益 ${win} · 損失 ${loss}`,

  af_mode_stock: "銘柄検索",
  af_mode_cash: "現金/預金",
  af_mode_crypto: "仮想通貨",
  af_mode_manual: "手動入力",
  af_search_hint: "ティッカーまたは銘柄名を入力して検索してください。",
  af_search_placeholder: "ティッカーまたは銘柄名…",
  af_search_btn: "検索",
  af_searching: "検索中…",
  af_results_count: (n) => `検索結果: ${n}件`,
  af_no_results: "該当なし",
  af_manual_hint:
    "Yahoo Finance で検索できない銘柄（投資信託など）を手動で入力します。\nISIN またはシンボルがわかれば入力後に現在値取得を試みてください。",
  af_entry_mode_simple: "簡易入力",
  af_entry_mode_detail: "詳細入力",
  af_simple_amount_label: "評価額 *",
  af_simple_amount_placeholder: "現在の保有評価額を入力してください",
  af_name_label: "銘柄名 *",
  af_ticker_label: "シンボル / ISIN（任意）",
  af_asset_type_label: "資産種別",
  af_market_label: "市場",
  af_currency_label: "通貨",
  af_quantity_label: "保有数量 *",
  af_avg_price_label: "取得単価",
  af_current_price_label: "現在値",
  af_current_price_help: "※ 入力された現在値は自動更新時に上書きされる場合があります。ただし、自動更新が失敗する資産（投資信託など）は手動入力した価格が維持されるため、手動で損益を追跡できます。",
  af_current_price_auto: "Yahoo Finance 自動取得",
  af_fetch_price_btn: "現在値取得",
  af_fetching: "取得中…",
  af_currency_placeholder: "通貨を選択",
  af_currency_no_result: "結果なし",
  af_back_to_search: "← 検索に戻る",
  af_re_search: "← 再検索",
  af_btn_cancel: "キャンセル",
  af_btn_submit: "登録完了",
  af_manual_name_placeholder: "例: 楽天・プラス・Ｓ＆Ｐ５００インデックス・ファンド",
  af_manual_ticker_placeholder: "0P0001D75H.T または JP90C000KRC0",
  af_manual_link: "Yahoo Finance で見つかりませんか？ → 手動入力",
  af_cash_amount_label: "保有額",
  af_crypto_hint: "コインのティッカーを入力して取引ペアを選択してください。",
  af_crypto_search_btn: "取引ペアを検索",
  af_crypto_searching: "取得中…",
  af_crypto_pair_title: "取引ペアを選択",
  af_crypto_no_pairs:
    "取引ペアが見つかりません。ティッカーを確認してください。",
  af_crypto_selected: "選択済み",
  af_crypto_select: "選択",
  af_buy_price_label: "取得単価",
  af_current_price_placeholder: "自動取得または手動入力",
  af_account_label: "口座",
  af_account_none: "口座未指定",
  af_visibility_label: "表示範囲",
  af_visibility_help: "ダッシュボードおよび投資グルAI相談への包含を設定します。",

  broker_manage_btn: "口座管理",
  broker_title: "口座管理",
  broker_add_btn: "口座を追加",
  broker_edit_btn: "編集",
  broker_save_btn: "保存",
  broker_delete_btn: "削除",
  broker_cancel_btn: "キャンセル",
  broker_empty: "登録済みの口座がありません。口座を追加してください。",
  broker_country_label: "国",
  broker_name_label: "金融機関",
  broker_type_label: "口座種別",
  broker_type_none: "指定なし",
  broker_type_custom: "直接入力...",
  broker_type_custom_placeholder: "口座種別を直接入力 (例: 法人, つみたて専用など)",
  broker_nickname_label: "ニックネーム",
  broker_name_placeholder: "例: SBI証券、楽天銀行、Fidelity、Chase",
  broker_type_placeholder: "例: NISA、特定、一般、IRA",
  broker_nickname_placeholder: "例: SBI NISA、楽天 特定",
  broker_delete_confirm: "この口座を削除しますか？",
  broker_delete_inline_confirm: "本当に削除しますか？",
  broker_confirm_btn: "確認",
  broker_col_nickname: "ニックネーム",
  broker_col_broker: "金融機関",
  broker_col_type: "口座種別",
  broker_col_country: "国",

  atype_stock: "株式",
  atype_etf: "ETF",
  atype_fund: "ファンド・投資信託",
  atype_bond: "債券",
  atype_other: "その他",
  atype_crypto: "仮想通貨",
  atype_cash: "現金/預金",
  market_jp: "日本 (JP)",
  market_us: "米国 (US)",
  market_kr: "韓国 (KR)",
  market_eu: "ヨーロッパ (EU)",
  market_other: "その他",
  currency_jpy: "円 (JPY)",
  currency_usd: "ドル (USD)",
  currency_krw: "ウォン (KRW)",
  currency_eur: "ユーロ (EUR)",

  nav_fire: "FIREプランナー",
  fire_title: "FIREプランナー",
  fire_desc: "現在の資産、貯蓄額、期待利回りに基づいて、いつFIREを達成できるかを予測します。",
  fire_use_portfolio_assets: "ポートフォリオ資産を連動",
  fire_current_assets: "現在の総資産",
  fire_monthly_savings: "月間貯蓄額",
  fire_helper_expected_return: "S&P 500など市場の歴史的な年平均利回りは通常7%〜10%程度です。",
  fire_expected_return: "期待年利回り (%)",
  fire_helper_safe_withdrawal: "引退後も資産が枯渇しない基準である、トリニティ研究の4%ルールを推奨します。",
  fire_safe_withdrawal_rate: "安全引き出し率 (%)",
  fire_calculate_btn: "計算する",
  fire_res_years_label: "目標達成までの予想期間",
  fire_res_age_label: "予想到達年齢",
  fire_res_yrs: "年",
  fire_res_out_of_bounds: "計算範囲を超えました。貯蓄額や利回りを増やしてみてください！",
  fire_result_already_reached: "おめでとうございます！すでに目標を達成しています。",
  fire_kpi_target_amount: "目標資産",
  fire_kpi_total_contributions: "総貯蓄元本",
  fire_kpi_compound_growth: "複利運用益",
  fire_kpi_years_to_fire: "FIRE達成",
  fire_kpi_already_achieved: "目標達成済み 🎉",
  fire_kpi_compound_ratio: (ratio) => `+${ratio}% 複利創出`,
  fire_kpi_years_suffix: (years) => `${years}年後`,
  fire_age_reached_badge: (age) => `${age}歳到達`,
  fire_already_reached_desc: "現在の資産が目標金額を達成しており、今すぐ経済的自由を享受できます。",
  fire_age_unit: "歳",
  settings_data_drive_subtitle: "Google Drive クラウドバックアップ",
  fire_chart_title: "予測資産成長推移",
  fire_chart_asset: "予測資産額",
  fire_chart_target: "目標額",
  fire_chart_milestone: "FIRE達成年",
  fire_tooltip_year: (year, age) => `${year}年後${age ? `（${age}歳）` : ''}`,
  fire_age_label: "現在の年齢（任意）",
  fire_age_placeholder: "例：30",
  fire_error_savings_exceed_target: "毎月の貯蓄額が目標資産総額を超えています。目標金額または貯蓄額を再確認してください。",
  fire_profile_age_linked: (age) => `プロフィール年齢と連携中 (${age}歳)`,
  fire_reset_to_profile_age: "プロフィールの年齢に戻す",
  fire_longevity_title: "リタイアメント・ライフサイクル (100歳想定)",
  fire_longevity_badge: (years) => `${years}年間の安全取り崩し`,
  fire_longevity_desc: (age, years) => `${age}歳で早期退職後、100歳までの約${years}年間、資産を取り崩しながら生活します。`,
  fire_longevity_warning_extended: "30年を超える長期の早期リタイアでは、市場変動（収益順序リスク）に備えて安全取り崩し率(SWR)を3.5%以下に保守的に設定することを推奨します。",
  fire_timeline_current_age: (age) => `現在 ${age}歳`,
  fire_timeline_target_age: (age) => `${age}歳 達成`,
  fire_timeline_longevity_age: "100歳 想定寿命",
  fire_form_title: "シミュレーション条件",
  fire_context_portfolio_linked: "ポートフォリオ連動",
  fire_context_manual: "手動入力",
  fire_context_age_unset: "未設定",
  fire_goal_label: "リタイア目標",
  fire_mode_expense_short: "月間生活費",
  fire_mode_target_short: "目標資産",
  fire_implied_target: (amount, swr) => `必要FIRE資産 約${amount}（取崩率${swr}%基準）`,
  fire_scenario_label: "運用シナリオ",
  fire_scenario_conservative: "保守的",
  fire_scenario_standard: "標準",
  fire_scenario_aggressive: "積極的",
  fire_scenario_custom: "カスタム",
  fire_scenario_meta: (ret, swr) => `年${ret}% · 取崩${swr}%`,
  fire_advanced_toggle: "詳細パラメータ調整",
  fire_profile_budget_apply: (amount) => `プロフィール予算 (${amount})`,
  fire_chart_contributions: "累計元本",
  fire_whatif_label: "短縮ヒント",
  fire_whatif_savings: (years) => `月積立 +20% → ${years}年短縮`,
  fire_whatif_return: (years) => `利回り +1%p → ${years}年短縮`,
  fire_timeline_accum_title: (years) => `${years}年間 資産形成`,
  fire_timeline_withdraw_title: (years) => `${years}年間 安全取崩`,

  category_labels: {
    dividend: "配当",
    growth: "グロース",
    value: "バリュー",
    index: "インデックス/ETF",
    bond: "債券",
    reit: "不動産投信",
    cash: "現金性",
    crypto: "仮想通貨",
    commodity: "コモディティ",
    other: "その他",
  },
  asset_type_labels: {
    stock: "株式",
    etf: "ETF",
    bond: "債券",
    fund: "ファンド",
    cash: "現金/預金",
    crypto: "仮想通貨",
    real_estate: "不動産",
    other: "その他",
  },
  market_labels: {
    KR: "韓国",
    JP: "日本",
    US: "米国",
    EU: "ヨーロッパ",
    OTHER: "その他",
  },
  visibility_labels: {
    all: "すべて表示",
    dashboard_only: "ダッシュボード限定",
    guru_only: "AI診断限定",
    hidden: "非表示",
  },
  visibility_descriptions: {
    all: "ダッシュボードと投資グルAI相談の両方に含まれます。",
    dashboard_only: "ダッシュボードにのみ表示され、投資グルAI相談からは除外されます。",
    guru_only: "投資グルAI相談にのみ含まれ、ダッシュボード集計からは除外されます。",
    hidden: "ダッシュボードと投資グルAI相談の両方から除外されます。",
  },
};
