# UI Atlas · UI 图谱

面向设计师与 AI 编程实践的中文 UI 知识库。把分散的灵感、组件、配色与动效整理成可检索、可描述、可复用的设计知识。

## 从任务出发

| 你正在做什么 | 从这里开始 |
| --- | --- |
| 找网页风格、页脚、CTA 或着色器背景参考 | [灵感与网站](docs/inspiration/websites.md) |
| 为项目挑选现成组件 | [组件资源](docs/components/libraries.md) |
| 描述页面切换、抽屉、标签与微交互 | [交互与动效](docs/motion/patterns.md) |
| 给看板选择图表与数字动效 | [数据可视化](docs/data-visualization/patterns.md) |
| 整理配色并交给 AI 使用 | [配色基础](docs/foundations/color.md) |
| 找设计 Skill、设计规范和工作流参考 | [AI 设计工作流](docs/ai-workflow/design-skills.md) |
| 找图标、拖拽、原型、测试等工具 | [开源工具](docs/tools/open-source-tools.md) |

## 怎样使用

1. 先明确页面任务与约束，例如「后台看板，需要比较月度收入，支持键盘操作」。
2. 在对应文档里选择模式与参考资源，记录选择理由。
3. 给 AI 一份包含使用场景、参考链接、已有技术栈、状态变化和验收条件的说明。
4. 在实际项目中验证后，把结果补回知识条目。

示例：

```text
任务：为现有订单页增加详情查看。
参考模式：Side Drawer；让用户保留列表上下文。
约束：沿用项目的组件和颜色变量，窄屏调整为全屏详情。
状态：打开、加载、失败、关闭；关闭后恢复列表中的焦点。
验收：键盘可操作；开启减弱动态效果后仍能理解状态变化。
```

## 首批内容

2026-12-02 整理：11 个提交链接，按帖子 ID 去重后为 **10 篇来源**；提取并合并为 **32 个资源条目**。Scrolltide、shadcn/ui 和 UI/UX Pro Max 等重复推荐共用资源记录。

- [来源账本](sources/README.md)：原帖、摘要、归档位置、核验边界。
- [来源数据](data/sources.json)：清理分享参数后的链接与去重次数。
- [资源数据](data/resources.json)：官网或上游仓库、分类与来源关联，可供后续建站使用。

文档中的摘要与使用建议为重新整理；引用保留原作者与链接。帖子里的示例数量、价格和效果承诺不作为本库的长期结论。资源状态分别记录为「官网已读」「上游仓库可访问」或「仅来源提及」，均不代表已在项目中测试。

配色长图尚未转录为色值，演示视频尚未逐帧审阅；相关条目保留来源与待补充内容。

## 持续收录

使用[条目模板](templates/entry.md)补充知识，提交前参考[收录说明](CONTRIBUTING.md)。按知识主题组织目录；来源只保留一份，通过链接建立关联。

```text
docs/
  foundations/         配色与视觉基础
  components/          组件资源
  motion/              交互与动效
  data-visualization/  数据与图表
  ai-workflow/         AI 设计工作流
  inspiration/         灵感与案例
  tools/               工具索引
sources/               来源账本
data/                  结构化索引
templates/             收录模板
```
