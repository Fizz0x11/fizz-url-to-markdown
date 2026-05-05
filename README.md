# fizz-url-to-markdown

使用 Chrome CDP 将任意 URL 转换为 Markdown 的 Skill。支持自动捕获和等待模式（用于需要登录的页面）。

## 功能特性

- **Chrome CDP 渲染**：完整 JavaScript 渲染，支持懒加载图片
- **双模式支持**：
  - `auto` 模式：页面加载后自动捕获
  - `wait` 模式：等待用户确认后再捕获（适用于需要登录的页面）
- **自动元数据提取**：URL、标题、描述、作者、发布时间
- **微信文章优化**：特殊处理懒加载图片、表格、代码块

## 安装

```bash
# 克隆到本地
git clone <repo-url> fizz-url-to-markdown
cd fizz-url-to-markdown

# 安装依赖
bun install
# 或
npm install
```

## 使用方法

```bash
# 自动模式（默认）
bun scripts/main.ts <url>

# 等待模式（需要登录的页面）
bun scripts/main.ts <url> --wait

# 指定输出文件
bun scripts/main.ts <url> -o output.md

# 设置超时时间
bun scripts/main.ts <url> --timeout 60000
```

## 配置

### 环境变量

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `URL_DATA_DIR` | 数据保存目录 | `./data` |
| `URL_CHROME_PATH` | Chrome 可执行文件路径 | 系统默认 |
| `URL_CHROME_PROFILE_DIR` | Chrome 配置目录 | 系统默认 |

### EXTEND.md 配置

在 Skill 目录下创建 `EXTEND.md`：

```markdown
default_data_dir: /your/custom/path
```

## 项目结构

```
fizz-url-to-markdown/
├── SKILL.md              # Skill 定义文件
├── README.md             # 本文件
├── package.json          # 依赖配置
├── scripts/
│   ├── main.ts           # CLI 入口
│   ├── paths.ts          # 路径解析
│   ├── constants.ts      # 常量定义
│   ├── cdp.ts            # Chrome CDP 连接
│   └── html-to-markdown.ts  # HTML 转 Markdown
└── data/                 # 数据输出目录（需手动创建或设置环境变量）
```

## 与 Obsidian 配合使用

这个 Skill 是为 Obsidian 笔记工作流设计的：

1. 抓取文章 → 保存到 `data/` 目录
2. 自动生成笔记结构（我的疑问 + 核心洞察 + 使用场景 + Mermaid）
3. 合并原文和笔记
4. 自动检测 GitHub 链接并克隆项目

## 依赖

- Chrome/Chromium 浏览器
- Bun 或 Node.js

## License

MIT
