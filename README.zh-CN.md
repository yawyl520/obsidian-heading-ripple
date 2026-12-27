# Heading Ripple · 标题导航条

[English](README.md) · [官方社区插件商店](https://community.obsidian.md/plugins/andy-heading-ripple) · [GitHub Releases](https://github.com/yawyl520/obsidian-heading-ripple/releases/latest) · [MIT 许可证](LICENSE)

每条短横线代表当前笔记中的一个标题。沿着左侧横条移动鼠标，就能预览各节内容，点击即可跳转。

![示例笔记中的标题和三行正文](images/preview.png)

## 安装与更新

### 通过 Obsidian 社区插件商店安装（推荐）

1. 打开 **设置 → 第三方插件 → 浏览**（如提示，请先关闭安全模式）。
2. 搜索 **Heading Ripple**，或直接打开 [官方社区插件商店页面](https://community.obsidian.md/plugins/andy-heading-ripple)。
3. 点击 **安装**，完成后点击 **启用**。

后续在「设置 → 第三方插件 → 检查更新」中即可一键更新。

### 手动安装（备选）

1. 在 [GitHub Releases](https://github.com/yawyl520/obsidian-heading-ripple/releases/latest) 下载 `andy-heading-ripple.zip`。GitHub 自动生成的 Source code 压缩包需要自行构建。
2. 解压后将整个 `andy-heading-ripple` 文件夹放进笔记库的 `.obsidian/plugins/`。如果改过配置目录名，请相应替换 `.obsidian`。
3. 确认插件文件夹内直接包含 `main.js`、`manifest.json` 和 `styles.css`。重新加载 Obsidian，在「设置 → 第三方插件」中启用 Heading Ripple。

手动更新只需替换上面三个文件，保留存放偏好的 `data.json`，然后重新加载插件。请认准 ID `andy-heading-ripple`。商店中的 `heading-rail` 属于另一位作者。

## 使用

- 悬停时当前横条伸得最长，相邻横条依次缩短。移开后保留当前位置的高亮。
- 预览最多显示三行纯文本。遇到下一个标题（包括子标题）就停止，没有直接正文时仅显示标题行。
- 在阅读或编辑模式中点击跳转。同名标题按位置区分，编辑时光标会移到对应标题行。
- 各分栏独立显示。标题多时可在横条上滚动，没有标题时自动隐藏。
- 键盘聚焦后用 ↑、↓、Home、End 移动，Enter 或空格跳转，Esc 收起预览。

在「设置 → Heading Ripple」中可切换插件界面语言（**跟随 Obsidian**、**简体中文** 或 **English**），并分别开关标题级别标识和正文预览，标识可选灰色或绿色。两个开关都关闭时只显示标题。

![只显示标题的悬浮卡片](images/title-only.png)

## 兼容性与隐私

仅支持桌面端，最低版本设为 Obsidian 1.11.4，已在 macOS 的 Obsidian 1.14.5 上测试。修改标题后，索引刷新可能略有延迟。

插件在本地读取已打开笔记的标题索引和正文，按库保存显示偏好，不修改笔记正文，不联网。

[构建说明](README.md#development) · [反馈问题](https://github.com/yawyl520/obsidian-heading-ripple/issues)
