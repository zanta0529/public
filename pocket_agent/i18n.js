window.PA_I18N = {
    en: {
        "meta.title": "PocketAgent — Local AI Engineering Agent CLI with 4-Track No-Key OAuth & Dual-Model Routing",
        "meta.desc":
            "PocketAgent is a local-first Python AI agent CLI featuring 4-track no-key OAuth (ChatGPT, Sign in with ChatGPT, GitHub Copilot, Gemini), 16 model providers, Auto-Route dual-model routing, Windows win-low-il & Docker sandboxes, headless pocket run CI mode, and 10 bundled MCP servers.",
        "nav.home_aria": "PocketAgent Home",
        "nav.aria": "Primary navigation",
        "nav.features": "Features",
        "nav.architecture": "Dual-Model Routing",
        "nav.showcase": "Preview",
        "nav.ecosystem": "Providers & MCP",
        "nav.install": "Install",
        "nav.theme_aria": "Toggle light or dark theme",
        "nav.theme_title": "Toggle light/dark theme",
        "nav.lang_aria": "Language switcher",
        "nav.install_cta": "Install Now",
        "nav.menu_aria": "Open navigation menu",

        "hero.pill": "Open-Source · Python 3.14+ · Windows / macOS / Linux · MIT License",
        "hero.title": 'Put an AI Agent<br />Right in Your <span class="text-gradient">Pocket Terminal</span>',
        "hero.sub":
            "<strong>4-track no-key OAuth</strong> (ChatGPT Plus/Pro, Sign in with ChatGPT, GitHub Copilot, Gemini) plus 16 cloud &amp; local providers. Built with <strong>Auto-Route dual-model routing</strong>, background subagents, 10 bundled MCP servers, Windows <code>win-low-il</code> &amp; Docker sandboxes—fast, accurate, and zero project pollution.",
        "hero.cmd_aria": "Quick install platform",
        "hero.cmd_ps": "Windows (PS)",
        "hero.cmd_cmd": "Enterprise CMD",
        "hero.cmd_posix": "Linux / macOS",
        "hero.cmd_uv": "uv (Git)",
        "hero.cta_install": "Choose Install Method (Windows / macOS / Linux)",
        "hero.cta_github": "View Source on GitHub",
        "hero.shot_alt":
            "PocketAgent interactive CLI showing workspace AGENTS.md, model switching, built-in tools, and MCP calls",
        "hero.shot_badge": "Live Preview",
        "hero.shot_title": "PocketAgent Interactive CLI in Action",
        "hero.shot_desc":
            "Run <code>pocket</code> for an interactive terminal session with tool/MCP calls and a live status bar showing the active model, reasoning effort, sandbox mode, and token usage.",
        "hero.shot_meta": "16:9 Terminal Preview",

        "hl.1_num": "16",
        "hl.1_label": "Built-in model providers (4 no-key OAuth tracks + local Ollama)",
        "hl.2_num": "4 Modes",
        "hl.2_label": "Multi-agent execution (foreground / parallel / bg read-only / schedule)",
        "hl.3_num": "10 Built-in",
        "hl.3_label": "Bundled local MCP servers (lazy mounting & --standalone DBs)",
        "hl.4_num": "0 Pollution",
        "hl.4_label": "Clean workspace; logs & scratch isolated in ~/.pocket-agent/",

        "feat.eyebrow": "Core Capabilities",
        "feat.title": "6 Key Advantages Built for Real-World & Solid Workflows",
        "feat.sub":
            "Beyond coding assistance—authentication security, cost control, cross-host diagnostics, and CI automation in one cohesive CLI.",
        "feat.1_title": "4-Track No-Key OAuth · 16 Model Tracks",
        "feat.1_desc":
            "Native no-key OAuth for ChatGPT Plus/Pro, Sign in with ChatGPT (<code>openai_siwc</code>), GitHub Copilot Device Flow, and Google Gemini—plus OpenCode, OpenRouter, Azure, Cerebras, Groq, SambaNova, Mistral, local Ollama (<code>&lt;think&gt;</code>), and custom endpoints. Switch with <code>/model</code> and optimize small windows via <code>/tune</code>.",
        "feat.2_title": "Auto-Route Dual-Model Routing",
        "feat.2_desc":
            "Separate <strong>Planner (read-only)</strong> and <strong>Executor (full tools)</strong> models and reasoning efforts under the same provider. Enforces atomic handoff guards, target-file action audits, and evidence-backed internal replans.",
        "feat.3_title": "Multi-Agent, Macros & Session Control",
        "feat.3_desc":
            "Invoke <code>/&lt;name&gt;</code> at zero main-agent token cost; run <code>/parallel</code> Map-Reduce, <code>/bg</code> read-only research (<code>/jobs show</code> / <code>collect</code>), <code>/schedule</code> timers, <code>/goal</code>, and built-in <code>/pr</code> <code>/ci</code> <code>/issue</code> macros. Full session control with <code>/rewind</code>, <code>/fork</code>, zero-JS CSP <code>/share</code>, and <code>--resume</code> / <code>-c</code>.",
        "feat.4_title": "Enterprise Sandbox & Zero Pollution",
        "feat.4_desc":
            "Non-admin Windows kernel read-only sandbox (<code>USE_SANDBOX=win-low-il</code>) and Docker isolation. Tiered <code>edit_policy</code> (<code>auto</code> / <code>ask</code> / <code>strict</code>) with <code>untrusted_epoch</code> taint guard, default-deny shell gate <code>[y | a | A | c | N]</code>, OS Keyring / JWE vault (no plaintext fallback), HMAC-SHA256 sessions, and <code>/undo</code>.",
        "feat.5_title": "10 Bundled MCPs, Native Docs & Search",
        "feat.5_desc":
            "Stdio, SSE, and Streamable HTTP (OAuth 2.1, <code>true / lazy / false</code>) across 10 bundled servers including MongoDB and <code>--standalone</code> DB mode. Includes native Word / PDF / PPTX generation, image creation, SQLite FTS5 <code>/cs</code> search, and a multi-language PageRank Repo Map.",
        "feat.6_title": "Headless CI/CD (pocket run), Skills & Hooks",
        "feat.6_desc":
            "Automate pipelines with <code>pocket run</code> via <code>stdin</code> piping, <code>--json</code> reports, zero-dependency <code>--json-schema</code> validation (auto-retry), and exit codes <code>0 / 1 / 2</code>. Open <code>SKILL.md</code> standard with <code>/learn</code>, hierarchical <code>AGENTS.md</code>, and lifecycle hooks.",

        "arch.eyebrow": "Architecture",
        "arch.title": "Transparent Dual-Model Routing & Layered Governance",
        "arch.sub":
            "Mechanisms over guesswork: clear boundaries from read-only planning and atomic handoff to action audits and encrypted vaults.",
        "arch.1_title": "1. Auto-Route Dual-Model Pipeline",
        "arch.1_sub": "Shared provider connection pool · Ephemeral internal handoffs never pollute session history",
        "arch.2_title": "2. Layered System & Security Boundaries",
        "arch.2_sub": "CLI Frontend · Agent Core · Engine Adapters · MCP Tools · Isolated Sandbox",

        "svg.user_zh": "User Prompt",
        "svg.user_sub": "CLI Input",
        "svg.planner_title": "Planner (Read-Only)",
        "svg.planner_l1": "Read-only tools only · No writes or shell",
        "svg.planner_l2": "Standalone atomic handoff guard",
        "svg.direct_reply": "Direct Q&A Reply (P)",
        "svg.executor_title": "Executor (Full Tools)",
        "svg.executor_l1": "Executes edits, tests & MCP per blueprint",
        "svg.executor_l2": "Target-file action audit before finish",
        "svg.final_title": "Final Reply (P→E)",
        "svg.final_sub": "Audit passed · Clean history",
        "svg.handoff": "Clean Handoff",
        "svg.replan": "Evidence-backed Re-plan (bounded)",
        "svg.cli_title": "CLI Frontend (Rich · prompt_toolkit · Slash Commands)",
        "svg.cli_sub": "/model · /tune · /bg · /schedule · /rewind · /share · /pr · Zero-Token /<name>",
        "svg.core_title": "Agent Core & Pipeline (Auto-Route · Context Budget · History Compactor)",
        "svg.core_sub": "Unified ToolRegistry · Tool output spillover to disk · Subagents / Skills / Hooks lifecycle",
        "svg.eng_title": "LLM Engine Adapters (EngineFactory)",
        "svg.eng_l1": "ChatGPT / SIWC / Copilot / Gemini OAuth · OpenCode · OpenRouter",
        "svg.eng_l2": "Azure · Cerebras · Groq · SambaNova · Mistral · Ollama (<think>)",
        "svg.sec_title": "Tools, MCP & Enterprise Governance (win-low-il · Default-Deny)",
        "svg.sec_l1": "Built-in FS / Shell / FTS5 / Repo Map / Doc + 10 Bundled MCP Servers",
        "svg.sec_l2": "OS Keyring / JWE · edit_policy & Taint Guard · ~/.pocket-agent/",

        "show.eyebrow": "Visual Tour",
        "show.title": "Interactive Feature Preview",
        "show.sub": "Select a tab to explore real CLI workflows; click any screenshot to zoom.",
        "show.tabs_aria": "Feature preview tabs",
        "show.tab_setup": "1. Setup & Providers",
        "show.tab_autoroute": "2. Auto-Route Setup",
        "show.tab_bg": "3. Background /bg",
        "show.tab_slash": "4. Slash & Skills",
        "show.tab_security": "5. Confirm Gate",
        "show.zoom_hint": "Click image to zoom",

        "show.p1_alt": "pocket setup wizard showing the 16 built-in model providers",
        "show.p1_badge": "Setup Wizard",
        "show.p1_title": "First-Time Setup Wizard (pocket setup) & 16 Providers",
        "show.p1_desc":
            "Interactive <code>pocket setup</code> menu to choose your language, OAuth or API key provider, and default model.",
        "show.p1_meta": "16 built-in tracks",

        "show.p2_alt": "Auto-Route dual-model (Planner and Executor) and reasoning effort configuration screen",
        "show.p2_badge": "Auto-Route",
        "show.p2_title": "Auto-Route Dual-Model &amp; Reasoning Effort Setup",
        "show.p2_desc":
            "Configure separate Planner and Executor models and independent reasoning_effort levels under the same provider.",
        "show.p2_meta": "Planner → Executor",

        "show.p3_alt": "Non-blocking /bg read-only background subagent with two-line live status bar",
        "show.p3_badge": "Background Jobs",
        "show.p3_title": "/bg Background Read-Only Subagent &amp; Live Status Bar",
        "show.p3_desc":
            "Dispatch a non-blocking <code>/bg</code> task with a two-line live status bar and <code>/jobs</code> preview/collect flow.",
        "show.p3_meta": "Non-blocking read-only",

        "show.p4_alt": "Slash commands and SKILL.md auto-completion menu",
        "show.p4_badge": "Auto-Complete",
        "show.p4_title": "Slash Commands &amp; Skill Auto-Completion",
        "show.p4_desc":
            "Type <code>/</code> in the prompt to expand slash commands, built-in macros, subagent shortcuts, and skills.",
        "show.p4_meta": "SKILL.md compatible",

        "show.p5_alt": "Default-deny interactive confirmation gate before shell commands or file writes",
        "show.p5_badge": "Security Gate",
        "show.p5_title": "Tiered edit_policy &amp; Shell Confirmation Gate",
        "show.p5_desc":
            "Interactive permission prompts and diff previews triggered before shell commands, risky file writes, or sensitive MCP tools.",
        "show.p5_meta": "win-low-il · Default-Deny",

        "show.th_1": "1. Provider Setup Wizard",
        "show.th_1_sub": "16 providers & locale wizard",
        "show.th_2": "2. Auto-Route Setup",
        "show.th_2_sub": "Planner → Executor & reasoning",
        "show.th_3": "3. Background /bg",
        "show.th_3_sub": "Read-only jobs & live status bar",
        "show.th_4": "4. Slash Auto-Complete",
        "show.th_4_sub": "Commands, macros & SKILL.md",
        "show.th_5": "5. Confirm Gate",
        "show.th_5_sub": "Tiered edit_policy & shell gate",

        "eco.eyebrow": "Ecosystem",
        "eco.title": "16 Model Providers × 10 Bundled MCP Servers",
        "eco.sub":
            "From frontier cloud reasoning to air-gapped local inference, from database inspection to remote host diagnostics—all in one CLI.",
        "eco.p_chatgpt": "ChatGPT Plus / Pro <small>OAuth · No Key</small>",
        "eco.p_siwc": "Sign in with ChatGPT <small>OAuth · No Key</small>",
        "eco.p_copilot": "GitHub Copilot <small>OAuth Device · No Key</small>",
        "eco.p_gemini": "Google Gemini <small>OAuth / Key</small>",
        "eco.p_opencode": "OpenCode <small>Console / Go</small>",
        "eco.p_ollama": "Ollama <small>Local Offline</small>",
        "eco.p_compat": "OpenAI-Compatible <small>vLLM / LM Studio</small>",
        "eco.footnote":
            "💡 All four database MCP servers (<code>sqlite</code>, <code>mysql</code>, <code>mssql</code>, <code>mongodb</code>) support <code>--standalone</code> mode for external MCP clients (such as Claude Desktop or Antigravity) and optional <code>output_format</code> (<code>text</code> / <code>jsonl</code> / <code>json</code>).",

        "mcp.browser_tag": "CDP Automation",
        "mcp.browser_desc":
            "Pure-Python browser automation driving system Edge/Chrome without Node.js or extra browser downloads; supports screenshots and session reuse.",
        "mcp.github_tag": "PR / CI Review",
        "mcp.github_desc":
            "Inspect Issues, PR diffs, reviews, and Actions CI logs, with template-aware PR creation and mandatory user confirmation.",
        "mcp.sqlite_tag": "Local Database",
        "mcp.sqlite_desc":
            "Read-only SQLite schema inspection, DDL lookup, SELECT queries, EXPLAIN plans, health checks, and safe runtime DB switching.",
        "mcp.mysql_tag": "Remote DB Read-Only",
        "mcp.mysql_desc":
            "MySQL / MariaDB schema, replication, and server health inspection with strict single-statement read-only enforcement and secret prompting.",
        "mcp.mssql_tag": "SQL Server",
        "mcp.mssql_desc":
            "Microsoft SQL Server DMV diagnostics, missing index inspection, backup/AG status checks, and read-only querying.",
        "mcp.mongodb_tag": "MongoDB",
        "mcp.mongodb_desc":
            "Read-only MongoDB find/aggregate queries, explain plans, index usage, and replica/sharding health checks.",
        "mcp.memory_tag": "Cross-Session Memory",
        "mcp.memory_desc":
            "Workspace-isolated local JSON long-term memory search and fact storage with zero fixed system-prompt overhead.",
        "mcp.rhel_tag": "SSH Read-Only",
        "mcp.rhel_desc":
            "Structured read-only RHEL/Linux health checks, journal logs, and cert expiry diagnostics with key/password dual auth.",
        "mcp.rdp_tag": "RDP Visual Control",
        "mcp.rdp_desc":
            "Remote Windows RDP (Port 3389) screenshots, read-only system inspection, and window-bound GUI control.",
        "mcp.netdiag_tag": "Layered NetDiag",
        "mcp.netdiag_desc":
            "DNS → TCP → TLS → HTTP staged evidence diagnostics and multi-resolver comparison; disabled by default with per-call confirmation.",

        "inst.eyebrow": "Quick Install",
        "inst.title": "Simple, Flexible Ways to Install",
        "inst.sub":
            "Whether on a personal workstation, a locked-down enterprise Windows host without PowerShell, or via <code>uv</code> / <code>pip</code>, get running in under a minute.",
        "inst.tab_ps": "Windows (PowerShell)",
        "inst.tab_cmd": "Windows Enterprise (CMD)",
        "inst.tab_posix": "Linux / macOS",
        "inst.tab_git": "uv / pipx / pip (Git)",
        "inst.tab_zip": "Offline Portable ZIP",

        "inst.ps_title": "Windows One-Line Install (Recommended)",
        "inst.ps_desc":
            "Downloads the latest portable release (with an officially signed Python 3.14 runtime—no pre-installed Python needed), verifies SHA-256 checksums, and registers <code>pocket</code>.",
        "inst.ps_note":
            "💡 Installs to <code>%LOCALAPPDATA%\\PocketAgent</code> while preserving <code>~/.pocket-agent</code>; run <code>/update</code> inside the CLI anytime for in-place updates.",

        "inst.cmd_title": "Windows Enterprise Environment (CMD Only, No PowerShell)",
        "inst.cmd_desc":
            "Built for managed enterprise workstations where PowerShell is restricted by Group Policy, using only built-in Windows <code>curl</code> and <code>cmd.exe</code>.",
        "inst.cmd_note":
            "💡 Preserves the full Modern Portable layout, SHA-256 verification, and in-CLI <code>/update</code>; pass <code>--uninstall</code> to remove cleanly.",

        "inst.posix_title": "Linux / macOS One-Line Install",
        "inst.posix_desc":
            "Sets up an isolated virtual environment in <code>~/.local/share/pocket-agent</code> and registers <code>pocket</code> and <code>pocket-agent</code> launchers in <code>~/.local/bin/</code>.",
        "inst.posix_note":
            "💡 Automatically fetches Python 3.14+ when <code>uv</code> is installed; otherwise requires local Python 3.14+ with <code>venv</code>.",

        "inst.git_title": "Install from Git via uv tool / pipx / pip",
        "inst.git_desc":
            "Ideal for developers with <strong>Python 3.14+</strong> and <strong>Git</strong> already installed. Isolated CLI environments (<code>uv tool</code> or <code>pipx</code>) are recommended:",
        "inst.git_note":
            "💡 Upgrade via your package tool (e.g., <code>uv tool upgrade pocket-agent</code>). Avoid mixing this with the One-Line Install on the same machine so <code>PATH</code> does not carry duplicate commands.",

        "inst.zip_title": "Offline / Manual Install (Windows Portable ZIP)",
        "inst.zip_desc":
            "No <code>PATH</code> changes and no Python installation required. Extract to any folder (e.g., <code>D:\\PocketAgent</code>) and double-click <code>pocket.bat</code> to start immediately.",
        "inst.zip_btn_dl": "Download Latest PocketAgent-portable.zip",
        "inst.zip_btn_all": "Browse All Releases",
        "inst.zip_note":
            "💡 Bundles an officially signed python.org runtime and all dependencies to avoid antivirus false positives common with unsigned single-file <code>.exe</code> builds.",

        "step.1_title": "Finish Installing",
        "step.1_desc":
            "Pick any install method above so <code>pocket</code> (or <code>pocket.bat</code> in the portable folder) is ready.",
        "step.2_title": "Run pocket setup",
        "step.2_desc":
            "The interactive wizard configures your language, 4-track OAuth (ChatGPT / Copilot / Gemini) or API keys, and default model or Auto-Route.",
        "step.3_title": "Launch pocket",
        "step.3_desc":
            "Start chatting right away with <code>@filename</code> references, <code>Alt+V</code> screenshot paste, <code>/bg</code> research, and MCP tools.",

        "headless.title": "Non-Interactive Headless Mode for CI/CD (pocket run)",
        "headless.badge": "Exit Codes 0 / 1 / 2",
        "headless.desc":
            "Pipe diffs or logs straight into single-turn automation with <code>--json</code> reports, zero-dependency <code>--json-schema</code> validation (auto-retry on mismatch), and explicit exit codes (<code>0</code> ok, <code>1</code> error, <code>2</code> confirmation gate).",

        "footer.copy":
            "<strong>PocketAgent</strong> · Released under the MIT License · Use in authorized environments and review every confirmation prompt",
        "footer.docs": "Docs",

        "ui.copy": "Copy",
        "ui.copied": "Copied",
        "ui.toast_copied": "Copied to clipboard",
        "ui.toast_copy_fail": "Copy failed; please select manually",
    },
    "zh-TW": {
        "meta.title": "PocketAgent — 4 軌免 API Key、雙模型路由與企業沙盒的本機 AI 代理 CLI",
        "meta.desc":
            "PocketAgent 是為開發者與企業環境打造的本機 Python AI 代理 CLI：支援 4 軌免 API Key OAuth（ChatGPT、Sign in with ChatGPT、GitHub Copilot、Gemini）、16 種模型供應商、Auto-Route 雙模型路由、Windows win-low-il／Docker 沙盒、pocket run 無頭模式與 10 款隨附 MCP 伺服器。",
        "nav.home_aria": "PocketAgent 首頁",
        "nav.aria": "主導覽列",
        "nav.features": "核心特色",
        "nav.architecture": "雙模型路由",
        "nav.showcase": "畫面預覽",
        "nav.ecosystem": "供應商與 MCP",
        "nav.install": "安裝方式",
        "nav.theme_aria": "切換亮色或暗色主題",
        "nav.theme_title": "切換亮暗主題",
        "nav.lang_aria": "切換網頁語系",
        "nav.install_cta": "立即安裝",
        "nav.menu_aria": "開啟導覽選單",

        "hero.pill": "Open-Source · Python 3.14+ · Windows / macOS / Linux · MIT License",
        "hero.title": '把 AI 工程代理<br />裝進你的 <span class="text-gradient">口袋終端機</span>',
        "hero.sub":
            "<strong>4 軌免 API Key OAuth 直連</strong>（ChatGPT Plus / Pro、Sign in with ChatGPT、GitHub Copilot、Gemini），整合 16 種雲端與本機模型。內建 <strong>Auto-Route 雙模型路由</strong>、背景子代理、10 款隨附 MCP 伺服器與 Windows <code>win-low-il</code>／Docker 沙盒，快、準、零污染。",
        "hero.cmd_aria": "快速安裝平台切換",
        "hero.cmd_ps": "Windows（PS）",
        "hero.cmd_cmd": "企業 CMD",
        "hero.cmd_posix": "Linux / macOS",
        "hero.cmd_uv": "uv（Git）",
        "hero.cta_install": "選擇安裝方式（Windows / macOS / Linux）",
        "hero.cta_github": "檢視 GitHub 原始碼",
        "hero.shot_alt": "PocketAgent 互動式終端機主畫面：載入工作區 AGENTS.md、切換模型、呼叫內建工具與 MCP 工具",
        "hero.shot_badge": "實戰預覽",
        "hero.shot_title": "PocketAgent 互動式 CLI 實戰主畫面",
        "hero.shot_desc":
            "執行 <code>pocket</code> 進入互動式對話面板，即時檢視工具／MCP 呼叫與底部狀態列（模型、推理強度、沙盒模式與 Token 用量）。",
        "hero.shot_meta": "16:9 終端機畫面預覽",

        "hl.1_num": "16",
        "hl.1_label": "內建模型供應商（含 4 軌免 Key OAuth 與本機 Ollama）",
        "hl.2_num": "4 種",
        "hl.2_label": "多代理協作模式（前景／平行／背景唯讀／排程）",
        "hl.3_num": "10 款",
        "hl.3_label": "隨附本機 MCP 伺服器（支援 lazy 熱掛載與 --standalone 獨立模式）",
        "hl.4_num": "0 污染",
        "hl.4_label": "工作區保持乾淨，日誌與暫存隔離於 ~/.pocket-agent/",

        "feat.eyebrow": "Core Capabilities",
        "feat.title": "為實戰與企業環境設計的 6 大核心優勢",
        "feat.sub": "不只會寫程式，更把認證安全、成本控制、跨系統診斷與 CI 自動化一次整合到位。",
        "feat.1_title": "4 軌免 API Key OAuth，16 軌模型自由切換",
        "feat.1_desc":
            "原生支援 ChatGPT Plus / Pro、Sign in with ChatGPT（<code>openai_siwc</code>）、GitHub Copilot Device Flow 與 Google Gemini 免 Key OAuth，另整合 OpenCode、OpenRouter、Azure、Cerebras、Groq、SambaNova、Mistral、本機 Ollama（含 <code>&lt;think&gt;</code> 解析）與自訂端點；搭配 <code>/model</code> 秒切與 <code>/tune</code> 小視窗最佳化。",
        "feat.2_title": "Auto-Route 雙模型自動路由",
        "feat.2_desc":
            "在同一供應商下分離 <strong>Planner（唯讀規劃）</strong> 與 <strong>Executor（全工具實作）</strong> 模型與獨立推理強度。內建同輪互斥交棒守衛、落地檔案稽核，遇阻時帶真實證據自動內部 Re-plan。",
        "feat.3_title": "多代理、指令巨集與進階會話控制",
        "feat.3_desc":
            "輸入 <code>/&lt;name&gt;</code> 零主代理 Token 直派子代理；支援 <code>/parallel</code>、<code>/bg</code>（<code>/jobs show</code>／<code>collect</code>）、<code>/schedule</code>、<code>/goal</code> 與內建 <code>/pr</code>、<code>/ci</code>、<code>/issue</code> 巨集，並提供 <code>/rewind</code>、<code>/fork</code>、零 JS CSP <code>/share</code> 與 <code>--resume</code>／<code>-c</code>。",
        "feat.4_title": "企業沙盒與零污染治理",
        "feat.4_desc":
            "支援免管理員 Windows 核心唯讀沙盒（<code>USE_SANDBOX=win-low-il</code>）與 Docker 隔離。採分層 <code>edit_policy</code>（<code>auto</code>／<code>ask</code>／<code>strict</code>）與 <code>untrusted_epoch</code> 污染防護、Shell Default-Deny 確認閘道 <code>[y | a | A | c | N]</code>、OS Keyring／JWE 加密庫（嚴禁明碼降級）、HMAC-SHA256 會話與 <code>/undo</code>。",
        "feat.5_title": "10 款隨附 MCP、原生文件與檢索力",
        "feat.5_desc":
            "支援 Stdio、SSE 與 Streamable HTTP（含 MCP OAuth 2.1 與 <code>true / lazy / false</code> 三態熱掛載），隨附 10 款維運與開發 MCP（含 MongoDB 與 <code>--standalone</code> DB 獨立模式）。內建 Word / PDF / PPTX 產出、生圖、SQLite FTS5 <code>/cs</code> 檢索與多語言 PageRank Repo Map。",
        "feat.6_title": "無頭 CI/CD（pocket run）、技能與 Hooks",
        "feat.6_desc":
            "支援 <code>pocket run</code> 搭配 <code>stdin</code> 管線、<code>--json</code> 報告、零依賴 <code>--json-schema</code> 驗證（自動重試）與結束碼 <code>0 / 1 / 2</code>。相容開放 <code>SKILL.md</code> 標準與 <code>/learn</code> 技能萃取、階層式 <code>AGENTS.md</code> 與生命週期 Hooks。",

        "arch.eyebrow": "Architecture",
        "arch.title": "透明可控的雙模型路由與安全分層架構",
        "arch.sub": "用機制取代祈禱：從唯讀規劃、原子交棒、落地稽核到憑證加密，每一步皆有清晰邊界。",
        "arch.1_title": "1. Auto-Route 雙模型自動路由管線",
        "arch.1_sub": "同供應商共用連線池 · 內部交棒訊息不落盤污染歷史",
        "arch.2_title": "2. 分層架構與安全治理邊界總覽",
        "arch.2_sub": "CLI 前端 · 核心代理 · 轉接引擎 · MCP 工具 · 隔離沙盒",

        "svg.user_zh": "使用者提問",
        "svg.user_sub": "User Prompt",
        "svg.planner_title": "Planner（唯讀規劃）",
        "svg.planner_l1": "僅開放唯讀工具・禁止寫檔／Shell",
        "svg.planner_l2": "同輪互斥交棒守衛",
        "svg.direct_reply": "純問答直接回覆（P）",
        "svg.executor_title": "Executor（全工具實作）",
        "svg.executor_l1": "依藍圖執行編輯・測試・MCP",
        "svg.executor_l2": "結束前強制落地檔案稽核",
        "svg.final_title": "最終回覆（P→E）",
        "svg.final_sub": "通過稽核・潔淨歷史",
        "svg.handoff": "潔淨交棒",
        "svg.replan": "遇阻證據 Re-plan（上限可控）",
        "svg.cli_title": "CLI 前端互動層（Rich · prompt_toolkit · Slash Commands）",
        "svg.cli_sub": "/model · /tune · /bg · /schedule · /rewind · /share · /pr · Zero-Token /<name>",
        "svg.core_title": "核心代理與管線（Agent Core · Auto-Route · Context Budget · History Compactor）",
        "svg.core_sub": "工具統一派發（ToolRegistry）· 巨量輸出落盤虛擬化（Spillover）· 子代理／技能／Hooks 生命週期",
        "svg.eng_title": "LLM 引擎轉接層（EngineFactory）",
        "svg.eng_l1": "ChatGPT / SIWC / Copilot / Gemini OAuth · OpenCode · OpenRouter",
        "svg.eng_l2": "Azure · Cerebras · Groq · SambaNova · Mistral · Ollama (<think>)",
        "svg.sec_title": "工具、MCP 與企業治理層（win-low-il · Default-Deny）",
        "svg.sec_l1": "內建 FS / Shell / FTS5 / Repo Map / Doc ＋ 10 款隨附 MCP 伺服器",
        "svg.sec_l2": "OS Keyring / JWE 加密庫 · edit_policy 與污染防護 · ~/.pocket-agent/",

        "show.eyebrow": "Visual Tour",
        "show.title": "真實操作畫面預覽",
        "show.sub": "點選頁籤切換實戰操作場景，點擊任一截圖即可放大檢視細節。",
        "show.tabs_aria": "功能畫面頁籤",
        "show.tab_setup": "1. 設定精靈與供應商",
        "show.tab_autoroute": "2. Auto-Route 設定",
        "show.tab_bg": "3. 背景子代理 /bg",
        "show.tab_slash": "4. 指令與 Skill 補全",
        "show.tab_security": "5. 安全確認閘道",
        "show.zoom_hint": "點擊圖片可放大檢視",

        "show.p1_alt": "pocket setup 互動式精靈與 16 種內建模型供應商選擇畫面",
        "show.p1_badge": "設定精靈",
        "show.p1_title": "首次設定精靈（pocket setup）與 16 種模型供應商",
        "show.p1_desc": "透過互動式 <code>pocket setup</code> 選單完成語系、OAuth 或 API Key 供應商與預設模型設定。",
        "show.p1_meta": "16 種內建供應商",

        "show.p2_alt": "Auto-Route 雙模型（Planner 與 Executor）及推理強度設定畫面",
        "show.p2_badge": "Auto-Route",
        "show.p2_title": "Auto-Route 雙模型與推理強度設定",
        "show.p2_desc": "於同一供應商下配置 Planner 與 Executor 模型及各自的 reasoning_effort 推理強度。",
        "show.p2_meta": "Planner → Executor",

        "show.p3_alt": "/bg 背景唯讀子代理執行與雙行即時狀態列畫面",
        "show.p3_badge": "背景子代理",
        "show.p3_title": "/bg 背景唯讀子代理與雙行即時狀態列",
        "show.p3_desc":
            "透過 <code>/bg</code> 派發非阻塞背景研究任務，搭配底部雙行即時狀態列與 <code>/jobs</code> 預覽／取回流程。",
        "show.p3_meta": "非阻塞唯讀隔離",

        "show.p4_alt": "斜線指令與 SKILL.md 技能自動補全選單畫面",
        "show.p4_badge": "自動補全",
        "show.p4_title": "斜線指令與 Skill 自動補全",
        "show.p4_desc": "在輸入框鍵入 <code>/</code> 即可展開斜線指令、內建巨集、子代理捷徑與技能自動補全選單。",
        "show.p4_meta": "相容 SKILL.md",

        "show.p5_alt": "寫檔與 Shell 指令執行前的 Default-Deny 互動式確認閘道畫面",
        "show.p5_badge": "安全閘道",
        "show.p5_title": "分層 edit_policy 與 Shell 安全確認閘道",
        "show.p5_desc": "執行 Shell 指令、高風險寫檔或敏感 MCP 工具前，跳出權限確認與 Diff 預覽。",
        "show.p5_meta": "win-low-il · Default-Deny",

        "show.th_1": "1. 供應商設定精靈",
        "show.th_1_sub": "16 種供應商與語系精靈",
        "show.th_2": "2. Auto-Route 設定",
        "show.th_2_sub": "Planner → Executor 配置",
        "show.th_3": "3. 背景子代理 /bg",
        "show.th_3_sub": "唯讀任務與即時狀態列",
        "show.th_4": "4. 斜線指令自動補全",
        "show.th_4_sub": "指令、巨集與 SKILL.md",
        "show.th_5": "5. 安全確認閘道",
        "show.th_5_sub": "分層 edit_policy 與 Shell 閘道",

        "eco.eyebrow": "Ecosystem",
        "eco.title": "16 種模型供應商 × 10 款隨附 MCP 伺服器",
        "eco.sub": "從雲端旗艦推理到內網離線部署，從資料庫巡檢到遠端主機診斷，一套 CLI 全包。",
        "eco.p_chatgpt": "ChatGPT Plus / Pro <small>OAuth 免 Key</small>",
        "eco.p_siwc": "Sign in with ChatGPT <small>OAuth 免 Key</small>",
        "eco.p_copilot": "GitHub Copilot <small>OAuth Device 免 Key</small>",
        "eco.p_gemini": "Google Gemini <small>OAuth / Key</small>",
        "eco.p_opencode": "OpenCode <small>Console / Go</small>",
        "eco.p_ollama": "Ollama <small>本機離線</small>",
        "eco.p_compat": "OpenAI-Compatible <small>vLLM / LM Studio</small>",
        "eco.footnote":
            "💡 四款資料庫 MCP 伺服器（<code>sqlite</code>、<code>mysql</code>、<code>mssql</code>、<code>mongodb</code>）皆支援 <code>--standalone</code> 模式供外部 MCP 客戶端（如 Claude Desktop、Antigravity）獨立掛載，並支援選填 <code>output_format</code>（<code>text</code>／<code>jsonl</code>／<code>json</code>）。",

        "mcp.browser_tag": "CDP 自動化",
        "mcp.browser_desc":
            "純 Python 驅動系統已安裝的 Edge／Chrome，免 Node.js 與額外瀏覽器下載，支援截圖與狀態沿用。",
        "mcp.github_tag": "PR / CI 審查",
        "mcp.github_desc": "檢索 Issue、PR Diff、Review 與 Actions CI 日誌，支援範本感知 PR 建立與人工確認機制。",
        "mcp.sqlite_tag": "本機資料庫",
        "mcp.sqlite_desc": "SQLite 結構探查、DDL 檢視、唯讀 SELECT 查詢、EXPLAIN 與健康診斷，支援執行期安全切庫。",
        "mcp.mysql_tag": "遠端 DB 唯讀",
        "mcp.mysql_desc": "MySQL / MariaDB 結構檢索、複寫與伺服器狀態巡檢，強制單一唯讀查詢與憑證安全詢問。",
        "mcp.mssql_tag": "SQL Server",
        "mcp.mssql_desc": "Microsoft SQL Server DMV 效能診斷、缺失索引分析、備份／AG 狀態巡檢與唯讀查詢。",
        "mcp.mongodb_tag": "MongoDB 唯讀",
        "mcp.mongodb_desc":
            "MongoDB 唯讀 find／aggregate 查詢、執行計畫、索引使用率與複寫集／分片健康診斷，支援多節點與 Atlas SRV。",
        "mcp.memory_tag": "跨會話記憶",
        "mcp.memory_desc": "基於本機 JSON 與工作區隔離的長期記憶檢索與事實管理，不佔用固定系統提示詞預算。",
        "mcp.rhel_tag": "SSH 唯讀巡檢",
        "mcp.rhel_desc": "遠端 RHEL / Linux 主機結構化唯讀健康檢查、Journal 日誌與憑證到期診斷，支援金鑰與密碼雙軌。",
        "mcp.rdp_tag": "RDP 視覺控制",
        "mcp.rdp_desc": "遠端 Windows RDP（Port 3389）畫面截圖、唯讀系統巡檢與綁定安全視窗的操作控制。",
        "mcp.netdiag_tag": "分層網路診斷",
        "mcp.netdiag_desc": "DNS → TCP → TLS 憑證鏈 → HTTP 分層舉證診斷與多解析器比對，預設停用並強制逐次確認。",

        "inst.eyebrow": "Quick Install",
        "inst.title": "選擇最適合你的安裝方式",
        "inst.sub":
            "無論是一般個人電腦、沒有 PowerShell 的受控企業環境，或是習慣 <code>uv</code>／<code>pip</code> 的開發者，都能一分鐘內就緒。",
        "inst.tab_ps": "Windows（PowerShell）",
        "inst.tab_cmd": "Windows 企業環境（CMD）",
        "inst.tab_posix": "Linux / macOS",
        "inst.tab_git": "uv / pipx / pip（Git）",
        "inst.tab_zip": "離線可攜版 ZIP",

        "inst.ps_title": "Windows 一鍵安裝（推薦）",
        "inst.ps_desc":
            "自動下載最新可攜式發行包（含官方簽章 Python 3.14 環境，無需預裝 Python）、驗證 SHA-256 校驗碼並註冊 <code>pocket</code> 指令。",
        "inst.ps_note":
            "💡 安裝於 <code>%LOCALAPPDATA%\\PocketAgent</code>，個人設定 <code>~/.pocket-agent</code> 獨立保存；日後在 CLI 內輸入 <code>/update</code> 即可原地追蹤更新。",

        "inst.cmd_title": "Windows 受控企業環境（純 CMD，免 PowerShell）",
        "inst.cmd_desc":
            "專為群組原則封鎖 PowerShell 或限制遠端腳本執行的企業工作機設計，僅使用 Windows 內建 <code>curl</code> 與 <code>cmd.exe</code> 完成安裝。",
        "inst.cmd_note":
            "💡 完整保留 Modern Portable 架構，支援 SHA-256 驗證與 CLI 內建 <code>/update</code> 原地更新，移除時傳入 <code>--uninstall</code> 即可。",

        "inst.posix_title": "Linux / macOS 一鍵安裝",
        "inst.posix_desc":
            "自動建立隔離虛擬環境於 <code>~/.local/share/pocket-agent</code>，並於 <code>~/.local/bin/</code> 註冊 <code>pocket</code> 與 <code>pocket-agent</code> 指令。",
        "inst.posix_note":
            "💡 若系統已安裝 <code>uv</code>，安裝腳本會自動取得 Python 3.14+；未安裝 <code>uv</code> 則需本機具備 Python 3.14+（含 <code>venv</code>）。",

        "inst.git_title": "透過 uv tool / pipx / pip 從 Git 安裝",
        "inst.git_desc":
            "適合已具備 <strong>Python 3.14+</strong> 與 <strong>Git</strong> 的開發者，優先推薦使用隔離 CLI 工具的 <code>uv tool</code> 或 <code>pipx</code>：",
        "inst.git_note":
            "💡 升級請重新執行對應工具的 upgrade 指令（如 <code>uv tool upgrade pocket-agent</code>）；請避免與「一鍵安裝」混裝於同台機器，以免 <code>PATH</code> 出現重複指令。",

        "inst.zip_title": "離線／免腳本手動安裝（Windows 可攜版 ZIP）",
        "inst.zip_desc":
            "不修改系統 <code>PATH</code>、不需安裝 Python，直接解壓縮至任意資料夾（例如 <code>D:\\PocketAgent</code>）後雙擊 <code>pocket.bat</code> 即可啟動。",
        "inst.zip_btn_dl": "下載最新 PocketAgent-portable.zip",
        "inst.zip_btn_all": "瀏覽所有 Releases",
        "inst.zip_note":
            "💡 隨附 python.org 官方簽章執行環境與所有套件，避免未簽章單檔 <code>.exe</code> 觸發企業防毒軟體誤判。",

        "step.1_title": "完成安裝",
        "step.1_desc":
            "任選上方一種安裝方式，確保終端機可使用 <code>pocket</code>（或可攜目錄內 <code>pocket.bat</code>）。",
        "step.2_title": "執行 pocket setup",
        "step.2_desc":
            "互動式精靈引導選擇語系、登入 4 軌 OAuth（ChatGPT／Copilot／Gemini）或填入 API Key、配置預設模型或 Auto-Route。",
        "step.3_title": "輸入 pocket 開工",
        "step.3_desc":
            "立即進入互動對話面板，支援 <code>@檔名</code>、<code>Alt+V</code> 剪貼簿截圖貼上、<code>/bg</code> 背景研究與 MCP 工具。",

        "headless.title": "CI/CD 非互動無頭執行模式（pocket run）",
        "headless.badge": "結束碼 0 / 1 / 2",
        "headless.desc":
            "直接透過管線將 diff 或日誌交給單輪自動化任務，支援 <code>--json</code> 報告、零依賴 <code>--json-schema</code> 驗證（不符時自動重試）與明確結束碼（<code>0</code> 成功、<code>1</code> 失敗、<code>2</code> 確認閘道攔截）。",

        "footer.copy":
            "<strong>PocketAgent</strong> · Released under the MIT License · 請於授權且受控環境中使用並審慎核對確認提示",
        "footer.docs": "技術文件",

        "ui.copy": "複製",
        "ui.copied": "已複製",
        "ui.toast_copied": "已複製到剪貼簿",
        "ui.toast_copy_fail": "複製失敗，請手動選取指令",
    },
};
