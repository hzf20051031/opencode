export const zh = {
  // index.ts - 入口
  "help.show": "显示帮助",
  "version.show": "显示版本号",
  "option.print-logs": "将日志输出到 stderr",
  "option.log-level": "日志级别",
  "option.pure": "不使用外部插件运行",
  "completion": "生成 shell 自动补全脚本",

  // run.ts - 核心命令
  "run.describe": "使用消息运行 opencode",
  "run.message": "要发送的消息",
  "run.command": "要运行的命令，使用 message 传递参数",
  "run.continue": "继续上一次会话",
  "run.session": "要继续的会话 ID",
  "run.fork": "在继续之前分叉会话（需要 --continue 或 --session）",
  "run.share": "分享会话",
  "run.model": "使用的模型，格式为 provider/model",
  "run.agent": "使用的代理",
  "run.format": "格式：default（格式化）或 json（原始 JSON 事件）",
  "run.file": "附加到消息的文件",
  "run.title": "会话标题（未提供值时使用截断的提示词）",
  "run.attach": "附加到正在运行的 opencode 服务器（例如 http://localhost:4096）",
  "run.password": "基本认证密码（默认使用 OPENCODE_SERVER_PASSWORD）",
  "run.username": "基本认证用户名（默认使用 OPENCODE_SERVER_USERNAME 或 'opencode'）",
  "run.dir": "运行目录，如果附加则为远程服务器路径",
  "run.port": "本地服务器端口（默认随机端口）",
  "run.variant": "模型变体（提供商特定的推理强度，如 high, max, minimal）",
  "run.thinking": "显示思考过程",
  "run.replay": "恢复和调整大小时重放交互历史（使用 --no-replay 禁用）",
  "run.replay-limit": "将可见交互重放限制为最新的 N 条消息",
  "run.interactive": "以直接交互分页模式运行",
  "run.auto": "自动批准未明确拒绝的权限（危险！）",
  "run.demo": "启用演示斜杠命令",

  // generate.ts
  "generate.describe": "从提示词生成代码",
  "generate.prompt": "要生成的代码提示词",
  "generate.model": "要使用的模型，格式为 provider/model",
  "generate.variant": "模型变体",
  "generate.agent": "要使用的代理",
  "generate.timeout": "超时（秒）",

  // account.ts
  "account.describe": "管理 opencode 账户",

  // providers.ts
  "providers.describe": "列出可用的 AI 提供商",

  // agent.ts
  "agent.describe": "管理 agent",

  // upgrade.ts
  "upgrade.describe": "升级 opencode 到最新版本",

  // uninstall.ts
  "uninstall.describe": "卸载 opencode",

  // models.ts
  "models.describe": "列出可用模型",

  // serve.ts
  "serve.describe": "启动 opencode HTTP 服务器",

  // debug.ts
  "debug.describe": "调试会话或配置",

  // stats.ts
  "stats.describe": "查看使用统计",

  // mcp.ts
  "mcp.describe": "管理 MCP 服务器",

  // github.ts
  "github.describe": "GitHub 相关操作",

  // export.ts
  "export.describe": "导出会话数据",

  // import.ts
  "import.describe": "导入会话数据",

  // attach.ts
  "attach.describe": "附加到正在运行的会话",

  // tui.ts
  "tui.describe": "TUI 线程管理",

  // acp.ts
  "acp.describe": "Agent Communication Protocol",

  // web.ts
  "web.describe": "启动 Web 界面",

  // pr.ts
  "pr.describe": "创建拉取请求",

  // session.ts
  "session.describe": "管理会话",

  // db.ts
  "db.describe": "数据库工具",

  // plug.ts
  "plug.describe": "管理插件",

  // error.ts - 错误信息
  "error.mcp-failed": 'MCP 服务器 "{name}" 启动失败。注意，opencode 目前不支持 MCP 认证。',
  "error.model-not-found": "未找到模型：{provider}/{model}",
  "error.suggestions": "您是否想用：{suggestions}",
  "error.try-models": "尝试：`opencode models` 列出可用模型",
  "error.check-config": "或检查您的配置文件（opencode.json）中的 provider/model 名称",
  "error.provider-init-failed": '初始化提供商 "{provider}" 失败。请检查凭证和配置。',
  "error.config-invalid-json": "{path} 处的配置文件不是有效的 JSON(C){message}",
  "error.config-typo": '{path} 中的目录 "{dir}" 无效。请将目录重命名为 "{suggestion}" 或删除它。这是一个常见的拼写错误。',
  "error.config-remote-auth":
    '加载远程配置失败{remote}：服务器返回的是登录页面而非 JSON。\n认证缺失或已过期（该端点可能在 SSO 或身份感知代理后面）。\n{url_run}',
  "error.config-invalid": "配置无效{path}{message}",
  "error.unexpected": "意外错误",

  // ui.ts
  "error.prefix": "错误：",

  // run.ts handler - 运行时错误
  "run.error.must-provide": "您必须提供消息或命令",
  "run.error.fork-requires": "--fork 需要 --continue 或 --session",
  "run.error.mini-with-command": "--mini 不能与 --command 一起使用",
  "run.error.mini-subcommand": "--mini 不能与 run 子命令一起使用",
  "run.error.demo-requires": "--demo 需要 --mini",
  "run.error.mini-format-json": "--mini 不能与 --format json 一起使用",
  "run.error.replay-limit-requires": "--replay-limit 需要 --mini",
  "run.error.replay-limit-positive": "--replay-limit 必须为正整数",
  "run.error.mini-tty": "--mini 需要 TTY stdout",
  "run.error.session-not-found": "会话未找到",
  "run.error.create-session": "创建会话失败",
  "run.error.resolve-remote-dir": "无法解析远程目录",
  "run.error.change-dir": "切换目录失败：{dir}",
  "run.error.file-not-found": "文件未找到：{file}",
  "run.error.attach-directory": "没有共享文件系统，无法附加本地目录：{file}",
  "run.error.file-too-large": "无法附加大于 10 MiB 或特殊文件：{file}",
  "run.warn.agent-not-found": 'agent "{name}" 未找到。回退到默认 agent',
  "run.warn.agent-subagent": 'agent "{name}" 是子代理，不是主代理。回退到默认 agent',
  "run.warn.failed-list-agents": "从 {url} 列出 agent 失败。回退到默认 agent",
  "run.info.thinking": "思考：{text}",
  "run.info.permission-requested": "请求的权限：{permission} ({patterns})；自动拒绝",
  "run.info.tool-failed": "{tool} 执行失败",

  // error.ts - Extra
  "error.mcp-auth": "注意，opencode 目前不支持 MCP 认证。",

  // Mini command
  "mini.handler-unavailable": "Mini 命令处理器不可用",
} as const

export type CliTranslationKey = keyof typeof zh
