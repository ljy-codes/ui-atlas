# UI Atlas · UI 图谱

**给多个项目反复取用的 UI 想法源。** 从页面、交互、数据和视觉规则中选择合适的想法，组合成每个项目自己的设计说明。

## 直接开始

| 入口 | 用法 |
| --- | --- |
| [想法目录](ideas/README.md) | 27 张完整卡片；按任务选取，阅读适用边界与项目变体 |
| [可视浏览页](index.html) | 克隆或下载仓库后双击 `index.html`；搜索、预览、多选并导出完整说明 |
| [跨项目使用指南](guides/use-in-project.md) | 把选中的想法带到现有项目，沿用该项目的品牌、组件和技术栈 |
| [项目说明模板](templates/project-brief.md) / [DESIGN.md 模板](templates/DESIGN.md) | 将参考转成明确的页面、状态、参数与验收条件 |

浏览页无构建依赖，可离线打开。GitHub 中点击 HTML 文件会显示源码；本地双击即可使用。

## 想法可以怎样组合

| 项目类型 | 起始方案 |
| --- | --- |
| SaaS 后台、运营工具 | [工作台 + 上下文详情 + 指标与目标](recipes/saas-dashboard.md) |
| 产品介绍、营销页 | [产品叙事 + 对比决策 + 行动层级](recipes/product-landing.md) |
| 知识库、素材管理器 | [可检索资源库 + 阅读详情 + 命令搜索](recipes/knowledge-library.md) |
| AI 生成、创作工具 | [AI 工作空间 + 异步反馈 + 可编辑集合](recipes/ai-creation.md) |
| 内容、会员产品 | [阅读 + 对比决策 + 分步任务](recipes/content-product.md) |
| 个人记录、习惯工具 | [工作台 + 活动矩阵 + 趋势探索](recipes/personal-tracker.md) |
| 视觉实验、AI 设计工具 | [AI 工作空间 + 物理交互 + 光学层级 + Skill 选择链](recipes/visual-playground.md) |

每张卡片都有：意图、适用与不适用场景、结构骨架、交互状态、可调参数、三个项目变体、响应式与键盘处理、可复制的 AI brief、验收点及来源。

同一个「上下文详情」想法，可以成为订单侧栏、素材属性面板或知识库引用预览。保留的是上下文规则，内容、视觉和操作由项目决定。

## 导出给另一个项目

需要 Python 3，无第三方依赖。在本仓库根目录执行：

```sh
python3 scripts/select_ideas.py --list
python3 scripts/select_ideas.py --query "搜索 资源" --list --limit 4
python3 scripts/select_ideas.py --ids LAY-03 INT-03 VIS-02 --project "素材管理工具" > UI_BRIEF.md
python3 scripts/select_ideas.py --recipe ai-creation --project "写作助手" > UI_BRIEF.md
```

将生成的 `UI_BRIEF.md` 复制到目标项目，补齐用户、任务、真实内容和已有约束。文件包含选中卡片全文与稳定来源链接；让 AI 先解释取舍，再按目标项目的开发流程实现。浏览页也可以完成同样的选择与导出。

## 来源与配色

累计 **21 个提交链接，去重为 20 篇来源**，其中包含 6 篇微信补充资料与 4 篇最新 X 资料。另有 **39 个网站、工具与教程资源**，按稳定地址合并重复推荐。

- [来源账本](sources/README.md)与[微信补充资料](sources/wechat/README.md)：原始出处、摘要、关联卡片和核验范围。
- [结构化想法](data/ideas.json)、[资源](data/resources.json)、[来源](data/sources.json)：供程序检索与后续扩展使用。
- [三套原创语义配色](data/palettes.json)：浅色冷静、暖色阅读、深色工作台；各有四组计算的文字对比度。
- [来源配色转录](data/source-palettes.json)：已人工读取 S08 首张 Paper 的印刷色值；其余图片尚未完整转录。原创配色与来源转录分别记录。

所有想法卡与示意图均为编辑整理的设计参考。实际项目验证、官网阅读和来源图文审阅分别记录；部分演示视频与图片尚未逐项审阅。微信文章的主观标题保留为原题，未作为色彩历史或效果承诺。

## 专题参考

[组件资源](docs/components/libraries.md) · [交互动效词典](docs/motion/patterns.md) · [图表词典](docs/data-visualization/patterns.md) · [配色整理](docs/foundations/color.md) · [AI 设计工作流](docs/ai-workflow/design-skills.md) · [X 补充来源](sources/x/README.md) · [网站灵感](docs/inspiration/websites.md) · [开源工具](docs/tools/open-source-tools.md)

## 继续积累

按[收录说明](CONTRIBUTING.md)更新。卡片放入 `ideas/`，索引放入 `data/ideas.json`，可组合的项目方案放入 `recipes/`。修改卡片或数据后运行：

```sh
python3 scripts/build_gallery.py
```

该命令把 Markdown 与索引生成到 `web/catalog.js`；浏览页与命令行共用同一套内容。源码、数据与生成结果一起提交，下载后即可离线浏览。
