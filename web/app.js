/* UI Atlas: dependency-free, local-first idea selection. */
"use strict";
const atlas = window.UI_ATLAS;
const $ = id => document.getElementById(id);
const selected = new Set();
let category = "all";
let activeIdea = null;
let toastTimer;
const repo = "https://github.com/ljy-codes/ui-atlas/blob/main/";
const escape = value => String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const bars = '<div class="bar"></div><div class="bar short"></div>';
const rows = (n = 3) => Array.from({length:n}, (_, i) => `<div class="mini-row"><i class="mini-dot"></i><div class="mini-lines">${bars}</div><span class="mini-pill">${i ? "处理中" : "已完成"}</span></div>`).join("");
const columns = '<div class="mini-cols"><div class="mini-box"><b>24.8k</b>总访问</div><div class="mini-box"><b>+12%</b>本月增长</div></div>';
const chart = '<div class="mini-chart"><i style="height:40%"></i><i style="height:62%"></i><i style="height:85%"></i><i style="height:58%"></i><i style="height:74%"></i><i style="height:96%"></i></div>';
const line = '<svg class="line-chart" viewBox="0 0 200 50" aria-hidden="true"><path d="M0 42 H200 M0 25 H200 M0 8 H200" stroke="#e1e6da" stroke-width="1" fill="none"/><path d="M0 39 L22 30 L42 34 L65 19 L90 25 L110 10 L132 16 L151 8 L178 13 L200 3" stroke="currentColor" stroke-width="2" fill="none"/></svg>';
function windowFrame(body) { return `<div class="mini-window"><div class="mini-top"><i></i><i></i><i></i></div><div class="mini-body">${body}</div></div>`; }
function preview(id) {
  const previews = {
    "LAY-01": windowFrame('<div class="mini-pill" style="display:inline-block">Built for your next idea</div><div style="font-family:Georgia,serif;font-size:24px;margin:7px 0">Make room<br>for better work.</div><span class="mini-btn">开始体验 →</span>'),
    "LAY-02": windowFrame(`<div class="mini-sidebar"><div class="mini-nav">${bars}${bars}${bars}</div><div>${columns}${chart}</div></div>`),
    "LAY-03": windowFrame(`<div class="mini-box">⌕　搜索你的资料</div>${rows(2)}`),
    "LAY-04": windowFrame(`<div class="mini-cols"><div class="mini-box">描述你的想法${bars}<div class="mini-btn">生成 →</div></div><div class="mini-box">结果预览${bars}${bars}</div></div>`),
    "LAY-05": windowFrame('<div class="mini-cols"><div class="mini-box">STARTER<b>Free</b>'+bars+'<span class="mini-btn">开始使用</span></div><div class="mini-box" style="border-color:#759768">PRO<b>Team</b>'+bars+'<span class="mini-btn">选择方案</span></div></div>'),
    "LAY-06": windowFrame(`<div style="font-family:Georgia,serif;font-size:18px">An idea, well told.</div><div class="mini-cols" style="margin-top:9px"><div style="flex:3">${bars}${bars}</div><div class="mini-nav" style="flex:1">目录${bars}</div></div>`),
    "INT-01": windowFrame(`<div class="mini-cols"><div style="flex:1">${rows(3)}</div><div class="mini-box" style="flex:1.1;box-shadow:-4px 0 8px #0001">条目详情${bars}${bars}<span class="mini-btn">保存</span></div></div>`),
    "INT-02": '<div class="mini-cols" style="width:210px;align-items:center"><div class="mini-box"><div class="mini-dot" style="width:55px;height:36px"></div>'+bars+'</div><span>→</span><div class="mini-box" style="flex:1.5"><div class="mini-dot" style="width:100%;height:50px"></div>'+bars+'</div></div>',
    "INT-03": windowFrame(`<div class="mini-box">⌕　搜索与命令 <span style="float:right">⌘ K</span></div>${rows(2)}`),
    "INT-04": windowFrame(Array.from({length:3}, (_, i) => `<div class="mini-row"><span>⠿</span><div class="mini-lines">${bars}</div><span>${i+1}</span></div>`).join("")),
    "INT-05": windowFrame('<div style="display:flex;justify-content:space-between;margin-bottom:15px"><b>① 基本信息</b><span>② 设置</span><span>③ 确认</span></div>'+bars+bars+'<div class="mini-btn">保存并继续 →</div>'),
    "INT-06": windowFrame('<div class="mini-pill" style="display:inline-block">● 正在处理</div><div style="margin-top:16px">正在准备你的结果…</div><div class="bar" style="margin:11px 0"><div class="bar accent" style="height:100%"></div></div><span style="color:#64745e">可以继续处理其他任务</span>'),
    "DAT-01": windowFrame(columns+line),
    "DAT-02": windowFrame('<div style="display:flex;justify-content:space-between">本月收入<span>目标 80%</span></div>'+chart),
    "DAT-03": windowFrame('<div style="display:flex;justify-content:space-between">增长趋势<span class="mini-pill">最近30天</span></div>'+line+'<div class="mini-pill" style="display:inline-block">6 月 12 日 · 248</div>'),
    "DAT-04": windowFrame('<div>从访问到转化</div><div style="width:100%;height:13px;background:#819e75;margin:8px auto"></div><div style="width:74%;height:13px;background:#a3b396;margin:8px auto"></div><div style="width:46%;height:13px;background:#c0ccb4;margin:8px auto"></div>'),
    "DAT-05": windowFrame('<div style="margin-bottom:10px">过去 12 周的记录</div><div class="heatmap">'+Array.from({length:48},()=>'<i></i>').join("")+'</div>'),
    "DAT-06": windowFrame('<div style="display:flex;justify-content:space-between"><span>● 系统运行中</span><span>暂停 ‖</span></div>'+line+'<span style="font-size:7px">最近更新 14:32:08　延迟 28ms</span>'),
    "VIS-01": '<div class="swatches"><i></i><i></i><i></i><i></i><i></i></div>',
    "VIS-02": '<div class="preview-type">Aa 字间<small>HIERARCHY · RHYTHM · SPACE</small><div class="bar accent" style="margin-top:15px;height:3px"></div><div class="bar short" style="height:3px"></div></div>',
    "VIS-03": '<div class="surface-demo"><i></i><i></i><i></i></div>',
    "VIS-04": windowFrame('<div style="font-size:12px;margin:12px 0">准备好进入下一步了吗？</div><div class="mini-cols" style="align-items:center"><span class="mini-btn" style="font-size:9px">创建项目 →</span><span style="margin-top:8px">查看示例</span></div>'),
    "VIS-05": '<div style="width:210px"><div style="display:flex;align-items:center;gap:20px"><span class="mini-dot"></span><div style="flex:1;border-top:1px dashed #8e9c86"></div><span class="mini-dot" style="width:40px;height:40px;background:#749068"></span></div><div style="display:flex;justify-content:space-between;margin-top:16px;font-size:9px"><span>触发</span><span>延续</span><span>落位</span></div></div>',
    "VIS-06": windowFrame('<div style="text-align:center"><div style="font-size:22px;color:#9bad93">⊕</div><div style="margin:7px 0;font-size:10px">你的第一份收藏，从这里开始</div><span class="mini-btn">添加第一条 →</span></div>')
    ,"VIS-07": '<div style="width:210px"><div style="display:flex;align-items:center;gap:10px"><div class="mini-box" style="transform:rotate(-4deg)">拖动我</div><span style="font-size:20px;color:#78936f">↝</span><div class="mini-box" style="transform:rotate(3deg);border-color:#78936f">放这里</div></div><div class="bar accent" style="margin:18px auto 0;width:55%"></div></div>'
    ,"VIS-08": '<div class="surface-demo" style="filter:drop-shadow(0 5px 8px #344c3322)"><i style="background:#cedbd0"></i><i style="background:#dbe8e0;backdrop-filter:blur(5px)"></i><i style="background:#f5fcf2aa;border-color:#bad0bf"><span style="display:block;text-align:center;padding-top:25px;font-size:11px;color:#3c6547">depth</span></i></div>'
    ,"RES-01": windowFrame('<div style="display:flex;gap:5px;flex-wrap:wrap"><span class="mini-pill">设计系统</span><span class="mini-pill">审查</span><span class="mini-pill">图解</span><span class="mini-pill">动效</span></div><div style="margin-top:15px">选择一个主 Skill →</div><div class="mini-btn">生成项目说明</div>')
  };
  return previews[id] || windowFrame(bars);
}
function notify(message) {
  $("toast").textContent = message;
  $("toast").classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("visible"), 3200);
}
function renderCards() {
  const terms = $("search").value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const items = atlas.ideas.filter(i => {
    if (category !== "all" && i.category !== category) return false;
    if (!terms.length) return true;
    const meta = `${i.id} ${i.title} ${i.intent} ${i.tags.join(" ")}`.toLocaleLowerCase();
    const body = (i.body || "").toLocaleLowerCase();
    return terms.some(t => meta.includes(t) || body.includes(t));
  });
  $("grid").innerHTML = items.map(i => `<article class="idea-card${selected.has(i.id) ? " chosen" : ""}" data-card="${i.id}"><div class="preview ${i.category}" aria-hidden="true">${preview(i.id)}</div><div class="card-content"><div class="card-meta"><span>${i.id}</span><span>${escape(atlas.categories[i.category])}</span></div><h3>${escape(i.title)}</h3><p>${escape(i.intent)}</p><div class="tags">${i.tags.slice(0,3).map(t=>`<span>${escape(t)}</span>`).join("")}</div><div class="card-actions"><button class="detail-button" data-detail="${i.id}" aria-label="查看${escape(i.title)}规则">查看完整规则 →</button><label class="choose"><input type="checkbox" data-pick="${i.id}" ${selected.has(i.id)?"checked":""} aria-label="选择${escape(i.title)}">加入项目</label></div></div></article>`).join("");
  $("result-count").textContent = `${items.length} / ${atlas.ideas.length} 个想法`;
  $("empty").hidden = items.length > 0;
}
function syncSelection() {
  document.querySelectorAll("[data-pick]").forEach(input => { input.checked = selected.has(input.dataset.pick); });
  document.querySelectorAll("[data-card]").forEach(card => card.classList.toggle("chosen", selected.has(card.dataset.card)));
  $("selected-count").textContent = selected.size ? `已选择 ${selected.size} 个想法` : "还没有选择想法";
  $("selected-ids").textContent = selected.size ? Array.from(selected).join(" · ") : "从一张卡片开始，组合你的项目。";
  $("clear").disabled = $("export").disabled = selected.size === 0;
  $("selection-bar").hidden = selected.size === 0;
  if (activeIdea) $("detail-select").textContent = selected.has(activeIdea.id) ? "从项目中移除" : "加入我的项目 ＋";
}
function toggle(id) { selected.has(id) ? selected.delete(id) : selected.add(id); syncSelection(); }
function linkTarget(target, idea) {
  try {
    const url = new URL(target, repo + idea.document);
    return ["https:","http:"].includes(url.protocol) ? escape(url.href) : "#";
  } catch { return "#"; }
}
function inline(text, idea) {
  return escape(text).replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, target) => `<a href="${linkTarget(target.replace(/&amp;/g,"&"), idea)}" target="_blank" rel="noreferrer">${label}</a>`).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>");
}
function markdown(text, idea) {
  const lines = text.split("\n"); let html = "", code = null, list = null, table = false;
  const closeList = () => { if(list){html += `</${list}>`; list=null;} };
  const closeTable = () => { if(table){html += "</tbody></table></div>"; table=false;} };
  for (let n=0; n<lines.length; n++) {
    const line = lines[n];
    if (/^```/.test(line)) { closeList(); closeTable(); if(code!==null){html += `<pre><code>${escape(code.join("\n"))}</code></pre>`;code=null;}else code=[]; continue; }
    if(code!==null){code.push(line);continue;}
    if (/^( {4}|\t)/.test(line)) {
      closeList(); closeTable();
      const buf = [line.replace(/^( {4}|\t)/, "")];
      while (n + 1 < lines.length) {
        const next = lines[n + 1];
        if (/^( {4}|\t)/.test(next)) { buf.push(next.replace(/^( {4}|\t)/, "")); n++; }
        else if (!next.trim() && n + 2 < lines.length && /^( {4}|\t)/.test(lines[n + 2])) { buf.push(""); n++; }
        else break;
      }
      html += `<pre><code>${escape(buf.join("\n"))}</code></pre>`;
      continue;
    }
    if(line.trim().startsWith("|")){
      closeList();
      const cells=line.trim().replace(/^\||\|$/g,"").split("|").map(t=>t.trim());
      if(cells.every(t=>/^:?-+:?$/.test(t)))continue;
      if(!table){html+='<div class="table-wrap"><table><tbody>';table=true;}
      const cellTag=lines[n+1]&&/^\|?\s*:?-+/.test(lines[n+1].trim())?"th":"td";
      html += "<tr>"+cells.map(c=>`<${cellTag}${cellTag==="th"?' scope="col"':""}>${inline(c,idea)}</${cellTag}>`).join("")+"</tr>";continue;
    }
    closeTable();
    const heading=line.match(/^(#{1,3})\s+(.+)/);
    if(heading){closeList();const level=heading[1].length;html+=`<h${level}>${inline(heading[2],idea)}</h${level}>`;continue;}
    const bullet=line.match(/^\s*(?:[-*]|\d+\.)\s+(.+)/);
    if(bullet){const kind=/^\s*\d+\./.test(line)?"ol":"ul";if(list!==kind){closeList();html+=`<${kind}>`;list=kind;}html+=`<li>${inline(bullet[1],idea)}</li>`;continue;}
    closeList();if(line.trim())html+=`<p>${inline(line.replace(/^>\s?/,""),idea)}</p>`;
  }
  closeList();closeTable();if(code!==null)html+=`<pre>${escape(code.join("\n"))}</pre>`;return html;
}
function detailBody(idea) {
  const lines = idea.body.split("\n");
  let start = 0;
  if (/^# /.test(lines[start] || "")) start++;
  while (start < lines.length && !lines[start].trim()) start++;
  if (/^\[返回首页\]/.test(lines[start] || "")) start++;
  while (start < lines.length && !lines[start].trim()) start++;
  return lines.slice(start).filter(line => !/^\[返回首页\]/.test(line)).join("\n");
}
function showDetail(id) {
  activeIdea = atlas.ideas.find(i=>i.id===id);
  $("detail-id").textContent = `${id} / ${atlas.categories[activeIdea.category]}`;
  $("detail-title").textContent = activeIdea.title;
  $("detail-body").innerHTML = markdown(detailBody(activeIdea),activeIdea);
  syncSelection(); $("detail").showModal(); $("detail").scrollTop=0;
}
function portableBody(idea) {
  const body=idea.body.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, target) => {
    const url = new URL(target, repo + idea.document);
    return `[${label}](${["https:","http:"].includes(url.protocol)?url.href:"#"})`;
  });
  let inCode=false;const lines=[];
  for(const line of body.split("\n")){
    if(line.startsWith("```")){inCode=!inCode;lines.push(line);continue;}
    if(!inCode&&line.startsWith("# "))continue;
    if(!inCode&&/^\[返回首页\]/.test(line))continue;
    lines.push(!inCode&&/^#{2,5} /.test(line)?"#"+line:line);
  }
  return lines.join("\n").trim();
}
function composeBrief() {
  const items=Array.from(selected).map(id=>atlas.ideas.find(i=>i.id===id));
  const project=$("project").value.trim()||"［项目名称］";
  const stack=$("stack").value.trim()||"沿用目标项目现有技术栈";
  return `# ${project} · UI 设计说明\n\n- 技术栈：${stack}\n- 主要设备：${$("platform").value}\n- 目标用户：［填写］\n- 核心任务：［填写一条端到端任务］\n- 真实内容与数据：［填写］\n- 品牌与已有约束：［填写］\n- 想法库版本：${atlas.updated_at}；选用 ${items.map(i=>i.id).join("、")}\n\n## 使用这些想法\n\n先结合真实任务给出页面骨架、状态路径和采用理由。沿用项目现有技术栈、组件与设计变量，将采用的参数写进项目自己的 DESIGN.md。未确定项单独列出，按各卡验收点检查真实内容、窄屏、键盘、失败与减弱动态效果。以下为设计参考，采用范围由项目任务与约束决定。\n\n`+items.map(i=>`## ${i.id} · ${i.title}\n\n[原始卡片](${repo}${i.document})\n\n${portableBody(i)}\n\n---\n`).join("\n");
}
async function copyText(text, fallback) {
  try { await navigator.clipboard.writeText(text); notify("已复制，可以带进你的项目了。"); }
  catch { if(fallback){fallback.focus();fallback.select();notify("已选中全文，请按系统复制快捷键。");}else notify("当前环境无法直接复制；请在项目说明中选择并复制。"); }
}
function renderPalettes() {
  $("palette-grid").innerHTML=atlas.palettes.map(p=>{
    const t=p.tokens;
    return `<article class="palette-card"><h3>${escape(p.name)} <span class="palette-badge">${p.contrasts.length} 组对比度</span></h3><p>${escape(p.description)}</p><div class="color-strip" aria-hidden="true">${Object.values(t).map(c=>`<span style="background:${escape(c)}"></span>`).join("")}</div><div class="palette-sample" style="background:${t.background};color:${t.text};border-color:${t.border}"><small style="color:${t.muted}">PROJECT PREVIEW</small><strong>为内容留出空间</strong><span style="color:${t.muted}">以角色组织颜色，让主要行动清晰。</span><br><span class="palette-example-action" style="background:${t.accent};color:${t.on_accent}">主要行动 →</span></div><button class="secondary" data-palette="${escape(p.id)}">查看与复制变量</button></article>`;
  }).join("");
}
if (!atlas) {
  $("grid").textContent="目录尚未生成，请在仓库根目录运行 python3 scripts/build_gallery.py。";
} else {
  $("filters").innerHTML=Object.entries({all:"全部想法",...atlas.categories}).map(([id,name])=>`<button class="filter" data-category="${id}" aria-pressed="${id===category}">${name}</button>`).join("");
  atlas.recipes.forEach(r=>{const option=document.createElement("option");option.value=r.id;option.textContent=r.title;$("recipe").append(option);});
  $("filters").addEventListener("click",e=>{const button=e.target.closest("[data-category]");if(!button)return;category=button.dataset.category;document.querySelectorAll("[data-category]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.category===category));renderCards();});
  $("search").addEventListener("input",renderCards);
  $("reset").addEventListener("click",()=>{category="all";$("search").value="";document.querySelectorAll("[data-category]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.category==="all"));renderCards();$("search").focus();});
  $("grid").addEventListener("change",e=>{if(e.target.dataset.pick)toggle(e.target.dataset.pick);});
  $("grid").addEventListener("click",e=>{const b=e.target.closest("[data-detail]");if(b)showDetail(b.dataset.detail);});
  $("detail-select").addEventListener("click",()=>toggle(activeIdea.id));
  document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>$(b.dataset.close).close()));
  $("clear").addEventListener("click",()=>{selected.clear();syncSelection();notify("已清空选择。");});
  $("load-recipe").addEventListener("click",()=>{const r=atlas.recipes.find(r=>r.id===$("recipe").value);if(!r){notify("先选择一个项目组合。");return;}category="all";$("search").value="";document.querySelectorAll("[data-category]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.category==="all"));renderCards();selected.clear();r.idea_ids.forEach(id=>selected.add(id));syncSelection();$("library").scrollIntoView({behavior:"smooth",block:"start"});notify(`已载入「${r.title}」，可继续调整选择。`);});
  $("export").addEventListener("click",()=>{$("brief-output").value=composeBrief();$("brief").showModal();});
  ["project","stack","platform"].forEach(id=>$(id).addEventListener("input",()=>{$("brief-output").value=composeBrief();}));
  $("copy").addEventListener("click",()=>copyText($("brief-output").value,$("brief-output")));
  $("download").addEventListener("click",()=>{const blob=new Blob([$("brief-output").value],{type:"text/markdown;charset=utf-8"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="UI_BRIEF.md";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);notify("项目说明已准备下载。");});
  $("palette-grid").addEventListener("click",e=>{const b=e.target.closest("[data-palette]");if(!b)return;const p=atlas.palettes.find(p=>p.id===b.dataset.palette);$("palette-title").textContent=p.name;$("palette-code").value=":root {\n"+Object.entries(p.tokens).map(([k,v])=>`  --color-${k.replaceAll("_","-")}: ${v};`).join("\n")+"\n}";$("palette-notes").innerHTML=`<p class="palette-note-title">已计算的文字对比度</p><ul>${p.contrasts.map(c=>`<li><code>${escape(c.foreground_token)}</code> / <code>${escape(c.background_token)}</code>：<b>${c.ratio}:1</b>（门槛 ${c.minimum}:1，${c.passes?"通过":"未通过"}）</li>`).join("")}</ul><p class="palette-note-title">使用边界</p><ul>${(p.usage_notes||[]).map(n=>`<li>${escape(n)}</li>`).join("")}</ul>`;$("palette-dialog").showModal();});
  $("palette-copy").addEventListener("click",()=>copyText($("palette-code").value,$("palette-code")));
  const stats = {ideas: atlas.ideas.length, recipes: atlas.recipes.length, dimensions: Object.keys(atlas.categories).length};
  document.querySelectorAll("[data-stat]").forEach(el => { if (stats[el.dataset.stat] != null) el.textContent = stats[el.dataset.stat]; });
  renderCards();renderPalettes();syncSelection();
}
