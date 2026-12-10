import type { Translations } from "./types";

export const ko: Translations = {
  nav_dashboard: "대시보드",
  nav_assets: "자산 관리",
  nav_gurus: "투자 구루",
  nav_settings: "설정",
  nav_about: "소개",
  app_tagline: "자산 통합 관리 + AI · 구루 인사이트",
  app_version_info: "브라우저 저장",

  about_tagline: "자산 통합 관리 + AI · 구루 인사이트",
  about_intro:
    "Portfolio Bridge는 한국 · 미국 · 일본 · 독일 등 다국가 금융자산을 하나의 대시보드에서 통합 관리하고, AI와 전설적인 투자 구루들의 관점에서 포트폴리오 인사이트를 얻을 수 있는 privacy-first 웹 앱입니다. 모든 데이터는 브라우저 내에만 저장되며 외부 서버로 전송되지 않습니다.",
  about_features_title: "주요 기능",
  about_feat1_title: "통합 대시보드",
  about_feat1_desc:
    "핵심 KPI 요약, 종목별 손익 랭킹 차트, 자산 구성 추이, 카테고리/통화별 배분 분석 및 리밸런싱 제안을 한눈에 확인하세요.",
  about_feat2_title: "다국가 자산 & 절세 계좌",
  about_feat2_desc:
    "Yahoo Finance 종목 검색, 다국가 절세 계좌(NISA, ISA, 연금저축, IRP, 일반과세 등), 자산별 노출 스코프(전체·대시보드·구루 전용·숨김), AI 자동 분류 및 CSV 입출력을 지원합니다.",
  about_feat3_title: "투자 구루 24인 & 맞춤 AI 구루",
  about_feat3_desc:
    "워렌 버핏·켄 그리핀 등 24인의 투자 거장 및 나만의 맞춤 구루, 3단계 성향 매칭 가이드, 6종 퀀트 채점기(린치·마법공식·그레이엄·스미스·F-Score·CAN SLIM) 및 FRED 버핏 지수를 제공합니다.",
  about_feat4_title: "AI 포트폴리오 2-모드 진단",
  about_feat4_desc:
    "구루 페르소나와 세무 효율적 자산 배치(Asset Location)가 결합된 2-모드 프롬프트(전체 분석 + 스냅샷 기반 델타 팔로우업) 및 동적 종목 선택을 지원합니다.",
  about_feat5_title: "자동 인사이트",
  about_feat5_desc:
    "과대 비중, 큰 손실, 현금 부족, 환 노출 초과 등을 자동으로 감지해 즉각적인 알림과 리스크 관리 조언을 제공합니다.",
  about_feat6_title: "다국어 · 다통화",
  about_feat6_desc:
    "한국어 · English · 日本語 · Deutsch 4개국어와 KRW · USD · JPY · EUR 실시간 환율 기반 통화 변환을 지원합니다.",
  about_feat7_title: "FIRE 조기은퇴 플래너",
  about_feat7_desc:
    "포트폴리오·프로필 자동 연동, 3종 통합 시나리오, 100세 은퇴 라이프사이클 타임라인, 누적 원금 비교 차트 및 What-If 단축 시뮬레이션을 제공합니다.",
  about_privacy_title: "로컬 퍼스트 & 올인원 백업",
  about_privacy_desc:
    "모든 데이터는 브라우저 localStorage와 영구 저장소에 로컬 보관되며, 멀티탭 실시간 동기화, 오프라인 우선 캐시, 올인원 JSON 백업/복원 및 선택적 Google Drive 동기화를 지원합니다.",
  about_tech_title: "기술 스택",
  about_links_github: "GitHub",
  about_disclaimer:
    "이 앱은 개인 학습 및 포트폴리오 관리 목적으로 제작되었습니다. 제공되는 시세 · 환율 · 분석 데이터는 참고용이며 투자 결정의 근거로 사용해서는 안 됩니다.",

  dash_title: "대시보드",
  dash_empty_title: "포트폴리오를 시작하세요",
  dash_empty_desc:
    '"자산 관리" 메뉴에서 보유 자산을 등록하면 여기에 요약이 표시됩니다.',
  dash_notice_storage:
    "데이터는 이 기기의 브라우저에만 저장됩니다. 다른 기기와 동기화되지 않으므로, 같은 기기 · 같은 브라우저에서 이용해 주세요.",
  dash_notice_csv:
    "자산 데이터는 CSV 파일로 내보내기/가져오기가 가능합니다. 백업이나 기기 이전 시 활용하세요.",
  dash_notice_mobile:
    "💡 모바일과 데스크톱 모든 환경에서 반응형 레이아웃으로 최적화되어 제공됩니다.",
  dash_sample_btn: "샘플 데이터로 둘러보기",
  dash_sample_hint:
    "샘플 데이터는 '설정 › 데이터 · 백업 › 전체 데이터 초기화'로 제거할 수 있습니다.",
  dash_refresh: "환율 · 시세 갱신",
  dash_refreshing: "조회 중…",
  dash_updated_at: (time) => `${time}`,

  kpi_total_value: "총 평가액",
  kpi_total_cost: "매입원금",
  kpi_pnl: "평가 손익",
  kpi_cash_weight: "현금 비중",
  kpi_fx_exposure: "외화 노출",
  kpi_holdings_unit: "종목",
  kpi_asset_type_unit: "개 자산군",

  chart_allocation_title: "자산 배분",
  chart_market: "국가(시장)별 배분",
  chart_category: "분류별 배분",
  chart_no_data: "데이터 없음",

  holdings_title: "보유 종목",
  holdings_col_name: "종목",
  holdings_col_type: "유형",
  holdings_col_value: "평가액",
  holdings_col_pnl: "손익",
  holdings_col_return: "수익률",
  holdings_col_weight: "비중",
  holdings_col_per: "PER",
  holdings_col_pbr: "PBR",
  holdings_show_all: (n) => `전체 ${n}개 보기`,
  holdings_show_top10: "상위 10개만",
  holdings_show_top20: "상위 20개만",
  holdings_show_top: (n) => `상위 ${n}개만`,

  category_title: "분류 목표 vs 실제",
  category_set_target: "목표 설정",
  category_empty: "목표 설정 버튼으로 직접 등록하세요",
  category_legend_target: "목표",
  category_legend_normal: "정상",
  category_legend_over: "초과",
  category_legend_under: "부족",

  fx_title: "환율 노출 & 시나리오",
  fx_col_currency: "통화",
  fx_col_value: "평가액",
  fx_col_weight: "비중",
  fx_col_rate: "환율",
  fx_scenario_title: "환율 ±5% 시나리오",

  rebalance_ok: "배분이 목표에 근접합니다",
  rebalance_buy: "매수",
  rebalance_sell: "매도",

  insights_title: "인사이트",
  insights_ok: "특이사항 없음",
  insights_ai_btn: "프롬프트 보기",
  insights_ai_copy: "클립보드에 복사",
  insights_ai_copied: "복사됨!",
  insights_ai_desc:
    "아래 프롬프트를 복사해 ChatGPT, Claude, Gemini, Grok 등 AI에 붙여넣으세요.",
  insights_ai_close: "닫기",
  insights_ai_banner_title: "AI 포트폴리오 분석",
  insights_ai_banner_desc:
    "보유 종목 상세 데이터를 포함한 프롬프트를 생성합니다. ChatGPT · Claude · Gemini · Grok에 바로 붙여넣어 이상적 자산 배분 모델과 구체적인 조정 인사이트를 받아보세요.",
  insight_concentration: (name, pct) =>
    `${name} 비중 ${pct}% — 개별 종목 집중도 높음`,
  insight_big_loss: (name, pct) => `${name} 수익률 ${pct}% — 큰 손실 발생 중`,
  insight_cash_high: (pct) => `현금 비중 ${pct}% — 유동성 과다, 투자 기회 검토`,
  insight_cash_low: (pct) => `현금 비중 ${pct}% — 비상자금 부족 주의`,
  insight_fx_high: (currency, pct) =>
    `${currency} 노출 ${pct}% — 환율 변동 민감`,
  insight_category_over: (label, pct, target, diff) =>
    `${label} 비중 ${pct}% (목표 ${target}%) → +${diff}%p 과중`,
  insight_category_under: (label, pct, target, diff) =>
    `${label} 비중 ${pct}% (목표 ${target}%) → ${diff}%p 부족`,

  asset_title: "자산 관리",
  asset_btn_ai: "프롬프트 보기",
  asset_ai_banner_title: "AI 자산 분류",
  asset_ai_banner_desc:
    "분류가 없는 자산을 AI가 자동으로 분류합니다. 프롬프트를 ChatGPT · Claude · Gemini · Grok에 붙여넣으면 각 자산에 적합한 분류를 추천받을 수 있습니다.",
  asset_btn_import_csv: "CSV 가져오기",
  asset_btn_export_csv: "CSV 내보내기",
  asset_btn_add: "+ 자산 추가",
  asset_modal_add: "새 자산 등록",
  asset_modal_edit: "자산 수정",
  asset_delete_confirm: "이 자산을 삭제하시겠습니까?",
  asset_ai_modal_title: "AI 분류",
  asset_ai_tab_generate: "① 프롬프트 생성",
  asset_ai_tab_import: "② AI 응답 가져오기",
  asset_ai_copy_desc:
    "아래 프롬프트를 복사해 ChatGPT, Claude, Gemini, Grok 등 AI에 붙여 넣으세요.",
  asset_ai_tab_link: "② AI 응답 가져오기",
  asset_ai_copy: "클립보드에 복사",
  asset_ai_copied: "복사됨!",
  asset_ai_close: "닫기",
  asset_ai_import_desc: "AI가 응답한 JSON을 아래에 붙여 넣고",
  asset_ai_format_label: "형식:",
  asset_ai_json_placeholder:
    'AI 응답 JSON을 여기에 붙여 넣으세요…\n\n예시:\n[\n  { "index": 1, "name": "AAPL", "category": "growth", "reason": "…" },\n  { "index": 2, "name": "MSFT", "category": "growth", "reason": "…" }\n]',
  asset_ai_apply_btn: "분류 적용",
  asset_ai_apply_result: (applied, skipped) =>
    `${applied}건 분류가 적용되었습니다.${skipped > 0 ? ` (${skipped}건 건너뜀)` : ""}`,

  asset_ai_parse_error: "파싱 오류",
  exchange_rate_error: "환율 조회에 실패했습니다. 수동으로 입력해 주세요.",
  asset_ai_copy_link_pre: "응답을 받으면",
  asset_ai_copy_link_post: "탭에서 자동 적용할 수 있습니다.",
  asset_ai_import_btn_suffix: "버튼을 눌러 주세요.",
  csv_preview_title: (n) => `CSV 미리보기 — ${n}행`,
  csv_preview_confirm: "가져오기 확정",
  csv_preview_more: (n) => `… 외 ${n}행`,

  guru_title: "투자 구루",
  guru_empty_title: "투자 구루 분석",
  guru_empty_desc: "보유 자산을 등록하면 투자 구루의 포트폴리오와 비교 분석할 수 있습니다.",
  guru_philosophy_label: "투자 철학",
  guru_status_active: "현역",
  guru_status_retired: "은퇴",
  guru_status_historical: "역사적 거장",
  guru_spec_risk: "위험 성향",
  guru_spec_horizon: "투자 호흡",
  guru_risk_conservative: "보수적",
  guru_risk_balanced: "균형",
  guru_risk_aggressive: "공격적",
  guru_horizon_long_term: "초장기",
  guru_horizon_medium_term: "중장기",
  guru_horizon_tactical: "전술적",
  guru_sync_score_label: "포트폴리오 일치도",
  guru_tool_buffett: "버핏 지수 계기판",
  guru_tool_lynch: "텐배거 PEG 채점기",
  guru_tool_graham: "방어적 6기준 채점기",
  guru_tool_smith: "퀄리티 ROCE 채점기",
  guru_tool_greenblatt: "마법공식 채점기",
  guru_tool_piotroski: "F-Score 9점 채점기",
  guru_tool_oneil: "CAN SLIM 채점기",
  guru_filter_analyzer_only: "분석기 탑재",
  guru_tool_jump_hint: "클릭하여 전용 분석기로 이동",
  guru_ideal_alloc: "이상적 자산 배분",
  guru_radar_title: "내 포트폴리오 vs 구루 비교",
  guru_my_portfolio: "내 포트폴리오",
  guru_rebalance_title: "구루 기준 리밸런싱 제안",
  guru_col_category: "분류",
  guru_col_current: "현재",
  guru_col_guru_target: "구루 목표",
  guru_col_diff: "차이",
  guru_col_amount: "조정 금액",
  guru_ai_banner_title: "구루에게 묻기",
  guru_ai_banner_desc:
    "선택한 구루의 관점으로 내 포트폴리오를 분석해 드립니다.",
  guru_ai_btn: "프롬프트 생성",
  guru_ai_close: "닫기",
  guru_ai_desc:
    "아래 프롬프트를 복사해 ChatGPT, Claude, Gemini, Grok 등 AI에 붙여 넣으세요.",
  guru_ai_search_warn: "AI가 최신 뉴스를 검색하므로 답변에 수 초가 더 소요될 수 있습니다.",
  guru_ai_copy: "클립보드에 복사",
  guru_ai_copied: "복사됨!",
  guru_ai_followup_btn: "이전 대화에서 계속",
  guru_ai_followup_desc:
    "지난 대화 이후의 포트폴리오 변동 사항만을 담은 프롬프트입니다. 이전 채팅에 이어 붙여넣어 바뀐 점을 평가받으세요.",
  guru_ai_followup_new_session: "새 대화 시작",
  guru_ai_followup_new_session_confirm:
    "저장된 이전 포트폴리오 상태를 삭제하고 현재 상태로 새 대화를 시작합니다. 계속하시겠습니까?",
  guru_ai_session_saved: "현재 포트폴리오 상태가 저장되었습니다.",
  guru_ai_scope_title: "상담 포함 종목 선택",
  guru_ai_scope_desc: "구루에게 분석을 요청할 보유 종목을 선택하거나 제외할 수 있습니다.",
  guru_ai_scope_count: (selected, total) => `${selected}/${total}개 선택됨`,
  guru_ai_scope_reset: "기본값으로 복원",
  guru_ai_scope_select_all: "전체 선택",
  guru_ai_scope_deselect_all: "전체 해제",
  guru_ai_scope_empty_warning: "최소 1개 이상의 종목을 선택해야 구루 상담 프롬프트를 생성할 수 있습니다.",
  guru_ai_tab_full: "전체 포트폴리오 분석",
  guru_ai_tab_followup: "변동사항 피드백",
  guru_ai_baseline_reset: "기준점 갱신",
  guru_ai_baseline_reset_desc: "현재 포트폴리오를 새로운 비교 기준점으로 설정합니다.",
  guru_ai_turn_badge: (turn) => `${turn}차`,
  guru_ai_auto_advanced: (nextTurn) =>
    `복사됨 · 다음(${nextTurn}차) 질문을 위해 기준점이 자동 갱신되었습니다.`,
  guru_ai_baseline_undo: "직전 기준점 되돌리기",
  guru_ai_baseline_restored: "직전 기준점으로 복원되었습니다.",
  guru_ai_no_prev_session: "아직 이전 분석 이력이 없습니다. [전체 포트폴리오 분석]을 복사하여 AI와 첫 대화를 시작하면 기준점이 자동으로 저장됩니다.",
  guru_all_scoped_out_notice: "현재 모든 자산이 '대시보드 전용' 또는 '숨김'으로 설정되어 있어 기본 상담 대상 종목이 없습니다. 구루를 선택한 후 상단 배너에서 상담에 포함할 종목을 직접 선택할 수 있습니다.",

  // ─── Custom Guru ──────────────────────────────────────────────────────────
  custom_guru_dash_banner_title: "나만의 맞춤형 AI 구루 진단",
  custom_guru_dash_banner_desc: "내 목표 배분과 투자 성향에 맞춘 1:1 심층 포트폴리오 상담",
  custom_guru_dash_banner_action: "진단받기",
  custom_guru_selector_badge: "나만의 구루",
  custom_guru_default_name: "나만의 맞춤 구루",
  custom_guru_unconfigured_desc: "성향과 목표 배분을 설정하여 나만의 AI 어드바이저를 완성하세요",
  custom_guru_settings_btn: "구루 성향 설정",
  custom_guru_modal_title: "나만의 AI 구루 설정",
  custom_guru_modal_desc: "투자 위험 성향, 추구 전략, 조언 어투를 조합하여 나만의 전속 AI 어드바이저를 만듭니다.",
  custom_guru_name_label: "구루 호칭 / 이름",
  custom_guru_icon_label: "대표 아이콘",
  custom_guru_risk_label: "투자 위험 성향",
  custom_guru_risk_conservative: "안정 추구형 (방어 및 원금 보존)",
  custom_guru_risk_balanced: "균형 성장형 (시장 추종 및 안정 복리)",
  custom_guru_risk_aggressive: "적극 수익형 (고성장 및 알파 추구)",
  custom_guru_strategy_label: "투자 전략 스타일",
  custom_guru_strat_all_weather: "올웨더 자산배분 (경제 사계절 대비)",
  custom_guru_strat_dividend: "배당 & 현금흐름 (인컴 및 재투자)",
  custom_guru_strat_tech: "혁신 기술 & 미래성장 (빅테크/AI)",
  custom_guru_strat_value: "딥 밸류 가치투자 (안전마진 및 저평가)",
  custom_guru_strat_momentum: "퀀트 & 모멘텀 (체계적 팩터/추세)",
  custom_guru_tone_label: "조언 어투 (코칭 톤)",
  custom_guru_tone_direct: "냉철한 팩트폭격형 (멍거 스타일, 과도한 투기 직설 경고)",
  custom_guru_tone_mentor: "따뜻한 장기투자 멘토형 (보글/린치 스타일, 인내와 격려)",
  custom_guru_tone_quant: "객관적인 데이터 분석가형 (달리오 스타일, 확률과 통계)",
  custom_guru_philosophy_label: "나만의 투자 원칙 / 메모 (선택)",
  custom_guru_philosophy_placeholder: "예: 코인은 매도 권유하지 말 것, 현금 비중 15% 항상 유지",
  custom_guru_target_preview_label: "포트폴리오 목표 자산 배분",
  custom_guru_target_help: "대시보드의 '분류 목표 vs 실제'와 연동되어 맞춤 구루의 진단 벤치마크로 활용됩니다.",
  custom_guru_target_edit_btn: "목표 배분 수정",
  custom_guru_target_empty: "등록된 목표 배분이 없습니다. [목표 배분 수정] 버튼을 눌러 설정해 주세요.",
  custom_guru_save_btn: "저장하고 구루 적용",
  custom_guru_reset_btn: "기본값 복원",
  custom_guru_cancel_btn: "취소",

  // ─── Guru Guide & Strategy Tags ──────────────────────────────────────────
  guru_tag_value: "가치투자",
  guru_tag_growth: "성장·모멘텀",
  guru_tag_passive: "자산배분·패시브",
  guru_tag_quant: "퀀트·공식",
  guru_tag_macro: "매크로·추세",
  guru_tag_hedge: "역발상·헤지",

  guru_filter_all: "전체",
  guru_filter_group_label: "투자 구루 전략 필터",
  guru_scroll_left: "이전 구루 보기",
  guru_scroll_right: "다음 구루 보기",
  guru_search_placeholder: "구루 이름 또는 운용사 검색...",
  guru_search_clear: "검색어 지우기",
  guru_search_empty: "검색 조건에 일치하는 구루가 없습니다.",
  guru_count_badge: (count: number) => `${count}명 표시`,
  guru_btn_all_grid: "전체 목록",

  guru_guide_btn: "나에게 맞는 구루 찾기",
  guru_guide_modal_title: "투자 성향 맞춤 구루 추천 가이드",
  guru_guide_modal_desc: "간단한 3가지 질문에 답변하시면 내 성향과 자산 목표에 가장 잘 부합하는 역사적 거장을 찾아드립니다.",
  guru_guide_step: (current: number, total: number) => `단계 ${current} / ${total}`,
  guru_guide_q1_title: "Q1. 투자에서 가장 중시하는 목표와 위험 성향은?",
  guru_guide_q1_opt_conservative: "원금 보존과 안정적 배당 복리 (하락 방어 최우선)",
  guru_guide_q1_opt_balanced: "시장 평균을 웃도는 균형 복리 성장 (적정 변동성 수용)",
  guru_guide_q1_opt_aggressive: "시장을 압도하는 파괴적 고수익 추구 (높은 변동성 감수)",
  guru_guide_q2_title: "Q2. 선호하는 포트폴리오 운용 접근법은?",
  guru_guide_q2_opt_value: "기업 내재가치와 충분한 안전마진 중심 (가치투자)",
  guru_guide_q2_opt_growth: "혁신적인 미래 성장주와 시장 모멘텀 (성장주)",
  guru_guide_q2_opt_passive: "경제 사계절을 견디는 자산배분과 인덱스 (올웨더/패시브)",
  guru_guide_q2_opt_quant: "명확한 데이터 지표와 검증된 공식 규칙 (퀀트)",
  guru_guide_q2_opt_macro: "거시경제 사이클과 글로벌 유동성 추세 (글로벌 매크로)",
  guru_guide_q2_opt_hedge: "폭락장과 꼬리 위험을 방어하는 역발상 헤지 (블랙스완/안전)",
  guru_guide_q3_title: "Q3. 구루에게 기대하는 조언의 어투는?",
  guru_guide_q3_opt_mentor: "따뜻하고 상냥하며 격려해 주는 멘토형",
  guru_guide_q3_opt_blunt: "솔직하고 냉철하며 뼈를 때리는 직설형",
  guru_guide_q3_opt_academic: "논리적이고 학구적인 원칙과 철학 설명형",
  guru_guide_q3_opt_trader: "시장 감각이 날카롭고 기민한 실전 승부사형",
  guru_guide_q3_opt_trader_desc: "기민한 모멘텀 및 시장 흐름 중시",

  guru_guide_result_title: "당신을 위한 맞춤 구루 추천 결과",
  guru_guide_result_desc: "답변하신 투자 성향과 지표를 바탕으로 가장 높은 적합도를 보인 거장들입니다.",
  guru_guide_result_best_badge: "최고의 매칭",
  guru_guide_result_score: "일치율",
  guru_guide_result_select_btn: "이 구루와 상담 시작하기",
  guru_guide_result_other_matches: "기타 추천 후보",
  guru_guide_result_candidate_select: "선택",
  guru_guide_result_custom_prompt: "원하는 구루를 직접 만들고 싶으신가요?",
  guru_guide_result_custom_link: "나만의 맞춤 구루 설정하기",
  guru_guide_btn_next: "다음",
  guru_guide_btn_prev: "이전",
  guru_guide_btn_restart: "다시 진단하기",

  guru_match_reason_buffett: "기업의 지속적인 해자와 안전마진, 원금 보존을 최우선으로 삼는 장기 가치투자에 가장 적합합니다.",
  guru_match_reason_munger: "멍거의 다학제적 역발상 지혜와 냉철한 팩트 체크로 포트폴리오의 실수를 방어합니다.",
  guru_match_reason_lynch: "생활 속에서 발견하는 확실한 실적 성장주와 균형 잡힌 가치 성장에 적합합니다.",
  guru_match_reason_graham: "순유동자산과 철저한 안전마진을 지키는 정통 방어적 가치투자에 부합합니다.",
  guru_match_reason_dalio: "어떤 경제 위기에도 흔들리지 않는 글로벌 올웨더 분산투자에 최적입니다.",
  guru_match_reason_bogle: "시장 타이밍을 배제하고 비용을 극소화하는 영구 패시브 인덱스 복리에 부합합니다.",
  guru_match_reason_swensen: "주식 중심의 글로벌 자산배분과 체계적 리밸런싱을 지향하는 투자자에게 적합합니다.",
  guru_match_reason_taleb: "예측할 수 없는 블랙스완에 대비해 취약성을 제거하고 안티프래질을 추구합니다.",
  guru_match_reason_wood: "세상을 바꿀 파괴적 혁신 기술과 고성장 잠재력에 집중하는 투자자에게 어울립니다.",
  guru_match_reason_soros: "시장 반사성과 거시경제 사이클의 불균형을 예리하게 포착하는 매크로 승부사입니다.",
  guru_match_reason_greenblatt: "자본수익률(ROC)과 이익수익률의 기계적 마법공식 퀀트 투자에 적합합니다.",
  guru_match_reason_marks: "시장 사이클의 2차적 사고와 경기 국면별 리스크 통제에 최적화된 멘토입니다.",
  guru_match_reason_griffin: "정밀한 퀀트 팩터 중립과 센터북 리스크 규율로 시장 방향성과 무관한 순수 알파를 추구합니다.",
  guru_match_reason_category_value: "내재가치 대비 저평가된 우량 자산을 발굴하여 장기 복리를 누리는 정통 가치투자 철학입니다.",
  guru_match_reason_category_growth: "고성장 모멘텀과 혁신적인 비즈니스 모델을 바탕으로 시장 초과수익을 창출합니다.",
  guru_match_reason_category_passive: "체계적인 다자산 분산투자와 리밸런싱으로 변동성을 낮추고 안정적인 복리를 달성합니다.",
  guru_match_reason_category_quant: "주관적 감정을 배제하고 검증된 통계 지표와 데이터 규칙에 따라 냉철하게 판단합니다.",
  guru_match_reason_category_macro: "글로벌 금리, 유동성, 경기 사이클의 큰 흐름을 읽고 기민하게 대응합니다.",
  guru_match_reason_category_hedge: "극단적인 시장 위기와 폭락장에 대비하여 포트폴리오의 비대칭 안전마진을 구축합니다.",

  guru_name_buffett: "워렌 버핏",
  guru_name_munger: "찰리 멍거",
  guru_name_lynch: "피터 린치",
  guru_name_graham: "벤저민 그레이엄",
  guru_name_dalio: "레이 달리오",
  guru_name_lilu: "리루",
  guru_name_ackman: "빌 애크먼",
  guru_name_burry: "마이클 버리",
  guru_name_fisher: "켄 피셔",
  guru_name_cohen: "스티븐 코헨",
  guru_name_marks: "하워드 막스",
  guru_name_klarman: "세스 클라먼",
  guru_name_templeton: "존 템플턴",
  guru_name_soros: "조지 소로스",
  guru_name_wood: "캐시 우드",
  guru_name_druckenmiller: "스탠리 드러큰밀러",
  guru_name_smith: "테리 스미스",
  guru_name_greenblatt: "조엘 그린블라트",
  guru_name_piotroski: "조셉 피오트로스키",
  guru_name_oneil: "윌리엄 오닐",
  guru_name_bogle: "존 보글",
  guru_name_swensen: "데이비드 스웬슨",
  guru_name_taleb: "나심 탈레브",
  guru_name_griffin: "켄 그리핀",
  guru_philosophy_buffett:
    "• 경제적 해자(moat): 진입 장벽이 높고 지속 가능한 경쟁 우위를 가진 기업에 주목\n" +
    "• 장기 보유: 이해할 수 있는 사업을 합리적 가격에 매수하여 영구적으로 보유하는 것을 선호\n" +
    "• 배당 성장 & 자사주 매입: 꾸준한 주주환원 정책과 탁월한 자본 배분 능력을 중시\n" +
    "• 능력 범위(Circle of Competence): 본인이 명확히 이해할 수 있는 산업과 비즈니스 모델에만 투자\n" +
    "• 훌륭한 비즈니스: 적당한 회사를 훌륭한 가격에 사는 것보다, 훌륭한 회사를 적당한 가격에 사는 것이 훨씬 낫다\n" +
    "• 무지성의 극복: 복잡한 파생상품과 이해할 수 없는 비즈니스를 철저히 배제\n" +
    "• 현금 옵션: 위기 상황에서 유동성을 공급하고 기회를 잡기 위해 항상 막대한 현금을 대기시킴\n",
  guru_quotes_buffett:
    "규칙 1: 절대 돈을 잃지 마라. 규칙 2: 규칙 1을 절대 잊지 마라.\n" +
    "남들이 탐욕스러울 때 두려워하고, 남들이 두려워할 때 탐욕스러워져라.\n" +
    "가격은 당신이 지불하는 것이고, 가치는 당신이 얻는 것이다.",
  guru_philosophy_munger:
    "• 집중 투자: 소수의 뛰어난 기업에 대한 강한 확신이 있을 때만 대규모로 집중 베팅\n" +
    "• 멘탈 모델(다학제적 사고): 심리학, 물리학, 생물학, 수학, 역사학 등 여러 분야의 핵심 원리를 융합하여 사고\n" +
    "• 인내심: 잦은 매매를 피하고, 훌륭한 비즈니스가 오랜 시간 동안 복리를 창출하도록 '아무것도 하지 않는 것'의 미덕을 강조\n" +
    "• 유행 아이디어 회피: 대중적 서사와 군중 사고에 휩쓸리지 않고, 진정으로 독립적인 판단을 유지\n" +
    "• 회피의 기술(역발상): 어떻게 하면 실패할지 먼저 묻고, 어리석은 짓을 체계적으로 피함으로써 성공을 달성\n" +
    "• 지속적 학습: 매일 일어날 때보다 조금 더 현명해지려고 노력하며, 끊임없는 독서와 반추를 실천\n" +
    "• 인센티브의 힘: 인센티브 체계가 인간 행동과 비즈니스 결과에 미치는 막대한 영향을 절대적으로 중시\n",
  guru_quotes_munger:
    "뒤집어 생각하라. 항상 뒤집어 생각하라(Invert, always invert).\n" +
    "내게 인센티브를 보여주면, 결과를 보여주겠다.\n" +
    "우리가 장기적으로 성공한 이유는 아주 똑똑해지려고 노력해서가 아니라, 지속적으로 어리석은 짓을 피하려고 노력했기 때문이다.",
  guru_philosophy_lynch:
    "• 일상 속 투자 아이디어: 생활에서 성장하는 제품·서비스를 가장 먼저 발견하고 펀더멘털 분석으로 검증\n" +
    "• PEG 비율: 주가수익비율(PER)을 이익 성장률로 나누어, 성장이 가격에 얼마나 반영되었는지 적정 밸류에이션 판단\n" +
    "• 텐배거(Tenbagger) 추구: 수십 배 성장할 수 있는 강소기업을 발굴하여 10배 이상의 경이적인 수익을 목표\n" +
    "• 광범위한 분산: 수백 종목을 보유하여 리스크를 분산하되, 각각의 투자 논거를 명확히 관리\n" +
    "• 철저한 리서치: 기업 방문, 경영진 면담, 재무제표 분석 등 끈질긴 발로 뛰는 조사를 중시\n" +
    "• 칵테일 파티 이론: 대중이 주식에 열광할 때가 고점이고, 모두가 주식을 외면할 때가 바닥이라는 군중 심리 지표\n",
  guru_quotes_lynch:
    "무엇을 왜 보유하는지 스스로 명확히 설명할 수 있어야 한다.\n" +
    "주식 시장에서 가장 중요한 신체 기관은 뇌가 아니라 위장(배짱)이다.\n" +
    "뛰어난 기업의 주식을 보유하고 있다면 시간은 당신 편이다.",
  guru_philosophy_graham:
    "• 안전마진(Margin of Safety): 내재가치 대비 충분히 극단적으로 할인된 가격에서만 매수하여 오판의 여지를 방어\n" +
    "• 미스터 마켓(Mr. Market): 시장은 매일 변덕스럽게 가격을 제시하는 동업자일 뿐, 시장의 감정에 휘둘리지 말고 이를 이용하라\n" +
    "• 방어적 투자: 원금 보전과 손실 방어를 최우선으로 하는 극단적으로 보수적인 접근\n" +
    "• 주식-채권 균형 배분: 주식 25~75%, 나머지 채권으로 기계적 배분을 통해 시장 상황에 따라 포트폴리오 조절\n" +
    "• 정량적 분석: 경영진의 약속이나 테마 등 감정을 철저히 배제하고, 순유동자산가치(NCAV) 등 재무 데이터 기반의 냉철한 기업 평가\n",
  guru_quotes_graham:
    "투자란 철저한 분석을 통해 원금의 안전과 적절한 수익을 보장하는 것이다. 이 요건을 충족하지 못하면 투기다.\n" +
    "투자자의 가장 큰 문제는—그리고 최악의 적은—대부분 자기 자신이다.\n" +
    "단기적으로 시장은 투표기지만, 장기적으로는 저울이다.",
  guru_philosophy_dalio:
    "• 올웨더(All Weather) 전략: 경제 사이클을 경제 성장(증가/둔화)과 인플레이션(상승/하락)의 4사분면으로 나누어 완벽하게 대비\n" +
    "• 리스크 패리티: 자본액이 아닌 '자산군별 리스크 기여도'를 균등하게 배분하여 특정 자산의 변동성에 휘둘리지 않는 포트폴리오 구축\n" +
    "• 비부채 자산 헤지: 부채 사이클 말기와 정부 재정적자에 대비해 채권을 줄이고 금(10~15%)과 비트코인 등 비부채 자산으로 분산 방어\n" +
    "• 극단적 투명성(Radical Transparency): 조직 내에서 직급과 무관하게 진실을 추구하고 아이디어 성과주의(Idea Meritocracy)를 실천\n" +
    "• 원칙(Principles): 시장과 삶을 기계적인 인과관계로 이해하고, 실패를 통해 얻은 교훈을 알고리즘과 체계적 프로세스로 시스템화\n" +
    "• 부채 사이클 이해: 단기 부채 사이클(비즈니스 사이클)과 장기 부채 사이클을 분석하여 거시경제적 추세의 변곡점에 대응\n",
  guru_quotes_dalio:
    "수정 구슬에 기대어 사는 자는 결국 깨진 유리를 씹게 된다.\n" +
    "고통에 반성을 더하면 발전이 된다(Pain + Reflection = Progress).\n" +
    "당신이 모르는 것을 아는 것이, 당신이 아는 그 어떤 것보다 훨씬 중요하다.",
  guru_philosophy_lilu:
    "• 버핏-멍거 접근의 아시아 적용: 가치 투자 원칙을 구조적 성장이 일어나는 중국 및 아시아 시장에 맞게 실행\n" +
    "• 깊은 기업 분석: 비즈니스 모델의 본질, 경영진의 진실성, 그리고 장기적인 경쟁 우위를 철저히 파악\n" +
    "• 초집중 포트폴리오: 평생 몇 안 되는 높은 확신이 있는 소수 종목에만 대규모로 자본을 투자\n" +
    "• 장기 보유: 단기 변동성을 무시하고, 기업의 내재가치가 가격에 반영될 때까지 5~10년 이상의 초장기 투자 관점 유지\n" +
    "• 지적 정직함: 자신의 무지와 능력의 한계를 명확히 인정하고, 철저히 능력 범위(Circle of Competence) 내에서만 투자\n",
  guru_quotes_lilu:
    "투자의 가장 큰 위험은 가격 변동성이 아니라 영구적 자본 손실이다.\n" +
    "올바른 투자자는 결코 시장을 이기려 하지 않는다. 그들은 스스로의 무지를 통제할 뿐이다.\n" +
    "평생 동안 진정으로 위대한 투자 아이디어는 몇 개만 있으면 충분하다.",
  guru_philosophy_ackman:
    "• 행동주의 투자(Activist Investing): 대규모 지분을 확보한 뒤 기업 경영에 적극 개입하여 숨겨진 주주 가치를 강제로 끌어올림\n" +
    "• 집중 포트폴리오: 가장 확신하는 5~10개의 단순하고 예측 가능한 우량 기업에 대규모 집중 투자\n" +
    "• 사업 모델 분석: 잉여현금흐름이 뛰어나고, 브랜드 파워가 강력하며, 진입 장벽이 높은 해자 기업 선호\n" +
    "• 비대칭 보상(Asymmetric Risk-Reward): 잃을 확률과 금액은 극히 제한적이지만, 성공했을 때 얻을 상방 잠재력은 무한한 기회 추구\n" +
    "• 매크로 헤지: 시장 폭락이나 팬데믹 같은 극단적 거시경제 시나리오에 대비해 신용디폴트스왑(CDS) 등 거대한 방어적 파생상품 포지션 활용\n",
  guru_quotes_ackman:
    "집중은 부를 만들고, 분산은 부를 지킨다.\n" +
    "최고의 투자는 언제나 사람들이 그것을 최악의 아이디어라고 조롱할 때 이루어진다.\n" +
    "지배적인 시장 지위와 강력한 가격 결정력을 가진 단순하고 예측 가능한 우량 기업을 소유하라.",
  guru_philosophy_burry:
    "• 역발상 투자: 시장 다수의 의견이나 열광에 반대되는 포지션을 취하는 것을 조금도 주저하지 않음\n" +
    "• 가치 기반 분석: 군중 심리를 배제하고 기업의 내재가치와 자산가치를 정밀하고 집요하게 계산\n" +
    "• 매크로 베팅: 거시경제적 추세, 시스템적 리스크, 자산 거품을 심층 분석하여 확신이 서면 거대한 방향성 베팅을 단행\n" +
    "• 고독한 독립적 사고: 월스트리트의 주류 서사나 타인의 의견에 휩쓸리지 않고 철저히 고립된 자신만의 분석에 근거\n" +
    "• 높은 현금 비중: 시장에 확실하고 매력적인 기회가 올 때까지 끝없이 인내하며 현금을 보유\n",
  guru_quotes_burry:
    "나는 일찍 틀린 것이 아니라, 일찍 맞았을 뿐이다.\n" +
    "모두가 무언가를 믿는다는 것은, 그 누구도 그것을 검증하지 않았다는 뜻이다.\n" +
    "대중의 광기 속에서 조용히 내재가치와 숨겨진 꼬리위험을 계산하라.",
  guru_philosophy_fisher:
    "• 글로벌 매크로: 세계 경제의 거대한 흐름과 역사적 시장 사이클을 분석하여 거시적 자산 배분을 결정\n" +
    "• 투자 심리 역이용: 시장의 극단적인 공포나 지나친 낙관 등 대중의 쏠림 현상을 역으로 이용해 수익 기회로 활용\n" +
    "• 장기 주식 비중 확대: 자본주의 시스템에서 주식이 장기적으로 다른 어떤 자산보다 압도적으로 높은 수익을 제공한다고 확신\n" +
    "• 광범위한 글로벌 분산: 특정 국가나 섹터에 편중된 홈 바이어스(Home Bias)를 배제하고 전 세계에 걸쳐 광범위하게 분산 투자\n" +
    "• 3가지 질문: 시장이 아는 것, 모르는 것, 그리고 틀리게 믿고 있는 것을 날카롭게 구별하여 엣지를 확보\n",
  guru_quotes_fisher:
    "시장은 늘 걱정의 벽을 타고 오른다.\n" +
    "모두가 안다고 생각하는 것은 사실 틀린 경우가 많으며, 거기에 가장 큰 기회가 있다.\n" +
    "단기적인 헤드라인은 대개 소음일 뿐이며, 장기적인 부의 진정한 원동력은 자본주의의 혁신이다.",
  guru_philosophy_cohen:
    "• 멀티 매니저 모델: 다수의 독립적인 투자 전략과 천재적인 매니저들을 하나의 플랫폼에서 병행 운영\n" +
    "• 리스크 관리 최우선: 포지션별 엄격한 손절선 설정과 전체 포트폴리오의 리스크 한도를 무자비하게 관리\n" +
    "• 단기~중기 거래: 시장의 단기적 비효율성을 포착하여 빠른 의사결정과 높은 포지션 회전율로 절대 수익을 추구\n" +
    "• 정보 우위: 월스트리트 최고 수준의 집요한 리서치 역량과 방대한 대체 데이터 분석에 기반한 투자 결정\n" +
    "• 유연한 전략: 롱/숏 에쿼티, 이벤트 드리븐, 퀀트 등 시장 환경에 맞춰 모든 전략을 동원\n",
  guru_quotes_cohen:
    "중요한 것은 예측의 정확도가 아니라, 손실을 통제하는 무자비한 리스크 관리다.\n" +
    "시장은 효율적이지 않다. 정보가 비대칭적일 때 돈이 벌린다.\n" +
    "거래의 핵심 전제가 깨졌다면 감정을 버리고 즉시 손실을 끊어내라.",
  guru_philosophy_marks:
    "• 시장 사이클 이론: 시장은 직선이 아니라 진자처럼 오르내리며, 현재 우리가 사이클의 어디에 있는지 파악하는 것이 핵심\n" +
    "• 2차적 사고(Second-Level Thinking): 남들과 똑같이 생각해서는 초과 수익을 낼 수 없으며, 합의된 대중의 생각보다 한 차원 깊고 남다르게 사고해야 함\n" +
    "• 상전벽해(Sea Change): 초저금리 시대가 끝나고 정상 금리 환경이 도래함에 따라, 고수익 신용/채권 자산이 주식에 필적하는 매력적인 수익을 제공\n" +
    "• 리스크의 본질: 리스크는 단기적 '변동성(Volatility)'이 아니라 '영구적 자본 손실(Permanent Loss of Capital)'의 가능성으로 정의\n" +
    "• 방어적 투자: 좋은 시기에 최대 수익을 좇기보다, 나쁜 시기에 손실을 줄이는 방어적 포지셔닝에 훨씬 더 집중\n" +
    "• 가격과 가치의 괴리: 아무리 좋은 자산도 비싸게 사면 나쁜 투자가 되고, 나쁜 자산도 충분히 싸게 사면 좋은 투자가 됨\n",
  guru_quotes_marks:
    "우리는 미래를 예측할 수는 없지만, 미래에 대비할 수는 있다.\n" +
    "경험이란 당신이 원하는 것을 얻지 못했을 때 얻게 되는 것이다.\n" +
    "환경이 변하면 전략도 변해야 한다. 우리는 상전벽해(Sea Change)의 시대에 살고 있다.",
  guru_philosophy_klarman:
    "• 안전마진 계승: 벤저민 그레이엄의 보수적인 안전마진 철학을 복잡한 현대 금융 시장에 맞게 정교하게 적용\n" +
    "• 절대 수익 추구: 벤치마크 지수를 추종하는 상대 수익의 함정을 거부하고, 잃지 않는 절대 수익 달성에만 집중\n" +
    "• 높은 현금 비중: 가치 기준을 충족하는 기회가 없을 때는 현금 비중을 50% 이상까지 끌어올리는 극단적인 인내심 발휘\n" +
    "• 시장 공포 활용: 위기 시 남들이 패닉에 빠져 무차별 매도할 때, 자산의 본질 가치를 계산하여 가장 훌륭한 매수자로 등장\n" +
    "• 하방 보호 최우선: 상승장의 막바지에 수익을 극대화하려는 유혹을 뿌리치고, 언제나 원금 보전과 하방 리스크 차단을 최우선시\n",
  guru_quotes_klarman:
    "가치투자는 역발상 성향과 계산기의 결합이다.\n" +
    "우리의 목표는 돈을 버는 것이 아니라 돈을 잃지 않는 것이다. 그러면 수익은 알아서 따라온다.\n" +
    "시장은 언제나 틀릴 수 있으며, 가격 변동성이 곧 리스크를 의미하는 것은 아니다.",
  guru_philosophy_templeton:
    "• 글로벌 역발상: 모든 사람이 매도하기를 원해 주가가 바닥을 치는 '비관의 극점(Point of Maximum Pessimism)'에서 과감히 매수\n" +
    "• 국경 없는 투자: 자국 시장의 편견에서 벗어나 전 세계 모든 국가와 자산군에서 저평가된 기회를 끝없이 탐색\n" +
    "• 장기 가치 투자: 단기적인 소음에 흔들리지 않고 5~10년 이상의 장기 보유를 통해 진정한 기업 가치 실현을 기대\n" +
    "• 정량적 스크리닝: 낮은 PER, PBR, 높은 이익률 등 철저한 계량 지표를 바탕으로 가장 저렴하고 건실한 종목을 선별\n" +
    "• 유연성과 개방성: 시장 상황에 따라 투자 스타일이나 자산군을 유연하게 변경하며 절대 한 가지 접근법에 얽매이지 않음\n",
  guru_quotes_templeton:
    "비관이 극에 달했을 때가 최고의 매수 시점이고, 낙관이 극에 달했을 때가 최고의 매도 시점이다.\n" +
    "가장 훌륭한 투자 수익은 상식에 반하는 곳에 존재한다.\n" +
    "이번엔 다르다(This time is different)는 영어에서 가장 값비싼 네 단어다.",
  guru_philosophy_soros:
    "• 재귀성 이론(Reflexivity): 시장은 효율적이지 않으며, 참여자의 편향된 인식이 시장 가격에 영향을 주고 그것이 다시 펀더멘털을 변화시키는 피드백 루프 생성\n" +
    "• 대규모 방향성 베팅: 거시경제적 불균형을 포착하고 확신이 섰을 때, 통화·채권·주식 등 자산군을 가리지 않고 레버리지를 동원해 거대하게 베팅\n" +
    "• 글로벌 매크로: 정치, 경제, 사회적 변화, 중앙은행의 정책 방향을 읽어내어 거시적 투자 기회를 발굴\n" +
    "• 빠른 손절과 생존: 생존이 가장 중요하며, 가설이 틀렸다고 판단되면 즉시 포지션을 청산하고 도망칠 줄 알아야 함\n" +
    "• 혼돈과 비효율성 활용: 시장의 불안정성과 거품이 형성되는 초기 단계를 오히려 수익 기회로 적극 활용\n" +
    "• 오류 가능성(Fallibility): 인간은 필연적으로 오류를 범하며, 자신의 가설이 틀릴 수 있다는 것을 항상 열어두고 의심\n",
  guru_quotes_soros:
    "맞고 틀리고보다, 맞았을 때 얼마나 벌고 틀렸을 때 얼마나 잃는지가 중요하다.\n" +
    "시장은 항상 틀린다.\n" +
    "내가 부자인 이유는 내가 언제 틀렸는지를 알고, 실수를 재빨리 인정하기 때문이다.",
  guru_philosophy_wood:
    "• 파괴적 혁신(Disruptive Innovation): 현재의 비즈니스 모델을 완전히 파괴하고 5~10년 후 세상을 지배할 기술에만 집중 투자\n" +
    "• 핵심 테마: AI, 로보틱스, 에너지 저장, 유전체학(DNA 시퀀싱), 블록체인의 5대 혁신 플랫폼이 창출하는 기하급수적 성장에 베팅\n" +
    "• 장기 성장 투자: 혁신 기술이 성숙하기까지 발생하는 극심한 단기 변동성을 당연한 것으로 감수하고 장기적 잠재력에 집중\n" +
    "• 라이트의 법칙(Wright's Law) 적용: 누적 생산량이 증가할수록 비용이 일정 비율로 하락한다는 원칙을 테슬라 등 기술주 밸류에이션에 적용\n" +
    "• 투명한 운용 체계: 자체 리서치 팀의 오픈소스 기반 리서치 및 매일의 펀드 매매 내역을 투명하게 대중과 공유\n",
  guru_quotes_wood:
    "혁신은 문제를 해결하고, 이전에 존재하지 않았던 완전히 새로운 시장 기회를 창출한다.\n" +
    "우리는 역사의 올바른 편, 혁신의 편에 서서 내일을 앞당기고 있다.\n" +
    "파괴적 혁신 기업에 투자할 때는 단기 변동성에 흔들리지 말고 5년의 기술 S-곡선을 보아야 한다.",

  guru_philosophy_druckenmiller:
    "• 매크로 트레이딩 거장: 통화, 금리, 주식 간의 상관관계 분석을 통한 강력한 방향성 베팅\n" +
    "• 비트코인 & 인프라: 비트코인의 가치 저장소 브랜드를 인정하고, AI 데이터센터 및 채굴 전력 인프라의 비대칭 상방 잠재력에 베팅\n" +
    "• 확신에 대한 집중 베팅: 거래에 대해 확신이 설 때는 과감하게 최대 규모로 집중 투자\n" +
    "• 모멘텀과 유연성: 추세를 타되 신호가 반전되면 자존심을 버리고 즉시 방향을 전환\n" +
    "• 비대칭 위험 관리: 손실은 철저히 제한하면서 비대칭적 포지션 사이징으로 수익을 극대화\n",
  guru_quotes_druckenmiller:
    "장기적으로 압도적인 수익률을 만드는 길은 철저한 자본 보전과 이따금씩 치는 거대한 홈런이다.\n" +
    "계란을 한 바구니에 담아라. 그리고 그 바구니를 밤낮없이 아주 철저하게 지켜보라.\n" +
    "시장을 맞히는 것보다 중요한 것은, 절대적인 확신이 있을 때 크게 베팅할 줄 아는 용기다.",
  guru_philosophy_smith:
    "• 우량 기업 장기 보유: '좋은 기업을 사고, 비싸게 사지 말고, 아무것도 하지 마라(Buy good companies, don't overpay, do nothing)'라는 핵심 원칙\n" +
    "• 높은 ROCE 중시: 자본을 재투자해 지속적으로 높은 수익을 창출하는 독점적 해자를 가진 자본경량(Capital-light) 기업 선별\n" +
    "• AI 과잉 CapEx 경계: 빅테크의 무분별한 AI 인프라 군비경쟁이 기업의 자본수익률과 잉여현금흐름을 훼손하는지 엄격히 감시\n" +
    "• 집중 포트폴리오: 시장 수익률을 갉아먹는 과도한 분산을 거부하고 약 20~30개 핵심 종목에만 집중해 아이디어의 질로 승부\n" +
    "• 실용적 액티브 교체: 장기 보유를 지향하되 펀더멘털이나 자본효율이 훼손된 기업은 교조주의에 빠지지 않고 신속히 매도\n" +
    "• 복리 메커니즘과 인내: 내부 재투자 수익률이 높은 위대한 기업을 장기 보유하여 시간의 복리 효과를 극대화\n",
  guru_quotes_smith:
    "좋은 기업을 사고, 너무 비싸게 사지 말고, 아무것도 하지 마라(Buy good companies, don't overpay, do nothing).\n" +
    "리스크를 줄이겠다며 무작정 분산하는 접근에는 동의하지 않는다. 보유한다면 최고의 기업을 보유하라.\n" +
    "투자자들이 저지르는 가장 큰 실수는 포트폴리오를 자꾸 건드리고 무언가 해야만 한다고 느끼는 것이다.",
  guru_philosophy_greenblatt:
    "• 마법 공식(Magic Formula): 높은 이익수익률(Earnings Yield)로 저평가를, 높은 자본수익률(ROIC)로 기업의 퀄리티를 동시에 충족하는 종목을 기계적으로 선별\n" +
    "• 정량 기반 가치 투자: 탐욕과 공포라는 인간의 감정을 철저히 배제하고, 수학적 규칙에 따라 냉정하게 자본을 배분하는 시스템형 접근\n" +
    "• 소외된 우량주 발굴: 시장이 일시적 악재로 인해 무관심하게 던져버린 저평가·고품질 기업을 체계적인 필터링으로 찾아냄\n" +
    "• 분산 운용과 정기 리밸런싱: 20~30개 종목으로 개별 기업의 리스크를 분산하고, 1년 단위의 기계적 리밸런싱으로 팩터 전략의 일관성을 유지\n" +
    "• 인내가 핵심: 전략이 아무리 통계적으로 유효해도 3~4년가량은 시장 대비 부진할 수 있으며, 이 고통을 견뎌야만 장기적인 초과 수익을 얻음\n",
  guru_quotes_greenblatt:
    "가치를 먼저 계산하고, 그보다 훨씬 싼 가격에 사라. 단기 시장은 미스터 마켓의 감정에 흔들린다.\n" +
    "마법 공식이 항상 통하지 않는다는 바로 그 사실이, 장기적으로 마법 공식을 작동하게 만드는 핵심 원동력이다.",
  guru_philosophy_piotroski:
    "• F-Score(피오트로스키 스코어): 9가지 엄격한 이진 재무 기준(수익성, 재무 구조, 영업 효율성)을 통해 기업의 펀더멘털 건전성을 0~9점으로 정량 평가\n" +
    "• 가치주 필터링: 단순히 장부가 대비 저평가된 싼 주식(Value Trap)을 피하고, 턴어라운드 중이거나 재무 체질이 튼튼한 우량 가치주만 선별\n" +
    "• 수익성 및 현금흐름 평가: 순이익보다 현금흐름이 큰지(발생주의 품질), ROA가 전년 대비 개선되었는지 등 이익의 질을 가장 우선시\n" +
    "• 재무 건전성 추적: 신규 주식 발행 여부, 부채 비율의 감소, 유동비율 개선 등 재무적 안정성이 확보된 기업에만 자본을 투입\n" +
    "• 운영 효율성 진단: 매출총이익률 상승과 자산 회전율 개선 등 경영 효율화가 실질적으로 진행되고 있는지를 데이터로 증명\n",
  guru_quotes_piotroski:
    "단순히 싼 주식을 사는 것은 위험하다. 그 기업의 재무제표가 개선되고 있다는 결정적 증거를 데이터로 확인하라.\n" +
    "높은 BM(장부가 대비 시가) 기업 중 재무가 탄탄한 9점 만점의 종목만이 가치 투자의 승률을 압도적으로 높여준다.",
  guru_philosophy_oneil:
    "• CAN SLIM 시스템: 기업의 펀더멘털과 주가 차트의 기술적 분석을 완벽하게 결합하여 초고속 성장주를 선별하는 체계적 투자 방법론\n" +
    "• C(당기 실적) & A(연간 실적): 최근 분기 EPS가 전년 동기 대비 최소 25% 이상 성장해야 하며, 지난 3~5년간 폭발적 성장을 지속한 기업을 추구\n" +
    "• N(신제품·신고가): 세상을 뒤흔들 혁신적인 신제품이나 서비스를 보유하고 주가가 52주 신고가를 돌파하는 강세 모멘텀에서 매수\n" +
    "• S·L·I·M 요건: 공급이 적은 주식, 시장을 주도하는 1등 선도주, 기관 투자자의 적극적 매수세, 그리고 전체 시장의 확고한 상승장 진입 여부를 종합 판단\n" +
    "• 무자비한 손절매 규칙: 매수가 대비 7~8% 하락 시 그 어떤 예외나 핑계 없이 기계적으로 손절하여 거대한 자본 손실을 원천 차단\n",
  guru_quotes_oneil:
    "주식 시장에서 이기는 가장 큰 비결은, 당신이 틀렸을 때 최대한 적게 잃고 재빨리 빠져나오는 것이다.\n" +
    "싼 주식을 사서 싸게 팔지 마라. 비싸게 사서 더 비싸게 팔아라.\n" +
    "가장 위대한 주식은 언제나 처음에는 너무 비싸 보이고, 가장 엉망인 주식은 언제나 가장 싸 보인다.",
  guru_philosophy_bogle:
    "• 인덱스 혁명: 모든 주식을 소유하라. 시장 평균을 이기려는 시도는 결국 수수료로 인해 실패한다.\n" +
    "• 비용 최소화: 투자 수익을 갉아먹는 운용 수수료, 매매 회전율, 세금을 무자비하게 통제하라.\n" +
    "• 항해 유지(Stay the Course): 시장의 단기적 소음이나 폭락에 흔들리지 말고, 자신이 정한 자산 배분을 끝까지 유지하라.\n" +
    "• 복리의 마법: 복리의 이자는 투자의 가장 위대한 기적이지만, 복리의 비용은 가장 끔찍한 재앙이다.\n" +
    "• 단순함의 미학: 복잡한 펀드나 파생상품 대신, 저비용 광범위 인덱스 펀드 하나만으로 충분하다.\n",
  guru_quotes_bogle:
    "건초더미에서 바늘을 찾으려 하지 말고, 건초더미 전체를 사라.\n" +
    "시간은 당신의 친구이고, 충동은 당신의 적이다.\n" +
    "투자의 최대 적은 비용과 감정이다. 단순한 인덱스 펀드를 사서 영원히 항해를 지속하라.",
  guru_philosophy_swensen:
    "• 기금 모델(Endowment Model): 전통적인 주식/채권 구성을 넘어, 대체 자산(사모펀드, 부동산, 원자재)에 대규모로 분산 투자하라.\n" +
    "• 주식 중심 포트폴리오: 장기적인 구매력 유지를 위해 기대 수익률이 높은 주식 성격의 자산에 비중을 높여라.\n" +
    "• 진정한 분산: 서로 상관관계가 낮은 자산군들을 결합하여, 수익률을 훼손하지 않고 포트폴리오의 리스크를 근본적으로 낮춰라.\n" +
    "• 비유동성 프리미엄: 당장 현금화할 필요가 없는 장기 자금이라면, 유동성을 포기하는 대신 더 높은 수익(비유동성 프리미엄)을 취하라.\n" +
    "• 기계적 리밸런싱: 시장이 요동칠 때 감정에 휩쓸리지 않고, 가격이 오른 자산을 팔고 내린 자산을 사는 리밸런싱을 엄격히 집행하라.\n",
  guru_quotes_swensen:
    "분산 투자는 투자의 유일한 공짜 점심이다.\n" +
    "투자자의 가장 큰 적은 언제나 투자자 자신이다.\n" +
    "장기적인 포트폴리오 성과의 90% 이상은 개별 종목 선택이 아니라 자산 배분 구조에서 결정된다.",
  guru_philosophy_taleb:
    "• 바벨(Barbell) 전략: 중간 위험을 피하고 90% 초안전 자산과 10% 극단적 비대칭 위험자산으로 분배\n" +
    "• 안티프래질(Antifragile): 충격과 혼란에 단순 견디는 것을 넘어, 혼란으로부터 더 강해지고 이익을 얻는 구조 설계\n" +
    "• 블랙스완 대비: 금융 모델이 예측하지 못하는 극단적 사건이 발생해도 절대 파산하지 않는 생존 최우선주의\n" +
    "• 취약성과 폰지 배제: 내재가치와 펀더멘털이 없는 투기적 유행 자산(Bitcoin Black Paper)의 취약성을 엄격히 경계\n" +
    "• 비대칭 보상 추구: 하방 손실은 엄격히 제한되지만 상방 잠재력은 극대화되는 풋옵션 및 실물 헤지 베팅\n",
  guru_quotes_taleb:
    "생존이 모든 것에 우선한다. 파산하지 않아야 장기적인 수익도 존재한다.\n" +
    "바람은 촛불을 끄지만, 불꽃은 더 타오르게 한다. 불꽃이 되어라.\n" +
    "자신이 감당할 수 없는 파멸의 위험을 안고 베팅하는 것은 투자가 아니라 자살이다.",
  guru_philosophy_griffin:
    "• 멀티스트래티지 팩터 중립: 특정 팩터나 시장 방향성에 의존하지 않고, 롱숏 상대가치 분석을 통해 순수 알파를 추출하라.\n" +
    "• 센터북 리스크 규율: 손실이 발생하거나 투자 가설이 훼손된 포지션은 감정 없이 즉각 언와인딩하고 손실 한도를 엄격히 집행하라.\n" +
    "• 계량적 우위와 정보 효율성: 데이터와 통계적 확률에 기반하여 가격 불일치를 찾아내고 감정적 내러티브를 철저히 배제하라.\n" +
    "• 자본 회전율 극대화: 포트폴리오의 유휴 자본을 최소화하고, 기회비용을 상시 점검하여 최고의 위험 대비 보상 기회에 자본을 집중하라.\n" +
    "• 거시경제와 정책 현실주의: 금리, 유동성, 재정 정책 및 지정학적 변화가 시장 구조에 미치는 실질적 영향을 엄밀히 반영하라.\n" +
    "• \"우리는 시장의 변덕을 예측하려 하지 않는다. 시장의 비효율을 측정하고 규율을 통해 우위를 실현할 뿐이다.\"",
  guru_quotes_griffin:
    "시장은 당신의 감정이나 희망에 전혀 관심이 없다. 오직 데이터와 리스크 규율만이 진실이다.\n" +
    "자본 배분에서 가장 중요한 것은 틀렸을 때 즉각 인정하고 손실을 잘라내는 용기다.\n" +
    "알파는 영원하지 않다. 끊임없이 진화하고 시스템을 고도화하지 않으면 시장에서 도태된다.",

  lynch_tenbagger_title: "피터 린치 10루타 채점기",
  lynch_tenbagger_desc:
    "보유 주식이나 관심 종목을 피터 린치의 PEG·성장·재무 기준으로 채점합니다. PEG < 1.0, EPS 성장률 > 15%, 매출 성장률 > 10%, 부채비율 < 80%, 영업이익률 > 10%, 시가총액 $10B 미만일수록 높은 점수를 받습니다. 저PEG·고성장 소중형주를 발굴하는 데 적합합니다.",
  lynch_criterion_peg: "PEG 비율",
  lynch_criterion_eps: "EPS 성장률",
  lynch_criterion_rev: "매출 성장률",
  lynch_criterion_debt: "부채비율 (D/E)",
  lynch_criterion_margin: "영업이익률",
  lynch_criterion_cap: "시가총액",
  lynch_no_data: "데이터 없음",
  lynch_disclaimer:
    "※ Yahoo Finance 재무 데이터 기반. 투자 결정의 근거로 삼지 마세요.",
  lynch_progress_enrich: (done, total) => `상세 분석 중… (${done}/${total})`,
  lynch_phase_enrich: "종목 상세 재무 데이터 보강 중…",
  lynch_no_result: "Yahoo Finance에서 종목 데이터를 받지 못했습니다. 잠시 후 다시 시도해 주세요.",
  lynch_tenbagger_badge: "10루타 후보",
  lynch_initial_guide: "포트폴리오 분석 또는 티커 검색으로 채점을 시작하세요.",

  // ─── Analyzer Common (mode tabs) ─────────────────────────────────────────────
  analyzer_mode_portfolio: "내 포트폴리오",
  analyzer_mode_search: "티커 검색",
  analyzer_portfolio_desc: (count) => `포트폴리오 내 주식 ${count}종목을 채점합니다.`,
  analyzer_btn_portfolio: "포트폴리오 채점",
  analyzer_btn_search: "분석",
  analyzer_search_placeholder: "티커 또는 종목명 입력 (예: AAPL, 삼성전자)",

  // ─── Magic Formula Analyzer ──────────────────────────────────────────────────
  mf_title: "조엘 그린블라트 마법 공식 채점기",
  mf_desc:
    "높은 이익수익률(Earnings Yield)과 높은 자본수익률(Return on Capital)을 동시에 갖춘 종목을 채점합니다. EY > 10%, ROC > 25%, 영업이익률 > 15%, 부채비율 < 50%, 시가총액 $1B–$10B 구간일수록 높은 점수를 받습니다. 감정을 배제한 규칙 기반 가치 투자 종목 발굴에 적합합니다.",
  mf_criterion_ey: "이익수익률",
  mf_criterion_roc: "자본수익률",
  mf_criterion_margin: "영업이익률",
  mf_criterion_debt: "부채비율 (D/E)",
  mf_criterion_cap: "시가총액",
  mf_no_data: "데이터 없음",
  mf_disclaimer:
    "※ Yahoo Finance 재무 데이터 기반. 투자 결정의 근거로 삼지 마세요.",
  mf_progress_enrich: (done, total) => `상세 분석 중… (${done}/${total})`,
  mf_phase_enrich: "종목 상세 재무 데이터 보강 중…",
  mf_no_result: "Yahoo Finance에서 종목 데이터를 받지 못했습니다. 잠시 후 다시 시도해 주세요.",
  mf_magic_badge: "마법 공식 적합",
  mf_initial_guide: "포트폴리오 분석 또는 티커 검색으로 채점을 시작하세요.",

  // Graham
  graham_analyzer_title: "벤저민 그레이엄 방어적 투자 채점기",
  graham_analyzer_desc:
    "보유 주식 또는 임의 티커를 그레이엄의 안전마진 기준으로 채점합니다. P/E < 15, P/B < 1.5, P/E×P/B < 22.5(그레이엄 넘버), 유동비율 > 2.0, 부채비율 < 50%, 배당수익률 > 3%일수록 높은 점수를 받습니다. 재무적으로 안정적인 저평가 방어적 가치주를 찾는 데 적합합니다.",
  graham_criterion_pe: "P/E 비율",
  graham_criterion_pb: "P/B 비율",
  graham_criterion_gn: "그레이엄 넘버",
  graham_criterion_cr: "유동비율",
  graham_criterion_debt: "부채비율 (D/E)",
  graham_criterion_div: "배당수익률",
  graham_no_data: "데이터 없음",
  graham_disclaimer:
    "※ Yahoo Finance 재무 데이터 기반. 투자 결정의 근거로 삼지 마세요.",
  graham_progress_enrich: (done, total) => `상세 분석 중… (${done}/${total})`,
  graham_phase_enrich: "종목 상세 재무 데이터 보강 중…",
  graham_no_result: "Yahoo Finance에서 종목 데이터를 받지 못했습니다. 잠시 후 다시 시도해 주세요.",
  graham_defensive_badge: "️ 방어적 투자 적합",
  graham_initial_guide: "포트폴리오 분석 또는 티커 검색으로 채점을 시작하세요.",

  // Smith
  smith_analyzer_title: "테리 스미스 퀄리티 컴파운더 채점기",
  smith_analyzer_desc:
    "보유 주식 또는 임의 티커를 스미스의 퀄리티 컴파운더 기준으로 채점합니다. ROE > 20%, 영업이익률 > 15%, FCF 전환율 > 80%, 매출 성장률 > 10%, 부채비율 < 50%일수록 높은 점수를 받습니다. 높은 수익성과 현금 창출력을 갖춘 복리 성장 우량주 발굴에 적합합니다.",
  smith_criterion_roe: "ROE",
  smith_criterion_margin: "영업이익률",
  smith_criterion_fcf: "FCF 전환율",
  smith_criterion_rev: "매출 성장률",
  smith_criterion_debt: "부채비율 (D/E)",
  smith_no_data: "데이터 없음",
  smith_disclaimer:
    "※ Yahoo Finance 재무 데이터 기반. 투자 결정의 근거로 삼지 마세요.",
  smith_progress_enrich: (done, total) => `상세 분석 중… (${done}/${total})`,
  smith_phase_enrich: "종목 상세 재무 데이터 보강 중…",
  smith_no_result: "Yahoo Finance에서 종목 데이터를 받지 못했습니다. 잠시 후 다시 시도해 주세요.",
  smith_quality_badge: "퀄리티 컴파운더",
  smith_initial_guide: "포트폴리오 분석 또는 티커 검색으로 채점을 시작하세요.",

  // Piotroski F-Score
  piotroski_analyzer_title: "피오트로스키 F-Score 채점기",
  piotroski_analyzer_desc:
    "보유 주식 또는 임의 티커를 피오트로스키의 9가지 이진 재무 건전성 기준으로 채점합니다. 수익성(ROA > 0, 영업현금흐름 > 0, ΔROA 개선, 현금흐름 > 순이익), 재무건전성(부채 감소, 유동비율 개선, 주식 희석 없음), 운영효율(매출총이익률·자산회전율 개선) 세 영역 총 9점 만점. 재무 체질이 탄탄한 가치주 선별에 적합합니다.",
  piotroski_criterion_roa: "ROA (총자산수익률)",
  piotroski_criterion_cfo: "영업현금흐름",
  piotroski_criterion_delta_roa: "ΔROA (전년 대비)",
  piotroski_criterion_accruals: "발생주의 품질",
  piotroski_criterion_delta_leverage: "Δ장기부채",
  piotroski_criterion_delta_liquidity: "Δ유동비율",
  piotroski_criterion_equity_dilution: "주식 희석 여부",
  piotroski_criterion_delta_margin: "Δ매출총이익률",
  piotroski_criterion_delta_turnover: "Δ자산회전율",
  piotroski_no_data: "데이터 없음",
  piotroski_disclaimer:
    "※ Yahoo Finance 재무 데이터 기반. 투자 결정의 근거로 삼지 마세요.",
  piotroski_progress_enrich: (done, total) => `상세 분석 중… (${done}/${total})`,
  piotroski_phase_enrich: "종목 상세 재무 데이터 보강 중…",
  piotroski_no_result: "Yahoo Finance에서 종목 데이터를 받지 못했습니다. 잠시 후 다시 시도해 주세요.",
  piotroski_fscore_badge: "F-Score 우수",
  piotroski_initial_guide: "포트폴리오 분석 또는 티커 검색으로 채점을 시작하세요.",

  // O'Neil CAN SLIM
  oneil_analyzer_title: "윌리엄 오닐 CAN SLIM 채점기",
  oneil_analyzer_desc:
    "보유 주식 또는 임의 티커를 오닐의 CAN SLIM 7가지 기준으로 채점합니다. C(분기 EPS 성장 ≥ 25%), A(연간 EPS 성장 ≥ 25%), N(52주 신고가 근접 ≥ 90%), S(유통주식 < 50M), L(높은 상대강도), I(기관 보유 30–70%), M(시가총액 $2B–$50B)으로 평가합니다. 폭발적 실적 성장과 강한 모멘텀을 갖춘 성장주 발굴에 적합합니다.",
  oneil_criterion_current: "분기 EPS 성장률 (C)",
  oneil_criterion_annual: "연간 EPS 성장률 (A)",
  oneil_criterion_newhigh: "52주 신고가 근접 (N)",
  oneil_criterion_supply: "유통주식 수 (S)",
  oneil_criterion_leader: "상대강도 (L)",
  oneil_criterion_institutional: "기관 보유 비중 (I)",
  oneil_criterion_cap: "시가총액 (M)",
  oneil_no_data: "데이터 없음",
  oneil_disclaimer:
    "※ Yahoo Finance 재무 데이터 기반. 투자 결정의 근거로 삼지 마세요.",
  oneil_progress_enrich: (done, total) => `상세 분석 중… (${done}/${total})`,
  oneil_phase_enrich: "종목 상세 재무 데이터 보강 중…",
  oneil_no_result: "Yahoo Finance에서 종목 데이터를 받지 못했습니다. 잠시 후 다시 시도해 주세요.",
  oneil_canslim_badge: "CAN SLIM 적합",
  oneil_initial_guide: "포트폴리오 분석 또는 티커 검색으로 채점을 시작하세요.",

  // ─── Buffett Indicator ────────────────────────────────────────────────────
  buffett_indicator_title: "버핏 지수 (Buffett Indicator)",
  buffett_indicator_subtitle: "미국 주식시장 시가총액 / GDP",
  buffett_indicator_ratio_label: "현재 버핏 지수",
  buffett_indicator_market_cap: "시가총액",
  buffett_indicator_gdp: "GDP",
  buffett_indicator_year: "기준 날짜",
  buffett_indicator_loading: "데이터 불러오는 중…",
  buffett_indicator_error: "데이터를 불러올 수 없습니다. 잠시 후 다시 시도해 주세요.",
  buffett_indicator_status_deep_under: "대폭 저평가",
  buffett_indicator_status_under: "저평가",
  buffett_indicator_status_fair: "적정 평가",
  buffett_indicator_status_over: "고평가",
  buffett_indicator_status_deep_over: "대폭 고평가",
  buffett_indicator_source: "시가총액: Yahoo Finance ^W5000 · GDP: World Bank",
  buffett_indicator_desc: "버핏 지수는 미국 전체 주식시장 시가총액을 GDP로 나눈 값입니다. 워렌 버핏이 '아마 가장 좋은 단일 밸류에이션 지표'라고 언급했으며, 75% 미만이면 저평가, 200% 이상이면 '불장난'에 비유한 바 있습니다.",

  settings_title: "설정",
  settings_tab_app: "앱 설정",
  settings_tab_investment: "투자 정보",
  settings_tab_data: "데이터 · 백업",
  settings_outline_nav: "설정 목차",
  settings_sub_display: "표시 화폐 · 언어",
  settings_sub_refresh: "환율 · 시세 갱신",
  settings_sub_target: "목표 자산배분",
  settings_sub_profile: "투자자 프로필",
  settings_sub_storage: "저장소 · 백업",
  settings_sub_danger: "위험 구역",
  settings_display_title: "표시 화폐 · 언어",
  settings_display_currency_title: "표시 화폐",
  settings_display_currency_desc:
    "대시보드 금액을 표시할 기준 통화와 앱 언어를 선택합니다.",
  settings_language_label: "표시 언어",
  settings_storage_title: "로컬 저장소 상태",
  settings_danger_zone_title: "위험 구역",
  settings_fx_title: "환율",
  settings_fx_cache_warn: (time) =>
    `환율 조회 실패 — 캐시값 사용 중 (${time} 기준)`,
  settings_data_refresh_title: "환율 · 시세 갱신",
  settings_data_refresh_refreshing: "조회 중…",
  settings_data_refresh_refresh: "지금 갱신",
  settings_data_refresh_auto: "앱 시작 시 자동 조회됩니다.",
  settings_data_refresh_time: (time) => `${time} 기준`,
  settings_data_refresh_cache_warn: (time) =>
    `조회 실패 — 캐시값 사용 중 (${time} 기준)`,
  settings_data_refresh_result: (updated, total) =>
    `${total}건 중 ${updated}건 시세 갱신`,
  settings_data_refresh_no_ticker: "티커가 등록된 자산이 없습니다.",
  data_refresh_error:
    "환율/시세 조회에 실패했습니다. 네트워크 상태를 확인해 주세요.",
  data_refresh_partial_fail: (names) =>
    `다음 항목은 시세 조회에 실패했습니다. 자산 상세에서 현재가를 수동으로 입력해 주세요: ${names.join(", ")}`,

  drive_title: "Google Drive 동기화",
  drive_desc:
    "자산 데이터를 본인 Google Drive의 앱 전용 폴더에 자동 저장합니다. 다른 기기에서 동일 Google 계정으로 접속하면 데이터를 복원할 수 있습니다.",
  drive_connect: "Google으로 연결",
  drive_disconnect: "연결 해제",
  drive_connected: "Drive 연결됨",
  drive_syncing: "불러오는 중…",
  drive_saving: "저장 중…",
  drive_synced_at: (time) => `${time} 동기화됨`,
  drive_sync_now: "지금 동기화",
  drive_save_to_drive: "드라이브에 저장",
  drive_load_from_drive: "드라이브에서 불러오기",
  drive_no_client_id: "VITE_GOOGLE_CLIENT_ID 환경변수가 설정되지 않았습니다.",
  drive_error_prefix: "동기화 오류:",
  drive_conflict_title: "데이터 충돌 감지",
  drive_conflict_desc: (driveTime, localTime) =>
    `Google Drive 데이터(${driveTime})가 로컬 데이터(${localTime})보다 최신입니다. 어느 데이터를 사용하시겠습니까?`,
  drive_use_drive: "Google Drive 데이터 사용",
  drive_use_local: "로컬 데이터 유지",
  drive_error_no_client_id:
    "Google Client ID가 설정되지 않았습니다. .env를 확인해 주세요.",
  drive_error_gis_not_loaded:
    "Google Identity Services 스크립트가 로드되지 않았습니다.",
  settings_target_title: "목표 비중 배분",
  settings_target_section_desc: "포트폴리오 자산 분류별 목표 비중을 설정합니다. 합계는 100%여야 합니다.",
  settings_target_sum: (n) => `합계: ${n}%`,
  settings_target_save: "저장",
  settings_target_saved: "저장되었습니다",
  settings_data_title: "데이터 백업 및 관리",
  settings_data_local_auto_note:
    "모든 포트폴리오 데이터는 브라우저 로컬 저장소(localStorage)에 실시간으로 자동 보관됩니다.",
  settings_data_local_title: "로컬 스토리지 초기화",
  settings_data_desc: "모든 데이터는 로컬 스토리지에 저장됩니다.",
  settings_data_count: (n) => `현재 등록된 자산: ${n}건`,
  settings_data_reset: "전체 데이터 초기화",
  settings_data_reset_confirm:
    "모든 데이터(자산, 설정)를 초기화합니다. 이 작업은 되돌릴 수 없습니다.",
  settings_data_drive_title: "Google Drive 데이터 삭제",
  settings_data_drive_note:
    "Google Drive에 저장된 데이터를 삭제하려면 Google 계정의 앱 연결 관리 페이지(myaccount.google.com/permissions)에서 이 앱의 접근 권한을 해제하세요. 권한 해제 시 Google Drive에 저장된 백업 파일도 함께 삭제됩니다.",
  storage_persisted_active: "영구 보관 활성화됨 (Safe)",
  storage_persisted_inactive: "일반 보관 (브라우저 자동 삭제 가능)",
  storage_request_persist: "영구 보관 활성화",
  storage_usage_label: (used: string, quota: string) => `로컬 저장소 사용량: ${used} (할당량: ${quota})`,
  storage_persisted_desc:
    "브라우저의 디스크 공간 부족이나 Safari의 7일 미방문 삭제 정책(ITP)으로부터 포트폴리오 데이터를 안전하게 보호하기 위해 영구 보관 권한을 요청합니다.",
  offline_badge_title: "오프라인",
  offline_badge_tooltip: "네트워크가 연결되지 않았습니다. 현재 기기에 저장된 로컬 데이터로 작동 중입니다.",
  backup_json_title: "오프라인 통합 백업 (JSON)",
  backup_json_desc:
    "클라우드 로그인 없이도 자산, 설정, 프로필, 스냅샷, 브로커, FIRE 계획 등 모든 포트폴리오 데이터를 단일 파일로 안전하게 백업 및 복원할 수 있습니다.",
  backup_json_export_btn: "전체 백업 다운로드 (.json)",
  backup_json_import_btn: "백업 파일 복원 (.json)",
  backup_json_success: "백업 데이터를 성공적으로 복원했습니다.",
  backup_json_error: "유효하지 않거나 손상된 백업 파일입니다.",
  backup_json_confirm: "현재 로컬 데이터가 백업 파일 내용으로 덮어씌워집니다. 계속하시겠습니까?",
  backup_json_quota_exceeded:
    "백업 파일의 크기가 브라우저 로컬 저장소 한도(약 5MB)에 근접하여 데이터 저장에 실패할 수 있습니다. 불필요한 스냅샷을 정리한 후 다시 시도해 주세요.",
  modal_confirm: "확인",
  modal_cancel: "취소",
  modal_close: "닫기",
  settings_data_reset_title: "로컬 데이터 전체 초기화",
  backup_json_import_title: "포트폴리오 백업 복원",

  profile_title: "내 정보",
  profile_desc:
    "목적: AI 구루 프롬프트에 주입되는 개인 맥락 정보입니다. localStorage에만 저장되며 외부로 전송되지 않습니다. 모든 입력 내용은 기기에 실시간으로 자동 저장됩니다.",
  profile_nickname_label: "닉네임 (불리고 싶은 이름)",
  profile_nickname_placeholder: "예시: 투자가A",
  profile_age_label: "나이",
  profile_age_placeholder: "예시: 35",
  profile_annual_income_label: "연소득 (연봉)",
  profile_annual_income_placeholder: "예시: 60000000",
  profile_monthly_budget_label: "매달 투자 가능 금액",
  profile_monthly_budget_placeholder: "예시: 500000",
  profile_plan3y_label: "3년 투자 계획",
  profile_plan3y_placeholder:
    "예시: 3년 안에 배당주 수입 월 30만원을 목표로 성장주 중심으로 리밸런싱…",
  profile_plan5y_label: "5년 투자 계획",
  profile_plan5y_placeholder:
    "예시: 5년 후 결혼 자금으로 1억 목표, 부동산 마련 계획…",
  profile_plan10y_label: "10년 투자 계획",
  profile_plan10y_placeholder:
    "예시: 10년 후 경제적 자유 달성을 위해 배당 수입만으로 생활비 충당…",
  profile_notes_label: "특이사항 / 유의점",
  profile_notes_placeholder:
    "예시: 주택론 잔액 2.3억원(잔여 15년), 월 투자액 중 50만원은 S&P500 ETF 자동매수로 실질적 수동 투자는 30만원 분…",
  profile_save: "저장",
  profile_saved: "저장되었습니다",

  at_col_name: "종목",
  at_col_market: "시장",
  at_col_category: "분류",
  at_col_quantity: "수량",
  at_col_avg_buy_price: "매입가",
  at_col_current_price: "현재가",
  at_col_value: "평가액",
  at_col_pnl: "손익",
  at_col_return: "수익률",
  at_col_weight: "비중",
  at_col_actions: "관리",
  at_empty_title: "등록된 자산이 없습니다",
  at_empty_desc: '위의 "자산 추가" 버튼으로 첫 자산을 등록해 보세요.',
  at_btn_edit: "편집",
  at_btn_delete: "삭제",
  at_unclassified: "미분류",
  at_filter_all_market: "전체 시장",
  at_filter_all_type: "전체 유형",
  at_filter_all_category: "전체 분류",
  at_filter_clear: "필터 해제",
  at_filter_count: (shown, total) => `${shown} / ${total}종목`,
  at_filter_no_result: "필터 조건에 맞는 자산이 없습니다.",
  at_col_ticker: "티커",
  at_col_visibility: "표시 범위",
  at_filter_all_visibility: "모든 표시 범위",
  at_filter_all_account: "모든 계좌",
  filter_select_all: "전체 선택",
  filter_clear_all: "전체 해제",
  ticker_search_no_result: "검색 결과가 없습니다.",
  ticker_search_error: "검색에 실패했습니다. 네트워크 상태를 확인해 주세요.",

  history_title: "자산 구성 추이",
  history_value: "평가액",
  history_cost: "매입원가",
  history_pnl: "손익",
  history_return: "수익률",
  history_no_data: "데이터를 수집 중입니다. 내일부터 추이를 확인할 수 있어요.",
  history_auto_record_hint: "대시보드 방문 시 일별 자산 추이가 자동으로 기록됩니다.",
  history_range_1m: "1개월",
  history_range_3m: "3개월",
  history_range_6m: "6개월",
  history_range_1y: "1년",
  history_range_all: "전체",
  history_all_portfolio_badge: "전체 포트폴리오 기준",

  pnl_chart_title: "종목별 손익 현황",
  pnl_chart_pnl: "손익",
  pnl_chart_profit: "수익",
  pnl_chart_loss: "손실",
  pnl_chart_top12: "손익 절대값 상위 12개",
  pnl_sort_abs: "절댓값순",
  pnl_sort_profit: "수익순",
  pnl_sort_return: "수익률순",
  pnl_show_all: (count) => `전체 보기 (${count})`,
  pnl_summary_win_loss: (win, loss) => `수익 ${win} · 손실 ${loss}`,

  af_mode_stock: "종목 검색",
  af_mode_cash: "현금/예금",
  af_mode_crypto: "코인",
  af_mode_manual: "직접 입력",
  af_search_hint: "티커 또는 종목명을 입력하고 검색하세요.",
  af_search_placeholder: "티커 또는 종목명…",
  af_search_btn: "검색",
  af_searching: "검색 중…",
  af_results_count: (n) => `검색 결과 ${n}건`,
  af_no_results: "검색 결과 없음",
  af_manual_hint:
    "Yahoo Finance에서 검색되지 않는 종목(투자신탁 등)을 직접 입력합니다.\nISIN 또는 심볼을 알고 있다면 입력 후 현재가 조회를 시도하세요.",
  af_entry_mode_simple: "간이입력",
  af_entry_mode_detail: "상세입력",
  af_simple_amount_label: "평가액 *",
  af_simple_amount_placeholder: "현재 보유 평가액을 입력하세요",
  af_name_label: "종목명 *",
  af_ticker_label: "심볼 / ISIN (선택)",
  af_asset_type_label: "자산 유형",
  af_market_label: "시장",
  af_currency_label: "통화",
  af_quantity_label: "보유 수량 *",
  af_avg_price_label: "매입 단가",
  af_current_price_label: "현재가",
  af_current_price_help: "※ 입력된 현재가는 자동 갱신 시 최신 가격으로 덮어씌워질 수 있습니다. 단, 자동 갱신이 지원되지 않는 자산(투자신탁 등)은 직접 입력한 가격이 유지되므로 수동으로 수익률을 추적할 수 있습니다.",
  af_current_price_auto: "Yahoo Finance 자동 조회",
  af_fetch_price_btn: "현재가 조회",
  af_fetching: "조회 중…",
  af_currency_placeholder: "화폐를 선택하세요",
  af_currency_no_result: "결과 없음",
  af_back_to_search: "← 검색으로",
  af_re_search: "← 다시 검색",
  af_btn_cancel: "취소",
  af_btn_submit: "등록 완료",
  af_manual_name_placeholder: "예: 삼성전자, S&P 500 인덱스 펀드",
  af_manual_ticker_placeholder: "0P0001D75H.T 또는 JP90C000KRC0",
  af_manual_link: "Yahoo Finance에서 검색되지 않나요? → 직접 입력",
  af_cash_amount_label: "보유액",
  af_crypto_hint: "암호화폐 심볼(예: BTC, ETH)을 입력하고 거래쌍을 선택하세요.",
  af_crypto_search_btn: "거래쌍 검색",
  af_crypto_searching: "조회 중…",
  af_crypto_pair_title: "거래쌍 선택",
  af_crypto_no_pairs: "거래쌍을 찾을 수 없습니다. 티커를 확인해 주세요.",
  af_crypto_selected: "선택됨",
  af_crypto_select: "선택",
  af_buy_price_label: "매입 단가",
  af_current_price_placeholder: "자동 조회 또는 수동 입력",
  af_account_label: "계좌",
  af_account_none: "계좌 미지정",
  af_visibility_label: "표시 범위",
  af_visibility_help: "대시보드 및 구루 AI 상담 포함 여부를 설정합니다.",

  broker_manage_btn: "계좌 관리",
  broker_title: "계좌 관리",
  broker_add_btn: "계좌 추가",
  broker_edit_btn: "수정",
  broker_save_btn: "저장",
  broker_delete_btn: "삭제",
  broker_cancel_btn: "취소",
  broker_empty: "등록된 계좌가 없습니다. 계좌를 추가해 보세요.",
  broker_country_label: "국가",
  broker_name_label: "금융기관",
  broker_type_label: "계좌 종류",
  broker_type_none: "선택 안 함 (미지정)",
  broker_type_custom: "직접 입력...",
  broker_type_custom_placeholder: "계좌 종류 직접 입력 (예: 공모주전용, 법인 등)",
  broker_nickname_label: "애칭",
  broker_name_placeholder: "예: 미래에셋증권, KB국민은행, SBI証券, Fidelity",
  broker_type_placeholder: "예: ISA, NISA, 특정, 일반, IRA",
  broker_nickname_placeholder: "예: 키움 ISA, SBI 특정",
  broker_delete_confirm: "이 계좌를 삭제하시겠습니까?",
  broker_delete_inline_confirm: "정말 삭제할까요?",
  broker_confirm_btn: "확인",
  broker_col_nickname: "애칭",
  broker_col_broker: "금융기관",
  broker_col_type: "계좌 종류",
  broker_col_country: "국가",

  atype_stock: "주식",
  atype_etf: "ETF",
  atype_fund: "펀드·투자신탁",
  atype_bond: "채권",
  atype_other: "기타",
  atype_crypto: "암호화폐",
  atype_cash: "현금/예금",
  market_jp: "일본 (JP)",
  market_us: "미국 (US)",
  market_kr: "한국 (KR)",
  market_eu: "유럽 (EU)",
  market_other: "기타",
  currency_jpy: "엔화 (JPY)",
  currency_usd: "달러 (USD)",
  currency_krw: "원화 (KRW)",
  currency_eur: "유로 (EUR)",

  nav_fire: "FIRE 플래너",
  fire_title: "FIRE 플래너",
  fire_desc: "현재 자산과 저축액, 수익률을 바탕으로 언제 FIRE에 도달할 수 있는지 예측해 보세요.",
  fire_use_portfolio_assets: "포트폴리오 자산 연동",
  fire_current_assets: "현재 자산 총액",
  fire_monthly_savings: "월 저축액",
  fire_helper_expected_return: "S&P 500 등 시장의 역사적 연평균 수익률은 보통 7%~10% 수준입니다.",
  fire_expected_return: "연 기대 수익률 (%)",
  fire_helper_safe_withdrawal: "은퇴 후 자산이 고갈되지 않는 기준선인 트리니티 연구의 4% 룰을 권장합니다.",
  fire_safe_withdrawal_rate: "안전 인출률 (%)",
  fire_calculate_btn: "계산하기",
  fire_res_years_label: "목표 달성 예상 기간",
  fire_res_age_label: "예상 도달 연령",
  fire_res_yrs: "년",
  fire_res_out_of_bounds: "계산 범위를 초과했습니다. 저축액이나 수익률을 높여보세요!",
  fire_result_already_reached: "축하합니다! 이미 목표를 달성하셨습니다.",
  fire_kpi_target_amount: "목표 자산",
  fire_kpi_total_contributions: "총 저축 원금",
  fire_kpi_compound_growth: "복리 창출 수익",
  fire_kpi_years_to_fire: "FIRE 달성",
  fire_kpi_already_achieved: "즉시 달성 완료 🎉",
  fire_kpi_compound_ratio: (ratio) => `+${ratio}% 복리 창출`,
  fire_kpi_years_suffix: (years) => `${years}년 후`,
  fire_age_reached_badge: (age) => `${age}세 도달`,
  fire_already_reached_desc: "현재 자산이 목표 금액을 충족하여 즉시 경제적 자유를 누리실 수 있습니다.",
  fire_age_unit: "세",
  settings_data_drive_subtitle: "Google Drive 클라우드 백업",
  fire_chart_title: "예상 자산 성장 추이",
  fire_chart_asset: "예상 자산액",
  fire_chart_target: "목표액",
  fire_chart_milestone: "FIRE 달성 시점",
  fire_tooltip_year: (year, age) => `${year}년 후${age ? ` (${age}세)` : ''}`,
  fire_age_label: "현재 나이 (선택)",
  fire_age_placeholder: "예: 30",
  fire_error_savings_exceed_target: "월 저축액이 목표 자산 총액을 초과합니다. 목표 금액이나 월 저축액을 다시 확인해 주세요.",
  fire_profile_age_linked: (age) => `내 정보 프로필 연동됨 (${age}세)`,
  fire_reset_to_profile_age: "프로필 나이로 되돌리기",
  fire_longevity_title: "은퇴 라이프사이클 (100세 기대 수명)",
  fire_longevity_badge: (years) => `${years}년 안전 인출 필요`,
  fire_longevity_desc: (age, years) => `${age}세에 은퇴 후 100세 기대 수명까지 약 ${years}년간 자산을 인출하며 생활하게 됩니다.`,
  fire_longevity_warning_extended: "인출 기간이 30년을 초과하는 조기 은퇴는 장기 시장 변동성에 대비해 안전 인출률(SWR)을 3.5% 이하로 보수적으로 설정하는 것이 권장됩니다.",
  fire_timeline_current_age: (age) => `현재 ${age}세`,
  fire_timeline_target_age: (age) => `${age}세 은퇴 달성`,
  fire_timeline_longevity_age: "100세 기대 수명",
  fire_form_title: "시뮬레이션 조건",
  fire_context_portfolio_linked: "포트폴리오 연동",
  fire_context_manual: "수동 입력",
  fire_context_age_unset: "미설정",
  fire_goal_label: "은퇴 목표",
  fire_mode_expense_short: "월 생활비",
  fire_mode_target_short: "목표 자산",
  fire_implied_target: (amount, swr) => `필요 FIRE 자산 약 ${amount} (인출률 ${swr}% 기준)`,
  fire_scenario_label: "운용 시나리오",
  fire_scenario_conservative: "보수적",
  fire_scenario_standard: "표준",
  fire_scenario_aggressive: "공격적",
  fire_scenario_custom: "맞춤",
  fire_scenario_meta: (ret, swr) => `연 ${ret}% · 인출 ${swr}%`,
  fire_advanced_toggle: "세부 가정 조정",
  fire_profile_budget_apply: (amount) => `프로필 예산 (${amount})`,
  fire_chart_contributions: "누적 원금",
  fire_whatif_label: "단축 시뮬레이션",
  fire_whatif_savings: (years) => `월 저축 +20% → ${years}년 단축`,
  fire_whatif_return: (years) => `수익률 +1%p → ${years}년 단축`,
  fire_timeline_accum_title: (years) => `${years}년 자산 축적`,
  fire_timeline_withdraw_title: (years) => `${years}년 안전 인출`,

  category_labels: {
    dividend: "배당",
    growth: "성장",
    value: "가치",
    index: "인덱스/ETF",
    bond: "채권",
    reit: "리츠",
    cash: "현금성",
    crypto: "암호화폐",
    commodity: "원자재",
    other: "기타",
  },
  asset_type_labels: {
    stock: "주식",
    etf: "ETF",
    bond: "채권",
    fund: "펀드",
    cash: "현금/예금",
    crypto: "암호화폐",
    real_estate: "부동산",
    other: "기타",
  },
  market_labels: {
    KR: "한국",
    JP: "일본",
    US: "미국",
    EU: "유럽",
    OTHER: "기타",
  },
  visibility_labels: {
    all: "전체 표시",
    dashboard_only: "대시보드 전용",
    guru_only: "구루 전용",
    hidden: "숨김",
  },
  visibility_descriptions: {
    all: "대시보드와 구루 AI 상담에 모두 포함됩니다.",
    dashboard_only: "대시보드에만 표시되며, 구루 AI 상담에서 제외됩니다.",
    guru_only: "구루 AI 상담에만 포함되며, 대시보드 집계에서 제외됩니다.",
    hidden: "대시보드와 구루 AI 상담 모두에서 제외됩니다.",
  },
};
