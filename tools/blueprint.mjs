/* =========================================================
   ブループリント ─ 公式 Exam Guide 由来の事実は、すべてここが出所。

   **このファイル以外に、公式由来の数字や語を書かない。**
   問数・帯の幅・設問の按分は、ここの値から計算して出す
   （手で書くと、重みを変えたときに図の中で数字が矛盾する ── ccaf-learn §7 #60）。

   CCDV-F のガイドの作り（v1.1）：
     - 出題の単位は「スキル」（8ドメイン・24スキル）
     - **重みはドメインにしか無い。** スキルごとの重みは v1.0 にはあったが、v1.1 で無くなった
       → 設問はドメインの重みで按分し、ドメインの中ではスキルに均等に配る（均等は教材の都合）
     - **スキルに番号は無い。** 札は原文の名前で出し、番号を作らない。ここのキー（'messages-api' 等）は
       教材の内部だけで使う呼び名で、読み手には見せない。
       **キーの名前は兄弟リポジトリ ccdv・ccdv-handson と共通** ── 変えるときは先に知らせる
     - 各スキルの説明文に、項目が列挙されている
       → その項目を topics として**原文のまま**切り出し、網羅の分母にする
     - シナリオ・準備演習・In/Out-of-Scope・技術一覧は無い。例題は3問

   改訂されたら：
     1. **認定の一覧ページ（GUIDE.certs）が指す PDF の URL が、GUIDE.url と同じかを見る。**
        改訂は URL ごと変わり、古い URL の PDF はそのまま残る（v1.1 のときがそうだった）。
        手元の URL の sha256 だけを見ても、改訂には気づけない
     2. 変わっていたら「5. Exam Content Outline」と DOMAINS・SKILLS を突き合わせて直す
     3. ./tools/x check が落ちたところだけ、本文を追う
   ========================================================= */

/** 版そのもの。**改訂に気づくための記録。**
 *  取り直したら、まず certs の指す URL、次に sha256 と pages を照合する：
 *
 *    curl -sS "<certs>" | grep -oE 'https?://[^" ]*Developer[^" ]*Foundations[^" ]*\.pdf' | sort -u
 *    curl -sS -o guide.pdf "<url>" && sha256sum guide.pdf
 *    docker run --rm -v "$PWD":/s alpine sh -c \
 *      'apk add --no-cache poppler-utils >/dev/null && pdfinfo /s/guide.pdf | grep Pages'
 *
 *  url のパスにある 1794946771 は upload 時刻の epoch（2026-11-17 ＝ PDF の作成日と一致）。
 *  ページ番号は印字されていない（目次も無い）。pages は pdfinfo の値。 */
export const GUIDE = {
  title:     "Claude Certified Developer – Foundations",
  version:   "1.1",
  effective: "December 7, 2026",
  code:      "CCDV-F",
  pages:     15,
  chapters:  15,
  sha256:    "4e1dc064795d19cc4a495bfb81089f259eaa324fa662a364198817cbc2bc9200",
  checked:   "2026-12-19",   // 上の2つを最後に実物と突き合わせた日
  url:       "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf",
  // 公式の日本語版。**教材の日本語はこの版の用語に合わせる**（DOMAINS と SKILLS の ja・descJa、GLOSSARY の ja）。
  // 網羅の分母（topics）と英語は、英語版から取る
  urlJa:     "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946795/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7_Japanese.pdf",
  // 認定ページと、ガイドの URL が載っている一覧ページ
  cert:      "https://anthropic-partners.skilljar.com/claude-certified-developer-foundations-certification",
  certs:     "https://anthropic-partners.skilljar.com/page/partner-certifications",
  faq:       "https://anthropic-partners.skilljar.com/page/faq-certifications",
};

/** 4. Exam Details at a Glance ＋ 8〜14 の受験の実務 */
export const EXAM = {
  items:           70,           // 出る問の総数。採点されるのは scored だけ
  scored:          60,
  unscored:        10,           // どれが採点外かは示されない（§4・§8）
  minutes:         120,
  pass:            720,
  scaleMin:        100,
  scaleMax:        1000,
  fee:             125,          // USD
  languages:       ["英語", "日本語"], // 予約のときに選ぶ。出所はガイドではなく認定の FAQ（GUIDE.faq・2026-12-19 確認）
  validityMonths:  12,           // 認定の有効期間。期限内なら無料の更新（§13）
  retakeWaitDays:  [14, 30, 90], // 不合格のたびに待機が伸びる（§10）
  attemptsPerYear: 4,            // 同じ試験を受けられる回数（§10 "up to four times within a rolling twelve-month period"）
  attemptsWindowMonths: 12,      // その回数を数える期間（直近12か月の移動窓）
  cancelHours:     { online: 1, center: 48 }, // 受け方で違う。これを切ると受験料は戻らない（§9）
  nameSyncHours:   24,           // テストセンターは、登録名の更新が1日1回しか反映されない（§10）
  appealDays:      14,           // 異議申し立ての期限（§14）
  sampleQuestions: 3,            // §7 に解説つきで載っている
  multiResponse:   true,         // 1つ選ぶ設問と、複数選ぶ設問が混じる。選ぶ数は設問に書かれる（§4）
  // 登録名は自分で1回だけ直せる（§10）。確定したあとの変更はここへ
  nameFixContact:  "certifications-support@anthropic.com",
  // §11 ─ 持ち込めないもの。原文の列挙をそのまま持つ
  banned:          ["携帯", "スマートウォッチ", "スマートグラス", "ヘッドホン", "参考書", "録音・録画機器"],
};

/** 5. Exam Content Outline ─ 重みだけを持つ。問数は EXAM から導出する。
 *  **w は 0.1% 単位の整数**（17% → 170）。原文は 1% 単位だが、按分の計算をそろえるためにこの形で持つ。
 *  en・ja は英語版と日本語版の原文のまま（表示のときは spaced() で和文と英字の間を空ける）。
 *  原文の割合は「**採点される**問のおおよその割合」。並びは原文どおりアルファベット順。**読む順は site.mjs**。 */
export const DOMAINS = {
  agents:   { n: 1, en: "Agents and Workflows", w: 170, ja: "エージェントとワークフロー" },
  apps:     { n: 2, en: "Applications and Integration", w: 200, ja: "アプリケーションと統合" },
  code:     { n: 3, en: "Claude Code", w: 80, ja: "Claude Code" },
  debug:    { n: 4, en: "Eval, Testing, and Debugging", w: 100, ja: "評価、テスト、デバッグ" },
  models:   { n: 5, en: "Model Selection and Optimization", w: 120, ja: "モデルの選択と最適化" },
  prompt:   { n: 6, en: "Prompt and Context Engineering", w: 150, ja: "プロンプトとコンテキストのエンジニアリング" },
  security: { n: 7, en: "Security and Safety", w: 80, ja: "セキュリティと安全性" },
  tools:    { n: 8, en: "Tools and MCP", w: 100, ja: "ツールとMCP" },
};

/** 5. Detailed objectives by domain ─ 24スキル。並びは原文どおり。
 *
 *    d        … 所属ドメイン（DOMAINS のキー）
 *    name     … 英語版の名前　　ja … 日本語版の名前（どちらも原文のまま。自分で訳さない）
 *    desc     … 英語版の説明文そのもの（改行だけ詰めた）　　descJa … 日本語版の説明文
 *    groups   … 説明文のうち、動詞やくくりの句（照合しない）
 *    topics   … 説明文に列挙された項目。**原文のまま**。これが網羅の分母。check が次の3つを見る：
 *               ① すべて desc の中にそのまま在る ② 互いに重ならない
 *               ③ desc から groups と topics を取り除くと、GLUE の語だけが残る
 *               （＝取りこぼした項目が無い）
 *  **topics の文言は ccdv-handson が原文のまま参照している。** 切り方を変えるときは知らせる。
 *
 *  どの節が扱うか・本文の日本語に当てる正規表現は、ドメインを書くときに COVER に足す
 *  （先に書くと、本文の書き方に合わず書き直しになる）。 */
export const SKILLS = {
  /* ---- Domain 1: Agents and Workflows (17%) ---- */
  "runtime-selection": { d: "agents", name: "Architecture and Runtime Selection",
    ja: "アーキテクチャとランタイムの選択",
    descJa: "一連の業務要件、エラー許容度、監査上の制約に対して、ワークフロー型アーキテクチャとエージェント型アーキテクチャのどちらが適しているかを評価すること。これには、オーケストレーターとサブエージェントへの分割方法の選択、および実行環境（セルフホスト型のハーネス、またはマネージドでサンドボックス化されたエージェントランタイム）の選択が含まれます。",
    desc: "Evaluating whether a workflow or an agentic architecture fits a set of business requirements, error tolerance, and audit constraints. This includes choosing the orchestrator and subagent decomposition and selecting the execution environment: a self-hosted harness or a managed, sandboxed agent runtime.",
    groups: ["Evaluating", "fits a set of", "This includes", "selecting the execution environment"],
    topics: ["whether a workflow or an agentic architecture", "business requirements, error tolerance, and audit constraints", "choosing the orchestrator and subagent decomposition", "a self-hosted harness or a managed, sandboxed agent runtime"] },
  "agent-sdk-hooks": { d: "agents", name: "Agent SDK Construction and Hooks",
    ja: "Agent SDKによる構築とフック",
    descJa: "Claude Agent SDKのエージェント定義、カスタムのエージェントループとハーネス、フックの設定を構築・修正し、必要なアクションがモデルの裁量ではなく決定論的に実行されるようにすること。",
    desc: "Building and correcting Claude Agent SDK agent definitions, custom agent loops and harnesses, and hook configurations so that required actions execute deterministically rather than at the model’s discretion.",
    groups: ["Building and correcting"],
    topics: ["Claude Agent SDK agent definitions", "custom agent loops and harnesses", "hook configurations so that required actions execute deterministically rather than at the model’s discretion"] },
  "agent-diagnosis": { d: "agents", name: "Agent Pattern Diagnosis",
    ja: "エージェントパターンの診断",
    descJa: "想定どおりに動作しないエージェントのトレースまたは説明を分析し、ツール使用ループの終了、サブエージェントの分離、メモリ、コンテキストウィンドウの管理など、欠けているか誤って適用されている設計パターンを特定して、その動作を修正するパターンを選択すること。",
    desc: "Analyzing a trace or description of a misbehaving agent to identify which design pattern is missing or misapplied, such as tool-use loop termination, subagent isolation, memory, or context-window management, and selecting the pattern that corrects the behavior.",
    groups: ["Analyzing a trace or description of a misbehaving agent", "such as"],
    topics: ["identify which design pattern is missing or misapplied", "tool-use loop termination", "subagent isolation", "memory", "context-window management", "selecting the pattern that corrects the behavior"] },

  /* ---- Domain 2: Applications and Integration (20%) ---- */
  "messages-api": { d: "apps", name: "Messages API Mechanics",
    ja: "Messages APIの仕組み",
    descJa: "アプリケーションコードとAPIリクエストにおいて、メッセージ構造、ツール使用、ストリーミング、ビジョン、思考モード、プロンプトキャッシュ、構造化出力、停止理由などのMessages APIの仕組みを適用して意図した動作を実現し、リアルタイム処理とバッチ処理のどちらを使うかを選択すること。",
    desc: "Applying Messages API mechanics in application code and API requests, including message structure, tool use, streaming, vision, thinking, prompt caching, structured output, and stop reasons, to produce the intended behavior, and choosing between realtime and batch processing.",
    groups: ["Applying Messages API mechanics in application code and API requests", "to produce the intended behavior"],
    topics: ["message structure", "tool use", "streaming", "vision", "thinking", "prompt caching", "structured output", "stop reasons", "choosing between realtime and batch processing"] },
  "app-boundary": { d: "apps", name: "Application Boundary and Surface Behavior",
    ja: "アプリケーション境界とサーフェスごとの動作",
    descJa: "アプリケーション設計を評価し、Claudeがサーフェスごとに指示をどのように解釈するか、どのようなコンテンツがアプリケーション境界を越えるか、またスキーマとセッションに関する設計判断が記載された要件を満たしているかを判断すること。",
    desc: "Evaluating an application design for how Claude interprets instructions on different surfaces, what content crosses the application boundary, and whether its schema and session decisions meet the stated requirements.",
    groups: ["Evaluating an application design for"],
    topics: ["how Claude interprets instructions on different surfaces", "what content crosses the application boundary", "whether its schema and session decisions meet the stated requirements"] },
  "config-sdlc": { d: "apps", name: "Configuration and SDLC Integration",
    ja: "設定とSDLCへの統合",
    descJa: "Claudeシステムの正しい設定を、その設定ファイル類とSDLCの状況から判断し、設定の変更が各環境にどのように影響するかを評価すること。対象には、CLAUDE.mdファイル、settings.json、モデルバージョンの固定、プロンプトのバージョン管理、プラグインの依存関係、CIとの統合が含まれます。",
    desc: "Determining the correct configuration for a Claude system from its configuration artifacts and SDLC context, including CLAUDE.md files, settings.json, model version pinning, prompt versioning, plugin dependencies, and CI integration, and assessing how a configuration change affects each environment.",
    groups: ["Determining the correct configuration for a Claude system from its configuration artifacts and SDLC context"],
    topics: ["CLAUDE.md files", "settings.json", "model version pinning", "prompt versioning", "plugin dependencies", "CI integration", "assessing how a configuration change affects each environment"] },
  "integration-resilience": { d: "apps", name: "Integration Resilience",
    ja: "統合のレジリエンス",
    descJa: "障害が発生しているか性能が低下している統合コードとそのエラー出力を分析して欠陥を見つけ、ドキュメントに記載されたAPIエラーのセマンティクスに沿った修正を選択すること。欠陥には、ストリーミングイベントと終端イベントのセマンティクスの誤った処理、Anthropicのエラークラス（レート制限、過負荷、無効なリクエスト、タイムアウト）を区別しない再試行とフォールバックのロジック、Files APIを介した複数形式の取り込みの不備が含まれます。",
    desc: "Analyzing failing or degraded integration code and its error output to find the defect and select a correction consistent with documented API error semantics. Defects include mishandled streaming events and terminal-event semantics, retry and fallback logic that does not distinguish Anthropic’s error classes (rate limits, overloaded, invalid request, timeout), and faulty multi-format ingestion through the Files API.",
    groups: ["Analyzing failing or degraded integration code and its error output to find the defect", "Defects include", "that does not distinguish Anthropic’s error classes"],
    topics: ["select a correction consistent with documented API error semantics", "mishandled streaming events and terminal-event semantics", "retry and fallback logic", "rate limits, overloaded, invalid request, timeout", "faulty multi-format ingestion through the Files API"] },

  /* ---- Domain 3: Claude Code (8%) ---- */
  "claude-code-operation": { d: "code", name: "Claude Code Operation",
    ja: "Claude Codeの操作",
    descJa: "CLI、デスクトップ、IDE、ウェブ、モバイルの各サーフェスでClaude Codeを正しく操作すること。これには、セッション管理、CLAUDE.mdの階層と優先順位、settings.json、権限モード、ヘッドレスモードとストリーミングモード、組み込みコマンドが含まれます。",
    desc: "Operating Claude Code correctly across the CLI, desktop, IDE, web, and mobile surfaces, including session management, the CLAUDE.md hierarchy and precedence, settings.json, permission modes, headless and streaming modes, and built-in commands.",
    groups: ["Operating Claude Code correctly"],
    topics: ["across the CLI, desktop, IDE, web, and mobile surfaces", "session management", "the CLAUDE.md hierarchy and precedence", "settings.json", "permission modes", "headless and streaming modes", "built-in commands"] },
  "claude-code-extension": { d: "code", name: "Claude Code Customization and Extension",
    ja: "Claude Codeのカスタマイズと拡張",
    descJa: "繰り返し行われるチームのワークフローを分析し、Skill、プラグイン、Rulesファイル、フック、サブエージェント、スラッシュコマンドのうちそのワークフローに適した拡張手段を選択して、その拡張機能を作成し、配布用にパッケージ化すること。",
    desc: "Analyzing a repeatable team workflow to choose the extension mechanism that fits it, whether a Skill, plugin, Rules file, hook, subagent, or slash command, and authoring and packaging that extension for distribution.",
    groups: ["Analyzing a repeatable team workflow", "whether a"],
    topics: ["choose the extension mechanism that fits it", "Skill", "plugin", "Rules file", "hook", "subagent", "slash command", "authoring and packaging that extension for distribution"] },

  /* ---- Domain 4: Eval, Testing, and Debugging (10%) ---- */
  "eval-design": { d: "debug", name: "Evaluation Design",
    ja: "評価の設計",
    descJa: "Claudeアプリケーションまたはコンポーネントについて、定められた品質目標を測定する評価を構築し、妥当性を説明できる指標を選択すること。これには、人間がラベル付けしたデータでキャリブレーション済みのLLM-as-judgeハーネス、ゴールデンセット、回帰テスト、振る舞いのチェックが含まれます。",
    desc: "Constructing an evaluation that measures a stated quality goal for a Claude application or component, including LLM-as-judge harnesses calibrated against human-labeled data, golden sets, regression tests, and behavioral checks, and selecting defensible metrics.",
    groups: ["for a Claude application or component"],
    topics: ["Constructing an evaluation that measures a stated quality goal", "LLM-as-judge harnesses calibrated against human-labeled data", "golden sets", "regression tests", "behavioral checks", "selecting defensible metrics"] },
  "failure-diagnosis": { d: "debug", name: "Failure-Mode Diagnosis",
    ja: "障害モードの診断",
    descJa: "トレースの抜粋または再現結果を分析し、ハルシネーション、拒否、行動不足、コンテキストの喪失、フォーマットのドリフト、一貫性のない出力などの障害モードを特定すること。その原因が統合レイヤーにあるのかモデルの出力にあるのかを切り分け、症状ではなく原因に対処する回復策を選択すること。",
    desc: "Analyzing a trace excerpt or reproduction to identify the failure mode, such as hallucination, refusal, under-acting, context loss, format drift, or inconsistent output; isolating whether it originates in the integration layer or in model output; and selecting a recovery that addresses the cause rather than the symptom.",
    groups: ["such as"],
    topics: ["Analyzing a trace excerpt or reproduction to identify the failure mode", "hallucination", "refusal", "under-acting", "context loss", "format drift", "inconsistent output", "isolating whether it originates in the integration layer or in model output", "selecting a recovery that addresses the cause rather than the symptom"] },

  /* ---- Domain 5: Model Selection and Optimization (12%) ---- */
  "generation-mechanics": { d: "models", name: "Generation Mechanics and Model Options",
    ja: "生成の仕組みとモデルのオプション",
    descJa: "トークン、コンテキストウィンドウ、サンプリングと非決定性、およびアダプティブ思考やエフォートレベルなどのモデルのオプションについての理解を応用し、観察された動作を予測、説明、制御すること。",
    desc: "Applying an understanding of tokens, context windows, sampling and non-determinism, and model options such as adaptive thinking and effort levels to predict, explain, and control an observed behavior.",
    groups: ["Applying an understanding of", "model options such as"],
    topics: ["tokens", "context windows", "sampling and non-determinism", "adaptive thinking", "effort levels", "predict, explain, and control an observed behavior"] },
  "model-tier": { d: "models", name: "Model Tier Selection and Release Planning",
    ja: "モデルティアの選択とリリース計画",
    descJa: "品質、レイテンシ、コストの観点からモデルティアの選択肢をタスクの要件と必須の制約に照らして評価し、選択の根拠を示すとともに、回帰評価を用いてモデルのリリース間での動作の変化に備えた計画を立てること。",
    desc: "Evaluating model tier options across quality, latency, and cost against task requirements and binding constraints, justifying the selection, and planning for behavior change across model releases using regression evaluations.",
    groups: ["Evaluating"],
    topics: ["model tier options across quality, latency, and cost", "against task requirements and binding constraints", "justifying the selection", "planning for behavior change across model releases using regression evaluations"] },
  "cost-optimization": { d: "models", name: "Cost Diagnosis and Optimization",
    ja: "コストの診断と最適化",
    descJa: "使用量またはコストのデータを分析して主要なコスト要因を特定し、プロンプトキャッシュ（単一、階層型、ローリングの各ブレークポイントとチェックポイントの配置）、バッチ処理、トークン予算など、その要因に対処する最適化策を選択して、期待される効果を定量化すること。",
    desc: "Analyzing usage or cost data to identify the dominant cost driver, selecting the optimization that addresses it, such as prompt caching (single, layered, and rolling breakpoints and checkpoint placement), batch processing, or token budgets, and quantifying the expected impact.",
    groups: ["such as prompt caching"],
    topics: ["Analyzing usage or cost data to identify the dominant cost driver", "selecting the optimization that addresses it", "single, layered, and rolling breakpoints and checkpoint placement", "batch processing", "token budgets", "quantifying the expected impact"] },

  /* ---- Domain 6: Prompt and Context Engineering (15%) ---- */
  "context-management": { d: "prompt", name: "Context Management for Long-Running Sessions",
    ja: "長時間実行セッションのコンテキスト管理",
    descJa: "長時間実行されるセッションまたはエージェントにおけるコンテキストの肥大化やドリフトを分析し、コンテキスト圧縮、ツール出力の削減、サブエージェントの分離、新しいセッションを開始する基準など、意図した動作を取り戻す管理手法を選択すること。",
    desc: "Analyzing context bloat or drift in a long-running session or agent and selecting the management technique that restores intended behavior, such as compaction, tool-output pruning, subagent isolation, or criteria for starting a fresh session.",
    groups: ["in a long-running session or agent", "such as"],
    topics: ["Analyzing context bloat or drift", "selecting the management technique that restores intended behavior", "compaction", "tool-output pruning", "subagent isolation", "criteria for starting a fresh session"] },
  "prompt-revision": { d: "prompt", name: "Prompt Revision",
    ja: "プロンプトの改訂",
    descJa: "回帰評価で明らかになった、意図した出力と実際の出力とのギャップを埋めるためにプロンプトを改訂すること。指示の明確さ、システムとユーザーのどちらに配置するか、zero-shot、single-shot、multi-shotの例、出力の制約、入力のサニタイズを用いて、ギャップを解消し、解消された状態を維持します。",
    desc: "Revising a prompt to close a gap between intended and actual output that regression evaluations have exposed, using instruction clarity, system-versus-user placement, zero-, single-, or multi-shot examples, output constraints, and input sanitization, closing the gap and keeping it closed.",
    groups: ["using"],
    topics: ["Revising a prompt to close a gap between intended and actual output that regression evaluations have exposed", "instruction clarity", "system-versus-user placement", "zero-, single-, or multi-shot examples", "output constraints", "input sanitization", "closing the gap and keeping it closed"] },
  "structured-output": { d: "prompt", name: "Structured Output and Defensive Parsing",
    ja: "構造化出力と防御的パース",
    descJa: "厳格なスキーマ検証を伴う構造化出力、レスポンスの検証、自由形式テキストによるフォールバックの防御的パースを適用し、不正な形式や想定外のモデル出力から下流のコードを保護すること。",
    desc: "Applying structured outputs with strict schema validation, response validation, and defensive parsing of free-text fallbacks to protect downstream code from malformed or unexpected model output.",
    groups: ["Applying"],
    topics: ["structured outputs with strict schema validation", "response validation", "defensive parsing of free-text fallbacks", "protect downstream code from malformed or unexpected model output"] },
  "grounding": { d: "prompt", name: "Grounding and Source Citation",
    ja: "グラウンディングと出典の引用",
    descJa: "提供されたドキュメントに基づいて回答をグラウンディングし、その出典を引用し、ドキュメントに答えが含まれていない場合は「not found」を返すリクエストを構築すること。これには、コーパスのサイズ、コスト、鮮度に基づいて、ドキュメント一式をすべてコンテキストに含めるか、関連する箇所のみを検索して取得するかを判断することが含まれます。",
    desc: "Constructing a request that grounds answers in the supplied documents, cites their source, and returns ‘not found’ when the documents do not contain the answer. This includes deciding, based on corpus size, cost, and freshness, whether to supply the full document set in context or retrieve only the relevant passages.",
    groups: ["Constructing a request that", "This includes deciding"],
    topics: ["grounds answers in the supplied documents", "cites their source", "returns ‘not found’ when the documents do not contain the answer", "based on corpus size, cost, and freshness", "whether to supply the full document set in context or retrieve only the relevant passages"] },

  /* ---- Domain 7: Security and Safety (8%) ---- */
  "injection-defense": { d: "security", name: "Prompt Injection and Jailbreak Defense",
    ja: "プロンプトインジェクションとジェイルブレイクへの防御",
    descJa: "信頼できないコンテンツを処理するエージェントについて、プロンプトインジェクションとジェイルブレイクに対する脆弱性を分析し、エージェントの機能を損なうことなくデータ漏えいと意図しないアクションを防ぐ多層的な緩和策を選択すること。",
    desc: "Analyzing the prompt-injection and jailbreak exposure of an agent that processes untrusted content, and selecting layered mitigations that prevent data leakage and unintended actions without breaking the agent’s function.",
    groups: [],
    topics: ["Analyzing the prompt-injection and jailbreak exposure of an agent that processes untrusted content", "selecting layered mitigations", "that prevent data leakage and unintended actions", "without breaking the agent’s function"] },
  "deterministic-guardrails": { d: "security", name: "Deterministic Guardrails and Least Privilege",
    ja: "決定論的なガードレールと最小権限",
    descJa: "ガードレールの多層化、最小権限、および決定論的な強制手段としてのフックを適用し、敵対的な指示を受けた場合でも破壊的なアクションが実行されないようにすること。",
    desc: "Applying guardrail layering, least privilege, and hooks as deterministic enforcement so that destructive actions cannot execute even under adversarial instruction.",
    groups: ["Applying"],
    topics: ["guardrail layering", "least privilege", "hooks as deterministic enforcement", "so that destructive actions cannot execute even under adversarial instruction"] },
  "credentials": { d: "security", name: "API Key and Credential Handling",
    ja: "APIキーと認証情報の取り扱い",
    descJa: "開発環境と本番環境でAnthropicのAPIキーと認証情報を正しく取り扱い、いずれのキーも想定された範囲を超えて露出させないこと。これには、クライアントへの埋め込みではなくサーバー側でのプロキシ、ワークスペース単位のキーと管理者キーの使い分け、環境の分離、ローテーション、アクセスの監視が含まれます。",
    desc: "Handling Anthropic API keys and credentials correctly in development and production, including server-side proxying rather than client embedding, workspace-scoped keys versus admin keys, environment separation, rotation, and access monitoring, without exposing any key beyond its intended scope.",
    groups: ["Handling Anthropic API keys and credentials correctly in development and production"],
    topics: ["server-side proxying rather than client embedding", "workspace-scoped keys versus admin keys", "environment separation", "rotation", "access monitoring", "without exposing any key beyond its intended scope"] },

  /* ---- Domain 8: Tools and MCP (10%) ---- */
  "tool-design": { d: "tools", name: "Tool Design and Response Shaping",
    ja: "ツールの設計とレスポンスの整形",
    descJa: "統合のニーズに応じたツールを実装し、パフォーマンスを考慮してツールセットを構成すること。実装には、関数スキーマ、正しい呼び出しにつながる説明、モデルが最小限で実行可能な結果を受け取れるようにするレスポンスの整形、エラー処理、実行側の選択、承認パターンが含まれます。",
    desc: "Implementing a tool for an integration need: a function schema, a description that drives correct invocation, response shaping so the model receives a minimal and actionable result, error handling, the choice of execution side, and an approval pattern, and assembling the tool set for performance.",
    groups: ["Implementing a tool for an integration need"],
    topics: ["a function schema", "a description that drives correct invocation", "response shaping so the model receives a minimal and actionable result", "error handling", "the choice of execution side", "an approval pattern", "assembling the tool set for performance"] },
  "mcp-server": { d: "tools", name: "MCP Server Development and Integration",
    ja: "MCPサーバーの開発と統合",
    descJa: "MCPサーバーを構築・デプロイし、Claudeアプリケーションとワークフローに統合すること。これには、そのリソース、ツール、プロンプトのほか、トランスポート（stdioまたはHTTP）の選択と認証が含まれます。",
    desc: "Building, deploying, and integrating an MCP server into Claude applications and workflows, including its resources, tools, and prompts, the choice of transport (stdio or HTTP), and authentication.",
    groups: [],
    topics: ["Building, deploying, and integrating an MCP server into Claude applications and workflows", "its resources, tools, and prompts", "the choice of transport (stdio or HTTP)", "authentication"] },
  "mechanism-selection": { d: "tools", name: "Capability Mechanism Selection",
    ja: "機能の提供手段の選択",
    descJa: "機能をどこに配置する必要があるか、誰が保守するか、Claudeがそれをどのように検出して呼び出すかに基づいて、ユースケースに対して組み込みツール、カスタムツール、Skills、MCPサーバーを評価し、選択の根拠を示すこと。",
    desc: "Evaluating built-in tools, custom tools, Skills, and MCP servers for a use case, based on where the capability must live, who maintains it, and how Claude discovers and invokes it, and justifying the selection.",
    groups: ["Evaluating", "for a use case, based on"],
    topics: ["built-in tools, custom tools, Skills, and MCP servers", "where the capability must live", "who maintains it", "how Claude discovers and invokes it", "justifying the selection"] },
};

/** desc から groups と topics を取り除いたあとに残ってよい語（つなぎ）。
 *  ここに無い語が残ったら、項目を取りこぼしている ── check が落とす。 */
export const GLUE = ["including", "and", "or", "to"];

/** どの節がどのトピックを扱うか ＋ 本文の日本語に当てる正規表現。
 *  **ドメインを書くときに足す**（先に書くと、本文の書き方に合わず書き直しになる）。
 *  形: { "<スキルのキー>": { sections: ["節のid", …], topics: { "<topics の原文>": "正規表現" | ["正規表現", …] } } }
 *  正規表現は、そのスキルの sections の本文の中だけで照合する（関係のない節で偶然当たる穴を塞ぐ）。 */
export const COVER = {
  "runtime-selection": {
    sections: ["workflow", "supervisor", "deploy"],
    topics: {
      "whether a workflow or an agentic architecture": "ワークフローか、エージェントか",
      "business requirements, error tolerance, and audit constraints": "業務の要件・エラー許容度・監査上の制約",
      "choosing the orchestrator and subagent decomposition": "オーケストレーター",
      "a self-hosted harness or a managed, sandboxed agent runtime": "Managed Agents",
    },
  },
  "agent-sdk-hooks": {
    sections: ["agentsdk", "harness", "hooks"],
    topics: {
      "Claude Agent SDK agent definitions": "エージェント定義を直す",
      "custom agent loops and harnesses": "カスタムのエージェントループとハーネス",
      "hook configurations so that required actions execute deterministically rather than at the model’s discretion": ["決まった処理はフックで", "フックが効かないとき"],
    },
  },
  "agent-diagnosis": {
    sections: ["loop", "memory", "diagnose"],
    topics: {
      "identify which design pattern is missing or misapplied": "欠けているパターン",
      "tool-use loop termination": "止まる条件",
      "subagent isolation": "サブエージェントの分離",
      "memory": "メモリツール",
      "context-window management": "コンテキストウィンドウの管理",
      "selecting the pattern that corrects the behavior": "直す手",
    },
  },
  "messages-api": {
    sections: ["sdk", "cache", "blocks", "data", "stream", "batch"],
    topics: {
      "message structure": "content ブロック",
      "tool use": "tool_use",
      "streaming": "ストリーミングで受け取る",
      "vision": "画像を読ませる",
      "thinking": "thinking",
      "prompt caching": "キャッシュ",
      "structured output": "構造化出力",
      "stop reasons": "stop_reason",
      "choosing between realtime and batch processing": "すぐ答えが要るか",
    },
  },
  "app-boundary": {
    sections: ["surface", "boundary", "schema", "session"],
    topics: {
      "how Claude interprets instructions on different surfaces": "前から入っている指示",
      "what content crosses the application boundary": "外から来たコンテンツ",
      "whether its schema and session decisions meet the stated requirements": ["要件と突き合わせる", "要件から決める"],
    },
  },
  "config-sdlc": {
    sections: ["config", "version", "ci"],
    topics: {
      "CLAUDE.md files": "CLAUDE.md",
      "settings.json": "settings.json",
      "model version pinning": "モデル ID を指定",
      "prompt versioning": "プロンプトとプラグインのバージョン",
      "plugin dependencies": "dependencies",
      "CI integration": "CI と統合する",
      "assessing how a configuration change affects each environment": "どの環境に届くか",
    },
  },
  "integration-resilience": {
    sections: ["sdk", "errors", "repair"],
    topics: {
      "select a correction consistent with documented API error semantics": "エラーの種類で、次の手を分ける",
      "mishandled streaming events and terminal-event semantics": "message_stop",
      "retry and fallback logic": ["再試行", "フォールバック"],
      "rate limits, overloaded, invalid request, timeout": ["rate_limit_error", "overloaded_error", "invalid_request_error", "timeout_error"],
      "faulty multi-format ingestion through the Files API": "Files API で読ませたファイル",
    },
  },
  "claude-code-operation": {
    sections: ["parts", "run", "places"],
    topics: {
      "across the CLI, desktop, IDE, web, and mobile surfaces": "CLI・デスクトップ・IDE・ウェブ・モバイル",
      "session management": "セッションの続け方",
      "the CLAUDE.md hierarchy and precedence": "CLAUDE.md の階層",
      "settings.json": "settings.json で決めておく",
      "permission modes": "権限モード",
      "headless and streaming modes": ["ヘッドレスモードで動かす", "stream-json"],
      "built-in commands": "/compact",
    },
  },
  "claude-code-extension": {
    sections: ["pickext", "pack"],
    topics: {
      "choose the extension mechanism that fits it": "どの拡張手段にするか",
      "Skill": "Skill",
      "plugin": "plugin",
      "Rules file": "Rules",
      "hook": "hook",
      "subagent": "subagent",
      "slash command": "slash command",
      "authoring and packaging that extension for distribution": "拡張を作って、配布する",
    },
  },
  "eval-design": {
    sections: ["evalgoal", "golden", "judge", "regress"],
    topics: {
      "Constructing an evaluation that measures a stated quality goal": "目標から評価へ",
      "LLM-as-judge harnesses calibrated against human-labeled data": ["LLM-as-judge", "人の採点と合うことを確かめて"],
      "golden sets": "ゴールデンセット",
      "regression tests": "回帰テスト",
      "behavioral checks": "振る舞いのチェック",
      "selecting defensible metrics": "妥当性を説明できる指標",
    },
  },
  "failure-diagnosis": {
    sections: ["modes", "trace"],
    topics: {
      "Analyzing a trace excerpt or reproduction to identify the failure mode": ["障害モード", "トレースの入力をそのまま送り直し"],
      "hallucination": "hallucination",
      "refusal": "refusal",
      "under-acting": "under-acting",
      "context loss": "context loss",
      "format drift": "format drift",
      "inconsistent output": "inconsistent output",
      "isolating whether it originates in the integration layer or in model output": "統合レイヤー.*モデルの出力",
      "selecting a recovery that addresses the cause rather than the symptom": "症状を隠す手と、原因に効く手",
    },
  },
  "generation-mechanics": {
    sections: ["token", "window", "think", "control"],
    topics: {
      "tokens": "トークン",
      "context windows": "context window",
      "sampling and non-determinism": "サンプリングと非決定性",
      "adaptive thinking": "adaptive thinking",
      "effort levels": "effort",
      "predict, explain, and control an observed behavior": ["仕組みで説明する", "変える前に予測する"],
    },
  },
  "model-tier": {
    sections: ["choose"],
    topics: {
      "model tier options across quality, latency, and cost": "品質・レイテンシ・コスト",
      "against task requirements and binding constraints": "必須の制約から絞り",
      "justifying the selection": "選んだ理由",
      "planning for behavior change across model releases using regression evaluations": "乗り換えの計画",
    },
  },
  "cost-optimization": {
    sections: ["cost", "cache", "spend"],
    topics: {
      "Analyzing usage or cost data to identify the dominant cost driver": "主要なコスト要因",
      "selecting the optimization that addresses it": "効く手",
      "single, layered, and rolling breakpoints and checkpoint placement": ["single", "layered", "rolling"],
      "batch processing": "Batch",
      "token budgets": "task_budget",
      "quantifying the expected impact": "効果を見積もって",
    },
  },
  "context-management": {
    sections: ["prune", "isolate", "fresh"],
    topics: {
      "Analyzing context bloat or drift": ["肥大化", "ドリフト"],
      "selecting the management technique that restores intended behavior": "戻す手",
      "compaction": "圧縮（compaction）",
      "tool-output pruning": "削減（tool-output pruning）",
      "subagent isolation": "サブエージェント（subagent）",
      "criteria for starting a fresh session": "始め直す基準",
    },
  },
  "prompt-revision": {
    sections: ["place", "clear", "refine"],
    topics: {
      "Revising a prompt to close a gap between intended and actual output that regression evaluations have exposed": "評価で見つかったギャップを、プロンプトの改訂で埋める",
      "instruction clarity": "はっきり頼む",
      "system-versus-user placement": "指示は system に、材料は user に",
      "zero-, single-, or multi-shot examples": ["zero-shot", "single-shot", "multi-shot"],
      "output constraints": "出力の制約",
      "input sanitization": "入力をサニタイズしてから渡す",
      "closing the gap and keeping it closed": "埋めたギャップがまた開かない",
    },
  },
  "structured-output": {
    sections: ["struct"],
    topics: {
      "structured outputs with strict schema validation": ["output_config.format", "strict: true"],
      "response validation": "形が正しくても、中身は確かめる",
      "defensive parsing of free-text fallbacks": "自由形式テキストで返ってきたときの受け方",
      "protect downstream code from malformed or unexpected model output": "後ろの処理を壊さずに",
    },
  },
  "grounding": {
    sections: ["ground", "cite"],
    topics: {
      "grounds answers in the supplied documents": "ドキュメントに基づいて答えさせる",
      "cites their source": "出典を付けさせ",
      "returns ‘not found’ when the documents do not contain the answer": "ドキュメントに見つからない",
      "based on corpus size, cost, and freshness": ["ドキュメントの量", "コスト", "鮮度"],
      "whether to supply the full document set in context or retrieve only the relevant passages": "全部渡すか、探して渡すか",
    },
  },
  "injection-defense": {
    sections: ["inject", "leak"],
    topics: {
      "Analyzing the prompt-injection and jailbreak exposure of an agent that processes untrusted content": "どこが危ないかを洗い出す",
      "selecting layered mitigations": "緩和策",
      "that prevent data leakage and unintended actions": ["漏らさない", "外へ出す道"],
      "without breaking the agent’s function": "仕事が壊れていないか",
    },
  },
  "deterministic-guardrails": {
    sections: ["layer", "hookstop"],
    topics: {
      "guardrail layering": "ガードレールの多層化",
      "least privilege": "最小権限",
      "hooks as deterministic enforcement": "フック",
      "so that destructive actions cannot execute even under adversarial instruction": ["破られても", "取り返しのつかない操作"],
    },
  },
  "credentials": {
    sections: ["secret"],
    topics: {
      "server-side proxying rather than client embedding": "自分のサーバーを通す",
      "workspace-scoped keys versus admin keys": "Admin API キー",
      "environment separation": "開発・検証・本番",
      "rotation": "替える",
      "access monitoring": "監視する",
      "without exposing any key beyond its intended scope": "キーの届く範囲",
    },
  },
  "tool-design": {
    sections: ["define", "dispatch", "shape", "fail"],
    topics: {
      "a function schema": "input_schema",
      "a description that drives correct invocation": "説明で、正しく呼ばせる",
      "response shaping so the model receives a minimal and actionable result": "次の手の材料",
      "error handling": "is_error",
      "the choice of execution side": "サーバー側",
      "an approval pattern": "承認を挟む",
      "assembling the tool set for performance": "ツールセットをそろえる",
    },
  },
  "mcp-server": {
    sections: ["mcp", "transport"],
    topics: {
      "Building, deploying, and integrating an MCP server into Claude applications and workflows": "作って、アプリにつなぐ",
      "its resources, tools, and prompts": ["Tools", "Resources", "Prompts"],
      "the choice of transport (stdio or HTTP)": "Streamable HTTP",
      "authentication": "認証",
    },
  },
  "mechanism-selection": {
    sections: ["builtin", "extend"],
    topics: {
      "built-in tools, custom tools, Skills, and MCP servers": "組み込みツール・カスタムツール・Skills・MCP",
      "where the capability must live": "どこに置くか",
      "who maintains it": "誰が保守するか",
      "how Claude discovers and invokes it": "どう見つけて使うか",
      "justifying the selection": "選んだ理由を",
    },
  },
};

/** 6. How to Prepare ─ 原文の項目。k は表の1列目の短いラベル、ja は要旨、sections は対応する節（〈受験の準備〉に差し込む） */
export const PREPARE = [
  { k: "自己評価", ja: "ブループリント（§5）を読み、スキルごとに自分の理解を確かめる。トップの表の「扱う項」から各項へ戻れる",
    en: "Study the exam blueprint in Section 5 and self-assess against each objective", sections: [] },
  { k: "公式を読む", ja: "API・Agent SDK・Managed Agents・Claude Code・MCP の公式ドキュメントと技術記事を読む。Anthropic の API と、他社のクラウド経由との違いも見ておく",
    en: "Review official Anthropic documentation and engineering guidance for the Claude Developer Platform (Messages API, Claude Agent SDK, and Claude Managed Agents), Claude Code (including Skills, plugins, Rules files, hooks, and subagents), and MCP, as well as the differences between first-party API and cloud-platform deployments", sections: ["blocks", "data", "agentsdk", "deploy", "pickext", "mcp"] },
  { k: "1つ作る", ja: "ツールを使うエージェントかワークフローを1つ作って出す。カスタムツールか MCP サーバー・構造化出力・キャッシュ・ゴールデンセットでの評価・決定論的なガードレールを入れる",
    en: "Build and ship at least one tool-using Claude agent or workflow, with the Claude Agent SDK or a custom harness, that includes custom tools or an MCP server, structured outputs, prompt caching, an evaluation run against a golden set, and deterministic guardrails", sections: ["agentsdk", "harness", "define", "struct", "cache", "golden", "hookstop"] },
  { k: "練習する", ja: "アーキテクチャの判断・Messages API のやり取りの読み書き・トレースとエラーからの診断・LLM-as-judge のキャリブレーション・キャッシュのブレークポイント・プロンプトの改訂・グラウンディング・提供手段の選択を、手を動かして練習する",
    en: "Practice the Foundations competencies: deciding between workflow and agentic architectures, reading and writing correct Messages API interactions, diagnosing integration and agent failures from traces and error output, calibrating an LLM-as-judge evaluator against human labels, placing prompt-cache breakpoints, revising a failing prompt, grounding answers in supplied documents, and selecting the right capability mechanism among tools, Skills, and MCP", sections: ["workflow", "blocks", "repair", "diagnose", "judge", "cache", "refine", "ground", "extend"] },
  { k: "例題を解く", ja: "例題（§7）を解き、設問の形に慣れる",
    en: "Complete the sample questions in Section 7 to familiarize yourself with item style", sections: ["samples"] },
];

/** 7. Sample Questions ─ 公式の例題3問（どれも4択で、正解はすべて B）。
 *  **設問文・選択肢・解説の訳は持たない。** 公式の例題そのものなので、訳して載せない。
 *  ここに持つのは「何を問うているか」「誤答がどの型か」「どの節に戻ればよいか」だけ。
 *
 *  TRAPS は、3問9個の誤答を**公式の解説の言葉で**分類したもの（en は解説の原文）。
 *  件数は SAMPLES から導出する（ここに書かない）。 */
export const TRAPS = {
  mask:  { ja: "症状を隠すだけ",
           sign: "上限を上げて起きにくくする／機能をやめて見えなくする／逃げ道のツールを足す",
           why: "回数が減ったり見えなくなったりするだけで、<b>原因はそのまま残る</b>",
           en: "reduces how often truncation occurs but does not detect it" },
  lever: { ja: "効かないつまみを回す",
           sign: "一度も当たらないキャッシュの寿命を延ばす／ツールの使用を強制する",
           why: "動かしているのは、<b>壊れている所とは別のつまみ</b>",
           en: "cannot help entries that are never matched" },
  cond:  { ja: "条件を破って得をする",
           sign: "小さいモデルに替える／プロンプトを削る",
           why: "コストは下がるが、設問の<b>「動作を変えずに」という条件を破る</b>",
           en: "changes behavior and quality" },
  retry: { ja: "種類を取り違える",
           sign: "短い応答が来たら、間を空けて再試行する",
           why: "何度送っても同じ所で止まるものを、<b>一時的な失敗として扱っている</b>",
           en: "treats a deterministic stop condition as a transient failure" },
  ask:   { ja: "離れた所で頼む",
           sign: "<code>system</code> に「いつも〜すること」と書き足す",
           why: "一般的なお願いは、<b>問題の起きている場所（ツールの説明）を直すより弱い</b>",
           en: "is weaker than guidance attached to the tool itself" },
};

/** 3問。d は原文のラベルのドメイン、answer は正解の記号、traps は誤答3つの型（A・C・D の順）、
 *  sections は間違えたときの戻り先。 */
export const SAMPLES = [
  { n: 1, d: "apps",   answer: "B", ja: "ストリーミングで受けた長い答えが、途中で切れたまま完了に見える",   traps: ["mask", "mask", "retry"], sections: ["stream", "repair"] },
  { n: 2, d: "models", answer: "B", ja: "キャッシュを付けたのに読み取りが起きず、コストが下がらない", traps: ["lever", "cond", "cond"], sections: ["cache", "spend"] },
  { n: 3, d: "tools",  answer: "B", ja: "ツールの引数に、ID ではなく名前が入ってしまう",             traps: ["ask", "lever", "mask"],  sections: ["define", "fail"] },
];

/** 7. Sample Questions の設問文から抜いた、**正解を決める限定語**。
 *  訳ではなく「何を要求しているか」を書く ── ここを取り違えると、妥当な選択肢でも誤答になる。 */
export const QUALIFIERS = [
  { en: "Which change <b>most directly fixes the defect</b>?", ja: "不具合をいちばん直接直すのは", note: "起きにくくする手や見えなくする手ではなく、<b>原因そのものを直す手</b>を選ぶ" },
  { en: "Which change produces the <b>largest cost reduction without changing the model’s behavior</b>?", ja: "モデルの動作を変えずに、コストがいちばん下がるのは", note: "<b>条件（動作を変えない）を満たすものだけを残してから</b>、効果の大きさで比べる" },
  { en: "Which revision <b>most reliably corrects the behavior</b>?", ja: "動作をいちばん確実に正すのは", note: "頼むだけの手より、<b>Claude が判断するときに読む場所（ツールの説明や形）を直す手</b>が勝つ" },
];

/** 公式の英語 ⇄ 公式の日本語。**どちらもガイドの原文（DOMAINS・SKILLS・PREPARE・QUOTES）からしか取らない。**
 *  ja は日本語版の表記のまま（表示のときに和文と英数字の間を空ける）。教材の言い添えは note に分ける。
 *  d は所属ドメイン（DOMAINS のキー）。 */
export const GLOSSARY = [
  { d: "agents", en: "a workflow or an agentic architecture", ja: "ワークフロー型アーキテクチャとエージェント型アーキテクチャ" },
  { d: "agents", en: "error tolerance", ja: "エラー許容度" },
  { d: "agents", en: "audit constraints", ja: "監査上の制約" },
  { d: "agents", en: "orchestrator", ja: "オーケストレーター", note: "仕事を割って任せ、まとめる側" },
  { d: "agents", en: "subagent decomposition", ja: "サブエージェントへの分割方法" },
  { d: "agents", en: "self-hosted harness", ja: "セルフホスト型のハーネス", note: "自分の基盤で動かす" },
  { d: "agents", en: "managed, sandboxed agent runtime", ja: "マネージドでサンドボックス化されたエージェントランタイム", note: "Managed Agents のように、任せて動かす" },
  { d: "agents", en: "agent definitions", ja: "エージェント定義" },
  { d: "agents", en: "execute deterministically", ja: "決定論的に実行", note: "毎回必ず同じように動くこと" },
  { d: "agents", en: "at the model’s discretion", ja: "モデルの裁量" },
  { d: "agents", en: "misbehaving agent", ja: "想定どおりに動作しないエージェント" },
  { d: "agents", en: "tool-use loop termination", ja: "ツール使用ループの終了" },
  { d: "agents", en: "subagent isolation", ja: "サブエージェントの分離" },
  { d: "agents", en: "memory", ja: "メモリ", note: "会話の外に残すメモ" },
  { d: "agents", en: "context-window management", ja: "コンテキストウィンドウの管理" },

  { d: "apps", en: "message structure", ja: "メッセージ構造" },
  { d: "apps", en: "streaming", ja: "ストリーミング" },
  { d: "apps", en: "vision", ja: "ビジョン", note: "画像の入力" },
  { d: "apps", en: "stop reasons", ja: "停止理由", note: "<code>stop_reason</code>" },
  { d: "apps", en: "realtime and batch processing", ja: "リアルタイム処理とバッチ処理" },
  { d: "apps", en: "different surfaces", ja: "サーフェス", note: "CLI・ウェブ・API のように、Claude を使う場所" },
  { d: "apps", en: "application boundary", ja: "アプリケーション境界" },
  { d: "apps", en: "configuration artifacts", ja: "設定ファイル類" },
  { d: "apps", en: "model version pinning", ja: "モデルバージョンの固定" },
  { d: "apps", en: "prompt versioning", ja: "プロンプトのバージョン管理" },
  { d: "apps", en: "plugin dependencies", ja: "プラグインの依存関係" },
  { d: "apps", en: "CI integration", ja: "CIとの統合" },
  { d: "apps", en: "terminal-event semantics", ja: "終端イベントのセマンティクス", note: "終わりを表すイベントの意味" },
  { d: "apps", en: "retry and fallback logic", ja: "再試行とフォールバックのロジック" },
  { d: "apps", en: "error classes", ja: "エラークラス" },
  { d: "apps", en: "rate limits", ja: "レート制限", note: "429" },
  { d: "apps", en: "overloaded", ja: "過負荷", note: "529" },
  { d: "apps", en: "multi-format ingestion", ja: "複数形式の取り込み" },

  { d: "code", en: "hierarchy and precedence", ja: "階層と優先順位" },
  { d: "code", en: "permission modes", ja: "権限モード" },
  { d: "code", en: "headless and streaming modes", ja: "ヘッドレスモードとストリーミングモード", note: "<code>claude -p</code> と <code>stream-json</code>" },
  { d: "code", en: "built-in commands", ja: "組み込みコマンド" },
  { d: "code", en: "repeatable team workflow", ja: "繰り返し行われるチームのワークフロー" },
  { d: "code", en: "extension mechanism", ja: "拡張手段" },
  { d: "code", en: "packaging that extension for distribution", ja: "配布用にパッケージ化" },

  { d: "debug", en: "stated quality goal", ja: "定められた品質目標" },
  { d: "debug", en: "LLM-as-judge", ja: "LLM-as-judge", note: "LLM に採点させる評価" },
  { d: "debug", en: "calibrated against human-labeled data", ja: "人間がラベル付けしたデータでキャリブレーション", note: "人の採点と合うことを確かめ、合わせること" },
  { d: "debug", en: "golden sets", ja: "ゴールデンセット", note: "正解を付けた評価の例" },
  { d: "debug", en: "regression tests", ja: "回帰テスト", note: "できていたことが壊れていないかのテスト" },
  { d: "debug", en: "behavioral checks", ja: "振る舞いのチェック" },
  { d: "debug", en: "defensible metrics", ja: "妥当性を説明できる指標" },
  { d: "debug", en: "failure mode", ja: "障害モード" },
  { d: "debug", en: "hallucination", ja: "ハルシネーション", note: "事実でない、もっともらしい出力" },
  { d: "debug", en: "refusal", ja: "拒否" },
  { d: "debug", en: "under-acting", ja: "行動不足", note: "するべきことをしない" },
  { d: "debug", en: "context loss", ja: "コンテキストの喪失" },
  { d: "debug", en: "format drift", ja: "フォーマットのドリフト", note: "決めた形から外れていくこと" },
  { d: "debug", en: "integration layer", ja: "統合レイヤー", note: "アプリがつなぎ込んでいる側" },
  { d: "debug", en: "the cause rather than the symptom", ja: "症状ではなく原因" },

  { d: "models", en: "context windows", ja: "コンテキストウィンドウ", note: "一度に扱えるトークンの上限" },
  { d: "models", en: "sampling and non-determinism", ja: "サンプリングと非決定性", note: "確率に従って選ぶので、同じ入力でも出力が変わる" },
  { d: "models", en: "adaptive thinking", ja: "アダプティブ思考", note: "考える量をモデルが決める方式" },
  { d: "models", en: "effort levels", ja: "エフォートレベル", note: "<code>effort</code> の段階" },
  { d: "models", en: "model tier", ja: "モデルティア", note: "Opus・Sonnet・Haiku のような段階" },
  { d: "models", en: "binding constraints", ja: "必須の制約" },
  { d: "models", en: "behavior change across model releases", ja: "モデルのリリース間での動作の変化" },
  { d: "models", en: "regression evaluations", ja: "回帰評価", note: "前のバージョンと比べる評価" },
  { d: "models", en: "dominant cost driver", ja: "主要なコスト要因" },
  { d: "models", en: "breakpoints", ja: "ブレークポイント", note: "キャッシュの区切り" },
  { d: "models", en: "token budgets", ja: "トークン予算" },
  { d: "models", en: "quantifying the expected impact", ja: "期待される効果を定量化" },

  { d: "prompt", en: "context bloat or drift", ja: "コンテキストの肥大化やドリフト" },
  { d: "prompt", en: "compaction", ja: "コンテキスト圧縮", note: "会話を要約に置き換えること" },
  { d: "prompt", en: "tool-output pruning", ja: "ツール出力の削減" },
  { d: "prompt", en: "criteria for starting a fresh session", ja: "新しいセッションを開始する基準" },
  { d: "prompt", en: "system-versus-user placement", ja: "システムとユーザーのどちらに配置するか" },
  { d: "prompt", en: "multi-shot examples", ja: "multi-shotの例", note: "例をいくつも見せる" },
  { d: "prompt", en: "output constraints", ja: "出力の制約" },
  { d: "prompt", en: "input sanitization", ja: "入力のサニタイズ", note: "渡す前に入力を整えること" },
  { d: "prompt", en: "strict schema validation", ja: "厳格なスキーマ検証" },
  { d: "prompt", en: "response validation", ja: "レスポンスの検証" },
  { d: "prompt", en: "defensive parsing", ja: "防御的パース", note: "壊れた出力に備えた読み取り" },
  { d: "prompt", en: "grounds answers in the supplied documents", ja: "提供されたドキュメントに基づいて回答をグラウンディング" },
  { d: "prompt", en: "cites their source", ja: "出典を引用" },
  { d: "prompt", en: "corpus size, cost, and freshness", ja: "コーパスのサイズ、コスト、鮮度" },
  { d: "prompt", en: "relevant passages", ja: "関連する箇所" },

  { d: "security", en: "prompt-injection and jailbreak exposure", ja: "プロンプトインジェクションとジェイルブレイクに対する脆弱性" },
  { d: "security", en: "untrusted content", ja: "信頼できないコンテンツ" },
  { d: "security", en: "layered mitigations", ja: "多層的な緩和策" },
  { d: "security", en: "data leakage", ja: "データ漏えい" },
  { d: "security", en: "guardrail layering", ja: "ガードレールの多層化" },
  { d: "security", en: "least privilege", ja: "最小権限" },
  { d: "security", en: "deterministic enforcement", ja: "決定論的な強制手段" },
  { d: "security", en: "destructive actions", ja: "破壊的なアクション" },
  { d: "security", en: "adversarial instruction", ja: "敵対的な指示" },
  { d: "security", en: "server-side proxying", ja: "サーバー側でのプロキシ", note: "自分のサーバーを通し、キーを配らない" },
  { d: "security", en: "client embedding", ja: "クライアントへの埋め込み" },
  { d: "security", en: "workspace-scoped keys", ja: "ワークスペース単位のキー" },
  { d: "security", en: "admin keys", ja: "管理者キー", note: "Admin API キー" },
  { d: "security", en: "environment separation", ja: "環境の分離" },
  { d: "security", en: "rotation", ja: "ローテーション", note: "キーを定期的に替えること" },
  { d: "security", en: "access monitoring", ja: "アクセスの監視" },

  { d: "tools", en: "function schema", ja: "関数スキーマ" },
  { d: "tools", en: "drives correct invocation", ja: "正しい呼び出しにつながる説明" },
  { d: "tools", en: "response shaping", ja: "レスポンスの整形" },
  { d: "tools", en: "minimal and actionable result", ja: "最小限で実行可能な結果", note: "必要なだけで、次の手につながる" },
  { d: "tools", en: "execution side", ja: "実行側", note: "クライアント側か、サーバー側か" },
  { d: "tools", en: "approval pattern", ja: "承認パターン" },
  { d: "tools", en: "choice of transport (stdio or HTTP)", ja: "トランスポート（stdioまたはHTTP）の選択" },
  { d: "tools", en: "where the capability must live", ja: "機能をどこに配置する必要があるか" },
  { d: "tools", en: "how Claude discovers and invokes it", ja: "Claudeがそれをどのように検出して呼び出すか" },
];

/** 原文の行のうち、GLOSSARY や TERMS の出どころになったもので、SKILLS 以外の章にあるもの（**原文のまま**）。 */
export const QUOTES = [];

/** 公式の日本語の用語のうち、本文で英語を添えるもの。
 *  本文には `<span data-en="コンテキストウィンドウ"></span>` の目印だけを置き、reindex が「コンテキストウィンドウ（context window）」に展開する。
 *  **HTML に手で書かない。** 日本語も英語も原文からしか取らない。 */
export const TERMS = {
  "コンテキストウィンドウ": "context window",
  "ブレークポイント":       "breakpoint",
  "ツール出力の削減":       "tool-output pruning",
  "コンテキスト圧縮":       "compaction",
  "サブエージェント":       "subagent",
  "オーケストレーター":     "orchestrator",
  "ツール使用ループ":       "tool-use loop",
  "決定論的":             "deterministic",
  "ジェイルブレイク":       "jailbreak",
  "プロンプトインジェクション": "prompt injection",
  "最小権限":             "least privilege",
  "モデルティア":          "model tier",
  "回帰テスト":            "regression tests",
  "振る舞いのチェック":     "behavioral checks",
  "キャリブレーション":     "calibrated",
  "障害モード":            "failure mode",
};

/** 節の「登場人物」。本文に `<p class="cast" data-cast="app,claude"></p>` と置くと
 *  reindex が「アプリ → Claude」に展開する。**HTML に名前を手で書かない。**
 *  side は色の規約に合わせる ── **アプリ側＝青／モデル側＝琥珀**、外にいる人は中立。 */
export const CAST = {
  app:    { ja: "アプリ",       side: "blue" },
  dev:    { ja: "開発者",       side: "blue" },
  cc:     { ja: "Claude Code", side: "blue" },
  tool:   { ja: "ツール",       side: "blue" },
  mcp:    { ja: "MCP サーバー",   side: "blue" },
  hook:   { ja: "フック",       side: "blue" },
  claude: { ja: "Claude",      side: "amber" },
  parent: { ja: "親",          side: "amber" },
  child:  { ja: "サブエージェント",          side: "amber" },
  judge:  { ja: "評価器の Claude", side: "amber" },
  human:  { ja: "人",          side: "neutral" },
};

/* ---------- 導出 ─ ここから先は計算。手で書かない ---------- */

/** 最大剰余法。total を重み（整数）の比で配り、**合計を必ず total にそろえる**。
 *  同点のときは定義順（先にあるほう）に1を足す。整数だけで計算する（浮動小数の誤差を持ち込まない）。 */
export const apportion = (total, weights) => {
  const sum = weights.reduce((a, b) => a + b, 0);
  const raw = weights.map(w => total * w);
  const out = raw.map(r => Math.floor(r / sum));
  const left = total - out.reduce((a, b) => a + b, 0);
  raw.map((r, i) => [r % sum, i])
     .sort((a, b) => b[0] - a[0] || a[1] - b[1])
     .slice(0, left)
     .forEach(([, i]) => { out[i]++; });
  return out;
};

/** total 問を、ドメインの重みで配る。{ agents: 12, apps: 14, … }
 *  模擬試験は EXAM.items 問（採点外も含む総数）、配点の図は EXAM.scored 問（原文の割合が指す分母）で呼ぶ。 */
export const domainItems = (total) => {
  const keys = Object.keys(DOMAINS);
  const n = apportion(total, keys.map(k => DOMAINS[k].w));
  return Object.fromEntries(keys.map((k, i) => [k, n[i]]));
};

/** 設問 total 問を、まずドメインの重みで、次にドメインの中のスキルへ均等に配る。
 *  { "runtime-selection": 5, … }。**均等は教材の都合** ── v1.1 にスキルごとの重みは無い。 */
export const skillQuiz = (total) => {
  const byDomain = domainItems(total);
  return Object.fromEntries(Object.keys(DOMAINS).flatMap(d => {
    const ks = Object.keys(SKILLS).filter(k => SKILLS[k].d === d);
    const n = apportion(byDomain[d], ks.map(() => 1));
    return ks.map((k, i) => [k, n[i]]);
  }));
};

/** 重み（0.1% 単位）を表示用の文字列に。170 → "17%"（原文と同じ書き方） */
export const pct = (w) => `${w / 10}%`;

/** 公式の日本語版は和文と英字を詰めて書く（「Messages APIの仕組み」）。教材の表記に合わせて間を空ける */
export const spaced = (s) => s
  .replace(/([ぁ-んァ-ヶー一-龠々])([A-Za-z])/g, '$1 $2')
  .replace(/([A-Za-z])([ぁ-んァ-ヶー一-龠々])/g, '$1 $2');
