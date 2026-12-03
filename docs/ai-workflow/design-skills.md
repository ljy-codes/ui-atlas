# AI 设计 Skills 与知识资源

[返回首页](../../README.md) · 更新日期：2026-12-03

以下六个项目来自[MX狗哥的设计资源帖](https://x.com/RachidSettas/status/2127427890119606298)。已通过 GitHub 官方 API 核验仓库信息并读取项目文档；这里只做资源整理，尚未安装或运行。

## 按任务找资源

| 项目 | 类型 | 官方文档所述方向 | 适合何时查阅 |
| --- | --- | --- | --- |
| [Canvas Design](https://github.com/anthropics/skills/tree/main/skills/canvas-design) | 静态视觉设计 Skill | 先形成设计理念，再输出 PNG 或 PDF 等静态作品；官方 `skills/canvas-design/SKILL.md` 路径已核验。 | 海报、品牌视觉、艺术构图等任务。 |
| [Unslop](https://github.com/heydamir/unslop) | Web UI 改进 Skill | 从界面审视和设计方向出发，逐步处理间距、颜色、文字、布局与动效等问题。 | 已有页面需要减少模板感、改善层次与产品表达。 |
| [Hallmark](https://github.com/Nutlope/hallmark) | Web UI 设计与审查 Skill | 围绕页面任务选择视觉方向，支持主题、自定义、重设计与审查；文档包含对比度、焦点和减少动态效果等检查。 | 从业务目标建立页面方向，或审查已有页面。 |
| [Awesome DESIGN.md](https://github.com/VoltAgent/awesome-design-md) | 设计规范资源集 / 导航 | VoltAgent 整理、分析网站设计语言而形成的 Markdown 设计规范集合。 | 研究配色、字体、布局与组件规则，并提炼自己的设计说明。 |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | UI/UX 设计知识 Skill | 提供设计体系生成与检索相关能力，覆盖风格、配色、字体和界面规范等知识。 | 根据行业、产品和用户需求组织设计决策。 |
| [Emil Kowalski Skills](https://github.com/emilkowalski/skills) | UI 与动效 Skills 集合 | 包含动效构建、审查、性能、手势与界面细节等专用 Skills，按任务提供入口。 | 判断何处需要动效，以及如何选择时长、缓动和交互反馈。 |

Canvas Design 的输出面向静态视觉。Web UI 项目还需要处理可交互状态、响应式布局与可访问性。Awesome DESIGN.md 是参考资料集合，使用时应阅读具体规范的来源和适用场景。

## 按阶段选择，而不是全量安装

[S20 的十项开源设计 Skills 清单](../../sources/x/S20.md)补充了设计知识、视觉审查、架构图、交互工程和演示输出等方向。选择规则已整理为 [RES-01 · AI 设计 Skill 选择链](../../ideas/workflow/ai-design-skill-chain.md)：每次只选择一个主 Skill，先读取现有项目，再输出 DESIGN.md、审查报告、修改清单或可审阅演示。

可先按任务定位：

| 当前任务 | 候选方向 | 交付物 |
| --- | --- | --- |
| 建立视觉方向与设计变量 | UI UX Pro Max、Awesome DESIGN.md | 项目自己的 DESIGN.md |
| 减少模板感与审查层次 | Hallmark、[Impeccable](https://github.com/pbakaus/impeccable)、[Taste Skill](https://github.com/Leonxlnx/taste-skill) | 有依据的问题清单与修改建议 |
| 交互和动效实现 | Emil Kowalski Skills | 状态、焦点与减弱动态效果方案 |
| 解释架构或流程 | [Archify](https://github.com/tt-a1i/archify)、[Diagram Design](https://github.com/cathrynlavery/diagram-design) | 可阅读的架构图或信息图 |
| 汇报和演示 | [Frontend Slides](https://github.com/zarazhangrui/frontend-slides) | 与生产代码分开的 HTML 演示 |

网站复刻类资源只在有明确授权和内容边界时使用。仓库可访问、原帖星数、推荐排序和 Skill 的实际输出质量是不同事实；安装、依赖和项目兼容性仍需逐项核验。

## 建议工作流

1. **写清产品需求。** 记录目标用户、核心任务、内容与品牌约束。
2. **选择一个设计方向。** 阅读相关资源，说明字体、配色、布局与组件如何服务任务。
3. **落实到项目规范。** 用自己的 `DESIGN.md` 记录设计规则和取舍，标明参考来源。
4. **实现并检查。** 在实际页面核对交互状态、窄屏、键盘使用和动效表现。
5. **再挑专项工具。** 需要视觉改进时查 Unslop，需要动效审查时查 Emil 的对应 Skill，按实际问题选用。

安装方式、宿主支持与依赖请查各项目当前文档。本页的核验范围是仓库、文档与用途分类，不代表已完成安装验证。原帖中的风格数量、收藏量和效果承诺不作为收录依据。

## 来源

- [原帖：MX狗哥整理的六个设计资源](https://x.com/RachidSettas/status/2127427890119606298)
- [S20 · GitHub 开源设计 Skills 十项](https://x.com/double_burger_2/status/2127999848616276429)；各仓库可访问性已记录在[来源页](../../sources/x/S20.md)。
- 一手核验：上表所链接的 GitHub 仓库 README；Canvas Design 另读取了官方 `SKILL.md`。
