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
  // 公式の日本語版。**照合と札・対訳の英語は英語版だけを使う**（こちらは読み手への案内用）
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
 *  原文の割合は「**採点される**問のおおよその割合」。並びは原文どおりアルファベット順。**読む順は site.mjs**。 */
export const DOMAINS = {
  agents:   { n: 1, en: "Agents and Workflows",             w: 170 },
  apps:     { n: 2, en: "Applications and Integration",     w: 200 },
  code:     { n: 3, en: "Claude Code",                      w:  80 },
  debug:    { n: 4, en: "Eval, Testing, and Debugging",     w: 100 },
  models:   { n: 5, en: "Model Selection and Optimization", w: 120 },
  prompt:   { n: 6, en: "Prompt and Context Engineering",   w: 150 },
  security: { n: 7, en: "Security and Safety",              w:  80 },
  tools:    { n: 8, en: "Tools and MCP",                    w: 100 },
};

/** 5. Detailed objectives by domain ─ 24スキル。並びは原文どおり。
 *
 *    d        … 所属ドメイン（DOMAINS のキー）
 *    name     … 原文の名前（訳さない）
 *    desc     … 原文の説明文そのもの（改行だけ詰めた）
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
    desc: "Evaluating whether a workflow or an agentic architecture fits a set of business requirements, error tolerance, and audit constraints. This includes choosing the orchestrator and subagent decomposition and selecting the execution environment: a self-hosted harness or a managed, sandboxed agent runtime.",
    groups: ["Evaluating", "fits a set of", "This includes", "selecting the execution environment"],
    topics: ["whether a workflow or an agentic architecture", "business requirements, error tolerance, and audit constraints", "choosing the orchestrator and subagent decomposition", "a self-hosted harness or a managed, sandboxed agent runtime"] },
  "agent-sdk-hooks": { d: "agents", name: "Agent SDK Construction and Hooks",
    desc: "Building and correcting Claude Agent SDK agent definitions, custom agent loops and harnesses, and hook configurations so that required actions execute deterministically rather than at the model’s discretion.",
    groups: ["Building and correcting"],
    topics: ["Claude Agent SDK agent definitions", "custom agent loops and harnesses", "hook configurations so that required actions execute deterministically rather than at the model’s discretion"] },
  "agent-diagnosis": { d: "agents", name: "Agent Pattern Diagnosis",
    desc: "Analyzing a trace or description of a misbehaving agent to identify which design pattern is missing or misapplied, such as tool-use loop termination, subagent isolation, memory, or context-window management, and selecting the pattern that corrects the behavior.",
    groups: ["Analyzing a trace or description of a misbehaving agent", "such as"],
    topics: ["identify which design pattern is missing or misapplied", "tool-use loop termination", "subagent isolation", "memory", "context-window management", "selecting the pattern that corrects the behavior"] },

  /* ---- Domain 2: Applications and Integration (20%) ---- */
  "messages-api": { d: "apps", name: "Messages API Mechanics",
    desc: "Applying Messages API mechanics in application code and API requests, including message structure, tool use, streaming, vision, thinking, prompt caching, structured output, and stop reasons, to produce the intended behavior, and choosing between realtime and batch processing.",
    groups: ["Applying Messages API mechanics in application code and API requests", "to produce the intended behavior"],
    topics: ["message structure", "tool use", "streaming", "vision", "thinking", "prompt caching", "structured output", "stop reasons", "choosing between realtime and batch processing"] },
  "app-boundary": { d: "apps", name: "Application Boundary and Surface Behavior",
    desc: "Evaluating an application design for how Claude interprets instructions on different surfaces, what content crosses the application boundary, and whether its schema and session decisions meet the stated requirements.",
    groups: ["Evaluating an application design for"],
    topics: ["how Claude interprets instructions on different surfaces", "what content crosses the application boundary", "whether its schema and session decisions meet the stated requirements"] },
  "config-sdlc": { d: "apps", name: "Configuration and SDLC Integration",
    desc: "Determining the correct configuration for a Claude system from its configuration artifacts and SDLC context, including CLAUDE.md files, settings.json, model version pinning, prompt versioning, plugin dependencies, and CI integration, and assessing how a configuration change affects each environment.",
    groups: ["Determining the correct configuration for a Claude system from its configuration artifacts and SDLC context"],
    topics: ["CLAUDE.md files", "settings.json", "model version pinning", "prompt versioning", "plugin dependencies", "CI integration", "assessing how a configuration change affects each environment"] },
  "integration-resilience": { d: "apps", name: "Integration Resilience",
    desc: "Analyzing failing or degraded integration code and its error output to find the defect and select a correction consistent with documented API error semantics. Defects include mishandled streaming events and terminal-event semantics, retry and fallback logic that does not distinguish Anthropic’s error classes (rate limits, overloaded, invalid request, timeout), and faulty multi-format ingestion through the Files API.",
    groups: ["Analyzing failing or degraded integration code and its error output to find the defect", "Defects include", "that does not distinguish Anthropic’s error classes"],
    topics: ["select a correction consistent with documented API error semantics", "mishandled streaming events and terminal-event semantics", "retry and fallback logic", "rate limits, overloaded, invalid request, timeout", "faulty multi-format ingestion through the Files API"] },

  /* ---- Domain 3: Claude Code (8%) ---- */
  "claude-code-operation": { d: "code", name: "Claude Code Operation",
    desc: "Operating Claude Code correctly across the CLI, desktop, IDE, web, and mobile surfaces, including session management, the CLAUDE.md hierarchy and precedence, settings.json, permission modes, headless and streaming modes, and built-in commands.",
    groups: ["Operating Claude Code correctly"],
    topics: ["across the CLI, desktop, IDE, web, and mobile surfaces", "session management", "the CLAUDE.md hierarchy and precedence", "settings.json", "permission modes", "headless and streaming modes", "built-in commands"] },
  "claude-code-extension": { d: "code", name: "Claude Code Customization and Extension",
    desc: "Analyzing a repeatable team workflow to choose the extension mechanism that fits it, whether a Skill, plugin, Rules file, hook, subagent, or slash command, and authoring and packaging that extension for distribution.",
    groups: ["Analyzing a repeatable team workflow", "whether a"],
    topics: ["choose the extension mechanism that fits it", "Skill", "plugin", "Rules file", "hook", "subagent", "slash command", "authoring and packaging that extension for distribution"] },

  /* ---- Domain 4: Eval, Testing, and Debugging (10%) ---- */
  "eval-design": { d: "debug", name: "Evaluation Design",
    desc: "Constructing an evaluation that measures a stated quality goal for a Claude application or component, including LLM-as-judge harnesses calibrated against human-labeled data, golden sets, regression tests, and behavioral checks, and selecting defensible metrics.",
    groups: ["for a Claude application or component"],
    topics: ["Constructing an evaluation that measures a stated quality goal", "LLM-as-judge harnesses calibrated against human-labeled data", "golden sets", "regression tests", "behavioral checks", "selecting defensible metrics"] },
  "failure-diagnosis": { d: "debug", name: "Failure-Mode Diagnosis",
    desc: "Analyzing a trace excerpt or reproduction to identify the failure mode, such as hallucination, refusal, under-acting, context loss, format drift, or inconsistent output; isolating whether it originates in the integration layer or in model output; and selecting a recovery that addresses the cause rather than the symptom.",
    groups: ["such as"],
    topics: ["Analyzing a trace excerpt or reproduction to identify the failure mode", "hallucination", "refusal", "under-acting", "context loss", "format drift", "inconsistent output", "isolating whether it originates in the integration layer or in model output", "selecting a recovery that addresses the cause rather than the symptom"] },

  /* ---- Domain 5: Model Selection and Optimization (12%) ---- */
  "generation-mechanics": { d: "models", name: "Generation Mechanics and Model Options",
    desc: "Applying an understanding of tokens, context windows, sampling and non-determinism, and model options such as adaptive thinking and effort levels to predict, explain, and control an observed behavior.",
    groups: ["Applying an understanding of", "model options such as"],
    topics: ["tokens", "context windows", "sampling and non-determinism", "adaptive thinking", "effort levels", "predict, explain, and control an observed behavior"] },
  "model-tier": { d: "models", name: "Model Tier Selection and Release Planning",
    desc: "Evaluating model tier options across quality, latency, and cost against task requirements and binding constraints, justifying the selection, and planning for behavior change across model releases using regression evaluations.",
    groups: ["Evaluating"],
    topics: ["model tier options across quality, latency, and cost", "against task requirements and binding constraints", "justifying the selection", "planning for behavior change across model releases using regression evaluations"] },
  "cost-optimization": { d: "models", name: "Cost Diagnosis and Optimization",
    desc: "Analyzing usage or cost data to identify the dominant cost driver, selecting the optimization that addresses it, such as prompt caching (single, layered, and rolling breakpoints and checkpoint placement), batch processing, or token budgets, and quantifying the expected impact.",
    groups: ["such as prompt caching"],
    topics: ["Analyzing usage or cost data to identify the dominant cost driver", "selecting the optimization that addresses it", "single, layered, and rolling breakpoints and checkpoint placement", "batch processing", "token budgets", "quantifying the expected impact"] },

  /* ---- Domain 6: Prompt and Context Engineering (15%) ---- */
  "context-management": { d: "prompt", name: "Context Management for Long-Running Sessions",
    desc: "Analyzing context bloat or drift in a long-running session or agent and selecting the management technique that restores intended behavior, such as compaction, tool-output pruning, subagent isolation, or criteria for starting a fresh session.",
    groups: ["in a long-running session or agent", "such as"],
    topics: ["Analyzing context bloat or drift", "selecting the management technique that restores intended behavior", "compaction", "tool-output pruning", "subagent isolation", "criteria for starting a fresh session"] },
  "prompt-revision": { d: "prompt", name: "Prompt Revision",
    desc: "Revising a prompt to close a gap between intended and actual output that regression evaluations have exposed, using instruction clarity, system-versus-user placement, zero-, single-, or multi-shot examples, output constraints, and input sanitization, closing the gap and keeping it closed.",
    groups: ["using"],
    topics: ["Revising a prompt to close a gap between intended and actual output that regression evaluations have exposed", "instruction clarity", "system-versus-user placement", "zero-, single-, or multi-shot examples", "output constraints", "input sanitization", "closing the gap and keeping it closed"] },
  "structured-output": { d: "prompt", name: "Structured Output and Defensive Parsing",
    desc: "Applying structured outputs with strict schema validation, response validation, and defensive parsing of free-text fallbacks to protect downstream code from malformed or unexpected model output.",
    groups: ["Applying"],
    topics: ["structured outputs with strict schema validation", "response validation", "defensive parsing of free-text fallbacks", "protect downstream code from malformed or unexpected model output"] },
  "grounding": { d: "prompt", name: "Grounding and Source Citation",
    desc: "Constructing a request that grounds answers in the supplied documents, cites their source, and returns ‘not found’ when the documents do not contain the answer. This includes deciding, based on corpus size, cost, and freshness, whether to supply the full document set in context or retrieve only the relevant passages.",
    groups: ["Constructing a request that", "This includes deciding"],
    topics: ["grounds answers in the supplied documents", "cites their source", "returns ‘not found’ when the documents do not contain the answer", "based on corpus size, cost, and freshness", "whether to supply the full document set in context or retrieve only the relevant passages"] },

  /* ---- Domain 7: Security and Safety (8%) ---- */
  "injection-defense": { d: "security", name: "Prompt Injection and Jailbreak Defense",
    desc: "Analyzing the prompt-injection and jailbreak exposure of an agent that processes untrusted content, and selecting layered mitigations that prevent data leakage and unintended actions without breaking the agent’s function.",
    groups: [],
    topics: ["Analyzing the prompt-injection and jailbreak exposure of an agent that processes untrusted content", "selecting layered mitigations", "that prevent data leakage and unintended actions", "without breaking the agent’s function"] },
  "deterministic-guardrails": { d: "security", name: "Deterministic Guardrails and Least Privilege",
    desc: "Applying guardrail layering, least privilege, and hooks as deterministic enforcement so that destructive actions cannot execute even under adversarial instruction.",
    groups: ["Applying"],
    topics: ["guardrail layering", "least privilege", "hooks as deterministic enforcement", "so that destructive actions cannot execute even under adversarial instruction"] },
  "credentials": { d: "security", name: "API Key and Credential Handling",
    desc: "Handling Anthropic API keys and credentials correctly in development and production, including server-side proxying rather than client embedding, workspace-scoped keys versus admin keys, environment separation, rotation, and access monitoring, without exposing any key beyond its intended scope.",
    groups: ["Handling Anthropic API keys and credentials correctly in development and production"],
    topics: ["server-side proxying rather than client embedding", "workspace-scoped keys versus admin keys", "environment separation", "rotation", "access monitoring", "without exposing any key beyond its intended scope"] },

  /* ---- Domain 8: Tools and MCP (10%) ---- */
  "tool-design": { d: "tools", name: "Tool Design and Response Shaping",
    desc: "Implementing a tool for an integration need: a function schema, a description that drives correct invocation, response shaping so the model receives a minimal and actionable result, error handling, the choice of execution side, and an approval pattern, and assembling the tool set for performance.",
    groups: ["Implementing a tool for an integration need"],
    topics: ["a function schema", "a description that drives correct invocation", "response shaping so the model receives a minimal and actionable result", "error handling", "the choice of execution side", "an approval pattern", "assembling the tool set for performance"] },
  "mcp-server": { d: "tools", name: "MCP Server Development and Integration",
    desc: "Building, deploying, and integrating an MCP server into Claude applications and workflows, including its resources, tools, and prompts, the choice of transport (stdio or HTTP), and authentication.",
    groups: [],
    topics: ["Building, deploying, and integrating an MCP server into Claude applications and workflows", "its resources, tools, and prompts", "the choice of transport (stdio or HTTP)", "authentication"] },
  "mechanism-selection": { d: "tools", name: "Capability Mechanism Selection",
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
      "business requirements, error tolerance, and audit constraints": "業務の要件・許せる誤り・監査",
      "choosing the orchestrator and subagent decomposition": "監督役",
      "a self-hosted harness or a managed, sandboxed agent runtime": "Managed Agents",
    },
  },
  "agent-sdk-hooks": {
    sections: ["agentsdk", "harness", "hooks"],
    topics: {
      "Claude Agent SDK agent definitions": "エージェントの定義を直す",
      "custom agent loops and harnesses": "自前のループとハーネス",
      "hook configurations so that required actions execute deterministically rather than at the model’s discretion": ["決まった処理はフックで", "フックが効かないとき"],
    },
  },
  "agent-diagnosis": {
    sections: ["loop", "memory", "diagnose"],
    topics: {
      "identify which design pattern is missing or misapplied": "欠けている型",
      "tool-use loop termination": "止まる条件",
      "subagent isolation": "子の隔離",
      "memory": "記憶のツール",
      "context-window management": "窓の管理",
      "selecting the pattern that corrects the behavior": "直す手",
    },
  },
  "messages-api": {
    sections: ["sdk", "cache", "blocks", "data", "stream", "batch"],
    topics: {
      "message structure": "content ブロック",
      "tool use": "tool_use",
      "streaming": "逐次で受け取る",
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
      "what content crosses the application boundary": "外から来た中身",
      "whether its schema and session decisions meet the stated requirements": ["要件と突き合わせる", "要件から決める"],
    },
  },
  "config-sdlc": {
    sections: ["config", "version", "ci"],
    topics: {
      "CLAUDE.md files": "CLAUDE.md",
      "settings.json": "settings.json",
      "model version pinning": "モデル ID を指定",
      "prompt versioning": "プロンプトとプラグインの版",
      "plugin dependencies": "dependencies",
      "CI integration": "CI に組み込む",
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
      "across the CLI, desktop, IDE, web, and mobile surfaces": "CLI・Desktop・IDE・Web・モバイル",
      "session management": "セッションの続け方",
      "the CLAUDE.md hierarchy and precedence": "CLAUDE.md の階層",
      "settings.json": "settings.json で決めておく",
      "permission modes": "権限のモード",
      "headless and streaming modes": ["対話なしで動かす", "stream-json"],
      "built-in commands": "/compact",
    },
  },
  "claude-code-extension": {
    sections: ["pickext", "pack"],
    topics: {
      "choose the extension mechanism that fits it": "どの拡張にするか",
      "Skill": "Skill",
      "plugin": "plugin",
      "Rules file": "Rules",
      "hook": "hook",
      "subagent": "subagent",
      "slash command": "slash command",
      "authoring and packaging that extension for distribution": "拡張を作って、配る",
    },
  },
  "eval-design": {
    sections: ["evalgoal", "golden", "judge", "regress"],
    topics: {
      "Constructing an evaluation that measures a stated quality goal": "目標から評価へ",
      "LLM-as-judge harnesses calibrated against human-labeled data": ["LLM-as-judge", "人の採点と合うことを確かめて"],
      "golden sets": "golden set",
      "regression tests": "回帰テスト",
      "behavioral checks": "振る舞いのチェック",
      "selecting defensible metrics": "理由を説明できる指標",
    },
  },
  "failure-diagnosis": {
    sections: ["modes", "trace"],
    topics: {
      "Analyzing a trace excerpt or reproduction to identify the failure mode": ["失敗の型", "記録の入力をそのまま送り直し"],
      "hallucination": "hallucination",
      "refusal": "refusal",
      "under-acting": "under-acting",
      "context loss": "context loss",
      "format drift": "format drift",
      "inconsistent output": "inconsistent output",
      "isolating whether it originates in the integration layer or in model output": "繋ぎ込み.*モデルの出力",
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
      "model tier options across quality, latency, and cost": "品質・待ち時間・費用",
      "against task requirements and binding constraints": "要件の縛りから絞り",
      "justifying the selection": "選んだ理由",
      "planning for behavior change across model releases using regression evaluations": "乗り換えの計画",
    },
  },
  "cost-optimization": {
    sections: ["cost", "cache", "spend"],
    topics: {
      "Analyzing usage or cost data to identify the dominant cost driver": "いちばん大きな原因",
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
      "Analyzing context bloat or drift": ["膨らみ", "ずれ"],
      "selecting the management technique that restores intended behavior": "戻す手",
      "compaction": "圧縮（compaction）",
      "tool-output pruning": "刈り込み（tool-output pruning）",
      "subagent isolation": "子（subagent）",
      "criteria for starting a fresh session": "始め直す基準",
    },
  },
  "prompt-revision": {
    sections: ["place", "clear", "refine"],
    topics: {
      "Revising a prompt to close a gap between intended and actual output that regression evaluations have exposed": "評価で見つかった差を、プロンプトの直しで閉じる",
      "instruction clarity": "はっきり頼む",
      "system-versus-user placement": "指示は system に、材料は user に",
      "zero-, single-, or multi-shot examples": ["zero-shot", "single-shot", "multi-shot"],
      "output constraints": "出力の制約",
      "input sanitization": "入力を整えてから渡す",
      "closing the gap and keeping it closed": "閉じた差がまた開かない",
    },
  },
  "structured-output": {
    sections: ["struct"],
    topics: {
      "structured outputs with strict schema validation": ["output_config.format", "strict: true"],
      "response validation": "形が正しくても、中身は確かめる",
      "defensive parsing of free-text fallbacks": "自由な文章で返ってきたときの受け方",
      "protect downstream code from malformed or unexpected model output": "後ろの処理を壊さずに",
    },
  },
  "grounding": {
    sections: ["ground", "cite"],
    topics: {
      "grounds answers in the supplied documents": "資料に基づいて答えさせる",
      "cites their source": "出典を付けさせ",
      "returns ‘not found’ when the documents do not contain the answer": "資料に見つからない",
      "based on corpus size, cost, and freshness": ["資料の量", "費用", "新しさ"],
      "whether to supply the full document set in context or retrieve only the relevant passages": "全部渡すか、探して渡すか",
    },
  },
  "injection-defense": {
    sections: ["inject", "leak"],
    topics: {
      "Analyzing the prompt-injection and jailbreak exposure of an agent that processes untrusted content": "どこが危ないかを洗い出す",
      "selecting layered mitigations": "守り",
      "that prevent data leakage and unintended actions": ["漏らさない", "外へ出す道"],
      "without breaking the agent’s function": "仕事が壊れていないか",
    },
  },
  "deterministic-guardrails": {
    sections: ["layer", "hookstop"],
    topics: {
      "guardrail layering": "守りを重ねる",
      "least privilege": "最小権限",
      "hooks as deterministic enforcement": "フック",
      "so that destructive actions cannot execute even under adversarial instruction": ["破られても", "取り返しのつかない操作"],
    },
  },
  "credentials": {
    sections: ["secret"],
    topics: {
      "server-side proxying rather than client embedding": "自分のサーバを通す",
      "workspace-scoped keys versus admin keys": "Admin API キー",
      "environment separation": "開発・検証・本番",
      "rotation": "替える",
      "access monitoring": "見張る",
      "without exposing any key beyond its intended scope": "鍵の届く範囲",
    },
  },
  "tool-design": {
    sections: ["define", "dispatch", "shape", "fail"],
    topics: {
      "a function schema": "input_schema",
      "a description that drives correct invocation": "説明で、正しく呼ばせる",
      "response shaping so the model receives a minimal and actionable result": "次の手の材料",
      "error handling": "is_error",
      "the choice of execution side": "サーバ側",
      "an approval pattern": "承認を挟む",
      "assembling the tool set for performance": "ツールの組をそろえる",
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
      "built-in tools, custom tools, Skills, and MCP servers": "組み込みのツール・自作のツール・Skills・MCP",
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
  { k: "文書を読む", ja: "API・Agent SDK・Managed Agents・Claude Code・MCP の公式ドキュメントと技術記事を読む。Anthropic の API と、他社のクラウド経由との違いも見ておく",
    en: "Review official Anthropic documentation and engineering guidance for the Claude Developer Platform (Messages API, Claude Agent SDK, and Claude Managed Agents), Claude Code (including Skills, plugins, Rules files, hooks, and subagents), and MCP, as well as the differences between first-party API and cloud-platform deployments", sections: ["blocks", "data", "agentsdk", "deploy", "pickext", "mcp"] },
  { k: "1つ作る", ja: "道具を使うエージェントかワークフローを1つ作って出す。自作の道具か MCP サーバ・構造化出力・キャッシュ・golden set での評価・決定的な守りを入れる",
    en: "Build and ship at least one tool-using Claude agent or workflow, with the Claude Agent SDK or a custom harness, that includes custom tools or an MCP server, structured outputs, prompt caching, an evaluation run against a golden set, and deterministic guardrails", sections: ["agentsdk", "harness", "define", "struct", "cache", "golden", "hookstop"] },
  { k: "練習する", ja: "組み方の判断・Messages API のやり取りの読み書き・トレースとエラーからの診断・judge の較正・キャッシュの区切り・プロンプトの直し・資料に基づく答え・手段の選び分けを、手を動かして練習する",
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
           sign: "上限を上げて起きにくくする／機能をやめて見えなくする／逃げ道の道具を足す",
           why: "回数が減ったり見えなくなったりするだけで、<b>原因はそのまま残る</b>",
           en: "reduces how often truncation occurs but does not detect it" },
  lever: { ja: "効かないつまみを回す",
           sign: "一度も当たらないキャッシュの寿命を延ばす／道具の使用を強制する",
           why: "動かしているのは、<b>壊れている所とは別のつまみ</b>",
           en: "cannot help entries that are never matched" },
  cond:  { ja: "条件を破って得をする",
           sign: "小さいモデルに替える／プロンプトを削る",
           why: "費用は下がるが、設問の<b>「動作を変えずに」という条件を破る</b>",
           en: "changes behavior and quality" },
  retry: { ja: "種類を取り違える",
           sign: "短い応答が来たら、間を空けて再試行する",
           why: "何度送っても同じ所で止まるものを、<b>一時的な失敗として扱っている</b>",
           en: "treats a deterministic stop condition as a transient failure" },
  ask:   { ja: "離れた所で頼む",
           sign: "<code>system</code> に「いつも〜すること」と書き足す",
           why: "一般的なお願いは、<b>問題の起きている場所（道具の説明）を直すより弱い</b>",
           en: "is weaker than guidance attached to the tool itself" },
};

/** 3問。d は原文のラベルのドメイン、answer は正解の記号、traps は誤答3つの型（A・C・D の順）、
 *  sections は間違えたときの戻り先。 */
export const SAMPLES = [
  { n: 1, d: "apps",   answer: "B", ja: "逐次で受けた長い答えが、途中で切れたまま完了に見える",   traps: ["mask", "mask", "retry"], sections: ["stream", "repair"] },
  { n: 2, d: "models", answer: "B", ja: "キャッシュを付けたのに読み出しが起きず、費用が下がらない", traps: ["lever", "cond", "cond"], sections: ["cache", "spend"] },
  { n: 3, d: "tools",  answer: "B", ja: "道具の引数に、ID ではなく名前が入ってしまう",             traps: ["ask", "lever", "mask"],  sections: ["define", "fail"] },
];

/** 7. Sample Questions の設問文から抜いた、**正解を決める限定語**。
 *  訳ではなく「何を要求しているか」を書く ── ここを取り違えると、妥当な選択肢でも誤答になる。 */
export const QUALIFIERS = [
  { en: "Which change <b>most directly fixes the defect</b>?", ja: "不具合をいちばん直接直すのは", note: "起きにくくする手や見えなくする手ではなく、<b>原因そのものを直す手</b>を選ぶ" },
  { en: "Which change produces the <b>largest cost reduction without changing the model’s behavior</b>?", ja: "モデルの動作を変えずに、費用がいちばん下がるのは", note: "<b>条件（動作を変えない）を満たすものだけを残してから</b>、効果の大きさで比べる" },
  { en: "Which revision <b>most reliably corrects the behavior</b>?", ja: "振る舞いをいちばん確実に正すのは", note: "頼むだけの手より、<b>Claude が判断するときに読む場所（道具の説明や形）を直す手</b>が勝つ" },
];

/** この教材の日本語 ⇄ 公式の英語。**英語は原文（DOMAINS・SKILLS・PREPARE・QUOTES）からしか取らない。**
 *  d は所属ドメイン（DOMAINS のキー）。 */
export const GLOSSARY = [
  { d: "agents", en: "a workflow or an agentic architecture",    ja: "ワークフローかエージェントか" },
  { d: "agents", en: "error tolerance",                          ja: "誤りをどこまで許せるか（許容度）" },
  { d: "agents", en: "audit constraints",                        ja: "監査からの制約" },
  { d: "agents", en: "orchestrator",                             ja: "監督役（仕事を割ってまとめる側）" },
  { d: "agents", en: "subagent decomposition",                   ja: "子への仕事の分け方" },
  { d: "agents", en: "self-hosted harness",                      ja: "自分の基盤で動かすハーネス" },
  { d: "agents", en: "managed, sandboxed agent runtime",         ja: "任せて動かす、隔離された実行環境" },
  { d: "agents", en: "agent definitions",                        ja: "エージェントの定義" },
  { d: "agents", en: "execute deterministically",                ja: "決定的な実行（毎回必ず走ること）" },
  { d: "agents", en: "at the model’s discretion",                ja: "モデルの裁量" },
  { d: "agents", en: "misbehaving agent",                        ja: "期待どおりに動かないエージェント" },
  { d: "agents", en: "tool-use loop termination",                ja: "ツールを使うループの止め方" },
  { d: "agents", en: "subagent isolation",                       ja: "子の窓への切り分け" },
  { d: "agents", en: "context-window management",                ja: "窓の管理" },

  { d: "apps", en: "message structure",                          ja: "メッセージの形" },
  { d: "apps", en: "stop reasons",                               ja: "止まった理由" },
  { d: "apps", en: "realtime and batch processing",              ja: "通常の呼び出しと Batch" },
  { d: "apps", en: "different surfaces",                         ja: "入口ごとの違い" },
  { d: "apps", en: "application boundary",                       ja: "アプリの境目" },
  { d: "apps", en: "configuration artifacts",                    ja: "設定のファイル類" },
  { d: "apps", en: "model version pinning",                      ja: "モデルの版の固定" },
  { d: "apps", en: "prompt versioning",                          ja: "プロンプトの版管理" },
  { d: "apps", en: "plugin dependencies",                        ja: "プラグインの依存関係" },
  { d: "apps", en: "CI integration",                             ja: "CI への組み込み" },
  { d: "apps", en: "terminal-event semantics",                   ja: "終わりを表すイベントの意味" },
  { d: "apps", en: "retry and fallback logic",                   ja: "再試行と、代わりの手への切り替え" },
  { d: "apps", en: "error classes",                              ja: "エラーの種類" },
  { d: "apps", en: "multi-format ingestion",                     ja: "いろいろな形式のファイルの取り込み" },

  { d: "code", en: "hierarchy and precedence",                   ja: "階層と、重なったときの優先順" },
  { d: "code", en: "permission modes",                           ja: "権限のモード" },
  { d: "code", en: "headless and streaming modes",               ja: "対話なしの実行と、逐次の出力" },
  { d: "code", en: "built-in commands",                          ja: "組み込みのコマンド" },
  { d: "code", en: "repeatable team workflow",                   ja: "チームで繰り返す仕事" },
  { d: "code", en: "extension mechanism",                        ja: "拡張の手段" },
  { d: "code", en: "packaging that extension for distribution",  ja: "配るためのまとめ方" },

  { d: "debug", en: "stated quality goal",                       ja: "言葉にした品質の目標" },
  { d: "debug", en: "LLM-as-judge",                              ja: "LLM に採点させる評価（judge）" },
  { d: "debug", en: "calibrated against human-labeled data",     ja: "人の採点に合わせた較正" },
  { d: "debug", en: "golden sets",                               ja: "正解を付けた評価の例（golden set）" },
  { d: "debug", en: "regression tests",                          ja: "できていたことが壊れていないかのテスト（回帰テスト）" },
  { d: "debug", en: "behavioral checks",                         ja: "振る舞いのチェック" },
  { d: "debug", en: "defensible metrics",                        ja: "理由を説明できる指標" },
  { d: "debug", en: "failure mode",                              ja: "失敗の型" },
  { d: "debug", en: "hallucination",                             ja: "ハルシネーション（事実でない、もっともらしい出力）" },
  { d: "debug", en: "refusal",                                   ja: "拒否" },
  { d: "debug", en: "under-acting",                              ja: "するべきことをしない状態（行動不足）" },
  { d: "debug", en: "context loss",                              ja: "文脈の喪失" },
  { d: "debug", en: "format drift",                              ja: "形のずれ" },
  { d: "debug", en: "integration layer",                         ja: "繋ぎ込みの側" },
  { d: "debug", en: "the cause rather than the symptom",         ja: "症状ではなく原因" },

  { d: "models", en: "context windows",                          ja: "窓（一度に扱えるトークンの上限）" },
  { d: "models", en: "sampling and non-determinism",             ja: "確率に従った選び方と、出力の揺れ" },
  { d: "models", en: "adaptive thinking",                        ja: "考える量をモデルが決める方式" },
  { d: "models", en: "effort levels",                            ja: "力の入れ具合の段階" },
  { d: "models", en: "model tier",                               ja: "モデルの区分" },
  { d: "models", en: "binding constraints",                      ja: "外せない制約" },
  { d: "models", en: "behavior change across model releases",    ja: "版の更新による挙動の変化" },
  { d: "models", en: "regression evaluations",                   ja: "前の版と比べる評価（回帰評価）" },
  { d: "models", en: "dominant cost driver",                     ja: "費用のいちばん大きな原因" },
  { d: "models", en: "breakpoints",                              ja: "キャッシュの区切り" },
  { d: "models", en: "token budgets",                            ja: "トークンの予算" },
  { d: "models", en: "quantifying the expected impact",          ja: "見込まれる効果の数値化" },

  { d: "prompt", en: "context bloat or drift",                   ja: "文脈の膨らみとずれ" },
  { d: "prompt", en: "compaction",                               ja: "圧縮（会話を要約に置き換えること）" },
  { d: "prompt", en: "tool-output pruning",                      ja: "ツールの結果の刈り込み" },
  { d: "prompt", en: "criteria for starting a fresh session",    ja: "新しいセッションで始め直す基準" },
  { d: "prompt", en: "system-versus-user placement",             ja: "system と user の置き分け" },
  { d: "prompt", en: "multi-shot examples",                      ja: "いくつも見せる例" },
  { d: "prompt", en: "output constraints",                       ja: "出力の制約" },
  { d: "prompt", en: "input sanitization",                       ja: "渡す前の入力の整え方" },
  { d: "prompt", en: "strict schema validation",                 ja: "形の厳密な保証" },
  { d: "prompt", en: "response validation",                      ja: "応答の検証" },
  { d: "prompt", en: "defensive parsing",                        ja: "壊れた出力に備えた読み取り" },
  { d: "prompt", en: "grounds answers in the supplied documents", ja: "渡した資料に基づく答え" },
  { d: "prompt", en: "cites their source",                       ja: "出典の明示" },
  { d: "prompt", en: "corpus size, cost, and freshness",         ja: "資料の量・費用・新しさ" },
  { d: "prompt", en: "relevant passages",                        ja: "関係する箇所" },

  { d: "security", en: "prompt-injection and jailbreak exposure", ja: "インジェクションとジェイルブレイクを受ける弱さ" },
  { d: "security", en: "untrusted content",                      ja: "信頼できない中身" },
  { d: "security", en: "layered mitigations",                    ja: "重ねた対策" },
  { d: "security", en: "data leakage",                           ja: "データの漏れ" },
  { d: "security", en: "guardrail layering",                     ja: "守りの重ね方" },
  { d: "security", en: "least privilege",                        ja: "最小権限" },
  { d: "security", en: "deterministic enforcement",              ja: "決定的な強制" },
  { d: "security", en: "destructive actions",                    ja: "取り返しのつかない操作" },
  { d: "security", en: "adversarial instruction",                ja: "悪意のある指示" },
  { d: "security", en: "server-side proxying",                   ja: "サーバ側での中継" },
  { d: "security", en: "client embedding",                       ja: "クライアントへの鍵の埋め込み" },
  { d: "security", en: "workspace-scoped keys",                  ja: "ワークスペースに絞った鍵" },
  { d: "security", en: "admin keys",                             ja: "管理用の鍵" },
  { d: "security", en: "environment separation",                 ja: "環境ごとの分離" },
  { d: "security", en: "access monitoring",                      ja: "使われ方の見張り" },

  { d: "tools", en: "function schema",                           ja: "関数の引数の形" },
  { d: "tools", en: "drives correct invocation",                 ja: "正しい呼び出しへの導き" },
  { d: "tools", en: "response shaping",                          ja: "結果の形の整え方" },
  { d: "tools", en: "minimal and actionable result",             ja: "必要最小限で、次の手につながる結果" },
  { d: "tools", en: "execution side",                            ja: "実行する側（クライアント側かサーバ側か）" },
  { d: "tools", en: "approval pattern",                          ja: "承認の挟み方" },
  { d: "tools", en: "choice of transport (stdio or HTTP)",       ja: "つなぎ方の選択" },
  { d: "tools", en: "where the capability must live",            ja: "機能を置くべき場所" },
  { d: "tools", en: "how Claude discovers and invokes it",       ja: "Claude の見つけ方と呼び方" },
];

/** 原文の行のうち、GLOSSARY や TERMS の出どころになったもので、SKILLS 以外の章にあるもの（**原文のまま**）。 */
export const QUOTES = [];

/** 教材が日本語で作った「名前」と、公式の英語。
 *  本文には `<span data-en="窓"></span>` の目印だけを置き、reindex が「窓（context window）」に展開する。
 *  **HTML に手で書かない。** 英語は原文からしか取らない。ドメインを書くときに足す。 */
export const TERMS = {
  "窓":               "context window",
  "キャッシュの区切り": "breakpoint",
  "刈り込み":          "tool-output pruning",
  "圧縮":             "compaction",
  "子":               "subagent",
  "監督役":            "orchestrator",
  "ツールを使うループ":  "tool-use loop",
  "決定的":            "deterministic",
  "ジェイルブレイク":    "jailbreak",
  "インジェクション":    "prompt injection",
  "最小権限":           "least privilege",
  "区分":             "model tier",
  "回帰テスト":         "regression tests",
  "振る舞いのチェック":   "behavioral checks",
  "較正":             "calibrated",
  "失敗の型":           "failure mode",
};

/** 節の「登場人物」。本文に `<p class="cast" data-cast="app,claude"></p>` と置くと
 *  reindex が「アプリ → Claude」に展開する。**HTML に名前を手で書かない。**
 *  side は色の規約に合わせる ── **アプリ側＝青／モデル側＝琥珀**、外にいる人は中立。 */
export const CAST = {
  app:    { ja: "アプリ",       side: "blue" },
  dev:    { ja: "開発者",       side: "blue" },
  cc:     { ja: "Claude Code", side: "blue" },
  tool:   { ja: "ツール",       side: "blue" },
  mcp:    { ja: "MCP サーバ",   side: "blue" },
  hook:   { ja: "フック",       side: "blue" },
  claude: { ja: "Claude",      side: "amber" },
  parent: { ja: "親",          side: "amber" },
  child:  { ja: "子",          side: "amber" },
  judge:  { ja: "採点役の Claude", side: "amber" },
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
