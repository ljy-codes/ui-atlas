#!/usr/bin/env python3
"""Select UI ideas and export a portable project brief; standard library only."""
import argparse
import json
import re
from pathlib import Path
from urllib.parse import urljoin

ROOT = Path(__file__).resolve().parents[1]
REPO = "https://github.com/ljy-codes/ui-atlas/blob/main/"


def portable_markdown(idea):
    body = (ROOT / idea["document"]).read_text(encoding="utf-8")

    def resolve(match):
        label, target = match.groups()
        if not re.match(r"https?://|mailto:", target):
            target = urljoin(REPO + idea["document"], target)
        return f"[{label}]({target})"

    body = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", resolve, body)
    lines = []
    in_code = False
    for line in body.splitlines():
        if line.startswith("```"):
            in_code = not in_code
        if not in_code and line.startswith("# "):
            continue  # The enclosing brief already supplies this card's title.
        if not in_code and re.match(r"\[返回首页\]", line):
            continue  # Drop the card's local navigation line.
        if not in_code and re.match(r"#{2,5} ", line):
            line = "#" + line
        lines.append(line)
    return "\n".join(lines).strip()


def compose_brief(ideas, project, stack, platform, updated):
    lines = [
        f"# {project} · UI 设计说明", "",
        f"- 技术栈：{stack}", f"- 主要设备：{platform}",
        "- 目标用户：［填写］", "- 核心任务：［填写一条端到端任务］",
        "- 真实内容与数据：［填写来源与口径］",
        "- 品牌与已有约束：［填写］",
        f"- 想法库版本：{updated}；选用 " + "、".join(i["id"] for i in ideas), "",
        "## 使用这些想法", "",
        "结合项目实际读取下面的完整规则，先说明页面骨架、状态路径和采用理由。",
        "保留目标项目已有的组件、设计变量与技术栈；需要调整的规则和未确定事项单独列出。",
        "将色彩、字号、间距、圆角和动效参数统一写入项目设计规范。",
        "实现后按各卡验收点检查真实内容、窄屏、键盘、加载、失败及减弱动态效果。",
        "本说明提供设计参考，具体采用范围由目标项目任务与约束决定。", "",
    ]
    for i in ideas:
        lines.extend([f"## {i['id']} · {i['title']}", "", i["intent"], "",
                      f"[原始卡片]({REPO}{i['document']})", "",
                      portable_markdown(i).strip(), "", "---", ""])
    return "\n".join(lines)


def main():
    catalog = json.loads((ROOT / "data/ideas.json").read_text(encoding="utf-8"))
    parser = argparse.ArgumentParser(description="从 UI Atlas 选择想法，输出可带到其他项目的完整 Markdown 说明。")
    group = parser.add_mutually_exclusive_group()
    group.add_argument("--ids", nargs="+", help="明确选择想法 ID，例如 LAY-02 INT-01 DAT-01")
    group.add_argument("--recipe", choices=[r["id"] for r in catalog["recipes"]])
    group.add_argument("--query", help="关键词匹配，多个词以空格分隔；任一词命中即可")
    parser.add_argument("--category", choices=list(catalog["categories"]))
    parser.add_argument("--limit", type=int, default=6, help="查询最多返回几张，默认 6")
    parser.add_argument("--list", action="store_true", help="只列索引，不展开完整卡片")
    parser.add_argument("--format", choices=["markdown", "json"], default="markdown")
    parser.add_argument("--project", default="［项目名称］")
    parser.add_argument("--stack", default="沿用目标项目现有技术栈")
    parser.add_argument("--platform", default="［桌面 / 移动 / 响应式］")
    args = parser.parse_args()
    if args.limit < 1 or args.limit > len(catalog["ideas"]):
        parser.error("--limit 必须在 1 到 24 之间")
    lookup = {i["id"]: i for i in catalog["ideas"]}
    selected = list(lookup.values())
    if args.ids:
        requested = list(dict.fromkeys(x.upper() for x in args.ids))
        missing = [x for x in requested if x not in lookup]
        if missing:
            parser.error("不存在的想法 ID：" + "、".join(missing))
        selected = [lookup[x] for x in requested]
    elif args.recipe:
        recipe = next(r for r in catalog["recipes"] if r["id"] == args.recipe)
        selected = [lookup[x] for x in recipe["idea_ids"]]
    if args.category:
        selected = [i for i in selected if i["category"] == args.category]
    if args.query is not None:
        terms = args.query.casefold().split()
        if not terms:
            parser.error("--query 需要至少一个非空关键词")
        ranked = []
        for i in selected:
            title = (i["id"] + " " + i["title"]).casefold()
            tags = " ".join(i["tags"]).casefold()
            intent = i["intent"].casefold()
            score = sum(5 * (t in title) + 3 * (t in tags) + (t in intent) for t in terms)
            if score:
                ranked.append((score, i))
        selected = [i for _, i in sorted(ranked, key=lambda pair: -pair[0])][:args.limit]
    if not selected:
        parser.error("没有匹配项；请缩短关键词，或使用 --list 查看 ID")
    if args.format == "json":
        print(json.dumps(dict(updated_at=catalog["updated_at"], ideas=selected), ensure_ascii=False, indent=2))
    elif args.list or not (args.ids or args.recipe or args.query is not None or args.category):
        for i in selected:
            print(f"{i['id']}  {i['title']}  · {' / '.join(i['tags'][:3])}")
    else:
        print(compose_brief(selected, args.project, args.stack, args.platform, catalog["updated_at"]))


if __name__ == "__main__":
    main()
