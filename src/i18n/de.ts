import type { Translations } from "./types";

export const de: Translations = {
  nav_dashboard: "Dashboard",
  nav_assets: "Vermögen",
  nav_gurus: "Gurus",
  nav_settings: "Einstellungen",
  nav_about: "Über",
  app_tagline: "Integrierte Vermögensverwaltung + KI & Guru-Einblicke",
  app_version_info: "Browser-Speicher",

  about_tagline: "Einheitliche Vermögensverwaltung + KI & Guru-Einblicke",
  about_intro:
    "Portfolio Bridge ist eine datenschutzorientierte Web-App zur ganzheitlichen Verwaltung internationaler Finanzanlagen (Korea, USA, Japan, Deutschland) in einem Dashboard, ergänzt durch Portfolio-Einblicke von KI und legendären Investment-Gurus. Alle Daten verbleiben ausschließlich in Ihrem Browser.",
  about_features_title: "Hauptfunktionen",
  about_feat1_title: "Einheitliches Dashboard",
  about_feat1_desc:
    "Wichtige KPI-Kennzahlen, P&L-Ranglisten-Wasserfalldiagramme, historische Portfolioentwicklung, Kategorie- & Währungsallokation sowie Rebalancing-Vorschläge auf einen Blick.",
  about_feat2_title: "Internationale Vermögenswerte & Steueroptimierte Depots",
  about_feat2_desc:
    "Verwalten Sie globale Bestände, differenzierte Depottypen (NISA, ISA, Rentensparen, IRP, Standarddepot), Sichtbarkeitsbereiche (Alle, Nur Dashboard, Nur Guru, Ausgeblendet), KI-Klassifizierung und CSV-Import/Export.",
  about_feat3_title: "24 Investment-Gurus & Eigener KI-Guru",
  about_feat3_desc:
    "Vergleichen Sie Ihr Portfolio mit 24 Investoren-Ikonen (Buffett, Griffin, Dalio etc.) plus eigenem KI-Guru, einem 3-stufigen Strategie-Matcher, 6 Quant-Scorern und dem FRED Buffett-Indikator.",
  about_feat4_title: "KI-Portfoliodiagnose in 2 Modi",
  about_feat4_desc:
    "Generieren Sie strukturierte KI-Prompts mit Guru-Personas und Asset-Location-Direktiven in zwei Modi (Vollanalyse + Snapshot-Delta-Follow-up) samt dynamischer Positionsauswahl.",
  about_feat5_title: "Automatische Risiko-Einblicke",
  about_feat5_desc:
    "Erkennt automatisch Klumpenrisiken, hohe Verluste, Liquiditätsengpässe und übermäßige Fremdwährungsrisiken mit praktischen Hinweisen zur Risikominderung.",
  about_feat6_title: "Mehrsprachig & Mehrwährungsfähig",
  about_feat6_desc:
    "Vollständige Benutzeroberfläche auf Deutsch, Englisch, Koreanisch und Japanisch mit Echtzeit-Währungsumrechnung zwischen KRW, USD, JPY und EUR.",
  about_feat7_title: "FIRE-Frühruhestandsplaner",
  about_feat7_desc:
    "Verknüpfen Sie Portfolio und Profilalter automatisch, testen Sie 3 integrierte Szenarien, prüfen Sie den 100-Jahre-Horizont und vergleichen Sie eingezahltes Kapital samt What-If-Simulation.",
  about_privacy_title: "Local-First-Speicher & All-in-One-Backup",
  about_privacy_desc:
    "Alle Portfoliodaten bleiben lokal in Ihrem Browser (localStorage mit dauerhaftem Speicher, Tab-Synchronisierung, Offline-First-Cache), inklusive JSON-Vollbackup und optionalem Google Drive Cloud-Backup.",
  about_tech_title: "Technologie-Stack",
  about_links_github: "GitHub",
  about_disclaimer:
    "Diese App wurde für persönliches Lernen und Portfolio-Tracking erstellt. Marktdaten, Wechselkurse und Analysen dienen nur als Referenz und sollten nicht als Grundlage für Anlageentscheidungen verwendet werden.",

  dash_title: "Dashboard",
  dash_empty_title: "Portfolio starten",
  dash_empty_desc:
    'Registrieren Sie Ihre Bestände unter "Vermögen" und eine Übersicht erscheint hier.',
  dash_notice_storage:
    "Daten werden nur in diesem Browser auf diesem Gerät gespeichert. Sie werden nicht geräteübergreifend synchronisiert — bitte verwenden Sie dasselbe Gerät und denselben Browser.",
  dash_notice_csv:
    "Vermögensdaten können als CSV-Dateien exportiert/importiert werden. Verwenden Sie dies für Backups oder Gerätemigrationen.",
  dash_notice_mobile:
    "💡 Vollständig responsiv und für Mobilgeräte, Tablets und Desktops optimiert.",
  dash_sample_btn: "Mit Beispieldaten erkunden",
  dash_sample_hint:
    "Beispieldaten können unter Einstellungen › Daten & Backup › Alle Daten zurücksetzen entfernt werden.",
  dash_refresh: "Alles aktualisieren",
  dash_refreshing: "Abruf…",
  dash_updated_at: (time) => `${time}`,

  kpi_total_value: "Gesamtwert",
  kpi_total_cost: "Einstandswert",
  kpi_pnl: "Nicht realisierter G&V",
  kpi_cash_weight: "Bargeld",
  kpi_fx_exposure: "Währungsexponierung",
  kpi_holdings_unit: "Positionen",
  kpi_asset_type_unit: "Vermögensklassen",

  chart_allocation_title: "Vermögensallokation",
  chart_market: "Nach Markt",
  chart_category: "Nach Kategorie",
  chart_no_data: "Keine Daten",

  holdings_title: "Bestände",
  holdings_col_name: "Name",
  holdings_col_type: "Typ",
  holdings_col_value: "Wert",
  holdings_col_pnl: "G&V",
  holdings_col_return: "Rendite",
  holdings_col_weight: "Anteil",
  holdings_col_per: "KGV",
  holdings_col_pbr: "KBV",
  holdings_show_all: (n) => `Alle ${n} anzeigen`,
  holdings_show_top10: "Nur Top 10",
  holdings_show_top20: "Nur Top 20",
  holdings_show_top: (n) => `Nur Top ${n}`,

  category_title: "Kategorie: Ziel vs. Ist",
  category_set_target: "Ziele festlegen",
  category_empty: 'Zielallokationen über "Ziele festlegen" eingeben.',
  category_legend_target: "Ziel",
  category_legend_normal: "Normal",
  category_legend_over: "Übergewichtet",
  category_legend_under: "Untergewichtet",

  fx_title: "Währungsexponierung & Szenario",
  fx_col_currency: "Währung",
  fx_col_value: "Wert",
  fx_col_weight: "Anteil",
  fx_col_rate: "Kurs",
  fx_scenario_title: "±5% Währungsszenario",

  rebalance_ok: "Allokation liegt nahe am Ziel",
  rebalance_buy: "Kaufen",
  rebalance_sell: "Verkaufen",

  insights_title: "Einblicke",
  insights_ok: "Keine Probleme gefunden",
  insights_ai_btn: "Prompt anzeigen",
  insights_ai_copy: "In Zwischenablage kopieren",
  insights_ai_copied: "Kopiert!",
  insights_ai_desc:
    "Kopieren Sie den folgenden Prompt und fügen Sie ihn in ChatGPT, Claude, Gemini, Grok oder einen anderen KI-Assistenten ein.",
  insights_ai_close: "Schließen",
  insights_ai_banner_title: "KI-Portfolioanalyse",
  insights_ai_banner_desc:
    "Erstellen Sie einen Prompt mit Ihren Bestandsdaten. Fügen Sie ihn in ChatGPT, Claude, Gemini oder Grok ein, um ein ideales Allokationsmodell und umsetzbare Einblicke zu erhalten.",
  insight_concentration: (name, pct) =>
    `${name} Anteil ${pct}% — hohe Einzelwert-Konzentration`,
  insight_big_loss: (name, pct) =>
    `${name} Rendite ${pct}% — erheblicher Verlust`,
  insight_cash_high: (pct) =>
    `Bargeld ${pct}% — überschüssige Liquidität, Einsatz erwägen`,
  insight_cash_low: (pct) => `Bargeld ${pct}% — niedrige Notfallreserve`,
  insight_fx_high: (currency, pct) =>
    `${currency} Exponierung ${pct}% — anfällig für Währungsschwankungen`,
  insight_category_over: (label, pct, target, diff) =>
    `${label} ${pct}% vs. Ziel ${target}% → +${diff}%p übergewichtet`,
  insight_category_under: (label, pct, target, diff) =>
    `${label} ${pct}% vs. Ziel ${target}% → ${diff}%p untergewichtet`,

  asset_title: "Vermögen",
  asset_btn_ai: "Prompt anzeigen",
  asset_ai_banner_title: "KI-Vermögensklassifizierung",
  asset_ai_banner_desc:
    "Vermögenswerte automatisch mit KI klassifizieren. Kopieren Sie den Prompt und fügen Sie ihn in ChatGPT, Claude, Gemini oder Grok ein, um eine empfohlene Kategorie für jeden Bestand zu erhalten.",
  asset_btn_import_csv: "CSV importieren",
  asset_btn_export_csv: "CSV exportieren",
  asset_btn_add: "+ Vermögen hinzufügen",
  asset_modal_add: "Neues Vermögen hinzufügen",
  asset_modal_edit: "Vermögen bearbeiten",
  asset_delete_confirm: "Möchten Sie diesen Vermögenswert wirklich löschen?",
  asset_ai_modal_title: "KI-Klassifizierung",
  asset_ai_tab_generate: "① Prompt erstellen",
  asset_ai_tab_import: "② KI-Antwort importieren",
  asset_ai_copy_desc:
    "Kopieren Sie den folgenden Prompt und fügen Sie ihn in ChatGPT, Claude, Gemini, Grok oder eine andere KI ein.",
  asset_ai_tab_link: "② KI-Antwort importieren",
  asset_ai_copy: "In Zwischenablage kopieren",
  asset_ai_copied: "Kopiert!",
  asset_ai_close: "Schließen",
  asset_ai_import_desc:
    "Fügen Sie das von der KI zurückgegebene JSON unten ein und",
  asset_ai_format_label: "Format:",
  asset_ai_json_placeholder:
    'KI-Antwort-JSON hier einfügen…\n\nBeispiel:\n[\n  { "index": 1, "name": "AAPL", "category": "growth", "reason": "…" },\n  { "index": 2, "name": "MSFT", "category": "growth", "reason": "…" }\n]',
  asset_ai_apply_btn: "Kategorien anwenden",
  asset_ai_apply_result: (applied, skipped) =>
    `Kategorien auf ${applied} Vermögenswerte angewendet.${skipped > 0 ? ` (${skipped} übersprungen)` : ""}`,
  asset_ai_parse_error: "Parse-Fehler",
  exchange_rate_error:
    "Wechselkurse konnten nicht abgerufen werden. Bitte manuell eingeben.",
  asset_ai_copy_link_pre: "Wenn Sie eine Antwort erhalten, gehen Sie zum",
  asset_ai_copy_link_post: "Tab, um automatisch anzuwenden.",
  asset_ai_import_btn_suffix: "und anwenden.",
  csv_preview_title: (n) => `CSV-Vorschau — ${n} Zeilen`,
  csv_preview_confirm: "Import bestätigen",
  csv_preview_more: (n) => `… und ${n} weitere Zeilen`,

  guru_title: "Investmentgurus",
  guru_empty_title: "Guru-Analyse",
  guru_empty_desc:
    "Registrieren Sie Ihre Vermögenswerte, um Ihr Portfolio mit einem Guru zu vergleichen.",
  guru_philosophy_label: "Investmentphilosophie",
  guru_status_active: "AKTIV",
  guru_status_retired: "Ruhestand",
  guru_status_historical: "Historisch",
  guru_spec_risk: "RISIKO",
  guru_spec_horizon: "HORIZONT",
  guru_risk_conservative: "Konservativ",
  guru_risk_balanced: "Ausgewogen",
  guru_risk_aggressive: "Aggressiv",
  guru_horizon_long_term: "Langfristig",
  guru_horizon_medium_term: "Mittelfristig",
  guru_horizon_tactical: "Taktisch",
  guru_sync_score_label: "PORTFOLIO-SYNC",
  guru_tool_buffett: "Buffett-Indikator",
  guru_tool_lynch: "Ten-Bagger PEG-Score",
  guru_tool_graham: "Defensiv-6-Punkte-Score",
  guru_tool_smith: "Qualitäts-ROCE-Score",
  guru_tool_greenblatt: "Zauberformel-Score",
  guru_tool_piotroski: "F-Score 9-Punkte",
  guru_tool_oneil: "CAN SLIM-Score",
  guru_filter_analyzer_only: "Mit Analyse",
  guru_tool_jump_hint: "Zum Analyse-Tool springen",
  guru_ideal_alloc: "Ideale Allokation",
  guru_radar_title: "Mein Portfolio vs. Guru",
  guru_my_portfolio: "Mein Portfolio",
  guru_rebalance_title: "Rebalancing-Vorschlag",
  guru_col_category: "Kategorie",
  guru_col_current: "Aktuell",
  guru_col_guru_target: "Guru-Ziel",
  guru_col_diff: "Differenz",
  guru_col_amount: "Betrag",
  guru_ai_banner_title: "Guru befragen",
  guru_ai_banner_desc:
    "Analysieren Sie Ihr Portfolio aus der Perspektive des gewählten Gurus.",
  guru_ai_btn: "Prompt erstellen",
  guru_ai_close: "Schließen",
  guru_ai_desc:
    "Kopieren Sie den Prompt unten und fügen Sie ihn in ChatGPT, Claude, Gemini oder Grok ein.",
  guru_ai_search_warn: "Die KI sucht nach den neuesten Nachrichten, was einige zusätzliche Sekunden dauern kann.",
  guru_ai_copy: "In die Zwischenablage kopieren",
  guru_ai_copied: "Kopiert!",
  guru_ai_followup_btn: "Vorheriges Gespräch fortsetzen",
  guru_ai_followup_desc:
    "Ein Prompt, der nur die Portfolio-Änderungen seit Ihrem letzten Gespräch enthält. Fügen Sie ihn in Ihren vorherigen Chat ein, um eine Bewertung der Änderungen zu erhalten.",
  guru_ai_followup_new_session: "Neues Gespräch starten",
  guru_ai_followup_new_session_confirm:
    "Dies löscht den gespeicherten früheren Portfolio-Status und startet neu mit dem aktuellen Status. Fortfahren?",
  guru_ai_session_saved: "Aktueller Portfolio-Status wurde gespeichert.",
  guru_ai_scope_title: "Beratungs-Assets auswählen",
  guru_ai_scope_desc: "Wählen Sie Positionen aus, die in die Guru-Analyse einbezogen oder ausgeschlossen werden sollen.",
  guru_ai_scope_count: (selected, total) => `${selected}/${total} ausgewählt`,
  guru_ai_scope_reset: "Auf Standard zurücksetzen",
  guru_ai_scope_select_all: "Alle auswählen",
  guru_ai_scope_deselect_all: "Auswahl aufheben",
  guru_ai_scope_empty_warning: "Bitte wählen Sie mindestens 1 Asset aus, um den Guru-Beratungsprompt zu generieren.",
  guru_ai_tab_full: "Vollständige Portfolio-Analyse",
  guru_ai_tab_followup: "Änderungen & Follow-up",
  guru_ai_baseline_reset: "Basislinie zurücksetzen",
  guru_ai_baseline_reset_desc: "Setzt das aktuelle Portfolio als neue Vergleichsbasis.",
  guru_ai_turn_badge: (turn) => `#${turn}`,
  guru_ai_auto_advanced: (nextTurn) =>
    `Kopiert · Basis für Check-in #${nextTurn} automatisch aktualisiert.`,
  guru_ai_baseline_undo: "Basis rückgängig",
  guru_ai_baseline_restored: "Vorherige Basis wiederhergestellt.",
  guru_ai_no_prev_session: "Noch kein bisheriger Analyseverlauf. Kopieren Sie zuerst die [Vollständige Portfolio-Analyse], um das Gespräch mit der KI zu beginnen. Die Basislinie wird automatisch gespeichert.",
  guru_all_scoped_out_notice: "Alle Vermögenswerte sind derzeit auf 'Nur Dashboard' oder 'Ausgeblendet' gesetzt. Wählen Sie einen Guru und passen Sie die Positionen im oberen Banner an.",

  // ─── Custom Guru ──────────────────────────────────────────────────────────
  custom_guru_dash_banner_title: "Mein individueller KI-Guru",
  custom_guru_dash_banner_desc: "1:1 detaillierte Portfolio-Beratung passend zu Ihren Zielen und Risikoprofil",
  custom_guru_dash_banner_action: "Beraten lassen",
  custom_guru_selector_badge: "Mein Guru",
  custom_guru_default_name: "Mein individueller Guru",
  custom_guru_unconfigured_desc: "Konfigurieren Sie Stil und Ziele für Ihren persönlichen KI-Berater",
  custom_guru_settings_btn: "Persona anpassen",
  custom_guru_modal_title: "Eigenen KI-Guru konfigurieren",
  custom_guru_modal_desc: "Kombinieren Sie Risikotoleranz, Strategie und Tonfall für Ihren persönlichen Berater.",
  custom_guru_name_label: "Name / Titel des Gurus",
  custom_guru_icon_label: "Avatar-Symbol",
  custom_guru_risk_label: "Risikotoleranz",
  custom_guru_risk_conservative: "Konservativ (Kapitalerhalt & Absicherung)",
  custom_guru_risk_balanced: "Ausgewogen (Marktrendite & stetes Wachstum)",
  custom_guru_risk_aggressive: "Offensiv (Hohes Wachstum & Alpha-Maximierung)",
  custom_guru_strategy_label: "Anlagestrategie",
  custom_guru_strat_all_weather: "Allwetter (Makro-Diversifikation)",
  custom_guru_strat_dividend: "Dividende & Cashflow (Einkommen & Zinseszins)",
  custom_guru_strat_tech: "Tech & Innovation (Wachstum & Zukunft)",
  custom_guru_strat_value: "Deep Value (Sicherheitsmarge & Bewertung)",
  custom_guru_strat_momentum: "Quant & Momentum (Systematische Faktoren)",
  custom_guru_tone_label: "Tonfall der Beratung",
  custom_guru_tone_direct: "Direkt & Schonungslos (Munger-Stil: ehrliche Fakten)",
  custom_guru_tone_mentor: "Unterstützender Mentor (Bogle/Lynch-Stil: geduldig & ermutigend)",
  custom_guru_tone_quant: "Objektiver Analyst (Dalio-Stil: datenbasiert & analytisch)",
  custom_guru_philosophy_label: "Persönliche Anlageprinzipien (Optional)",
  custom_guru_philosophy_placeholder: "z.B. Krypto nicht verkaufen, mindestens 15% Cash halten",
  custom_guru_target_preview_label: "Portfolio-Zielallokation",
  custom_guru_target_help: "Synchronisiert mit Dashboard 'Kategorie-Ziel vs. Ist' als Benchmark für den AI-Guru.",
  custom_guru_target_edit_btn: "Zielallokation bearbeiten",
  custom_guru_target_empty: "Keine Ziel-Allokation konfiguriert. Klicken Sie auf [Zielallokation bearbeiten].",
  custom_guru_save_btn: "Speichern & Anwenden",
  custom_guru_reset_btn: "Zurücksetzen",
  custom_guru_cancel_btn: "Abbrechen",

  // ─── Guru Guide & Strategy Tags ──────────────────────────────────────────
  guru_tag_value: "Value Investing",
  guru_tag_growth: "Wachstum & Momentum",
  guru_tag_passive: "Asset Allocation",
  guru_tag_quant: "Quant & Regeln",
  guru_tag_macro: "Global Macro",
  guru_tag_hedge: "Antizyklisch & Hedge",

  guru_filter_all: "Alle",
  guru_filter_group_label: "Gurus nach Strategie filtern",
  guru_scroll_left: "Nach links scrollen",
  guru_scroll_right: "Nach rechts scrollen",
  guru_search_placeholder: "Name oder Fonds suchen...",
  guru_search_clear: "Suche löschen",
  guru_search_empty: "Keine Gurus entsprechen Ihren Kriterien.",
  guru_count_badge: (count: number) => `${count} Gurus angezeigt`,
  guru_btn_all_grid: "Alle Gurus",

  guru_guide_btn: "Passenden Guru finden",
  guru_guide_modal_title: "Persönlicher Guru-Finder",
  guru_guide_modal_desc: "Beantworten Sie 3 kurze Fragen, um die Investoren-Legende zu finden, die am besten zu Ihrer Strategie passt.",
  guru_guide_step: (current: number, total: number) => `Schritt ${current} von ${total}`,
  guru_guide_q1_title: "Q1. Was ist Ihr primäres Anlageziel und Risikotoleranz?",
  guru_guide_q1_opt_conservative: "Kapitalerhalt & stetige Dividenden (Kapitalschutz zuerst)",
  guru_guide_q1_opt_balanced: "Ausgewogenes Wachstum über dem Marktdurchschnitt",
  guru_guide_q1_opt_aggressive: "Aggressive Überrendite mit hoher Dynamik (hohe Volatilität akzeptiert)",
  guru_guide_q2_title: "Q2. Welcher Portfolioansatz spricht Sie am meisten an?",
  guru_guide_q2_opt_value: "Innerer Wert, Burggräben & Sicherheitsmarge (Value Investing)",
  guru_guide_q2_opt_growth: "Disruptive Innovationen & Marktmomentum (Wachstum)",
  guru_guide_q2_opt_passive: "Allwetter-Multi-Asset-Allokation & Indexing (Passiv)",
  guru_guide_q2_opt_quant: "Systematische Finanzdaten & bewährte Formeln (Quant)",
  guru_guide_q2_opt_macro: "Globale Liquiditätszyklen & Makrotrends (Global Macro)",
  guru_guide_q2_opt_hedge: "Tail-Risk Absicherung & antizyklischer Schutz (Hedge)",
  guru_guide_q3_title: "Q3. Welchen Beratungston bevorzugen Sie?",
  guru_guide_q3_opt_mentor: "Warmherzig, ermutigend und unterstützend",
  guru_guide_q3_opt_blunt: "Direkt, schonungslos und ehrlich",
  guru_guide_q3_opt_academic: "Intellektuell fundiert, prinzipientreu und akademisch",
  guru_guide_q3_opt_trader: "Agil, scharfsinnig und markterfahren",
  guru_guide_q3_opt_trader_desc: "Fokus auf agile Dynamik und Markttrends",

  guru_guide_result_title: "Ihre empfohlenen Investmentgurus",
  guru_guide_result_desc: "Basierend auf Ihren Angaben passen diese Legenden am besten zu Ihrem Profil.",
  guru_guide_result_best_badge: "BESTER MATCH",
  guru_guide_result_score: "Übereinstimmung",
  guru_guide_result_select_btn: "Mit diesem Guru beraten",
  guru_guide_result_other_matches: "Weitere Empfehlungen",
  guru_guide_result_candidate_select: "Auswählen",
  guru_guide_result_custom_prompt: "Möchten Sie einen eigenen Mentor erstellen?",
  guru_guide_result_custom_link: "Eigenen Custom-Guru konfigurieren",
  guru_guide_btn_next: "Weiter",
  guru_guide_btn_prev: "Zurück",
  guru_guide_btn_restart: "Erneut testen",

  guru_match_reason_buffett: "Ideal für langfristige Anleger, die auf dauerhafte Burggräben, Cashflow und Werterhalt setzen.",
  guru_match_reason_munger: "Nutzen Sie Mungers Inversionsmodell und schonungslose Logik, um teure Fehler zu vermeiden.",
  guru_match_reason_lynch: "Entdecken Sie solide Wachstumsaktien aus dem Alltag mit pragmatischer PEG-Disziplin.",
  guru_match_reason_graham: "Perfekt für defensive Value-Investoren, die auf Substanzwerte und Sicherheitsmargen achten.",
  guru_match_reason_dalio: "Entwickelt für krisenfeste Allwetter-Diversifikation über alle Wirtschaftsphasen hinweg.",
  guru_match_reason_bogle: "Der Goldstandard für kostengünstiges, dauerhaftes Indexing ohne Markttiming.",
  guru_match_reason_swensen: "Pionier der institutionellen Stiftungs-Allokation mit diszipliniertem Rebalancing.",
  guru_match_reason_taleb: "Schützen Sie Ihr Vermögen vor Fat-Tail-Krisen durch konvexe Antifragilität.",
  guru_match_reason_wood: "Fokussiert auf exponentielle technologische Transformation und thematisches Wachstum.",
  guru_match_reason_soros: "Nutzt Marktreflexivität und makroökonomische Ungleichgewichte gezielt aus.",
  guru_match_reason_greenblatt: "Systematischer Quant-Ansatz basierend auf der magischen Formel aus ROC und Gewinnrendite.",
  guru_match_reason_marks: "Meistert Marktzyklen, Denken zweiter Ordnung und Risikokontrolle in unsicheren Zeiten.",
  guru_match_reason_griffin: "Strebt durch strikte Faktorneutralität und Center-Book-Risikodisziplin reines, unkorreliertes Alpha an.",
  guru_match_reason_category_value: "Fokussiert auf unterbewertete Qualitätsunternehmen für stetigen langfristigen Zinseszins.",
  guru_match_reason_category_growth: "Setzt auf wachstumsstarke Marktführer mit starker Dynamik und Skalierbarkeit.",
  guru_match_reason_category_passive: "Breite Diversifikation und regelbasiertes Rebalancing für stabile Zinseszinseffekte.",
  guru_match_reason_category_quant: "Rationelle Entscheidungen auf Basis geprüfter statistischer Kennzahlen ohne Emotionen.",
  guru_match_reason_category_macro: "Steuert Portfolios vorausschauend durch globale Zins- und Liquiditätszyklen.",
  guru_match_reason_category_hedge: "Asymmetrische Absicherung gegen Systemkrisen und Markteinbrüche.",

  guru_name_buffett: "Warren Buffett",
  guru_name_munger: "Charlie Munger",
  guru_name_lynch: "Peter Lynch",
  guru_name_graham: "Benjamin Graham",
  guru_name_dalio: "Ray Dalio",
  guru_name_lilu: "Li Lu",
  guru_name_ackman: "Bill Ackman",
  guru_name_burry: "Michael Burry",
  guru_name_fisher: "Ken Fisher",
  guru_name_cohen: "Steven Cohen",
  guru_name_marks: "Howard Marks",
  guru_name_klarman: "Seth Klarman",
  guru_name_templeton: "John Templeton",
  guru_name_soros: "George Soros",
  guru_name_wood: "Cathie Wood",
  guru_name_druckenmiller: "Stanley Druckenmiller",
  guru_name_smith: "Terry Smith",
  guru_name_greenblatt: "Joel Greenblatt",
  guru_name_piotroski: "Joseph Piotroski",
  guru_name_oneil: "William O'Neil",
  guru_name_bogle: "John Bogle",
  guru_name_swensen: "David Swensen",
  guru_name_taleb: "Nassim Taleb",
  guru_name_griffin: "Ken Griffin",
  guru_philosophy_buffett:
    "• Wirtschaftlicher Burggraben: Konzentration auf Unternehmen mit dauerhaften Wettbewerbsvorteilen und hohen Markteintrittsbarrieren\n" +
    "• Langfristiges Halten: Verständliche Unternehmen zu fairen Preisen kaufen und bevorzugt für immer halten\n" +
    "• Dividendenwachstum & Aktienrückkäufe: Bevorzugung von Unternehmen mit konsistenter Aktionärsvergütungspolitik und exzellenter Kapitalallokation\n" +
    "• Kompetenzkreis: Nur in Branchen und Geschäftsmodelle investieren, die man wirklich versteht\n" +
    "• Wunderbares Geschäft: Es ist weitaus besser, ein wunderbares Unternehmen zu einem fairen Preis zu kaufen als ein faires Unternehmen zu einem wunderbaren Preis\n" +
    "• Dummheit meiden: Komplexe Derivate und schwer verständliche Geschäftsmodelle strikt ablehnen\n" +
    "• Barreserven: Stets erhebliche Barmittel halten, um in Krisen Liquidität zu sichern und großartige Gelegenheiten zu ergreifen\n",
  guru_quotes_buffett:
    "Regel Nr. 1: Verliere niemals Geld. Regel Nr. 2: Vergiss niemals Regel Nr. 1.\n" +
    "Sei ängstlich, wenn andere gierig sind, und gierig, wenn andere ängstlich sind.\n" +
    "Preis ist das, was man bezahlt. Wert ist das, was man bekommt.",
  guru_philosophy_munger:
    "• Konzentriertes Investieren: Massive Wetten nur bei hoher Überzeugung in wenige herausragende Unternehmen abschließen\n" +
    "• Mentale Modelle (multidisziplinäres Denken): Kernkonzepte aus Psychologie, Physik, Biologie, Mathematik und Geschichte zusammenführen\n" +
    "• Geduld: Häufiges Handeln vermeiden; oft ist es am besten, nichts zu tun und den Zinseszins eines großartigen Geschäfts wirken zu lassen\n" +
    "• Konträres Denken: Populären Narrativen und Herdendenken widerstehen; ein wirklich unabhängiges Urteil ist unerlässlich\n" +
    "• Die Kunst der Vermeidung (Inversion): Zuerst fragen, wie man scheitern könnte, und Dummheit systematisch meiden, um Erfolg zu haben\n" +
    "• Kontinuierliches Lernen: Jeden Tag ein wenig klüger ins Bett gehen als man aufgewacht ist, durch unermüdliches Lesen und Nachdenken\n" +
    "• Macht der Anreize: Die enorme Bedeutung von Anreizstrukturen auf menschliches Verhalten und Unternehmensergebnisse absolut betonen\n",
  guru_quotes_munger:
    "Invertieren, immer invertieren.\n" +
    "Zeig mir den Anreiz, und ich zeige dir das Ergebnis.\n" +
    "Es ist bemerkenswert, wie viel langfristigen Vorteil wir erzielt haben, indem wir beständig versuchten, nicht dumm zu sein, anstatt zu versuchen, sehr intelligent zu sein.",
  guru_philosophy_lynch:
    "• Alltägliche Investmentideen: Entdecken Sie schnell wachsende Produkte und Dienstleistungen im täglichen Leben vor der Wall Street und überprüfen Sie diese fundamental\n" +
    "• PEG-Ratio: Teilen Sie das KGV durch die Gewinnwachstumsrate, um das Wachstum objektiv und präzise zu bewerten\n" +
    "• Tenbagger-Suche: Zielen Sie auf vielversprechende Small- und Mid-Cap-Unternehmen ab, die das Potenzial haben, Ihren Einsatz zu verzehnfachen\n" +
    "• Breite Diversifikation: Streuen Sie das Risiko über Hunderte von Aktien, aber verfolgen Sie für jede einzelne einen klaren, individuellen Investment-Case\n" +
    "• Gründliche Recherche: Betonen Sie beharrliche Unternehmensbesuche und direkte Interviews mit dem Management anstelle von reinen Zahlen\n" +
    "• Cocktailparty-Theorie: Ein Kontraindikator – wenn jeder auf einer Party mit Aktien prahlt, ist der Markt am Höhepunkt; wenn sie Aktien ignorieren, am Tiefpunkt\n",
  guru_quotes_lynch:
    "Wisse, was du besitzt – und warum du es besitzt.\n" +
    "Das wichtigste Organ an der Börse ist der Magen, nicht das Gehirn.\n" +
    "Die Zeit ist auf Ihrer Seite, wenn Sie Aktien von überlegenen Unternehmen besitzen.",
  guru_philosophy_graham:
    "• Sicherheitsmarge: Kaufen Sie ausschließlich mit einem massiven Abschlag zum inneren Wert, um einen Puffer gegen Fehler und Pech zu schaffen\n" +
    "• Mr. Market: Betrachten Sie den Markt als einen manisch-depressiven Geschäftspartner; lassen Sie sich niemals von seinen Emotionen leiten, sondern profitieren Sie davon\n" +
    "• Defensives Investieren: Priorisieren Sie den absoluten Kapitalerhalt und die Absicherung nach unten über die Maximierung der Rendite\n" +
    "• Aktien-Anleihen-Balance: Allokieren Sie mechanisch 25–75% in Aktien und den Rest in Anleihen, angepasst rein an die aktuelle Marktlage\n" +
    "• Quantitative Analyse: Schalten Sie Emotionen völlig aus; bewerten Sie Unternehmen ausschließlich anhand kalter Finanzdaten wie dem Netto-Umlaufvermögen (NCAV)\n",
  guru_quotes_graham:
    "Eine Investitionsoperation ist eine, die nach gründlicher Analyse die Sicherheit des Kapitals und eine angemessene Rendite verspricht.\n" +
    "Das größte Problem des Investors – und oft sein schlimmster Feind – ist er selbst.\n" +
    "Kurzfristig ist der Markt eine Wahlmaschine, aber langfristig ist er eine Wiegemaschine.",
  guru_philosophy_dalio:
    "• Allwetter-Strategie: Sich perfekt auf alle Wirtschaftsregimes in vier Quadranten vorbereiten (Wachstum/Abschwung × Inflation/Deflation)\n" +
    "• Risikoparität: Risikobeiträge statt Kapitalmengen angleichen, um die Dominanz einzelner Anlageklassen zu vermeiden\n" +
    "• Absicherung durch Sachwerte: Anleihen reduzieren und in Sachwerte wie Gold (10–15 %) und Bitcoin diversifizieren, um späte Schuldenzyklen abzufedern\n" +
    "• Radikale Transparenz: Unabhängig von der Hierarchie nach Wahrheit streben und eine Ideen-Meritokratie (Idea Meritocracy) im Unternehmen durchsetzen\n" +
    "• Prinzipien: Märkte und das Leben als Maschine von Ursache und Wirkung verstehen; Lehren aus Fehlern in Algorithmen systematisieren\n" +
    "• Zyklen verstehen: Kurzfristige Geschäftszyklen und langfristige Schuldenzyklen analysieren, um makroökonomische Wendepunkte zu navigieren\n",
  guru_quotes_dalio:
    "Wer von der Kristallkugel lebt, wird zersplittertes Glas essen.\n" +
    "Schmerz + Reflexion = Fortschritt.\n" +
    "Zu wissen, was man nicht weiß, ist viel wichtiger als alles, was man weiß.",
  guru_philosophy_lilu:
    "• Buffett-Munger-Ansatz in Asien: Wenden Sie die reinsten Prinzipien des Value-Investings systematisch auf die schnell wachsenden asiatischen Märkte an\n" +
    "• Tiefgehende Unternehmensanalyse: Verstehen Sie das absolute Wesen von Geschäftsmodellen, die Integrität des Managements und unüberwindbare Burggräben\n" +
    "• Ultra-konzentriertes Portfolio: Investieren Sie massives Kapital in nur eine Handvoll lebensverändernder, extrem überzeugender Ideen\n" +
    "• Langfristiges Halten: Ignorieren Sie kurzfristige Volatilität komplett und halten Sie Positionen 5–10+ Jahre, bis der innere Wert voll erkannt wird\n" +
    "• Intellektuelle Ehrlichkeit: Erkennen Sie die Grenzen Ihres eigenen Wissens präzise an und agieren Sie streng innerhalb Ihres Kompetenzkreises\n",
  guru_quotes_lilu:
    "Das größte Risiko beim Investieren ist nicht Volatilität, sondern permanenter Kapitalverlust.\n" +
    "Ein wahrer Value-Investor versucht niemals, den Markt zu schlagen. Er kontrolliert nur seine eigene Unwissenheit.\n" +
    "Man braucht im Leben nur ein paar wirklich großartige Investmentideen.",
  guru_philosophy_ackman:
    "• Aktivistisches Investieren: Erwerben Sie massive Beteiligungen, um aktiv mit dem Management zu streiten und verborgenen Aktionärswert freizusetzen\n" +
    "• Konzentriertes Portfolio: Tätigen Sie riesige Investitionen mit höchster Überzeugung in ein konzentriertes Portfolio von 5–10 Weltklasse-Unternehmen\n" +
    "• Geschäftsmodellanalyse: Fordern Sie einfache, hochgradig vorhersehbare Geschäftsmodelle mit starkem freien Cashflow und dominanten Marken-Burggräben\n" +
    "• Asymmetrisches Chance-Risiko-Verhältnis: Suchen Sie unerbittlich nach Chancen, bei denen das Abwärtsrisiko strikt begrenzt, das Aufwärtspotenzial jedoch grenzenlos ist\n" +
    "• Makro-Absicherung: Nutzen Sie massive Derivatpositionen (wie CDS) als ultimative defensive Absicherung gegen extreme makroökonomische Schocks\n",
  guru_quotes_ackman:
    "Konzentration baut Vermögen auf; Diversifikation bewahrt es.\n" +
    "Die besten Investitionen sind oft diejenigen, über die die Leute damals als furchtbare Ideen gelacht haben.\n" +
    "Investieren Sie in einfache, vorhersehbare, bargeldgenerierende Unternehmen mit dominanter Marktposition.",
  guru_philosophy_burry:
    "• Konträres Investieren: Bereitwillig und entschlossen Positionen einnehmen, die dem Konsens oder dem Wahn des Marktes diametral entgegenstehen\n" +
    "• Wertbasierte Analyse: Innere und Vermögenswerte akribisch berechnen, wobei das Herdenverhalten vollständig ignoriert wird\n" +
    "• Makro-Wetten: Tiefe makroökonomische Trends, systemische Risiken und Vermögensblasen analysieren, um massive direktionale Wetten bei absoluter Überzeugung zu platzieren\n" +
    "• Unabhängiges Denken: Sich von den Narrativen der Wall Street isolieren und sich ausschließlich auf eigene, erschöpfende und einsame Recherchen verlassen\n" +
    "• Hohe Bargeldreserven: Unendliche Geduld zeigen und Bargeld halten, bis sich eine wild asymmetrische, unbestreitbare Gelegenheit bietet\n",
  guru_quotes_burry:
    "Ich bin vielleicht früh dran, aber ich liege nicht falsch.\n" +
    "Wenn jeder etwas glaubt, ist es eine gute Wette, dass es niemand wirklich überprüft hat.\n" +
    "Berechnen Sie inmitten des Marktwahns ruhig den inneren Wert und versteckte Tail-Risiken.",
  guru_philosophy_fisher:
    "• Globales Makro: Massive Verschiebungen in der Weltwirtschaft und historische Marktzyklen analysieren, um die Top-Down-Vermögensallokation zu diktieren\n" +
    "• Stimmung ausnutzen: Aus den irrationalen Extremen der Marktmassen Kapital schlagen – maximalen Pessimismus kaufen und maximalen Optimismus verkaufen\n" +
    "• Langfristige Aktienpräferenz: Die feste Überzeugung vertreten, dass Aktien alle anderen Anlageklassen in einem kapitalistischen System langfristig weit übertreffen werden\n" +
    "• Breite globale Diversifikation: Den Home-Country-Bias durch weitreichende weltweite Streuung von Investitionen vollständig eliminieren\n" +
    "• Die drei Fragen: Immer fragen, was der Markt weiß, was er nicht weiß und was er glaubt, das in Wirklichkeit völlig falsch ist\n",
  guru_quotes_fisher:
    "Märkte klettern an einer Mauer der Sorge hinauf.\n" +
    "Was jeder weiß, ist meistens falsch, und genau darin liegt die größte Chance.\n" +
    "Kurzfristige Schlagzeilen sind meist nur Rauschen; der wahre Treiber langfristigen Wohlstands ist kapitalistische Innovation.",
  guru_philosophy_cohen:
    "• Multi-Manager-Modell: Eine massive Plattform betreiben, die zahlreiche unabhängige Handelsstrategien kombiniert, die von brillanten, spezialisierten Portfoliomanagern ausgeführt werden\n" +
    "• Höchstes Risikomanagement: Gnadenlose Stop-Loss-Limits für jede Position durchsetzen und die Gesamtrisikolimits des Portfolios ausnahmslos streng verwalten\n" +
    "• Kurz- bis mittelfristiger Handel: Kurzfristige Marktineffizienzen durch schnelle Entscheidungsfindung und außerordentlich hohen Portfolioumschlag ausnutzen\n" +
    "• Informationsvorsprung: Jede Entscheidung auf der unerbittlichsten, rechtlich zulässigen Recherche und alternativen Datenanalyse der Wall Street basieren\n" +
    "• Flexible Strategie: Alles einsetzen, was im aktuellen Umfeld am besten funktioniert – Long/Short-Equity, Event-Driven oder rein quantitative Strategien\n",
  guru_quotes_cohen:
    "Entscheidend ist nicht, wie genau man die Zukunft vorhersagt, sondern wie gnadenlos man Risiken managt und Verluste begrenzt.\n" +
    "Der Markt ist nicht perfekt effizient. Geld wird da verdient, wo Informationen asymmetrisch sind.\n" +
    "Wenn die Trade-These bricht, schneiden Sie den Verlust sofort und emotionslos ab.",
  guru_philosophy_marks:
    "• Marktzyklus-Theorie: Verstehen, dass Märkte wie ein Pendel schwingen, und herauszufinden, wo wir uns im Zyklus befinden, ist von größter Bedeutung\n" +
    "• Denken auf zweiter Ebene (Second-Level Thinking): Man kann nicht das Gleiche tun wie andere und Überrenditen erwarten; man muss tiefer und anders denken als der Konsens\n" +
    "• Grundlegender Wandel (Sea Change): Das Zeitalter der extremen Niedrigzinsen ist vorbei; Hochzinsanleihen und Kreditinstrumente bieten nun aktienähnliche Renditen bei geringerem Risiko\n" +
    "• Risiko = Permanenter Verlust: Wahres Risiko ausschließlich als Wahrscheinlichkeit eines dauerhaften Kapitalverlusts definieren, nicht als kurzfristige Volatilität\n" +
    "• Defensives Investieren: Sich viel stärker darauf konzentrieren, Verluste in schlechten Zeiten zu begrenzen, als Gewinne in guten Zeiten zu maximieren\n" +
    "• Preis vs. Wert: Ein großartiges Asset, das zu teuer gekauft wird, ist ein schlechtes Investment; ein schlechtes Asset, das billig genug gekauft wird, ist ein großartiges Investment\n",
  guru_quotes_marks:
    "Man kann nicht vorhersagen, aber man kann sich vorbereiten.\n" +
    "Erfahrung ist das, was man bekommt, wenn man nicht das bekommt, was man wollte.\n" +
    "Wenn sich das Marktumfeld ändert, muss sich die Strategie anpassen. Wir leben in einer Ära des grundlegenden Wandels (Sea Change).",
  guru_philosophy_klarman:
    "• Vermächtnis der Sicherheitsmarge: Benjamin Grahams konservatives Prinzip der Sicherheitsmarge brillant an komplexe, moderne Finanzmärkte anpassen\n" +
    "• Absolute Renditen: Die Falle der relativen Benchmark-Jagd vollständig ablehnen und sich ausschließlich darauf konzentrieren, positive absolute Renditen zu erzielen, ohne Geld zu verlieren\n" +
    "• Hohe Bargeldreserven: Extreme Geduld beweisen, indem man 50 % oder mehr in bar hält, wenn keine Investitionen die strengen Kriterien erfüllen\n" +
    "• Marktängste nutzen: Als ultimativer Käufer der letzten Instanz agieren, wenn andere in Panik verkaufen, und Vermögenswerte weit unter ihrem inneren Wert aufsammeln\n" +
    "• Abwärtsschutz zuerst: Kapitalerhalt und Schutz vor Verlusten haben stets Vorrang vor der Versuchung, die Gewinne in einem wütenden Bullenmarkt zu maximieren\n",
  guru_quotes_klarman:
    "Value Investing ist im Kern die Verbindung einer konträren Ader mit einem Taschenrechner.\n" +
    "Unser Ziel ist es nicht, Geld zu verdienen; unser Ziel ist es, kein Geld zu verlieren. Wenn wir das tun, kümmern sich die Renditen um sich selbst.\n" +
    "Der Markt kann immer falsch liegen, und Preisvolatilität ist nicht gleich Risiko.",
  guru_philosophy_templeton:
    "• Globaler Konträrer: Aggressiv am 'Punkt des maximalen Pessimismus' kaufen, wenn die Masse in Panik gerät und Vermögenswerte abstößt\n" +
    "• Grenzenloses Investieren: Unerbittlich nach tief unterbewerteten Gelegenheiten in allen Nationen und Anlageklassen suchen und den Home-Bias ignorieren\n" +
    "• Langfristiger Wert: Sich vollständig auf die Realisierung des inneren Wertes über eine Haltedauer von 5–10+ Jahren konzentrieren und kurzfristiges Rauschen ausblenden\n" +
    "• Quantitatives Screening: Rauschen durch strenge fundamentale Kennzahlen wie niedriges KGV, niedriges KBV und hohe Gewinnmargen herausfiltern\n" +
    "• Flexibilität und Offenheit: Den eigenen Anlagestil dynamisch an den Markt oder die Anlageklasse anpassen, die den aktuell besten Wert bietet\n",
  guru_quotes_templeton:
    "Die Zeit des maximalen Pessimismus ist die beste Zeit zum Kaufen, und die Zeit des maximalen Optimismus ist die beste Zeit zum Verkaufen.\n" +
    "Wenn man eine bessere Performance als die Masse erzielen will, muss man Dinge anders machen als die Masse.\n" +
    "Die vier gefährlichsten Worte beim Investieren sind: 'Dieses Mal ist alles anders.'",
  guru_philosophy_soros:
    "• Reflexivitätstheorie: Märkte sind nicht effizient; voreingenommene Wahrnehmungen der Teilnehmer beeinflussen die Preise, was wiederum die Fundamentaldaten in einer Rückkopplungsschleife verändert\n" +
    "• Massive direktionale Wetten: Bei starker Überzeugung von makroökonomischen Ungleichgewichten massiv und mit Hebel über Währungen, Anleihen und Aktien hinweg wetten\n" +
    "• Global Macro: Politische, wirtschaftliche und soziale Veränderungen sowie Zentralbankpolitik analysieren, um massive Makro-Chancen aufzudecken\n" +
    "• Schneller Stop-Loss & Überleben: Überleben hat absolute Priorität; wenn sich die eigene Hypothese als falsch erweist, die Position sofort liquidieren und fliehen\n" +
    "• Chaos ausnutzen: Die Frühphasen von Marktinstabilitäten und Blasenbildungen aktiv als hochprofitable Chancen nutzen\n" +
    "• Fehlbarkeit (Fallibility): Menschen sind von Natur aus fehlbar; stets skeptisch bleiben und offen für die Möglichkeit sein, dass die eigene These grundlegend falsch ist\n",
  guru_quotes_soros:
    "Es ist nicht wichtig, ob du recht oder unrecht hast, sondern wie viel Geld du verdienst, wenn du recht hast, und wie viel du verlierst, wenn du unrecht hast.\n" +
    "Märkte irren sich immer.\n" +
    "Ich bin nur reich, weil ich weiß, wann ich falsch liege.",
  guru_philosophy_wood:
    "• Disruptive Innovation: Ausschließlich in transformative Technologien investieren, die die alte Weltordnung in den nächsten 5–10 Jahren vollständig zerstören werden\n" +
    "• Kernthemen: Aggressiv auf die exponentiellen Wachstumskurven von KI, Robotik, Energiespeicherung, DNA-Sequenzierung und Blockchain-Technologie setzen\n" +
    "• Langfristiger Wachstumsfokus: Schwere, qualvolle kurzfristige Volatilität bereitwillig ertragen, um massive langfristige exponentielle Gewinne zu erzielen\n" +
    "• Anwendung des Wrightschen Gesetzes: Futuristische Unternehmen wie Tesla nach dem Wrightschen Gesetz bewerten, wonach die Kosten mit zunehmender kumulativer Produktion stetig sinken\n" +
    "• Radikale Transparenz: Alle proprietären Forschungsmodelle als Open-Source zur Verfügung stellen und tägliche Handelsaktivitäten für die gesamte Öffentlichkeit zur Prüfung veröffentlichen\n",
  guru_quotes_wood:
    "Innovation löst Probleme und schafft völlig neue Marktchancen.\n" +
    "Wir stehen auf der richtigen Seite des Wandels, der richtigen Seite der Geschichte.\n" +
    "Blicken Sie bei disruptiven Innovationen über kurzfristige Volatilität hinweg und fokussieren Sie sich auf die 5-Jahres-S-Kurve.",

  guru_philosophy_druckenmiller:
    "• Makro-Mastermind: Das komplexe Netz aus Makroökonomie, Zentralbankpolitik und Aktienmärkten entschlüsseln, um massive direktionale Positionen aufzubauen\n" +
    "• Bitcoin & Infrastruktur: Bitcoin als Wertaufbewahrungs-Marke schätzen und auf KI-Rechenzentren sowie Mining-Energieinfrastruktur setzen\n" +
    "• Wetten mit hoher Überzeugung: Bei durchschnittlichen Ideen mit Diversifikation verteidigen, aber bei absoluter Überzeugung massiven Hebel einsetzen, um Home Runs zu erzielen\n" +
    "• Gnadenlose Flexibilität: Sofort umschwenken; eine massive Position augenblicklich auflösen, wenn die These bricht oder der Haupttrend des Marktes dreht\n" +
    "• Asymmetrisches Risikomanagement: Verluste mit erschreckender Geschwindigkeit begrenzen, Gewinner aber so lange laufen lassen, wie der makroökonomische Rückenwind anhält\n",
  guru_quotes_druckenmiller:
    "Der Weg zum Aufbau langfristiger Renditen führt über den Erhalt des Kapitals und das Schlagen von Home Runs.\n" +
    "Lege alle deine Eier in einen Korb und behalte diesen Korb dann sehr genau im Auge.\n" +
    "Es geht nicht darum, immer recht zu haben, sondern den Mut zu besitzen, groß zu wetten, wenn die Überzeugung absolut ist.",
  guru_philosophy_smith:
    "• Qualitäts-Compounder: Das einfache Kernprinzip ausführen: 'Kaufe gute Unternehmen, überbezahle nicht, tu dann gar nichts'\n" +
    "• Hoher ROCE-Fokus: In kapitalarme Unternehmen mit dauerhaften Wettbewerbsvorteilen investieren, die Kapital mit 20 %+ verzinsen\n" +
    "• Disziplin bei KI-Investitionen (CapEx): Gewaltige KI-Infrastrukturausgaben von Tech-Konzernen kritisch prüfen, um Kapitalvernichtung zu vermeiden\n" +
    "• Konzentriertes Portfolio: Verwässerung ablehnen; auf 20–30 Eliteunternehmen konzentrieren und auf die Qualität der Ideen setzen\n" +
    "• Pragmatische Aktivität: Langfristig halten, aber gebrochene Geschäftsmodelle rücksichtslos veräußern, statt an Dogmen festzuhalten\n" +
    "• Zinseszins-Effekt: Großartige Unternehmen über lange Zeiträume halten, um das exponentielle Aufzinsen zu maximieren\n",
  guru_quotes_smith:
    "Kaufe gute Unternehmen, überbezahle nicht, tu dann absolut gar nichts (Buy good companies, don't overpay, do nothing).\n" +
    "Zur Risikoreduktion blind zu diversifizieren, überzeugt mich nicht. Wenn man investiert, dann in die allerbesten Unternehmen.\n" +
    "Der größte Fehler, den Investoren machen, ist das ständige Bedürfnis, an ihrem Portfolio herumzupfuschen.",
  guru_philosophy_greenblatt:
    "• Magische Formel: Aktien systematisch ordnen und auswählen, die gleichzeitig hohe Gewinnrenditen (Günstigkeit) und eine hohe Kapitalrendite (Qualität) aufweisen\n" +
    "• Systematisches Value Investing: Menschliche Emotionen, Gier und Angst vollständig durch einen mechanischen, auf strengen Regeln basierenden Quant-Ansatz ersetzen\n" +
    "• Übersehene Qualitätswerte: Methodisch Weltklasse-Unternehmen aufspüren, die vom breiteren Markt aufgrund vorübergehender, kurzfristiger Probleme vorübergehend weggeworfen wurden\n" +
    "• Diversifizierte Umsetzung: 20–30 magische Formel-Aktien halten und diese religiös einmal im Jahr umschichten, um idiosynkratische Risiken zu mindern\n" +
    "• Geduld als Voraussetzung: Die psychologische Pein akzeptieren, dass die Formel in regelmäßigen Abständen für 3–4 Jahre eine Underperformance aufweisen kann, was notwendig ist, damit sie langfristig funktioniert\n",
  guru_quotes_greenblatt:
    "Ermitteln Sie den wahren Wert eines Unternehmens und zahlen Sie deutlich weniger. Der kurzfristige Aktienmarkt verhält sich genau wie ein sehr emotionaler Mr. Market.\n" +
    "Die Tatsache, dass die Magische Formel nicht die ganze Zeit funktioniert, ist genau der Grund, warum sie auf lange Sicht weiterhin funktioniert.",
  guru_philosophy_piotroski:
    "• F-Score: Ein rigoroses, binäres 9-Punkte-Bilanzierungssystem verwenden, um die finanzielle Stärke und fundamentale Verbesserung von Unternehmen eiskalt zu bewerten\n" +
    "• Value-Aktien-Filter: Value-Fallen gezielt eliminieren, indem man unter Aktien mit niedrigem Kurs-Buchwert-Verhältnis strikt nur in jene mit einer unbestreitbar starken, nachgewiesenen finanziellen Basis investiert\n" +
    "• Rentabilitätssignale: Die tatsächliche Qualität der Gewinne priorisieren, wobei darauf geachtet wird, dass der operative Cashflow den ausgewiesenen Nettogewinn bei weitem übersteigt\n" +
    "• Finanzielle Stabilität: Unverhandelbare Nachweise fordern: sinkende langfristige Verschuldung, sich verbessernde Liquiditätskennzahlen und absolut keine Verwässerung durch Aktienemissionen\n" +
    "• Betriebseffizienz: Eine reale Steigerung der betrieblichen Effizienz durch explizit steigende Bruttomargen und einen beschleunigten Anlageumschlag belegen\n",
  guru_quotes_piotroski:
    "Kaufen Sie nicht einfach nur eine billige Aktie. Fordern Sie den mathematischen Beweis in den Finanzdaten, dass sich die fundamentalen Aussichten des Unternehmens dramatisch verbessern.\n" +
    "Innerhalb des Value-Universums mit hohem Buch-Marktwert-Verhältnis erzielen finanziell makellose Unternehmen eine konstante, massive Überrendite gegenüber jenen mit schwachen Bilanzen.",
  guru_philosophy_oneil:
    "• CAN-SLIM-System: Intensive fundamentale Datenanalyse perfekt mit dem unbestreitbaren technischen Preis-Momentum verschmelzen, um die größten Marktsieger zu identifizieren\n" +
    "• C & A (Gewinnwachstum): Gnadenlos Unternehmen fordern, die sowohl kurzfristig als auch über einen mehrjährigen Zeitraum hinweg ein geradezu explosives EPS-Wachstum von 25 %+ aufweisen\n" +
    "• N (Neues Produkt/Neues Hoch): Auf Unternehmen abzielen, die die Welt mit bahnbrechenden Produkten revolutionieren und während sie das tun, direkt auf 52-Wochen-Höchstständen ausbrechen\n" +
    "• S·L·I·M: Sich mit dem großen Geld verbünden: institutionelles Sponsoring, wahre Branchenführerschaft und eindeutige Markttrends nach oben sicherstellen\n" +
    "• Unnachgiebige Stop-Losses: Jeden einzelnen potenziell verheerenden Verlust automatisch kappen, indem man ausnahmslos 7–8 % unter dem Kaufpreis ohne zu zögern verkauft\n",
  guru_quotes_oneil:
    "Das ganze Geheimnis des Erfolgs an der Börse besteht darin, so wenig wie möglich zu verlieren, wenn man unrecht hat.\n" +
    "Kaufen Sie niemals billige Aktien. Kaufen Sie teure Aktien und verkaufen Sie sie noch teurer.\n" +
    "Die besten Aktien der Welt scheinen für die Masse oft zu teuer, während die schlechtesten wie Schnäppchen wirken.",
  guru_philosophy_bogle:
    "• Index-Revolution: Besitzen Sie den gesamten Aktienmarkt. Der Versuch, den Durchschnitt zu schlagen, scheitert letztlich an den Gebühren.\n" +
    "• Kosten minimieren: Kontrollieren Sie gnadenlos Verwaltungsgebühren, Umschlagskosten und Steuern, die die Anlagerenditen auffressen.\n" +
    "• Auf Kurs bleiben: Lassen Sie sich nicht von kurzfristigem Marktlern oder Abstürzen erschüttern; halten Sie an Ihrer Vermögensallokation fest.\n" +
    "• Magie des Zinseszinses: Der Zinseszins ist ein Wunder beim Investieren, aber Zinseszinskosten sind eine schreckliche Katastrophe.\n" +
    "• Ästhetik der Einfachheit: Anstelle von komplexen Fonds oder Derivaten reicht ein einziger kostengünstiger, breit angelegter Indexfonds völlig aus.\n",
  guru_quotes_bogle:
    "Suchen Sie nicht nach der Nadel im Heuhaufen. Kaufen Sie einfach den Heuhaufen!\n" +
    "Die Zeit ist Ihr Freund, der Impuls ist Ihr Feind.\n" +
    "Die größten Feinde des Anlegers sind Kosten und Emotionen. Kaufen Sie den Markt und bleiben Sie auf Kurs.",
  guru_philosophy_swensen:
    "• Stiftungsmodell: Gehen Sie über die traditionelle 60/40-Aufteilung hinaus und diversifizieren Sie stark in alternative Anlagen (Private Equity, Immobilien, Rohstoffe).\n" +
    "• Aktienorientiertes Portfolio: Erhöhen Sie den Anteil aktienähnlicher Anlagen mit hohen erwarteten Renditen, um die langfristige Kaufkraft zu erhalten.\n" +
    "• Wahre Diversifikation: Kombinieren Sie Anlageklassen mit geringer Korrelation, um das Portfoliorisiko grundlegend zu senken, ohne auf Renditen zu verzichten.\n" +
    "• Illiquiditätsprämie: Bei langfristigem Kapital, das nicht sofort benötigt wird, verzichten Sie auf Liquidität, um höhere Renditen zu erzielen.\n" +
    "• Mechanisches Rebalancing: Lassen Sie sich bei Marktschwankungen nicht von Emotionen leiten; führen Sie striktes Rebalancing durch den Verkauf von Gewinnern und Kauf von Verlierern durch.\n",
  guru_quotes_swensen:
    "Diversifikation ist das einzige kostenlose Mittagessen beim Investieren.\n" +
    "Der schlimmste Feind des Investors ist in der Regel er selbst.\n" +
    "Die Asset Allocation bestimmt mehr als 90 % des langfristigen Portfolioerfolgs.",
  guru_philosophy_taleb:
    "• Hantelstrategie: Vermeiden Sie Investitionen mit mittlerem Risiko. Allokieren Sie 90 % in extrem sichere Anlagen und 10 % in hochgradig konvexe Tail-Hedges.\n" +
    "• Antifragilität: Überleben Sie Schocks und Unordnung nicht nur, sondern bauen Sie eine Position auf, die aus dem Chaos stärker wird und profitiert.\n" +
    "• Vorbereitung auf Schwarze Schwäne: Das Wichtigste ist, nicht bankrottzugehen, wenn ein extremes Ereignis eintritt, das Finanzmodelle nicht vorhersagen können.\n" +
    "• Fragilität ausfiltern: Spekulative Nullsummen-Trends ohne inneren Wert (wie im Bitcoin Black Paper dargelegt) konsequent ablehnen.\n" +
    "• Asymmetrische Auszahlungen: Wetten Sie mit Put-Optionen und physischen Rohstoffen dort, wo das Abwärtsrisiko streng begrenzt, das Aufwärtspotenzial jedoch explosiv ist.\n",
  guru_quotes_taleb:
    "Überleben steht an erster Stelle. Sie dürfen nicht bankrottgehen, um langfristige Renditen zu erzielen.\n" +
    "Der Wind löscht eine Kerze, aber entfacht ein Feuer. Seien Sie das Feuer.\n" +
    "Ein Risiko einzugehen, dessen Scheitern man nicht überleben kann, ist keine Investition, sondern Selbstmord.",
  guru_philosophy_griffin:
    "• Multistrategie-Faktorneutralität: Isolieren Sie echtes Alpha durch Relative-Value-Long/Short-Strategien, statt ungesicherte Richtungsrisiken einzugehen.\n" +
    "• Center-Book-Risikodisziplin: Liquidieren Sie Positionen, die Drawdown-Grenzen verletzen oder deren These hinfällig ist, konsequent und emotionslos.\n" +
    "• Quantitativer Vorsprung & Informationseffizienz: Nutzen Sie Fehlbewertungen anhand empirischer Daten und statistischer Wahrscheinlichkeiten statt Marktnarrativen.\n" +
    "• Kapitalumschlagsrate & Opportunitätskosten: Minimieren Sie brachliegendes Kapital und allozieren Sie Ressourcen kontinuierlich in die chancenreichsten Positionen.\n" +
    "• Makroökonomischer & Politischer Realismus: Berücksichtigen Sie Zinspfade der Notenbanken, fiskalische Liquidität und politische Rahmenbedingungen präzise.\n" +
    "• „Wir versuchen nicht, die Launen des Marktes vorherzusagen; wir messen Ineffizienzen und schöpfen Vorteile durch unnachgiebige Disziplin ab.“",
  guru_quotes_griffin:
    "Der Markt schert sich nicht um Ihre Emotionen oder Hoffnungen. Nur Daten und Risikodisziplin sprechen die Wahrheit.\n" +
    "Bei der Kapitalallokation ist der Mut, Fehler sofort einzugestehen und Verluste zu kappen, die wichtigste Eigenschaft.\n" +
    "Alpha währt nicht ewig. Wer seine Systeme und Modelle nicht unerbittlich weiterentwickelt, wird vom Markt eliminiert.",

  lynch_tenbagger_title: "Peter Lynch Tenbagger-Bewertung",
  lynch_tenbagger_desc:
    "Bewertet Ihre Aktienbestände oder beliebige Ticker anhand von Peter Lynchs PEG-, Wachstums- und Finanzkennzahlen. Höhere Punktzahlen bei PEG < 1,0, EPS-Wachstum > 15 %, Umsatzwachstum > 10 %, D/E < 80 %, Betriebsmarge > 10 % und Marktkapitalisierung unter $10 Mrd. Ideal für wachstumsstarke Small-/Mid-Cap-Aktien mit Tenbagger-Potenzial.",
  lynch_criterion_peg: "PEG-Verhältnis",
  lynch_criterion_eps: "EPS-Wachstum",
  lynch_criterion_rev: "Umsatzwachstum",
  lynch_criterion_debt: "Verschuldungsgrad (D/E)",
  lynch_criterion_margin: "Betriebsmarge",
  lynch_criterion_cap: "Marktkapitalisierung",
  lynch_no_data: "Keine Daten",
  lynch_disclaimer:
    "※ Auf Basis von Yahoo Finance-Fundamentaldaten. Nicht als Grundlage für Anlageentscheidungen verwenden.",
  lynch_progress_enrich: (done, total) => `Analyse… (${done}/${total})`,
  lynch_phase_enrich: "Detaillierte Fundamentaldaten der Aktien ergänzen…",
  lynch_no_result: "Keine Aktiendaten von Yahoo Finance erhalten. Bitte versuchen Sie es später erneut.",
  lynch_tenbagger_badge: "Tenbagger-Kandidat",
  lynch_initial_guide: "Analysieren Sie Ihr Portfolio oder suchen Sie einen Ticker, um die Bewertung zu starten.",

  // ─── Analyzer Common (mode tabs) ─────────────────────────────────────────────
  analyzer_mode_portfolio: "Mein Portfolio",
  analyzer_mode_search: "Ticker-Suche",
  analyzer_portfolio_desc: (count) => `${count} Aktien in Ihrem Portfolio bewerten.`,
  analyzer_btn_portfolio: "Portfolio bewerten",
  analyzer_btn_search: "Analysieren",
  analyzer_search_placeholder: "Ticker oder Aktienname eingeben (z.B. AAPL, Siemens)",

  // ─── Magic Formula Analyzer ──────────────────────────────────────────────────
  mf_title: "Joel Greenblatt Magic-Formula-Bewertung",
  mf_desc:
    "Bewertet Aktien nach Gewinnrendite und Kapitalrendite — die zwei Säulen von Greenblatts Magic Formula. Höhere Punktzahlen bei EY > 10 %, ROC > 25 %, Betriebsmarge > 15 %, D/E < 50 % und Marktkapitalisierung $1–10 Mrd. Ideal für systematische, regelbasierte Value-Aktienauswahl ohne Emotionen.",
  mf_criterion_ey: "Gewinnrendite",
  mf_criterion_roc: "Kapitalrendite",
  mf_criterion_margin: "Betriebsmarge",
  mf_criterion_debt: "Verschuldungsgrad (D/E)",
  mf_criterion_cap: "Marktkapitalisierung",
  mf_no_data: "Keine Daten",
  mf_disclaimer:
    "※ Auf Basis von Yahoo Finance-Fundamentaldaten. Nicht als Grundlage für Anlageentscheidungen verwenden.",
  mf_progress_enrich: (done, total) => `Analyse… (${done}/${total})`,
  mf_phase_enrich: "Detaillierte Fundamentaldaten der Aktien ergänzen…",
  mf_no_result: "Keine Aktiendaten von Yahoo Finance erhalten. Bitte versuchen Sie es später erneut.",
  mf_magic_badge: "Magic-Formula-Kandidat",
  mf_initial_guide: "Analysieren Sie Ihr Portfolio oder suchen Sie einen Ticker, um die Bewertung zu starten.",

  // Graham
  graham_analyzer_title: "Benjamin Graham Defensiver Investor Analyzer",
  graham_analyzer_desc:
    "Bewertet Ihre Aktienbestände oder beliebige Ticker anhand von Grahams Sicherheitsmarge. Höhere Punktzahlen bei P/E < 15, P/B < 1,5, Graham Number (P/E×P/B) < 22,5, Liquiditätsquote > 2,0, D/E < 50 % und Dividendenrendite > 3 %. Ideal für unterbewertete, finanziell stabile defensive Value-Aktien.",
  graham_criterion_pe: "P/E-Verhältnis",
  graham_criterion_pb: "P/B-Verhältnis",
  graham_criterion_gn: "Graham Number",
  graham_criterion_cr: "Liquiditätsquote",
  graham_criterion_debt: "Verschuldungsgrad (D/E)",
  graham_criterion_div: "Dividendenrendite",
  graham_no_data: "Keine Daten",
  graham_disclaimer:
    "※ Auf Basis von Yahoo Finance-Fundamentaldaten. Nicht als Grundlage für Anlageentscheidungen verwenden.",
  graham_progress_enrich: (done, total) => `Analyse… (${done}/${total})`,
  graham_phase_enrich: "Detaillierte Fundamentaldaten der Aktien ergänzen…",
  graham_no_result: "Keine Aktiendaten von Yahoo Finance erhalten. Bitte versuchen Sie es später erneut.",
  graham_defensive_badge: "️ Defensiver Kandidat",
  graham_initial_guide: "Analysieren Sie Ihr Portfolio oder suchen Sie einen Ticker, um die Bewertung zu starten.",

  // Smith
  smith_analyzer_title: "Terry Smith Quality Compounder Analyzer",
  smith_analyzer_desc:
    "Bewertet Ihre Aktienbestände oder beliebige Ticker anhand von Smiths Qualitätskriterien. Höhere Punktzahlen bei ROE > 20 %, Betriebsmarge > 15 %, FCF-Konversion > 80 %, Umsatzwachstum > 10 % und D/E < 50 %. Ideal für hochwertige Compounding-Aktien mit starker Profitabilität und Cashflow-Generierung.",
  smith_criterion_roe: "ROE",
  smith_criterion_margin: "Betriebsmarge",
  smith_criterion_fcf: "FCF-Konversion",
  smith_criterion_rev: "Umsatzwachstum",
  smith_criterion_debt: "Verschuldungsgrad (D/E)",
  smith_no_data: "Keine Daten",
  smith_disclaimer:
    "※ Auf Basis von Yahoo Finance-Fundamentaldaten. Nicht als Grundlage für Anlageentscheidungen verwenden.",
  smith_progress_enrich: (done, total) => `Analyse… (${done}/${total})`,
  smith_phase_enrich: "Detaillierte Fundamentaldaten der Aktien ergänzen…",
  smith_no_result: "Keine Aktiendaten von Yahoo Finance erhalten. Bitte versuchen Sie es später erneut.",
  smith_quality_badge: "Quality Compounder",
  smith_initial_guide: "Analysieren Sie Ihr Portfolio oder suchen Sie einen Ticker, um die Bewertung zu starten.",

  // Piotroski F-Score
  piotroski_analyzer_title: "Piotroski F-Score Bewertung",
  piotroski_analyzer_desc:
    "Bewertet Ihre Aktien oder beliebige Ticker anhand von Piotroskis 9 binären Finanzkennzahlen in drei Bereichen: Rentabilität (ROA > 0, positiver Cashflow, verbessertes ROA, Cashflow > Reingewinn), Finanzstärke (sinkende Schulden, verbesserte Liquiditätsquote, keine Verwässerung) und Effizienz (verbesserte Bruttomarge und Kapitalumschlag). Ein perfekter F-Score von 9 (100 Pkt.) signalisiert starke Fundamentaldaten. Ideal für finanziell gesunde Value-Aktien.",
  piotroski_criterion_roa: "ROA (Gesamtkapitalrendite)",
  piotroski_criterion_cfo: "Operativer Cashflow",
  piotroski_criterion_delta_roa: "ΔROA (ggü. Vorjahr)",
  piotroski_criterion_accruals: "Abgrenzungsqualität",
  piotroski_criterion_delta_leverage: "ΔLangfristschulden",
  piotroski_criterion_delta_liquidity: "ΔLiquiditätsquote",
  piotroski_criterion_equity_dilution: "Aktien-Verwässerung",
  piotroski_criterion_delta_margin: "ΔBruttomarge",
  piotroski_criterion_delta_turnover: "ΔKapitalumschlag",
  piotroski_no_data: "Keine Daten",
  piotroski_disclaimer:
    "※ Basierend auf Yahoo Finance-Daten. Nicht als alleinige Grundlage für Anlageentscheidungen verwenden.",
  piotroski_progress_enrich: (done, total) => `Analyse läuft… (${done}/${total})`,
  piotroski_phase_enrich: "Detaillierte Finanzdaten werden ergänzt…",
  piotroski_no_result: "Keine Aktiendaten von Yahoo Finance erhalten. Bitte versuchen Sie es später erneut.",
  piotroski_fscore_badge: "Starker F-Score",
  piotroski_initial_guide: "Analysieren Sie Ihr Portfolio oder suchen Sie einen Ticker, um die Bewertung zu starten.",

  // O'Neil CAN SLIM
  oneil_analyzer_title: "William O'Neil CAN SLIM Bewertung",
  oneil_analyzer_desc:
    "Bewertet Ihre Aktien oder beliebige Ticker anhand von O'Neils 7 CAN-SLIM-Kriterien: C (Quartals-EPS-Wachstum ≥ 25 %), A (Jahres-EPS-Wachstum ≥ 25 %), N (nahe 52-Wochen-Hoch ≥ 90 %), S (Streubesitz < 50 Mio.), L (hohe relative Stärke), I (institutionelle Beteiligung 30–70 %) und M (Marktkapitalisierung $2–50 Mrd.). Ideal für wachstumsstarke Momentum-Aktien mit explosivem Gewinnwachstum.",
  oneil_criterion_current: "Quartals-EPS-Wachstum (C)",
  oneil_criterion_annual: "Jährliches EPS-Wachstum (A)",
  oneil_criterion_newhigh: "Nahe 52-Wochen-Hoch (N)",
  oneil_criterion_supply: "Streubesitz (S)",
  oneil_criterion_leader: "Relative Stärke (L)",
  oneil_criterion_institutional: "Institutionelle Beteiligung (I)",
  oneil_criterion_cap: "Marktkapitalisierung (M)",
  oneil_no_data: "Keine Daten",
  oneil_disclaimer:
    "※ Basierend auf Yahoo Finance-Daten. Nicht als alleinige Grundlage für Anlageentscheidungen verwenden.",
  oneil_progress_enrich: (done, total) => `Analyse läuft… (${done}/${total})`,
  oneil_phase_enrich: "Detaillierte Finanzdaten werden ergänzt…",
  oneil_no_result: "Keine Aktiendaten von Yahoo Finance erhalten. Bitte versuchen Sie es später erneut.",
  oneil_canslim_badge: "CAN SLIM geeignet",
  oneil_initial_guide: "Analysieren Sie Ihr Portfolio oder suchen Sie einen Ticker, um die Bewertung zu starten.",

  // ─── Buffett Indicator
  buffett_indicator_title: "Buffett-Indikator",
  buffett_indicator_subtitle: "US-Börsenkapitalisierung / BIP",
  buffett_indicator_ratio_label: "Aktueller Wert",
  buffett_indicator_market_cap: "Börsenkapitalisierung",
  buffett_indicator_gdp: "BIP",
  buffett_indicator_year: "Referenzdatum",
  buffett_indicator_loading: "Daten werden geladen…",
  buffett_indicator_error: "Daten konnten nicht geladen werden. Bitte später erneut versuchen.",
  buffett_indicator_status_deep_under: "Stark unterbewertet",
  buffett_indicator_status_under: "Leicht unterbewertet",
  buffett_indicator_status_fair: "Fair bewertet",
  buffett_indicator_status_over: "Leicht überbewertet",
  buffett_indicator_status_deep_over: "Stark überbewertet",
  buffett_indicator_source: "Marktkapitalisierung: Yahoo Finance ^W5000 · BIP: World Bank",
  buffett_indicator_desc: "Der Buffett-Indikator ist das Verhältnis der gesamten US-Aktienmarktkapitalisierung zum BIP. Buffett nannte ihn 'wahrscheinlich den besten Einzelindikator'. Unter 75% signalisiert eine Kaufgelegenheit; über 200% bedeutet 'Spiel mit dem Feuer'.",

  settings_title: "Einstellungen",
  settings_tab_app: "App-Einstellungen",
  settings_tab_investment: "Investment",
  settings_tab_data: "Daten & Backup",
  settings_outline_nav: "Einstellungen-Übersicht",
  settings_sub_display: "Währung & Sprache",
  settings_sub_refresh: "Kurse & Devisen",
  settings_sub_target: "Zielallokation",
  settings_sub_profile: "Anlegerprofil",
  settings_sub_storage: "Speicher & Backup",
  settings_sub_danger: "Gefahrenbereich",
  settings_display_title: "Währung & Sprache",
  settings_display_currency_title: "Anzeigewährung",
  settings_display_currency_desc:
    "Wählen Sie die Basiswährung und Sprache für die Anzeige Ihres Portfolios.",
  settings_language_label: "Anzeigesprache",
  settings_storage_title: "Lokaler Speicherstatus",
  settings_danger_zone_title: "Gefahrenbereich",
  settings_fx_title: "Wechselkurse",
  settings_fx_cache_warn: (time) =>
    `Kursabruf fehlgeschlagen — gecachten Wert verwenden (Stand: ${time})`,
  settings_data_refresh_title: "Kurse & Preise",
  settings_data_refresh_refreshing: "Wird abgerufen…",
  settings_data_refresh_refresh: "Jetzt aktualisieren",
  settings_data_refresh_auto:
    "Kurse und Preise werden beim App-Start automatisch abgerufen.",
  settings_data_refresh_time: (time) => `Stand: ${time}`,
  settings_data_refresh_cache_warn: (time) =>
    `Abruf fehlgeschlagen — gecachte Werte verwenden (Stand: ${time})`,
  settings_data_refresh_result: (updated, total) =>
    `${updated} von ${total} Preise aktualisiert`,
  settings_data_refresh_no_ticker:
    "Keine Vermögenswerte mit Ticker registriert.",
  data_refresh_error:
    "Abruf von Kursen/Preisen fehlgeschlagen. Bitte prüfen Sie Ihre Netzwerkverbindung.",
  data_refresh_partial_fail: (names) =>
    `Für folgende Positionen konnte kein Kurs abgerufen werden. Bitte den aktuellen Preis in den Asset-Details manuell eingeben: ${names.join(", ")}`,

  drive_title: "Google Drive-Synchronisierung",
  drive_desc:
    "Speichert Ihre Portfolio-Daten automatisch in Ihrem persönlichen Google Drive App-Ordner. Melden Sie sich auf einem anderen Gerät mit demselben Google-Konto an, um Ihre Daten wiederherzustellen.",
  drive_connect: "Mit Google verbinden",
  drive_disconnect: "Trennen",
  drive_connected: "Drive verbunden",
  drive_syncing: "Lade\u2026",
  drive_saving: "Speichere\u2026",
  drive_synced_at: (time) => `Synchronisiert um ${time}`,
  drive_sync_now: "Jetzt synchronisieren",
  drive_save_to_drive: "In Drive speichern",
  drive_load_from_drive: "Von Drive laden",
  drive_no_client_id: "VITE_GOOGLE_CLIENT_ID ist nicht gesetzt.",
  drive_error_prefix: "Sync-Fehler:",
  drive_conflict_title: "Datenkonflikt erkannt",
  drive_conflict_desc: (driveTime, localTime) =>
    `Drive-Daten (${driveTime}) sind neuer als lokale Daten (${localTime}). Welche Daten möchten Sie verwenden?`,
  drive_use_drive: "Drive-Daten verwenden",
  drive_use_local: "Lokale Daten behalten",
  drive_error_no_client_id:
    "Google Client ID ist nicht konfiguriert. Bitte prüfen Sie Ihre .env-Datei.",
  drive_error_gis_not_loaded:
    "Google Identity Services-Skript ist nicht geladen.",
  settings_target_title: "Zielallokation",
  settings_target_section_desc: "Legen Sie die Zielallokation nach Anlagekategorien fest. Die Summe muss 100% betragen.",
  settings_target_sum: (n) => `Gesamt: ${n}%`,
  settings_target_save: "Speichern",
  settings_target_saved: "Gespeichert",
  settings_data_title: "Daten-Backup & Verwaltung",
  settings_data_local_auto_note:
    "Alle Portfoliodaten werden automatisch in Echtzeit im lokalen Speicher (localStorage) Ihres Browsers gespeichert.",
  settings_data_local_title: "Lokalen Speicher zurücksetzen",
  settings_data_desc:
    "Alle Daten werden im lokalen Browser-Speicher gespeichert.",
  settings_data_count: (n) => `Registrierte Vermögenswerte: ${n}`,
  settings_data_reset: "Alle Daten zurücksetzen",
  settings_data_reset_confirm:
    "Dadurch werden alle Daten (Vermögen, Einstellungen) zurückgesetzt. Diese Aktion kann nicht rückgängig gemacht werden.",
  settings_data_drive_title: "Google Drive Daten löschen",
  settings_data_drive_note:
    "Um die auf Google Drive gespeicherten Daten zu löschen, wechseln Sie zur App-Berechtigungsseite Ihres Google-Kontos (myaccount.google.com/permissions) und widerrufen Sie den Zugriff für diese App. Beim Widerrufen wird auch die in Drive gespeicherte Sicherungsdatei gelöscht.",
  storage_persisted_active: "Dauerhafter Speicher aktiviert (Safe)",
  storage_persisted_inactive: "Standard-Speicher (kann vom Browser gelöscht werden)",
  storage_request_persist: "Dauerhaften Speicher aktivieren",
  storage_usage_label: (used: string, quota: string) => `Lokaler Speicherverbrauch: ${used} (Kontingent: ${quota})`,
  storage_persisted_desc:
    "Fordern Sie Berechtigungen für dauerhaften Speicher an, um Ihre Portfoliodaten vor der automatischen Browser-Bereinigung und der 7-Tage-Löschrichtlinie von Safari (ITP) zu schützen.",
  offline_badge_title: "Offline",
  offline_badge_tooltip: "Keine Netzwerkverbindung. Sie arbeiten nahtlos mit lokalen Gerätedaten.",
  backup_json_title: "Offline-Gesamtsicherung (JSON)",
  backup_json_desc:
    "Sichern und wiederherstellen Sie alle Portfoliodaten (Assets, Einstellungen, Profil, Snapshots, Broker, FIRE-Pläne) in einer einzigen Datei ohne Cloud-Anmeldung.",
  backup_json_export_btn: "Vollständige Sicherung herunterladen (.json)",
  backup_json_import_btn: "Sicherungsdatei wiederherstellen (.json)",
  backup_json_success: "Portfoliodaten erfolgreich wiederhergestellt.",
  backup_json_error: "Ungültige oder beschädigte Sicherungsdatei.",
  backup_json_confirm: "Ihre aktuellen lokalen Daten werden durch die Sicherungsdatei überschrieben. Möchten Sie fortfahren?",
  backup_json_quota_exceeded:
    "Die Größe der Sicherungsdatei nähert sich dem Limit des lokalen Browser-Speichers (~5 MB). Das Speichern kann fehlschlagen. Bitte bereinigen Sie alte Snapshots und versuchen Sie es erneut.",
  modal_confirm: "Bestätigen",
  modal_cancel: "Abbrechen",
  modal_close: "Schließen",
  settings_data_reset_title: "Alle lokalen Daten zurücksetzen",
  backup_json_import_title: "Portfolio-Sicherung wiederherstellen",

  profile_title: "Mein Profil",
  profile_desc:
    "Persönliche Informationen, die beim Chat mit Gurus verwendet werden. Lokal gespeichert, nie an Server übertragen. Alle Eingaben werden in Echtzeit automatisch auf Ihrem Gerät gespeichert.",
  profile_nickname_label: "Spitzname (wie Gurus Sie ansprechen sollen)",
  profile_nickname_placeholder: "z. B. Max",
  profile_age_label: "Alter",
  profile_age_placeholder: "z. B. 35",
  profile_annual_income_label: "Jahreseinkommen",
  profile_annual_income_placeholder: "z. B. 60000",
  profile_monthly_budget_label: "Monatliches Investitionsbudget",
  profile_monthly_budget_placeholder: "z. B. 500",
  profile_plan3y_label: "3-Jahres-Investitionsplan",
  profile_plan3y_placeholder:
    "z. B. In 3 Jahren Dividendeneinnahmen von 200 €/Monat anstreben…",
  profile_plan5y_label: "5-Jahres-Investitionsplan",
  profile_plan5y_placeholder:
    "z. B. In 5 Jahren 100.000 € als Eigenkapital für eine Immobilie aufbauen…",
  profile_plan10y_label: "10-Jahres-Investitionsplan",
  profile_plan10y_placeholder:
    "z. B. Finanzielle Unabhängigkeit durch passives Einkommen in 10 Jahren erreichen…",
  profile_notes_label: "Besonderheiten / Hinweise",
  profile_notes_placeholder:
    "z. B. Hypothek: noch 230.000 € (15 Jahre). 500 €/Monat werden automatisch in S&P-500-ETF investiert, aktiv verwaltetes Budget: 300 €.",
  profile_save: "Speichern",
  profile_saved: "Gespeichert",

  at_col_name: "Name",
  at_col_market: "Markt",
  at_col_category: "Kategorie",
  at_col_quantity: "Menge",
  at_col_avg_buy_price: "Kaufkurs",
  at_col_current_price: "Aktueller Kurs",
  at_col_value: "Wert",
  at_col_pnl: "G&V",
  at_col_return: "Rendite",
  at_col_weight: "Anteil",
  at_col_actions: "Aktionen",
  at_empty_title: "Keine Vermögenswerte registriert",
  at_empty_desc:
    'Klicken Sie auf die Schaltfläche "Vermögen hinzufügen" oben, um Ihren ersten Vermögenswert hinzuzufügen.',
  at_btn_edit: "Bearbeiten",
  at_btn_delete: "Löschen",
  at_unclassified: "Nicht klassifiziert",
  at_filter_all_market: "Alle Märkte",
  at_filter_all_type: "Alle Typen",
  at_filter_all_category: "Alle Kategorien",
  at_filter_all_account: "Alle Konten",
  filter_select_all: "Alle auswählen",
  filter_clear_all: "Alle löschen",
  at_filter_clear: "Filter zurücksetzen",
  at_filter_count: (shown, total) => `${shown} / ${total} Werte`,
  at_filter_no_result: "Keine Werte entsprechen den Filterkriterien.",
  at_col_ticker: "Ticker",
  at_col_visibility: "Sichtbarkeit",
  at_filter_all_visibility: "Alle Sichtbarkeiten",
  ticker_search_no_result: "Keine Ergebnisse gefunden.",
  ticker_search_error: "Suche fehlgeschlagen. Bitte überprüfen Sie Ihre Netzwerkverbindung.",

  history_title: "Portfolioverlauf",
  history_value: "Bewertung",
  history_cost: "Einstandswert",
  history_pnl: "GuV",
  history_return: "Rendite",
  history_no_data:
    "Daten werden gesammelt. Ab morgen wird das Chart angezeigt.",
  history_auto_record_hint:
    "Der tägliche Depotverlauf wird beim Besuch des Dashboards automatisch erfasst.",
  history_range_1m: "1M",
  history_range_3m: "3M",
  history_range_6m: "6M",
  history_range_1y: "1J",
  history_range_all: "ALLE",
  history_all_portfolio_badge: "Basis: Gesamtes Portfolio",

  pnl_chart_title: "G&V nach Wertpapier",
  pnl_chart_pnl: "G&V",
  pnl_chart_profit: "Gewinn",
  pnl_chart_loss: "Verlust",
  pnl_chart_top12: "Top 12 nach absolutem G&V",
  pnl_sort_abs: "Nach Betrag",
  pnl_sort_profit: "Nach Gewinn",
  pnl_sort_return: "Nach Rendite",
  pnl_show_all: (count) => `Alle (${count})`,
  pnl_summary_win_loss: (win, loss) => `Gewinn ${win} · Verlust ${loss}`,

  af_mode_stock: "Ticker suchen",
  af_mode_cash: "Bargeld / Einlage",
  af_mode_crypto: "Kryptowährung",
  af_mode_manual: "Manuelle Eingabe",
  af_search_hint:
    "Geben Sie einen Ticker oder Unternehmensnamen ein und suchen.",
  af_search_placeholder: "Ticker oder Name…",
  af_search_btn: "Suchen",
  af_searching: "Suche läuft…",
  af_results_count: (n) => `${n} Ergebnis${n !== 1 ? "se" : ""}`,
  af_no_results: "Keine Ergebnisse gefunden",
  af_manual_hint:
    "Vermögenswerte manuell eingeben, die nicht auf Yahoo Finance zu finden sind (z.B. Investmentfonds).\nWenn Sie die ISIN oder das Symbol kennen, geben Sie es ein und versuchen Sie, den aktuellen Kurs abzurufen.",
  af_entry_mode_simple: "Einfach",
  af_entry_mode_detail: "Detailliert",
  af_simple_amount_label: "Aktueller Wert *",
  af_simple_amount_placeholder: "Aktuellen Marktwert eingeben",
  af_name_label: "Name *",
  af_ticker_label: "Symbol / ISIN (optional)",
  af_asset_type_label: "Vermögenstyp",
  af_market_label: "Markt",
  af_currency_label: "Währung",
  af_quantity_label: "Menge *",
  af_avg_price_label: "Durchschnittlicher Einstandspreis",
  af_current_price_label: "Aktueller Kurs",
  af_current_price_help: "※ Der eingegebene Kurs kann bei automatischer Aktualisierung überschrieben werden. Bei Vermögenswerten, bei denen die automatische Aktualisierung fehlschlägt (z. B. Investmentfonds), bleibt der manuell eingegebene Kurs erhalten.",
  af_current_price_auto: "Automatisch von Yahoo Finance abgerufen",
  af_fetch_price_btn: "Kurs abrufen",
  af_fetching: "Wird abgerufen…",
  af_currency_placeholder: "Währung auswählen",
  af_currency_no_result: "Keine Ergebnisse",
  af_back_to_search: "← Zurück zur Suche",
  af_re_search: "← Erneut suchen",
  af_btn_cancel: "Abbrechen",
  af_btn_submit: "Speichern",
  af_manual_name_placeholder: "z.B. iShares MSCI World ETF",
  af_manual_ticker_placeholder: "0P0001D75H.T oder JP90C000KRC0",
  af_manual_link: "Nicht auf Yahoo Finance gefunden? → Manuell eingeben",
  af_cash_amount_label: "Betrag",
  af_crypto_hint:
    "Geben Sie einen Münzticker ein und wählen Sie ein Handelspaar.",
  af_crypto_search_btn: "Paare suchen",
  af_crypto_searching: "Wird abgerufen…",
  af_crypto_pair_title: "Handelspaar auswählen",
  af_crypto_no_pairs: "Keine Paare gefunden. Prüfen Sie den Ticker.",
  af_crypto_selected: "Ausgewählt",
  af_crypto_select: "Auswählen",
  af_buy_price_label: "Kaufkurs",
  af_current_price_placeholder: "Automatisch abrufen oder manuell eingeben",
  af_account_label: "Depot",
  af_account_none: "Kein Depot",
  af_visibility_label: "Sichtbarkeit",
  af_visibility_help: "Legen Sie fest, ob das Asset im Dashboard, in der Guru-KI-Beratung oder in beiden angezeigt wird.",

  broker_manage_btn: "Depots",
  broker_title: "Konto-Verwaltung",
  broker_add_btn: "Depot hinzufügen",
  broker_edit_btn: "Bearbeiten",
  broker_save_btn: "Speichern",
  broker_delete_btn: "Löschen",
  broker_cancel_btn: "Abbrechen",
  broker_empty: "Keine Depots registriert. Fügen Sie ein Depot hinzu.",
  broker_country_label: "Land",
  broker_name_label: "Institut",
  broker_type_label: "Depot-Typ",
  broker_type_none: "Keine (Nicht angegeben)",
  broker_type_custom: "Benutzerdefiniert...",
  broker_type_custom_placeholder: "Kontotyp manuell eingeben",
  broker_nickname_label: "Spitzname",
  broker_name_placeholder: "z.B. Fidelity, ING, Comdirect, Deutsche Bank",
  broker_type_placeholder: "z.B. Depot, IRA, ISA, Roth IRA",
  broker_nickname_placeholder: "z.B. ING Depot, Fidelity IRA",
  broker_delete_confirm: "Dieses Depot löschen?",
  broker_delete_inline_confirm: "Möchten Sie dieses Depot wirklich löschen?",
  broker_confirm_btn: "Bestätigen",
  broker_col_nickname: "Spitzname",
  broker_col_broker: "Institut",
  broker_col_type: "Depot-Typ",
  broker_col_country: "Land",

  atype_stock: "Aktie",
  atype_etf: "ETF",
  atype_fund: "Fonds / Trust",
  atype_bond: "Anleihe",
  atype_other: "Sonstiges",
  atype_crypto: "Kryptowährung",
  atype_cash: "Bargeld / Einlage",
  market_jp: "Japan (JP)",
  market_us: "USA (US)",
  market_kr: "Südkorea (KR)",
  market_eu: "Europa (EU)",
  market_other: "Sonstige",
  currency_jpy: "Yen (JPY)",
  currency_usd: "Dollar (USD)",
  currency_krw: "Won (KRW)",
  currency_eur: "Euro (EUR)",

  nav_fire: "FIRE-Planer",
  fire_title: "FIRE-Planer",
  fire_desc: "Prognostizieren Sie, wann Sie FIRE erreichen können, basierend auf Ihrem aktuellen Vermögen, Ihren Ersparnissen und der erwarteten Rendite.",
  fire_use_portfolio_assets: "Portfoliovermögen verwenden",
  fire_current_assets: "Aktuelles Gesamtvermögen",
  fire_monthly_savings: "Monatliche Ersparnisse",
  fire_helper_expected_return: "Die historische durchschnittliche Jahresrendite von Märkten wie dem S&P 500 liegt typischerweise bei 7~10%.",
  fire_expected_return: "Erwartete Jahresrendite (%)",
  fire_helper_safe_withdrawal: "Basierend auf der Trinity-Studie wird die 4%-Regel empfohlen, damit das Vermögen im Ruhestand nicht aufgebraucht wird.",
  fire_safe_withdrawal_rate: "Sichere Entnahmerate (%)",
  fire_calculate_btn: "Berechnen",
  fire_res_years_label: "Jahre bis FIRE",
  fire_res_age_label: "Erwartetes Alter",
  fire_res_yrs: "J.",
  fire_res_out_of_bounds: "Außerhalb des Berechnungsbereichs. Erhöhen Sie die Sparrate oder Rendite!",
  fire_result_already_reached: "Herzlichen Glückwunsch! Sie haben Ihr Ziel bereits erreicht.",
  fire_kpi_target_amount: "Zielvermögen",
  fire_kpi_total_contributions: "Gesamteinzahlungen",
  fire_kpi_compound_growth: "Zinseszinseffekt",
  fire_kpi_years_to_fire: "FIRE-Meilenstein",
  fire_kpi_already_achieved: "Ziel erreicht 🎉",
  fire_kpi_compound_ratio: (ratio) => `+${ratio}% Zinseszinsgewinn`,
  fire_kpi_years_suffix: (years) => `In ${years} J.`,
  fire_age_reached_badge: (age) => `Mit ${age} J.`,
  fire_already_reached_desc: "Ihr aktuelles Portfolio übersteigt bereits Ihr Ziel. Sie können die finanzielle Freiheit ab sofort genießen.",
  fire_age_unit: "J.",
  settings_data_drive_subtitle: "Google Drive Cloud-Backup",
  fire_chart_title: "Prognostiziertes Vermögenswachstum",
  fire_chart_asset: "Prognostiziertes Vermögen",
  fire_chart_target: "Zielbetrag",
  fire_chart_milestone: "FIRE-Meilenstein",
  fire_tooltip_year: (year, age) => `Jahr ${year}${age ? ` (Alter ${age})` : ''}`,
  fire_age_label: "Aktuelles Alter (optional)",
  fire_age_placeholder: "z.B. 30",
  fire_error_savings_exceed_target: "Die monatlichen Ersparnisse übersteigen den Zielvermögensbetrag. Bitte überprüfen Sie Ihren Zielbetrag oder Ihre Ersparnisse.",
  fire_profile_age_linked: (age) => `Profil-Alter verknüpft (${age})`,
  fire_reset_to_profile_age: "Auf Profil-Alter zurücksetzen",
  fire_longevity_title: "Ruhestands-Zeithorizont (bis 100 Jahre)",
  fire_longevity_badge: (years) => `${years} J. Entnahmehorizont`,
  fire_longevity_desc: (age, years) => `Ein Ruhestand mit ${age} Jahren erfordert Kapitalentnahmen für ca. ${years} Jahre bis zum 100. Lebensjahr.`,
  fire_longevity_warning_extended: "Für Ruhestandsphasen von über 30 Jahren wird zum Schutz vor Renditereihenfolgerisiken eine konservative Entnahmerate von maximal 3,5% empfohlen.",
  fire_timeline_current_age: (age) => `Aktuell: ${age} J.`,
  fire_timeline_target_age: (age) => `FIRE mit ${age} J.`,
  fire_timeline_longevity_age: "Alter 100",
  fire_form_title: "Simulationsparameter",
  fire_context_portfolio_linked: "Portfolio-Sync",
  fire_context_manual: "Manuell",
  fire_context_age_unset: "Offen",
  fire_goal_label: "Ruhestandsziel",
  fire_mode_expense_short: "Monatsausgaben",
  fire_mode_target_short: "Zielvermögen",
  fire_implied_target: (amount, swr) => `Benötigtes FIRE-Ziel ~${amount} (${swr}% SWR)`,
  fire_scenario_label: "Anlageszenario",
  fire_scenario_conservative: "Konservativ",
  fire_scenario_standard: "Standard",
  fire_scenario_aggressive: "Offensiv",
  fire_scenario_custom: "Individuell",
  fire_scenario_meta: (ret, swr) => `${ret}% Rend. · ${swr}% SWR`,
  fire_advanced_toggle: "Erweiterte Annahmen",
  fire_profile_budget_apply: (amount) => `Profilbudget (${amount})`,
  fire_chart_contributions: "Eingezahltes Kapital",
  fire_whatif_label: "WAS-WÄRE-WENN",
  fire_whatif_savings: (years) => `+20% Sparrate → -${years}J`,
  fire_whatif_return: (years) => `+1%p Rendite → -${years}J`,
  fire_timeline_accum_title: (years) => `${years} Jahre Aufbau`,
  fire_timeline_withdraw_title: (years) => `${years} Jahre Entnahme`,

  category_labels: {
    dividend: "Dividende",
    growth: "Wachstum",
    value: "Wert",
    index: "Index/ETF",
    bond: "Anleihe",
    reit: "REIT",
    cash: "Bargeld",
    crypto: "Krypto",
    commodity: "Rohstoff",
    other: "Sonstiges",
  },
  asset_type_labels: {
    stock: "Aktie",
    etf: "ETF",
    bond: "Anleihe",
    fund: "Fonds",
    cash: "Bargeld",
    crypto: "Krypto",
    real_estate: "Immobilien",
    other: "Sonstiges",
  },
  market_labels: {
    KR: "Südkorea",
    JP: "Japan",
    US: "USA",
    EU: "Europa",
    OTHER: "Sonstige",
  },
  visibility_labels: {
    all: "Alle (Dashboard & Guru)",
    dashboard_only: "Nur Dashboard",
    guru_only: "Nur Guru",
    hidden: "Ausgeblendet",
  },
  visibility_descriptions: {
    all: "Sowohl im Dashboard als auch in der Guru-KI-Beratung enthalten.",
    dashboard_only: "Wird nur im Dashboard angezeigt; aus der Guru-KI-Beratung ausgeschlossen.",
    guru_only: "Nur in der Guru-KI-Beratung enthalten; vom Dashboard ausgeschlossen.",
    hidden: "Sowohl vom Dashboard als auch von der Guru-KI-Beratung ausgeschlossen.",
  },
};
