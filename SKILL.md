---
name: fizz-url-to-markdown
description: Fetch any URL and convert to markdown using Chrome CDP. Supports two modes - auto-capture on page load, or wait for user signal (for pages requiring login). Automatically detects GitHub links, clones repos to bigdata/, generates notes with 我的疑问 + 核心洞察 + 使用场景 + Mermaid diagrams, and organizes files into topic folders under oc-note/YYYY-MM-DD/. Original articles go to 采集0-ALL/, organized notes go to oc-note/YYYY-MM-DD/主题N：xxx/.
trigger: ["抓 wx", "抓取微信", "抓文章", "URL转MD", "url转md", "网页转markdown", "抓取链接"]
---

# URL to Markdown (Fizz Version)

Fetches any URL via Chrome CDP and converts HTML to clean markdown.

## 触发词

**主要触发词**：`抓 wx`、`抓取微信`、`抓文章`

**次要触发词**：`URL转MD`、`url转md`、`网页转markdown`、`抓取链接`

**执行原则**：收到 URL 或触发词时，优先使用此 skill 而不是直接调用底层方法

## ⚠️ 执行要求（CRITICAL - 自动执行，禁止等待用户提醒）

**抓取完成后，必须立即自动完成以下所有步骤，禁止等待用户提醒或询问**：

### Step 0: 自动执行所有步骤
**关键原则**：调用此skill时，执行者必须立即自动完成所有步骤，无需用户确认或提醒。如果用户没有看到"我的疑问"被添加，说明执行者违反了此规则。

### Step 1: 读取文章内容
- 读取刚抓取的 markdown 文件前 80 行
- 快速定位文章核心主题

### Step 2: 生成完整笔记（必须）
**禁止**：只抓取不生成笔记
**禁止**：只生成"我的疑问"而不生成答案/洞察
**禁止**：缺少 Mermaid 图解
**要求**：基于文章实际内容生成完整结构

#### 完整笔记结构（4 要素缺一不可）
```
## 我的疑问

**核心问题**：{从文章提炼的核心问题，一句话}

**具体疑问**：
1. **{疑问1}** - {为什么这个问题重要}
2. **{疑问2}** - {具体细节}
3. **{疑问3}** - {与Skills体系的关联}
...

---

## 核心洞察

**{洞察标题1}**：{一句话总结}
- {支撑细节1}
- {支撑细节2}
- {支撑细节3}

**{洞察标题2}**：{一句话总结}
- {支撑细节1}
- {支撑细节2}
...

---

## 使用场景

| 场景 | 应用方式 | 预期效果 |
|------|---------|---------|
| {场景1} | {如何应用} | {效果} |
| {场景2} | {如何应用} | {效果} |

---

## Mermaid 图解

```mermaid
{根据文章内容生成对应的流程图/架构图/对比图}
```

---

**插入位置**：`## 我的疑问` 放在标题之后、正文之前（frontmatter 之后的第一章）

**疑问生成规则**：
1. 提炼 4-6 个具体问题，基于文章实际内容
2. 问题必须包含：技术原理、具体数字/规模、与用户 Skills 体系的关联
3. 涉及 GitHub 项目的，必须说明：为什么需要处理？

**Mermaid 图解生成规则（强制）**：
1. 根据文章内容类型选择合适的图表类型：
   - 流程/步骤类 → flowchart
   - 架构/层次类 → architecture diagram
   - 对比/选择类 → comparison table 或 flowchart
   - 时间/序列类 → sequence diagram
   - 状态/转化类 → state diagram
2. Mermaid 图必须与文章核心内容相关，不能凭空生成
3. 图表内文字使用中文

### Step 2.5: 目录组织规则（CRITICAL）

**文件组织原则**：
- 最终产出一份文件（笔记 + 原文合并）
- 原文图片保留在文件中（Obsidian 格式 `![[xxx_MD5.png]]`）

**主题文件夹结构**：
```
oc-note/YYYY-MM-DD/
└── 主题N：简短标题/
    └── YYYY-MM-DD-HHmmss-原文章标题.md   ← 合并后的单文件
```

**执行步骤**：
1. 生成笔记（我的疑问 + 核心洞察 + 使用场景 + Mermaid）
2. 将笔记插入到原文 frontmatter 之后（见 Step 3）
3. 保存到 `oc-note/YYYY-MM-DD/主题N：xxx/`，文件名用原文标题
4. 删除采集0-ALL 中的原文（已合并，不需要两份）
5. 如有 assets，配图文件夹也放到同一主题文件夹

---

### Step 3: 合并为单份文件

**最终产物是一份合并后的文件**，包含：
```
1. frontmatter（url, title, description, author, captured_at）
2. 标题（# 标题）
3. 我的疑问（## 我的疑问 ...）
4. 核心洞察（## 核心洞察 ...）
5. 使用场景（## 使用场景 ...）
6. Mermaid 图解（```mermaid ...```）
7. 分隔线（---）
8. 正文（原文章内容，图片保留）
```

**操作**：
1. 读取原文文件
2. 将笔记结构插入到 frontmatter 之后、原文标题之后的位置
3. 保留原文中的所有图片（`![]()` 格式）
4. 保存为 `YYYY-MM-DD-HHmmss-原文章标题.md`
5. 删除采集0-ALL 中的原文（已合并）

**注意**：笔记和原文是**同一个文件**，不是分开的两个文件！

**操作**：
1. 读取原文文件
2. 删除文件末尾可能存在的"我的疑问"（如果之前放错位置）
3. 将完整笔记结构插入到 frontmatter 之后、正文之前的位置

## GitHub 链接检测与自动 TBC 分析

**抓取完成后，自动执行以下流程**：

### Step 4: 检测 GitHub 链接

```bash
output_file="${DATA_DIR}/{文件名}.md"

# 检测两种格式：完整URL 和 owner/repo 格式
grep -iE "(https?://github\.com/[a-zA-Z0-9_-]+/[a-zA-Z0-9_.-]+[^\s\)]*|[a-zA-Z0-9_-]+/[a-zA-Z0-9_.-]+)" "${output_file}" 2>/dev/null | \
  grep -oE "github\.com/[a-zA-Z0-9_-]+/[a-zA-Z0-9_.-]+|[a-zA-Z0-9_-]+/[a-zA-Z0-9_.-]+" | \
  sort -u | head -10
```

### Step 5: 验证并克隆 GitHub 项目

**源码存放目录**：`${BIGDATA_DIR}/` （用户配置的可写目录）

**⚠️ CRITICAL - 克隆前必须检查 bigdata 是否已存在**：
```bash
SOURCE_DIR="${BIGDATA_DIR}"

# 从文章中提取的 GitHub 链接格式可能是：
# 1. https://github.com/owner/repo
# 2. github.com/owner/repo
# 3. owner/repo

for repo in $(grep -oE "github\.com/[a-zA-Z0-9_-]+/[a-zA-Z0-9_.-]+|[a-zA-Z0-9_-]+/[a-zA-Z0-9_.-]+" "${output_file}" | sort -u); do
  # 清理格式，提取 owner/repo
  owner_repo=$(echo "$repo" | sed 's|https\?://||' | sed 's|github\.com/||' | sed 's|\.git$||')

  # 检查两种可能的目录结构
  # 情况1: bigdata/owner/repo (标准结构)
  # 情况2: bigdata/repo (一些旧仓库可能是这样)

  if [ -d "${SOURCE_DIR}/${owner_repo}" ]; then
    echo "✅ SKIP: ${owner_repo} already exists in bigdata"
    continue
  fi

  # 检查父目录是否存在（可能是 bigdata/repo 的情况）
  repo_name=$(basename "$owner_repo")
  if [ -d "${SOURCE_DIR}/${repo_name}" ]; then
    echo "✅ SKIP: ${repo_name} already exists in bigdata (at ${SOURCE_DIR}/${repo_name})"
    continue
  fi

  echo "📦 CLONE: ${owner_repo}"
  git clone "https://github.com/${owner_repo}.git" "${SOURCE_DIR}/${owner_repo}/" 2>&1
done
```

**检查 bigdata 中已有哪些仓库**：
```bash
# 快速列出 bigdata 中所有 GitHub 项目
ls -d ${BIGDATA_DIR}/*/ 2>/dev/null | xargs -I{} basename {} | grep -v "^[0-9]" | sort
```

**自动验证每个检测到的项目**（使用 mcp__fetch__fetch）：
- Star 数 > 0 或 有实际内容 → 真实项目 → 克隆
- Star 数 = 0 且无内容 → 可能是虚假引用 → 跳过

### Step 6: GitHub 链接提取（创建新索引文件）

**核心原则**：
- 原文在 `采集0-ALL/` 目录保持不动
- 有 GitHub 链接时，**额外创建**一个索引文件到 `0-项目分析/` 目录

#### 情况 A：有 GitHub 链接

**创建索引文件到**：`${DATA_DIR}/0-项目分析/`

**文件名**：`{时间戳}-{文章标题}-GitHub索引.md`

**文件内容**：
```markdown
---
url: {原文URL}
title: {文章标题}
gh_repos:
  - owner/repo1
  - owner/repo2
captured_at: {时间戳}
---

## GitHub 项目索引

| # | 仓库 | Star | 克隆目录 |
|---|------|------|----------|
| 1 | owner/repo1 | ⭐ N | bigdata/owner/repo1/ |
| 2 | owner/repo2 | ⭐ N | bigdata/owner/repo2/ |

## 原文位置

**原文文件**：`采集0-ALL/{时间戳}-{文章标题}.md`

## TBC 触发建议

如有需要，启动 TBC Harness 进行深度分析。
```

#### 情况 B：无 GitHub 链接

**无需额外操作**，原文已在 `采集0-ALL/` 目录

### Step 7: 启动 TBC Harness 分析（如需要）

**发现 GitHub 项目后，提示用户启动 TBC Harness**：

**TBC 框架路径**：`oc-workflow/tbc-framework/SKILL.md`

**触发方式**：
```
🔗 检测到 {n} 个 GitHub 项目：

| # | 项目 | Star | 仓库路径 |
|---|------|------|----------|
| 1 | owner/repo | ⭐ 114 | {SOURCE_DIR}/{owner}/{repo}/ |
| 2 | owner/repo | ⭐ 23 | {SOURCE_DIR}/{owner}/{repo}/ |

请确认是否启动 TBC Harness 进行深度分析？
输入 "TBC" 或 "启动TBC" 继续
```

---

## ⚠️ 抓取完成后的检查清单

**每次抓取完成后，必须执行以下检查**：

### 1. 图片检查
- [ ] 打开生成的 md 文件，搜索 `![]`
- [ ] 检查是否有图片显示为空白或占位符
- [ ] 检查是否有 SVG 占位符（`data:image/svg+xml`）
- [ ] **微信文章建议使用 `--wait` 模式**：滚动页面确保图片加载后再捕获
- [ ] 如有遗漏，使用 `--wait` 模式重新抓取

### 2. 表格检查
- [ ] 搜索 `|` 字符，确认表格结构完整
- [ ] 如表格格式丢失，记录问题反馈

### 3. GitHub 克隆检查 ⚠️
- [ ] 从文章中提取所有 GitHub 链接
- [ ] 检查 bigdata 目录是否已存在
- [ ] 未克隆的仓库立即克隆
- [ ] **禁止跳过此步骤**

### 4. 推送检查
- [ ] 确认文章已推送到 GitHub
- [ ] 确认 GitHub 索引文件已创建（如有 GitHub 链接）

**TBC 执行流程**（六层架构）：
```
输入预处理层 → 诊断层 → 规划层 → 执行层 → 验证层 → 融合层 → 产出层
```

**TBC 产出目录**：
```
oc-note/YYYY-MM-DD/主题N：{repo名}-TBC完整产出/
├── YYYY-MM-DD-HHmmss-【AI-索引-TBC产出清单】.md   # 整合索引（必须）
├── YYYY-MM-DD-HHmmss-【AI-工作-EV验证-{项目}】.md
├── YYYY-MM-DD-HHmmss-【AI-学习-{项目}源码深度分析】.md
├── YYYY-MM-DD-HHmmss-【AI-学习-Hermes报告-{项目}】.md
├── YYYY-MM-DD-HHmmss-【AI-反思-{项目}消化笔记】.md
└── YYYY-MM-DD-HHmmss-【AI-工作-SelfReview审计-{项目}】.md
```

**命名规则**：
- 主题序号：查询 `oc-note/YYYY-MM-DD/` 下已用序号（主题1-9、X等），选最小可用
- 产出文件名必须包含对应文章标题（从 YAML front matter 的 `title` 获取）
- 时间戳由 TBC 主 Agent 统一下发

## Script Directory

**Important**: All scripts are located in the `scripts/` subdirectory of this skill.

**Agent Execution Instructions**:
1. Determine this SKILL.md file's directory path as `SKILL_DIR`
2. Script path = `${SKILL_DIR}/scripts/<script-name>.ts`
3. Replace all `${SKILL_DIR}` in this document with the actual path

**Script Reference**:
| Script | Purpose |
|--------|---------|
| `scripts/main.ts` | CLI entry point for URL fetching |

## Preferences (EXTEND.md)

Use Bash to check EXTEND.md existence (priority order):

```bash
# Check project-level first
test -f .fizz-skills/fizz-url-to-markdown/EXTEND.md && echo "project"

# Then user-level (cross-platform: $HOME works on macOS/Linux/WSL)
test -f "$HOME/.fizz-skills/fizz-url-to-markdown/EXTEND.md" && echo "user"
```

|  Path  |     Location      |
|--------|-------------------|
| .fizz-skills/fizz-url-to-markdown/EXTEND.md | Project directory |
| $HOME/.fizz-skills/fizz-url-to-markdown/EXTEND.md | User home |

|  Result  |                                  Action                                   |
|----------|---------------------------------------------------------------------------|
| Found     | Read, parse, apply settings                                               |
| Not found | Use defaults                                                              |

**EXTEND.md Supports**: Default output directory | Default capture mode | Timeout settings

## Features

- Chrome CDP for full JavaScript rendering
- Two capture modes: auto or wait-for-user
- Clean markdown output with metadata
- Handles login-required pages via wait mode

## Usage

```bash
# Auto mode (default) - capture when page loads
npx -y bun ${SKILL_DIR}/scripts/main.ts <url>

# Wait mode - wait for user signal before capture
npx -y bun ${SKILL_DIR}/scripts/main.ts <url> --wait

# Save to specific file
npx -y bun ${SKILL_DIR}/scripts/main.ts <url> -o output.md
```

## Options

| Option | Description |
|--------|-------------|
| `<url>` | URL to fetch |
| `-o <path>` | Output file path (default: auto-generated) |
| `--wait` | Wait for user signal before capturing |
| `--timeout <ms>` | Page load timeout (default: 30000) |

## Capture Modes

| Mode | Behavior | Use When |
|------|----------|----------|
| Auto (default) | Capture on network idle | Public pages, static content |
| Wait (`--wait`) | User signals when ready | Login-required, lazy loading, paywalls |

**Wait mode workflow**:
1. Run with `--wait` → script outputs "Press Enter when ready"
2. Ask user to confirm page is ready
3. Send newline to stdin to trigger capture

## Output Format

YAML front matter with `url`, `title`, `description`, `author`, `published`, `captured_at` fields, followed by converted markdown content.

## Output Directory

**配置方式**：通过环境变量或 EXTEND.md 配置

**环境变量**：
```bash
# 设置数据目录
export URL_DATA_DIR="./data"  # 或其他你想要的目录
```

**EXTEND.md 配置**（可选）：
```markdown
default_data_dir: /your/custom/path
```

**文件名格式**：`{YYYY-MM-DD-HHmmss}-{文章标题}.md`

> 时间戳作用：快速判断文件新旧 + 避免同名覆盖 + 方便批量处理

**使用方式**：

```bash
# 方式1：设置环境变量（推荐）
URL_DATA_DIR="./data" bun ${SKILL_DIR}/scripts/main.ts <url>

# 方式2：直接指定输出文件
bun ${SKILL_DIR}/scripts/main.ts <url> -o "./data/article-title.md"
```

**文件名生成规则**：
- 基于文章标题转换为 kebab-case
- 如：`新一代龙虾，Hermes Agent「爱马仕」实操全解` → `xin-yi-dai-long-xia-hermes-agent.md`
- 冲突时添加时间戳：`xin-yi-dai-long-xia-hermes-agent-20260413-143000.md`

## Environment Variables

| Variable | Description |
|----------|-------------|
| `URL_CHROME_PATH` | Custom Chrome executable path |
| `URL_DATA_DIR` | Custom data directory (default: ./data) |
| `URL_CHROME_PROFILE_DIR` | Custom Chrome profile directory |

**Troubleshooting**: Chrome not found → set `URL_CHROME_PATH`. Timeout → increase `--timeout`. Complex pages → try `--wait` mode.

## Extension Support

Custom configurations via EXTEND.md. See **Preferences** section for paths and supported options.

## Gotchas (Avoid These Pitfalls)

```yaml
gotchas:
  - 坑点: Chrome not found → 错误: Chrome not found at default path
    解决: Set URL_CHROME_PATH environment variable or install Chrome

  - 坑点: Timeout on complex pages → 错误: Page load timeout
    解决: Use --wait mode for login-required pages, or increase --timeout value

  - 坑点: WeChat articles fail to load images → 部分图片无法显示
    解决: WeChat has anti-scraping measures; use wechat-article-extractor fallback

  - 坑点: Output file encoding issues → 中文文件名乱码
    解决: Ensure terminal supports UTF-8 encoding

  # 时间戳坑点
  - 坑点: 文件名无时间戳 → 问题: 无法判断文件新旧，批量处理时容易混淆
    解决: 统一使用 {YYYY-MM-DD-HHMMSS}-{标题} 格式命名，时间戳取自 captured_at 或 mtime

  - 坑点: 时间戳格式不统一 → 问题: 有的用 20260413，有的用 2026-04-13-153040
    解决: 统一格式 {YYYY-MM-DD-HHMMSS}（如 2026-04-13-153040），连字符分隔

  # GitHub 下载失败点
  - 坑点: git clone 失败 (网络问题) → 错误: Connection timeout or refused
    解决: 检查网络代理，尝试设置 git config --global http.proxy

  - 坑点: git clone 失败 (仓库不存在) → 错误: Repository not found (404)
    解决: EV验证时跳过 star=0 且无内容的项目，可能是虚假引用

  - 坑点: 忘记检查 bigdata 导致重复克隆 → 错误: destination path already exists
    解决: **克隆前必须先检查** ${BIGDATA_DIR}/ 是否已存在该仓库
    检查命令: ls -d ${BIGDATA_DIR}/{owner}/{repo}

  - 坑点: WeChat 图片抓不全 → 问题: 部分图片显示为占位符或空白
    解决: 已增加滚动次数(20次)和等待时间(2.5s)，并移除SVG占位符

  - 坑点: 表格格式丢失 → 问题: 表格变成乱码或无结构文本
    解决: 已优化 Turndown 表格规则，保留 table 结构

  - 坑点: 代码块变单行 → 问题: 多行代码被转成 `inline code` 导致格式丢失
    解决: 已优化 normalizeMarkdown 函数和添加 wechatCodeBlock 规则，保护代码块格式不被压缩
    特征: 单行代码超过20字符且包含 `func `、`:=`、`{}` 等模式将被转为 fenced code

  - 坑点: SVG占位符图片 → 问题: 懒加载图片变成 `data:image/svg+xml` 占位符
    解决: autoScroll 已增强触发懒加载；data-src 已复制到 src；仍有问题请用 --wait 模式

  - 坑点: 微信图片懒加载机制 → 问题: WeChat 使用特殊懒加载，autoScroll 无法完全触发
    解决: 微信文章建议使用 `--wait` 模式，手动滚动确保图片加载后再捕获
    命令: bun scripts/main.ts <url> --wait

  - 坑点: 表格格式丢失 → 问题: 微信表格被解析成一列乱码
    解决: tableWithStyle 规则已优化，检测 `<table>` 结构并保留

  - 坑点: npx skills add 失败 → 错误: npm install failed
    解决: fallback 到 git clone

  - 坑点: 源码目录已存在 → 错误: destination path already exists
    解决: 使用 `git -C <dir> pull` 更新，或跳过该仓库

  - 坑点: GitHub API 限流 → 错误: API rate limit exceeded
    解决: 使用 mcp__fetch__fetch 替代 gh 命令，或等待限流恢复

  - 坑点: 项目名歧义 → 同一个名字匹配到多个项目
    解决: 使用完整 URL 或 owner/repo 格式消除歧义

  - 坑点: 旧文件缺少时间戳 → 问题: 历史文件无法判断新旧
    解决: 使用 mtime（文件修改时间）作为时间戳批量重命名
```

## Goldcases (Best Practices)

```yaml
goldcases:
  - 场景: Public article saving (e.g., 公众号文章、技术博客)
    做法: 使用 auto mode，默认配置即可
    效果: 自动等待网络空闲后捕获，输出完整 markdown

  - 场景: Login-required content (e.g., 付费文章、个人动态)
    做法: 使用 --wait 模式，手动确认页面加载完成后再捕获
    效果: 绕过登录限制，获取完整内容

  - 场景: GitHub repository analysis
    做法: 抓取后自动检测 GitHub 链接，询问是否启用 TBC 分析
    效果: 无缝衔接深度代码分析流程

  - 场景: 文章有 GitHub 链接
    做法: 自动分流到 `0-项目分析/` 目录，插入详细 GitHub 分析说明
    效果: 有 GitHub 项目的文章与普通文章分开管理，方便后续 TBC 处理

  - 场景: 批量历史文件整理
    做法: 使用 mtime 作为时间戳批量重命名，自动添加时间戳前缀 + 补充我的疑问
    效果: 116 个历史文件统一带时间戳，一眼看出新旧
```
