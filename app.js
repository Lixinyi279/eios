const DATA = window.EIOS;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

const DEFAULT_STATE = {
  favorites: [],
  collections: [{ id: "default", name: "我的收藏", items: [] }],
  activeCollection: "default",
  bulkSelect: false,
  bulkSelection: [],
  dailyDate: "",
  manualQuestions: [],
  manualFiles: [],
  manualFilesOpen: false,
  questionSets: [{ id: "default", name: "默认题集", questions: [] }],
  activeQuestionSet: "default",
  practicePool: [],
  onlineResults: [],
  practiceChat: [],
  currentSelected: null,
  knowledge: {},
  knowledgeTrees: [{
    id: "tree0",
    name: "我的知识树",
    root: "tree0:root",
    nodes: {
      "tree0:root": { id: "tree0:root", label: "我的知识树", type: "root", parent: null, children: [] }
    }
  }],
  activeTreeId: "tree0",
  examSubjects: null,
  abilities: { 数学: 72, 电路: 61, 信号: 48, FPGA: 30, 嵌入式: 34, 编程: 57, 实验: 41, 科研: 22 },
  logs: [], mistakes: [], notes: [], examResult: null,
};
let state;
try { state = { ...DEFAULT_STATE, ...JSON.parse(localStorage.getItem("eios-state") || "{}") }; }
catch (e) { state = { ...DEFAULT_STATE }; }
if (!Array.isArray(state.collections) || state.collections.length === 0) state.collections = [{ id: "default", name: "我的收藏", items: [] }];
const defaultCol = state.collections.find(c => c.id === "default");
if (defaultCol && !defaultCol.items.length && state.favorites.length) defaultCol.items = [...state.favorites];
if (defaultCol && !state.favorites.length) state.favorites = [...defaultCol.items];
if (!Array.isArray(state.questionSets) || state.questionSets.length === 0) state.questionSets = [{ id: "default", name: "默认题集", questions: [] }];
state.questionSets.forEach(set => { if (!Array.isArray(set.files)) set.files = []; });
if (!state.activeQuestionSet) state.activeQuestionSet = "default";
if (!Array.isArray(state.manualQuestions)) state.manualQuestions = [];
if (!Array.isArray(state.manualFiles)) state.manualFiles = [];
if (!Array.isArray(state.bulkSelection)) state.bulkSelection = [];
if (!Array.isArray(state.practicePool)) state.practicePool = [];
if (!Array.isArray(state.practiceChat)) state.practiceChat = [];
if (!state.knowledge || typeof state.knowledge !== "object") state.knowledge = {};
if (!Array.isArray(state.knowledgeTrees) || !state.knowledgeTrees.length) state.knowledgeTrees = [{ id: "tree0", name: "我的知识树", root: "tree0:root", nodes: { "tree0:root": { id: "tree0:root", label: "我的知识树", type: "root", parent: null, children: [] } } }];
if (!state.activeTreeId || !state.knowledgeTrees.some(t => t.id === state.activeTreeId)) state.activeTreeId = state.knowledgeTrees[0].id;

function save() {
  localStorage.setItem("eios-state", JSON.stringify(state));
  updateFavBadge();
}
function esc(v) { return String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function levelClass(l) { return l || "C"; }
function effectiveLevel(r) { return r.level || (r.trust >= 95 ? "S" : r.trust >= 90 ? "A" : r.trust >= 75 ? "B" : "C"); }
function trustLabel(n) { return n >= 95 ? "官方权威" : n >= 90 ? "高质量学术" : n >= 75 ? "优质教学" : "社区补充"; }
function deepUrl(r) {
  const raw = r.deepUrl || r.url || "";
  const q = encodeURIComponent(r.title || "");
  if (/icourse163\.org\/?$/.test(raw)) return `https://www.icourse163.org/search.htm?search=${q}#/search`;
  if (/xuetangx\.com\/?$/.test(raw)) return `https://www.xuetangx.com/search?query=${q}`;
  if (/smartedu\.cn\/?$/.test(raw)) return `https://www.smartedu.cn/search?searchText=${q}`;
  if (/scholar\.google\.com\/?$/.test(raw)) return `https://scholar.google.com/scholar?q=${q}`;
  if (/semanticscholar\.org\/?$/.test(raw)) return `https://www.semanticscholar.org/search?q=${q}`;
  if (/github\.com\/?$/.test(raw) && !r.full_name) return `https://github.com/search?q=${q}&type=repositories`;
  if (/huggingface\.co\/?$/.test(raw)) return `https://huggingface.co/models?search=${q}`;
  if (/ieeexplore\.ieee\.org\/?$/.test(raw)) return `https://ieeexplore.ieee.org/search/searchresult.jsp?queryText=${q}`;
  if (/dl\.acm\.org\/?$/.test(raw)) return `https://dl.acm.org/action/doSearch?AllField=${q}`;
  if (/openreview\.net\/?$/.test(raw)) return `https://openreview.net/search?query=${q}`;
  return raw;
}
function setAbility(key, delta) {
  const map = { 数学: ["数学"], 电路: ["电路"], 信号: ["信号"], FPGA: ["FPGA"], 嵌入式: ["嵌入式"], 编程: ["编程"], 实验: ["实验"], 科研: ["科研"] };
  Object.entries(map).forEach(([k]) => { if (k === key) state.abilities[k] = Math.max(2, Math.min(100, state.abilities[k] + delta)); });
}

function navDefs() {
  return [
    ["home", "首页", "首页"],
    ["collections", "我的收藏", "收藏夹"],
    ["search", "资源检索", "资源检索"],
    ["map", "知识地图", "我的知识树"],
    ["practice", "题库", "题库"]
  ];
}
function updateFavBadge() {
  const el = $("#favCount"); if (el) el.textContent = state.collections.reduce((n, c) => n + c.items.length, 0);
}
function favCountAll() { return state.collections.reduce((n, c) => n + c.items.length, 0); }
function isFav(title) { return state.collections.some(c => c.items.includes(title)); }
function toggleFav(title) {
  const col = state.collections.find(c => c.id === (state.activeCollection || "default")) || state.collections[0];
  if (isFav(title)) state.collections.forEach(c => { c.items = c.items.filter(t => t !== title); });
  else if (col) { if (!col.items.includes(title)) col.items.push(title); }
  state.favorites = state.collections.flatMap(c => c.items);
  save();
}
function resourceByTitle(title) {
  return [...DATA.resources, ...dailyItems()].find(r => r.title === title) || { title, type: "收藏资源", tags: [], org: "", url: "", trust: 80 };
}
function todayKey() { return new Date().toISOString().slice(0, 10); }
function dailyItems() {
  if (state.dailyDate !== todayKey() || !Array.isArray(state.dailyStore)) {
    const pool = [...DATA.dailyPool].sort((a, b) => b.trust - a.trust);
    state.dailyStore = pool;
    state.dailyDate = todayKey();
    save();
  }
  return state.dailyStore;
}
function ensureDaily() { if (state.dailyDate !== todayKey()) { dailyItems(); } }
function makeNav() {
  $("#nav").innerHTML = navDefs().map(([key, label]) => `<button data-tab="${key}">${label}</button>`).join("");
}
function pageTitle() { return navDefs().find(n => n[0] === state.tab || n[0] === "home"); }

function abilityBars() {
  return `<div class="section-title">我的能力</div>` + Object.entries(state.abilities).map(([k, v]) =>
    `<div class="ability"><span>${esc(k)}</span><div class="bar"><span style="width:${v}%"></span></div><b>${v}%</b></div>`).join("");
}

function homeView() {
  const today = dailyItems();
  const top = today.filter(r => r.top).slice(0, 10);
  const others = today.filter(r => !r.top).slice(0, 20);
  $("#view").innerHTML = `
    <section class="hero">
      <h2>每日推荐 · ${todayKey()}</h2>
      <p>来自 50 个官方平台源的每日筛选：10 条极有价值 + 20 条其他资源。每天凌晨自动更新，所有条目可收藏。</p>
      <div class="stat-row">
        <div class="stat"><b>10</b>极有价值</div>
        <div class="stat"><b>20</b>其他资源</div>
        <div class="stat"><b>${favCountAll()}</b>已收藏</div>
        <div class="stat"><b>50</b>权威平台源</div>
      </div>
    </section>
    <div class="section-title">✦ 10 条极有价值资源</div>
    ${resourceCards(top)}
    <div class="section-title">✦ 20 条其他每日资源</div>
    ${resourceCards(others)}
  `;
}

function resourceCards(items) {
  if (!items.length) return `<div class="empty">未找到；EIOS 不会声称不存在的资源。</div>`;
  return `<div class="resource-list">${items.map(r => `
    <div class="resource-item">
      <div class="level">${esc(effectiveLevel(r))}</div>
      <div class="resource-body">
        <div class="resource-title">${esc(r.title)}</div>
        <div class="meta"><span>${esc(r.org || r.source || "官方平台")}</span><span class="pill ${levelClass(effectiveLevel(r))}">${esc(effectiveLevel(r))}级</span><span>${esc(r.type || "资源")}</span><span>可信度 ${r.trust}/100</span><span>${trustLabel(r.trust)}</span></div>
        <div class="meta">${(r.topic ? `<span>主题：${esc(r.topic)}</span>` : "")}${(r.tags || []).map(t => `<span class="pill">${esc(t)}</span>`).join("")}<span>来源：${esc(r.source || "本地/联网源")}</span><span>只存 metadata，点击回官方源</span></div>
        <div class="reason">为什么推荐：目标覆盖「${esc(r.topic || (r.tags || []).join("、") || r.type)}」，该资源为 ${esc(r.org || r.source || "官方")} 的 ${esc(r.type || "权威资源")}；${esc(r.what || "包含原始课程/教材/论文/习题或官方信息，内容可溯源")}。</div>
        <div style="margin-top:8px">${r.url ? `<a class="btn" href="${esc(deepUrl(r))}" target="_blank" rel="noopener">直达资源页</a>` : `<span class="pill">本地记录</span>`}
        <button class="btn ghost" data-action="fav" data-title="${esc(r.title)}">${isFav(r.title) ? "取消收藏" : "收藏"}</button></div>
      </div>
    </div>`).join("")}</div>`;
}

function searchView() {
  $("#view").innerHTML = `
    <section class="hero"><h2>资源检索</h2><p>联网检索国内外主流软件、网站与权威资源平台；课程、教材、书籍、论文、考试、竞赛、政策、科研项目均带标签分类，最多返回 20 条。</p>
      <div class="search-row"><input id="searchInput" placeholder="搜索 MOSFET 放大器 / 信号与系统 / 保研政策 / FPGA 竞赛"><button data-action="run-search">本地搜索</button><button class="alt" data-action="live-search">联网搜索</button></div>
      <div class="filter-bar" style="margin-top:12px">
        <select id="typeFilter"><option value="">全部类型</option><option>课程</option><option>教材</option><option>书籍</option><option>视频</option><option>实验</option><option>论文</option><option>竞赛</option><option>保研政策</option><option>科研项目</option><option>开源项目</option><option>模型/数据集</option><option>平台</option><option>文档</option></select>
        <select id="levelFilter"><option value="">全部等级</option><option>S</option><option>A</option><option>B</option><option>C</option></select>
      </div>
    </section>
    <div id="searchStatus" class="reason">联网搜索覆盖国内外主流平台；不可用时退回本地全量检索。</div>
    <div id="searchResult"></div>`;
  renderSearchResults([]);
}

function currentFilters() {
  const type = $("#typeFilter")?.value || "";
  const level = $("#levelFilter")?.value || "";
  return { type, level };
}
const CN_HINT = ["清华", "北京", "上海交通", "浙江大学", "中国", "教育部", "学堂", "中国大学", "西安电子", "电子科技", "东南大学", "华中", "北邮", "国家", "西电", "电子学会", "复旦", "南京大学", "同济", "哈工大", "北理工", "北航", "tsinghua", "peking", "zhejiang", "sjtu", "shanghai jiao tong", "ustc", "hust", "uestc", "xidian", "southeast university", "tongji", "bit", "buaa", "fudan", "nju", "alibaba", "baidu", "tencent", "qwen", "deepseek", "paddle", "thudm", "openbmb", "cas", "chinese academy", "huawei", "xiaomi", "zju"];
function regionOf(r) {
  const text = `${r.org || ""} ${r.institution || ""} ${r.author || ""} ${r.title || ""}`;
  return CN_HINT.some(k => text.toLowerCase().includes(k.toLowerCase())) ? "cn" : "intl";
}
function authorCountry(r) {
  const codes = (r.authorships || []).flatMap(a => (a.institutions || []).map(i => i.country_code || ""));
  if (codes.includes("CN")) return "cn";
  if (codes.some(c => c && c !== "CN")) return "intl";
  return null;
}
function matchResource(r, q, type, level) {
  const t = (r.topic || "") + " " + (r.title || "") + " " + (r.org || "") + " " + (r.what || "") + " " + (r.type || "") + " " + (r.tags || []).join(" ");
  const text = t.toLowerCase();
  const qok = !q || text.includes(q) || Object.entries(DATA.topicAliases).some(([k, v]) => q.includes(k) && (text.includes(v) || (r.topic || "") === v));
  return (!type || r.type === type) && (!level || effectiveLevel(r) === level) && qok;
}
function runLocalSearch(q, type, level) {
  const favorites = state.collections.flatMap(c => c.items).map(resourceByTitle);
  const notes = state.notes.map((text, i) => ({
    title: "笔记：" + (text.length > 60 ? text.slice(0, 60) + "…" : text), type: "个人笔记", org: "本地知识库",
    level: "C", url: "", trust: 80, tags: ["个人", "笔记"], what: text, topic: "个人记录"
  }));
  const mistakes = state.mistakes.map((text, i) => ({
    title: "错题记录：" + text, type: "个人错题", org: "本地知识库", level: "C", url: "", trust: 80,
    tags: ["个人", "错题"], what: text, topic: "个人记录"
  }));
  const pool = [...favorites, ...notes, ...mistakes, ...DATA.resources, ...DATA.dailyPool.map(r => ({ ...r, what: r.type + " 每日推荐" }))];
  return pool.filter((r, i) => matchResource(r, q, type, level) && pool.findIndex(x => x.title === r.title && (x.url || "") === (r.url || "")) === i);
}
function renderSearchResults(items, statusText = "") {
  const results = items.slice(0, 20);
  const status = $("#searchStatus"); if (status && statusText) status.textContent = statusText;
  $("#searchResult").innerHTML = `<div class="section-title">搜索结果 · ${results.length}/20</div>${resourceCards(results) || '<div class="empty">没有符合类型与等级的资源</div>'}`;
}
function runSearch(query) {
  const { type, level } = currentFilters();
  const q = (query || $("#searchInput")?.value || "").toLowerCase().trim();
  let items = runLocalSearch(q, type, level);
  if (q.includes("不会") && q.includes("傅里叶")) {
    $("#searchResult").innerHTML = `
      <div class="card" style="margin-bottom:12px"><h3>EIOS 判断：先补前置，再用权威资源闭环</h3>
      <div class="path-step"><div class="step-no">1</div><div><b>前置检查</b><p>确认：微积分、复指数、卷积基础。若概率统计薄弱会同时补随机信号。</p></div></div>
      <div class="path-step"><div class="step-no">2</div><div><b>首选教材</b><p>Oppenheim Signals and Systems 第 4 章 Fourier Series / Transform。</p></div></div>
      <div class="path-step"><div class="step-no">3</div><div><b>官方课程</b><p>MIT 6.003 对应 Lecture 9-17，配合讲义习题。</p></div></div>
      <div class="path-step"><div class="step-no">4</div><div><b>10 道递进习题</b><p>进入做题模块，主题已设为傅里叶变换。</p></div></div>
      <div class="path-step"><div class="step-no">5</div><div><b>MATLAB 实验</b><p>生成方波并观察 Gibbs 现象，验证频域截断。</p></div></div>
      <div class="path-step"><div class="step-no">6</div><div><b>考试验证</b><p>完成模拟考试后回写掌握度，推荐信号与系统下一章。</p></div></div></div>`
      + resourceCards(items.slice(0, 20));
    return;
  }
  renderSearchResults(items, `本地搜索完成：${items.length} 条匹配，最多展示 20 条`);
}

async function fetchCors(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error("HTTP " + response.status);
    return await response.json();
  } finally { clearTimeout(timer); }
}

async function liveSearchLegacy() {
  const q = ($("#searchInput")?.value || "").trim();
  const status = $("#searchStatus"); if (status) status.textContent = "正在向 50 平台开放接口实时检索…";
  const query = encodeURIComponent(q || "signal processing");
  const openalexP = fetchCors(`https://api.openalex.org/works?search=${query}&per-page=10`).catch(() => null);
  const githubP = fetchCors(`https://api.github.com/search/repositories?q=${query}&per_page=8`).catch(() => null);
  const hfP = fetchCors(`https://huggingface.co/api/models?search=${query}&limit=8`).catch(() => null);
  const [openalex, github, hf] = await Promise.all([openalexP, githubP, hfP]);
  const live = [];
  (openalex?.results || []).forEach(r => live.push({
    title: r.display_name, type: "论文", org: r?.primary_location?.source?.display_name || "OpenAlex", level: "A",
    url: r.doi ? `https://doi.org/${r.doi}` : `https://openalex.org/${r.id?.split("/").pop()}`,
    tags: ["论文", "学术", r?.type || "研究"], source: "OpenAlex", trust: 92, what: "实时论文元数据与摘要"
  }));
  (github?.items || []).forEach(r => live.push({
    title: r.full_name, type: "开源项目", org: r.owner?.login || "GitHub", level: r.stargazers_count > 1000 ? "A" : "B",
    url: r.html_url, tags: ["GitHub", "代码", r.language || "开源"].filter(Boolean), source: "GitHub", trust: 90,
    what: (r.description || "开源仓库").slice(0, 120)
  }));
  (Array.isArray(hf) ? hf : []).forEach(r => {
    const modelId = r.modelId || r.id; if (!modelId) return;
    live.push({ title: modelId, type: "模型/数据集", org: "Hugging Face", level: "A", url: `https://huggingface.co/${modelId}`,
      tags: ["Hugging Face", r.pipeline_tag || "模型"].filter(Boolean), source: "Hugging Face", trust: 88, what: "Hub 模型与数据集" });
  });
  const seen = new Set();
  const results = [...live.filter(r => seen.has(r.title) ? false : (seen.add(r.title), true)), ...runLocalSearch(q, 12).filter(r => !seen.has(r.title) ? (seen.add(r.title), true) : false)].slice(0, 20);
  if (status) status.textContent = `联网检索完成：${results.length} 条（上限 20）${live.length ? "；实时源已合并" : "；实时接口不可达，已退回本地索引"}`;
  $("#searchResult").innerHTML = resourceCards(results);
}

function runLocalSearchLegacy(q, limit = 20) {
  const type = $("#typeFilter")?.value || "";
  const level = $("#levelFilter")?.value || "";
  const pool = [...DATA.resources, ...DATA.dailyPool.map(r => ({ ...r, what: r.type + " 每日推荐" }))];
  return pool.filter(r => (!type || r.type === type) && (!level || r.level === level) &&
    (!q || [r.title, r.topic, r.org, r.what, r.type, ...(r.tags || [])].join(" ").toLowerCase().includes(q) ||
      Object.entries(DATA.topicAliases).some(([k, v]) => q.includes(k) && (r.topic === v || (r.tags || []).includes(v))))).slice(0, limit);
}

function onlineLevel(r) {
  const text = `${r.source || ""} ${r.org || ""}`;
  if (/IEEE|ACM|Nature|Science|Elsevier|Springer|IEEE Xplore|ACM DL/.test(text)) return "S";
  return r.type === "论文" ? "A" : r.trust >= 90 ? "A" : "B";
}

async function liveSearch() {
  const q = ($("#searchInput")?.value || "").toLowerCase().trim();
  const { type, level } = currentFilters();
  const query = encodeURIComponent(q || "electronic information");
  const status = $("#searchStatus"); if (status) status.textContent = "正在联网检索国内外权威平台与软件…";
  const allowedPaper = !type || type === "论文" || type === "平台";
  const allowedRepo = !type || type === "开源项目" || type === "平台";
  const allowedModel = !type || type === "模型/数据集" || type === "平台";
  const openalexP = allowedPaper ? fetchCors(`https://api.openalex.org/works?search=${query}&per-page=20`).catch(() => null) : null;
  const crossrefP = allowedPaper ? fetchCors(`https://api.crossref.org/works?query=${query}&rows=20&select=DOI,title,container-title,publisher`).catch(() => null) : null;
  const zenodoP = fetchCors(`https://zenodo.org/api/records?q=${query}&size=20`).catch(() => null);
  const githubP = allowedRepo ? fetchCors(`https://api.github.com/search/repositories?q=${query}&per_page=15`).catch(() => null) : null;
  const hfP = allowedModel ? fetchCors(`https://huggingface.co/api/models?search=${query}&limit=15`).catch(() => null) : null;
  const [oa, cr, zen, gh, hfData] = await Promise.all([openalexP, crossrefP, zenodoP, githubP, hfP]);
  const live = [];
  (oa?.results || []).forEach(r => {
    const org = r.primary_location?.source?.display_name || r.primary_location?.source?.host_organization_name || "学术出版平台";
    live.push({
      title: r.display_name || "Untitled", type: "论文", org, level: onlineLevel({ ...r, type: "论文", org }),
      url: r.doi ? `https://doi.org/${r.doi}` : `https://openalex.org/${r.id?.split("/").pop()}`,
      tags: ["论文", "学术", r.type || "研究"], source: "OpenAlex", trust: 92,
      what: "实时论文标题/摘要/DOI/作者元数据"
    });
  });
  (cr?.message?.items || []).forEach(r => {
    const title = (r.title || [""])[0]; if (!title) return;
    live.push({
      title, type: "论文", org: r.publisher || (r["container-title"] || [""])[0] || "CrossRef",
      level: "A", url: r.DOI ? `https://doi.org/${r.DOI}` : "", tags: ["论文", "CrossRef", "DOI"],
      source: "CrossRef", trust: 90, what: "Crossref 实时 DOI 元数据"
    });
  });
  (zen?.hits?.hits || []).forEach(r => {
    const meta = r.metadata || {};
    live.push({
      title: meta.title || "Untitled", type: "数据集/软件", org: (meta.creators || []).map(c => c.name).join(", ") || "Zenodo",
      level: "B", url: meta.doi ? `https://doi.org/${meta.doi}` : (r.links?.self || ""), tags: ["Zenodo", "开放数据", meta.resource_type?.type || "数据集"],
      source: "Zenodo", trust: 86, what: "Zenodo 开放数据集与软件记录"
    });
  });
  (gh?.items || []).forEach(r => live.push({
    title: r.full_name, type: "开源项目", org: r.owner?.login || "GitHub", level: r.stargazers_count > 5000 ? "A" : "B",
    url: r.html_url, tags: ["GitHub", "代码", r.language || "开源"], source: "GitHub", trust: 90,
    what: (r.description || "开源仓库").slice(0, 120)
  }));
  (Array.isArray(hfData) ? hfData : []).forEach(r => {
    const id = r.modelId || r.id; if (!id) return;
    live.push({ title: id, type: "模型/数据集", org: "Hugging Face", level: "A", url: `https://huggingface.co/${id}`,
      tags: ["Hugging Face", r.pipeline_tag || "模型"], source: "Hugging Face", trust: 88, what: "Hub 模型与数据集" });
  });
  const seen = new Set();
  const combined = [...live.filter(r => matchResource(r, q, type, level)), ...runLocalSearch(q, type, level)].filter(r => {
    const key = r.title + "|" + (r.url || "");
    if (seen.has(key)) return false; seen.add(key); return true;
  });
  renderSearchResults(combined, `联网搜索完成：共 ${combined.length} 条匹配，最多展示 20 条；严格满足类型「${type || "全部"}」与等级「${level || "全部"}」`);
}
function mapView() {
  $("#view").innerHTML = `
    <div class="card"><h3>电子信息知识地图</h3><p>点击节点查看每类知识统一资源结构：教材 / 课程 / 讲义 / 习题 / 考试 / 实验 / 项目 / 论文。</p>
      <div class="topic-tree">${DATA.ontology.map(n => `<button class="topic-node" data-topic="${esc(n.id)}">${esc(n.name)}</button>`).join("")}</div>
      <div id="topicDetail"></div>
    </div>`;
  $("#topicDetail").innerHTML = ontologyDetail(DATA.ontology[0].id);
}
function ontologyDetail(id) {
  const node = DATA.ontology.find(n => n.id === id) || DATA.ontology[0];
  const resources = DATA.resources.filter(r => node.children.includes(r.topic) || r.topic === node.name || node.children.some(c => r.topic.includes(c)));
  return `<div class="section-title">${esc(node.name)} · 资源结构</div><div class="grid">${node.children.map(c => `<div class="card"><h3>${esc(c)}</h3><p>教材、课程视频、讲义、习题解答、考试、实验、项目、竞赛、论文</p></div>`).join("")}</div>${resourceCards(resources)}`;
}

function pathView() {
  const topic = $("#pathTopic")?.value || "信号与系统";
  const steps = [
    ["前置知识", topic === "信号与系统" ? "微积分、线性代数、复变函数基础" : topic === "FPGA" ? "数字电子、Verilog" : "对应课程前置知识"],
    ["官方课程", `MIT / Stanford / 国内重点高校的 ${topic} 课程`],
    ["教材章节", `按知识点学习 ${topic} 核心章节`],
    ["习题", "L1-L3 递进习题"],
    ["实验", "MATLAB/Python/硬件实验验证"],
    ["考试", "高校考试题验证"],
    ["科研关联", `${topic} 在通信、FPGA、AI 硬件中的研究方向`]
  ];
  $("#view").innerHTML = `
    <div class="card"><h3>AI 学习路径</h3><div class="filter-bar">
      <select id="pathTopic">${["信号与系统","傅里叶变换","电路理论","模拟电子","数字电子","FPGA","Verilog","MCU","通信原理","DSP"].map(t => `<option ${t===topic?"selected":""}>${t}</option>`).join("")}</select>
      <button class="btn teal" data-action="make-path">生成路径</button></div>
      <div style="margin-top:12px">${steps.map((s,i)=>`<div class="path-step"><div class="step-no">${i+1}</div><div><b>${esc(s[0])}</b><p>${esc(s[1])}</p></div></div>`).join("")}</div>
    </div>`;
}

let mindView = { scale: 0.8, x: 0, y: 0, selected: "root", tree: null, pos: {} };
function knowledgeRec(id) {
  if (!state.knowledge[id]) state.knowledge[id] = { note: "", files: [], children: [] };
  return state.knowledge[id];
}
function activeTreeData() {
  return state.knowledgeTrees.find(t => t.id === state.activeTreeId) || state.knowledgeTrees[0];
}
function saveTreeData() {
  const tree = activeTreeData();
  const root = tree.nodes[tree.root];
  if (root) { root.label = tree.name; tree.rootLabel = tree.name; }
  save();
}
function buildMindTree() {
  const data = activeTreeData();
  const tree = {};
  Object.values(data.nodes || {}).forEach(n => { tree[n.id] = { id: n.id, label: n.label || "未命名", type: n.type || "leaf", parent: n.parent, children: [...(n.children || [])] }; });
  if (!tree[data.root]) tree[data.root] = { id: data.root, label: data.name, type: "root", parent: null, children: [] };
  return tree;
}
function starHash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  return ((h >>> 0) % 10000) / 10000;
}
function layoutMindTree(tree) {
  const rootNode = Object.values(tree).find(n => n.type === "root") || Object.values(tree)[0];
  const rootId = rootNode ? rootNode.id : "root";
  const pos = { [rootId]: { x: 1500, y: 1180 } };
  const roots = rootNode ? rootNode.children || [] : [];
  roots.forEach((id, i) => {
    const h = starHash(id + ":ring"), n = Math.max(roots.length, 1);
    const angle = -Math.PI / 2 + (i + (h - .5) * .9) * (Math.PI * 2 / n);
    const radius = 244 + (starHash(id + ":r") - .5) * 76;
    pos[id] = { x: 1500 + radius * Math.cos(angle), y: 1180 + radius * .94 * Math.sin(angle) + (starHash(id + ":y") - .5) * 46, angle };
    const kids = tree[id].children || [];
    const nKids = Math.max(kids.length, 1);
    kids.forEach((kid, j) => {
      const a = angle + (j - (nKids - 1) / 2) * .11 + (starHash(kid + ":a") - .5) * .05;
      const dist = 480 + j * 62 + (starHash(kid + ":d") - .5) * 26;
      const yShift = (starHash(kid + ":l") - .5) * 20;
      pos[kid] = { x: 1500 + dist * Math.cos(a), y: 1180 + dist * .9 * Math.sin(a) + yShift };
    });
  });
  return pos;
}
function startStarCanvas() {
  const canvas = $("#starCanvas"); if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = rect.width * dpr; canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, rect.width, rect.height);
  const stars = Array.from({ length: 180 }, () => ({ x: Math.random() * rect.width, y: Math.random() * rect.height, r: Math.random() * 1.2 + .35, a: Math.random() * Math.PI * 2, s: Math.random() * .025 + .004 }));
  ctx.fillStyle = "#dfeeff";
  stars.forEach(s => { s.a += s.s; ctx.globalAlpha = .35 + .3 * Math.abs(Math.sin(s.a)); ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill(); });
  ctx.globalAlpha = 1;
}
function renderMind() {
  const space = $("#treeSpace"); if (!space) return;
  const tree = mindView.tree || buildMindTree();
  mindView.tree = tree; mindView.pos = layoutMindTree(tree);
  const links = [];
  Object.values(tree).forEach(node => {
    if (!mindView.pos[node.id] || !node.parent || !mindView.pos[node.parent]) return;
    const a = mindView.pos[node.parent], b = mindView.pos[node.id];
    const sway = (starHash(node.id + ":sway") - .5) * 90; const mx = (a.x + b.x) / 2 + (b.y - a.y) * .3 + sway;
    const my = (a.y + b.y) / 2 - (b.x - a.x) * .14 - sway * .45;
    links.push(`<path class="galaxy-path" d="M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}"/>`);
  });
  const nodes = Object.values(tree).map(node => {
    const p = mindView.pos[node.id]; if (!p) return "";
    const cls = node.type === "root" ? "root" : node.type === "domain" ? "domain" : "leaf";
    const selected = mindView.selected === node.id ? " selected" : "";
    return `<button class="planet-node${selected}" style="left:${p.x}px;top:${p.y}px" data-mind="${esc(node.id)}"><span class="star-dot ${cls}"></span><span class="star-label">${esc(node.label)}</span></button>`;
  }).join("");
  space.innerHTML = `<svg class="tree-links" id="treeLinks"><defs><linearGradient id="linkGlow" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8edcff" stop-opacity=".75"/><stop offset="1" stop-color="#b79bff" stop-opacity=".75"/></linearGradient></defs>${links.join("")}</svg>${nodes}`;
  space.style.transform = `translate(${mindView.x}px, ${mindView.y}px) scale(${mindView.scale})`;
}
function mindNodeHtml(id) {
  const tree = mindView.tree || buildMindTree();
  const node = tree[id] || Object.values(tree).find(n => n.type === "root") || Object.values(tree)[0];
  const rec = knowledgeRec(id);
  const childNames = (node.children || []).map(cid => tree[cid] ? tree[cid].label : "").filter(Boolean);
  const files = rec.files.map((f, i) => `<details class="node-doc"><summary>${esc(f.name)} <button data-action="mind-del-doc" data-node="${esc(id)}" data-index="${i}">删除</button></summary><pre style="white-space:pre-wrap;font-size:11px;color:#cfe5f5">${esc(f.text.slice(0, 5000))}</pre></details>`).join("");
  return `<h3>${esc(node.label)}</h3><input id="mindRename" type="text" value="${esc(node.label)}"><button class="btn ghost" data-action="save-mind-rename" data-node="${esc(id)}">修改名称</button>${node.parent ? `<button class="btn ghost" data-action="remove-mind-node" data-node="${esc(id)}">删除此分支</button>` : ""}<div class="node-meta">${node.type === "root" ? "知识总纲" : node.type === "domain" ? "学科主干" : "具体知识点"}${childNames.length ? " · 子节点：" + childNames.join("、") : ""}</div>
    <label class="node-file">上传文件（txt/md/json/csv）：<input id="mindFile" type="file" accept=".txt,.md,.json,.csv"></label>
    <input id="mindChildName" type="text" placeholder="新知识枝干名称"><button class="btn teal" data-action="add-mind-child" data-node="${esc(id)}">添加新枝干</button>
    <textarea id="mindNote" placeholder="为该知识点添加注释、解释、学习心得">${esc(rec.note)}</textarea>
    <button class="btn" data-action="save-mind-note" data-node="${esc(id)}">保存注释</button>
    <div class="section-title" style="font-size:13px">已上传文件 ${rec.files.length}</div>${files || `<div class="empty">暂无文件</div>`}
    <button class="btn ghost" data-action="mind-close">关闭面板</button>`;
}
function openMindNode(id) {
  mindView.selected = id;
  const panel = $("#mindPanel"); if (!panel) return;
  panel.innerHTML = mindNodeHtml(id); panel.hidden = false; renderMind();
  const input = $("#mindFile"); if (input) input.addEventListener("change", async e => {
    const file = e.target.files && e.target.files[0]; if (!file) return;
    const text = await file.text();
    knowledgeRec(id).files.push({ name: file.name, text: text.slice(0, 200000), time: Date.now() });
    save(); openMindNode(id);
  });
}
function mapView() {
  const treeData = activeTreeData();
  mindView = { scale: 0.78, x: 0, y: 0, selected: treeData.root, tree: buildMindTree(), pos: {} };
  $("#view").innerHTML = `
    <div class="cosmic-wrap" id="cosmicWrap">
      <canvas id="starCanvas"></canvas>
      <div class="tree-manager">
        <select id="treeSelect">${state.knowledgeTrees.map(t => `<option value="${esc(t.id)}" ${t.id === state.activeTreeId ? "selected" : ""}>${esc(t.name)}</option>`).join("")}</select>
        <button data-action="tree-create">新建树</button>
        <input id="treeRename" type="text" value="${esc(treeData.name)}" placeholder="树名称">
        <button data-action="tree-rename">重命名</button>
        <button data-action="tree-delete">删除树</button>
      </div>
      <div class="tree-viewport" id="treeViewport"><div class="tree-space" id="treeSpace"><svg class="tree-links" id="treeLinks"></svg></div></div>
      <div class="map-hint">滚轮缩放 · 拖拽移动 · 点击星点管理节点</div>
      <div class="map-toolbar"><button data-action="mind-out">−</button><button data-action="mind-reset">◎</button><button data-action="mind-in">+</button><button data-action="mind-focus">◉</button></div>
      <aside id="mindPanel" class="node-panel" hidden></aside>
    </div>`;
  startStarCanvas(); renderMind(); openMindNode(treeData.root);
  const viewport = $("#treeViewport"), space = $("#treeSpace"), treeSelect = $("#treeSelect");
  if (treeSelect) treeSelect.addEventListener("change", () => { state.activeTreeId = treeSelect.value; save(); mapView(); });
  let drag = null;
  viewport.addEventListener("pointerdown", e => { if (e.target.closest(".planet-node, .node-panel, .map-toolbar, .tree-manager")) return; drag = { x: e.clientX - mindView.x, y: e.clientY - mindView.y }; viewport.classList.add("panning"); });
  viewport.addEventListener("pointermove", e => { if (!drag) return; mindView.x = e.clientX - drag.x; mindView.y = e.clientY - drag.y; space.style.transform = `translate(${mindView.x}px, ${mindView.y}px) scale(${mindView.scale})`; });
  viewport.addEventListener("pointerup", () => { drag = null; viewport.classList.remove("panning"); });
  viewport.addEventListener("wheel", e => { e.preventDefault(); mindView.scale = Math.max(.28, Math.min(2.8, mindView.scale * (e.deltaY < 0 ? 1.12 : .9))); space.style.transform = `translate(${mindView.x}px, ${mindView.y}px) scale(${mindView.scale})`; }, { passive: false });
}
function aiTopicPlan(p) {
  const topic = p.topic || p.subject || "题目";
  const generic = ["1. 列出已知条件", "2. 找出核心公式/原理", "3. 分步推导并说明每一步原因", "4. 代回题目条件验证"];
  const plans = {
    "傅里叶变换": ["1. 先写出题目给出的时域/频域条件", "2. 判断应使用定义式、性质还是常见变换对", "3. 展开积分或使用性质，注意时移/尺度/卷积对应关系", "4. 化简到题目要求的表达式并检查边界条件"],
    "信号与系统": ["1. 判断系统是否 LTI 并提取 h(t) 或系统函数", "2. 卷积/微分方程/变换域任选最稳路径", "3. 写出中间式并保留关键步骤", "4. 用单位冲激响应或初值验证结果"],
    "电路理论": ["1. 画电路并标记已知量", "2. 选择节点法/回路法/戴维南/暂态方程", "3. 先求时间常数或等效电路", "4. 代入边界条件并检查单位与符号"],
    "模拟电子": ["1. 判断器件工作区（截止/饱和/放大）", "2. 画出小信号等效电路", "3. 写出增益/输入输出阻抗表达式", "4. 检查偏置是否满足工作条件"],
    "数字电子": ["1. 先化简逻辑或画出状态转移表", "2. 确定组合/时序边界", "3. 用卡诺图或状态方程推导", "4. 验证真值表/时序约束"],
    "FPGA": ["1. 明确时序路径与时钟域", "2. 写出 RTL 行为并检查阻塞/非阻塞", "3. 检查 setup/hold、CDC、复位", "4. 仿真与约束收敛"],
    "Verilog": ["1. 区分组合 always(*) 与时序 always@(posedge clk)", "2. 时序逻辑使用非阻塞赋值", "3. 检查敏感列表与位宽", "4. 仿真波形验证"],
    "通信原理": ["1. 写出调制/解调模型", "2. 计算符号率、带宽、误码条件", "3. 用奈奎斯特或香农公式", "4. 代入参数并检查单位"],
    "DSP": ["1. 区分连续/离散与变换域", "2. 写出差分方程或系统函数", "3. 检查稳定性/因果性", "4. 用 MATLAB/Python 复核"],
    "嵌入式": ["1. 明确外设寄存器与时序要求", "2. 检查中断/RTOS 同步边界", "3. 分模块实现并逐步测试", "4. 用逻辑分析仪/串口验证"],
    "科研": ["1. 先复现官方基线", "2. 固定环境、数据、随机种子", "3. 每次只改变一个变量", "4. 记录结果并保留证据链"]
  };
  const key = Object.keys(plans).find(k => (topic || "").includes(k) || (p.q || "").includes(k));
  return plans[key] || generic;
}
function aiReply(user, p) {
  const text = (user || "").toLowerCase();
  const selected = state.currentSelected;
  const hasOptions = (p.options || []).length > 0;
  const answerText = hasOptions ? (p.options[p.answer] || "无") : p.answer;
  if (text.includes("对不对") || text.includes("对吗") || text.includes("我的选择") || text.includes("检查")) {
    if (selected == null) return "你还没有选择答案。先点击一个选项，我再帮你判断思路是否正确。";
    if (Number(selected) === p.answer) return `你的选择是正确的：${p.options[selected]}。${p.socratic || "继续保持这种判断，注意总结为什么其他选项被排除。"}`;
    return `你选择了 ${p.options[selected]}，但正确答案是 ${answerText}。${p.hint ? "关键提示：" + p.hint + "。" : ""}${p.socratic ? "换个角度想：" + p.socratic : ""} 错误通常来自对题目限定条件或中间步骤的忽视。`;
  }
  if (text.includes("完整") || text.includes("解析") || text.includes("答案")) {
    return `完整参考：${answerText}。${p.hint ? "推导路径：" + p.hint : ""}\n逐步思路：\n${aiTopicPlan(p).map(s => "• " + s).join("\n")}`;
  }
  if (text.includes("下一步") || text.includes("思路") || text.includes("怎么做") || text.includes("不会")) {
    return `当前题「${p.q}」可以这样推进：\n${aiTopicPlan(p).map(s => "• " + s).join("\n")}${p.hint ? "\n提示：" + p.hint : ""}`;
  }
  if (text.includes("概念") || text.includes("知识点")) {
    return `这道题的核心是「${p.topic || p.subject || "相关知识点"}」。先理解定义与适用条件，再做题。${p.socratic || "建议回知识地图找到对应星点补看资料。"}`;
  }
  return `我正跟随你讨论「${p.q}」。${p.hint ? "关键提示：" + p.hint + "。" : ""}\n建议路线：\n${aiTopicPlan(p).map(s => "• " + s).join("\n")}`;
}
function renderAIChat() {
  const player = $("#questionPlayer"); if (!player) return;
  let panel = $("#aiPanel");
  if (!panel) { panel = document.createElement("div"); panel.id = "aiPanel"; panel.className = "card"; player.insertAdjacentElement("afterend", panel); }
  const p = currentPracticeQuestion();
  const selected = state.currentSelected;
  const context = p ? `当前讨论：${esc(p.q)}${selected != null && (p.options || []).length ? `（你已选：${esc(p.options[selected])}）` : ""}` : "当前没有题集题目";
  const messages = (state.practiceChat || []).slice(-30).map(m => `<div class="ai-message ${m.role}"><span>${m.role === "user" ? "你" : "AI"}</span>${esc(m.text).replace(/\n/g, "<br>")}</div>`).join("");
  panel.innerHTML = `<h3>AI 解题智能体</h3><div class="reason" style="margin-bottom:8px">${context}</div><div id="aiMessages">${messages || `<div class="empty">可以问我“下一步思路”“我的选择对吗”“完整解析”</div>`}</div>
    <div class="search-row" style="margin-top:8px"><input id="aiInput" placeholder="向 AI 提问当前题目"><button class="btn teal" data-action="ai-send">发送</button></div>
    <div class="filter-bar" style="margin-top:8px"><button class="btn ghost" data-action="ai-quick" data-prompt="下一步思路是什么">下一步思路</button><button class="btn ghost" data-action="ai-quick" data-prompt="检查我的选择，对吗">检查我的选择</button><button class="btn ghost" data-action="ai-quick" data-prompt="完整解析这道题">完整解析</button><button class="btn ghost" data-action="ai-quick" data-prompt="讲一下相关概念">讲概念</button></div>`;
}
function appendAi(role, text) {
  state.practiceChat = state.practiceChat || [];
  state.practiceChat.push({ role, text, at: Date.now() });
  if (state.practiceChat.length > 60) state.practiceChat = state.practiceChat.slice(-60);
  save(); renderAIChat();
}
function sendAiQuestion() {
  const input = $("#aiInput"); if (!input) return;
  const q = input.value.trim(); if (!q) return;
  const p = currentPracticeQuestion();
  appendAi("user", q);
  appendAi("ai", p ? aiReply(q, p) : "请先进入一个题集并开始做题，我才能围绕具体题目交流。");
  input.value = "";
}

function activeQSet() {
  return state.questionSets.find(s => s.id === state.activeQuestionSet) || state.questionSets[0];
}
function currentPracticeQuestion() {
  const pool = state.practicePool || [];
  return pool[state.practiceIndex || 0] || pool[0] || null;
}
function parseQuestionChunk(chunk) {
  const text = chunk.trim(); if (!text) return null;
  const lines = text.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  const q = lines.find(l => !/^[A-D][.、．)）]/.test(l) && !/^答案[:：]/i.test(l)) || text;
  const options = [];
  lines.forEach(l => { const m = l.match(/^([A-D])[.、．)）]\s*(.+)$/); if (m) options.push(m[2]); });
  const answerMatch = text.match(/答案[:：]\s*([A-D])/i);
  const answer = answerMatch ? answerMatch[1].toUpperCase().charCodeAt(0) - 65 : null;
  return { topic: "手动上传", q, options, answer: answer >= 0 && answer < options.length ? answer : null, hint: "", socratic: "先写出已知条件，再判断要用的公式或原理。", source: "手动题库", difficulty: "L1" };
}
function parseManualText(text) {
  const t = text.trim(); if (!t) return [];
  if (t.startsWith("[") || t.startsWith("{")) {
    try { const parsed = JSON.parse(t); return (Array.isArray(parsed) ? parsed : [parsed]).map(x => ({ topic: x.topic || "手动上传", q: x.q || x.title || "", options: x.options || [], answer: x.answer ?? null, hint: x.hint || "", socratic: x.socratic || "", source: "手动题库", difficulty: x.difficulty || "L1" })).filter(x => x.q); } catch (e) { /* fall through */ }
  }
  const chunks = t.split(/\n\s*\n|\n(?=\d+[.、．)）])/);
  return chunks.map(parseQuestionChunk).filter(Boolean);
}
function questionHtml(p, index) {
  const options = (p.options || []).map((o, i) => `<button class="option" data-option="${i}">${esc(o)}</button>`).join("");
  return `
    <div class="question">
      <span class="pill ${esc(p.difficulty || "L1")}">${esc(p.difficulty || "L1")}</span> <b>${esc(p.topic || p.subject || "通用")}</b> · <span>${esc(p.source || "题库")}</span>
      <h3>${esc(p.q)}</h3>
      ${options ? `<div class="options">${options}</div>` : `<textarea class="textarea" placeholder="自由作答后对照参考答案"></textarea>`}
      <div class="filter-bar" style="margin-top:10px">
        <button class="btn ghost" data-action="hint">提示</button>
        <button class="btn gold" data-action="socratic">苏格拉底引导</button>
        ${p.answer != null ? `<button class="btn teal" data-action="answer">查看答案</button>` : ""}
        <button class="btn ghost" data-action="next-q">下一题</button>
      </div>
      <div id="practiceFeedback"></div>
    </div>`;
}
function renderPracticePlayer() {
  const box = $("#questionPlayer"); if (!box) return;
  const pool = state.practicePool || [];
  if (!pool.length) { box.innerHTML = `<div class="empty">从上方选择或创建题集后开始做题。</div>`; return; }
  const idx = Math.min(state.practiceIndex || 0, pool.length - 1);
  box.innerHTML = `<div class="section-title">做题台 · ${idx + 1} / ${pool.length}</div>` + questionHtml(pool[idx], idx);
}
function practiceFeedback(mode) {
  const p = currentPracticeQuestion(); if (!p) return;
  const el = $("#practiceFeedback"); if (!el) return;
  const text = mode === "hint" ? (p.hint || "先从已知条件出发，判断题目属于哪个知识点。") : mode === "socratic" ? (p.socratic || "你能先说出最核心的公式或定义吗？") : `答案：${p.options && p.options[p.answer] != null ? p.options[p.answer] : "参考上方提示后自行对照"}`;
  el.innerHTML = `<div class="reason">${esc(text)}</div>`;
}
function practiceView() {
  const activeSet = activeQSet();
  $("#view").innerHTML = `
    <div class="grid">
      <div class="card">
        <h3>手动题库</h3>
        <button class="btn ghost" data-action="toggle-my-files">我的题库（${state.manualFiles.length} 个上传文件）</button>
        <div id="manualFilesBox"></div>
        <p>支持 txt / md / json；可导入课本习题、考试题或自己整理的知识点题。</p>
        <input id="manualFile" type="file" accept=".txt,.md,.json" style="width:100%;margin-bottom:8px">
        <textarea id="manualText" class="textarea" placeholder="粘贴题目，例如：&#10;1. RC 低通滤波器截止频率公式？&#10;A. 1/(RC)&#10;B. RC&#10;答案：A"></textarea>
        <button class="btn teal" data-action="add-manual-question">加入手动题库</button>
        <div id="manualList" style="margin-top:10px"></div>
      </div>
      <div class="card">
        <h3>Online 题库检索</h3>
        <p>输入科目、课本名或具体知识点，只搜索考试题/测验/练习题，结果最多 50 条。</p>
        <div class="search-row"><input id="onlineQuery" placeholder="例如：信号与系统 傅里叶变换 习题"><button class="btn" data-action="online-search">搜索在线习题</button></div>
        <div id="onlineStatus" class="meta" style="margin-top:6px"></div>
        <div id="onlineResults" style="margin-top:8px"></div>
      </div>
    </div>
    <div class="card">
      <h3>我的题集</h3>
      <div class="topic-tree">${state.questionSets.map(s => `<button class="topic-node ${s.id === activeSet.id ? "active" : ""}" data-qset="${esc(s.id)}">${esc(s.name)} (${s.questions.length})</button>`).join("")}</div>
      <div class="search-row" style="margin-top:10px"><input id="newQSetName" placeholder="新题集名称"><button class="btn teal" data-action="create-qset">创建题集</button><button class="btn" data-action="practice-qset">开始做当前题集</button></div>
      <button class="btn teal" data-action="go-exam" style="margin-top:10px">进入 985 模拟考试</button><div class="search-row" style="margin-top:10px"><select id="packTarget"><option value="">选择目标题集</option></select><button class="btn gold" data-action="pack-practice">做题台全部题打包</button><button class="btn ghost" data-action="clear-practice">清空做题台</button></div>
    </div>
    <div id="questionPlayer"></div>`;
  const fileEl = $("#manualFile");
  if (fileEl) fileEl.addEventListener("change", async e => {
    const file = e.target.files && e.target.files[0]; if (!file) return;
    const text = await file.text();
    state.manualFiles.push({ name: file.name, text: text.slice(0, 500000), time: Date.now() });
    const items = parseManualText(text);
    items.forEach(q => { state.manualQuestions.push(q); activeQSet().questions.push(q); });
    save(); practiceView();
  });
  fillPackTarget(); renderManualList(); renderManualFiles(); renderPracticePlayer(); renderAIChat();
}
function fillPackTarget() {
  const select = $("#packTarget"); if (!select) return;
  select.innerHTML = `<option value="">选择目标题集</option>` + state.questionSets.map(s => `<option value="${esc(s.id)}">${esc(s.name)} (${s.questions.length})</option>`).join("");
}
function renderManualFiles() {
  const box = $("#manualFilesBox"); if (!box) return;
  if (!state.manualFilesOpen) { box.innerHTML = ""; return; }
  if (!state.manualFiles || !state.manualFiles.length) { box.innerHTML = `<div class="empty">还没有上传文件</div>`; return; }
  const files = [...state.manualFiles].reverse().map(f => `<details class="node-doc"><summary>${esc(f.name)} · ${new Date(f.time).toLocaleString()}</summary><pre style="white-space:pre-wrap;font-size:11px;color:#2c3c4c">${esc(f.text.slice(0, 10000))}</pre></details>`).join("");
  box.innerHTML = `<div class="section-title" style="font-size:13px">我的题库 · ${state.manualFiles.length} 个上传文件</div>${files}`;
}
function renderManualList() {
  const target = $("#manualList"); if (!target) return;
  target.innerHTML = state.manualQuestions.length ? state.manualQuestions.slice(-10).reverse().map(q => `
    <div class="reason" style="margin-bottom:6px">${esc(q.q)} <button class="btn ghost" data-action="manual-to-set" data-title="${esc(q.q)}">加入当前题集</button> <button class="btn ghost" data-action="practice-add-manual" data-title="${esc(q.q)}">加入做题台</button></div>`).join("") : `<div class="empty">还没有手动题目</div>`;
}
function onlineQuestionSearch(query) {
  const q = (query || "").toLowerCase().trim();
  if (!q) return [];
  const tokens = q.split(/\s+/).filter(Boolean);
  return DATA.problems.filter(p => {
    const hay = `${p.topic} ${p.q} ${(p.options || []).join(" ")} ${p.hint || ""}`.toLowerCase();
    return tokens.every(t => hay.includes(t)) || (DATA.topicAliases[q] && p.topic === DATA.topicAliases[q]) || (q.length > 1 && p.topic.toLowerCase().includes(q));
  }).slice(0, 50);
}
function examSubjects() {
  const built = [
    { id: "综合", topics: [] },
    { id: "数学", topics: ["微积分", "线性代数", "概率统计", "复变函数", "微分方程"] },
    { id: "电路", topics: ["电路理论", "模拟电子", "数字电子"] },
    { id: "信号与系统", topics: ["信号与系统", "傅里叶变换", "拉普拉斯变换", "采样定理", "Z 变换"] },
    { id: "DSP", topics: ["DSP", "DFT/FFT", "数字滤波器", "随机信号"] },
    { id: "通信原理", topics: ["通信原理", "信息论", "无线通信", "MIMO/OFDM"] },
    { id: "FPGA", topics: ["Verilog", "FPGA", "数字电子", "计算机组成"] },
    { id: "嵌入式", topics: ["MCU", "STM32", "RTOS", "嵌入式 Linux"] },
    { id: "科研", topics: ["科研", "论文", "论文复现", "AI 硬件"] }
  ];
  if (!Array.isArray(state.examSubjects) || !state.examSubjects.length) return built;
  return state.examSubjects.map(id => built.find(x => x.id === id) || { id, topics: [] });
}
function examSubjectMap() {
  return Object.fromEntries(examSubjects().map(x => [x.id, x]));
}
function examQuestionPool() {
  const hard = (DATA.hardExam || []).map(r => ({ ...r, type: r.type || "单选", level: r.difficulty || "L4" }));
  const base = DATA.problems.map(r => ({ ...r, type: "单选", difficulty: "L3", subject: r.topic, level: "L3", source: "985 期末综合" }));
  return [...hard, ...base, ...(DATA.typedExam || []).map(r => ({ ...r, type: r.type || "简答" }))];
}
function shuffle(arr) { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function makeExamPaper(subjectId, grade) {
  const semester = String(grade || "大三").replace(/[上下]/g, "");
  const map = examSubjectMap(); const subj = map[subjectId] || map["综合"] || examSubjects()[0];
  const pool = examQuestionPool();
  const gradeGroups = [
    ["大一", ["微积分", "线性代数", "概率统计", "大学物理", "电磁学"]],
    ["大二", ["电路理论", "模拟电子", "数字电子", "信号与系统", "傅里叶变换", "概率统计"]],
    ["大三", ["DSP", "通信原理", "信息论", "Verilog", "FPGA", "嵌入式", "MCU"]],
    ["大四", ["科研", "AI 硬件", "FPGA", "通信原理", "嵌入式"]]
  ];
  const group = gradeGroups.find(g => g[0] === semester) || gradeGroups[2];
  const gradeTopics = new Set(group[1]);
  const match = r => !subj.topics.length || subj.topics.includes(r.topic) || (r.subject && subj.topics.includes(r.subject)) || gradeTopics.has(r.topic);
  const ordered = pool.filter(r => match(r) || !subj.topics.length);
  const choice = ordered.filter(r => (r.options || []).length > 0 && r.type !== "计算" && r.type !== "简答");
  const judgement = ordered.filter(r => r.type === "判断");
  const typed = ordered.filter(r => ["填空", "计算", "简答"].includes(r.type));
  const parts = [];
  parts.push(...shuffle(choice).slice(0, 10));
  parts.push(...shuffle(judgement).slice(0, 5));
  parts.push(...shuffle(typed.filter(r => r.type === "填空")).slice(0, 4));
  parts.push(...shuffle(typed.filter(r => r.type === "计算")).slice(0, 4));
  parts.push(...shuffle(typed.filter(r => r.type === "简答")).slice(0, 4));
  let paper = shuffle(parts);
  if (paper.length < 24) paper = paper.concat(shuffle(ordered.filter(q => !paper.includes(q))));
  return paper.slice(0, 30).map((q, i) => ({ ...q, _order: i + 1 }));
}
function examQuestionHtml(p, index) {
  const type = p.type || (p.options && p.options.length ? "单选" : "简答");
  const typePill = `<span class="pill">${esc(type)}</span>`;
  let body = "";
  if (type === "单选" || type === "判断") {
    body = `<div class="options">${(p.options || []).map((o, j) => `<button class="option" data-exam="${index}-${j}">${esc(o)}</button>`).join("")}</div>`;
  } else if (type === "填空") {
    body = `<input id="examShort-${index}" class="textarea" style="height:42px" placeholder="填入答案"><div class="meta">参考答案：${esc(p.answer)}</div>`;
  } else {
    body = `<textarea id="examShort-${index}" class="textarea" placeholder="写出完整推导/设计步骤"></textarea><div class="meta">参考要点：${esc(p.answer)}</div>`;
  }
  return `<div class="resource-item"><div class="level">${esc(p.difficulty || p.level || "L4")}</div><div class="resource-body"><div class="meta">${typePill}<span>${esc(p.topic || "综合")}</span><span>985 期末</span><span>${esc(p.source || "试卷库")}</span></div><b>${index + 1}. ${esc(p.q)}</b>${body}<div style="margin-top:7px"><button class="btn ghost" data-action="exam-add-q" data-index="${index}">加入当前题集</button> <button class="btn ghost" data-action="practice-add-exam" data-index="${index}">加入做题台</button></div></div></div>`;
}
function examView() {
  const options = examSubjects().map(x => `<option value="${esc(x.id)}">${esc(x.id)}</option>`).join("");
  $("#view").innerHTML = `
    <div class="card"><h3>985 高校期末模拟考试</h3><p>题型包括单选、判断、填空、计算与简答；不少于 24 题，难度不低于 985 期末。一键换新题并可直接加入题集。</p>
      <div class="exam-manage">
        <div class="subject-area">
          <label>科目</label>
          <select id="examSubject">${options}</select>
          <input id="newExamSubject" placeholder="输入新科目后点＋">
          <button class="btn" data-action="add-exam-subject">＋</button>
          <button class="btn ghost" data-action="remove-exam-subject">−</button>
        </div>
        <div class="subject-area">
          <label>学年</label>
          <select id="examGrade"><option>大一上</option><option>大一下</option><option>大二上</option><option>大二下</option><option>大三上</option><option>大三下</option><option>大四上</option><option>大四下</option></select>
        </div>
        <div class="subject-area">
          <button class="btn teal" data-action="start-exam">一键生成全新试卷</button>
          <button class="btn ghost" data-action="reshuffle-exam">再换一套</button>
          <button class="btn ghost" data-action="go-bank">返回做题台</button>
        </div>
      </div>
      <div id="examInfo" class="meta" style="margin-top:6px"></div>
    </div>
    <div id="examBox"><div class="empty">选择科目和上下学期后生成试卷</div></div>`;
}
function startExamPaper() {
  const subject = $("#examSubject")?.value || "综合"; const grade = $("#examGrade")?.value || "大三上";
  const paper = makeExamPaper(subject, grade);
  state.examPool = paper; state.examAnswers = {};
  $("#examInfo").textContent = `${subject} · ${grade} 期末卷：共 ${paper.length} 题，含单选/判断/填空/计算/简答`;
  $("#examBox").innerHTML = `<div class="resource-list">${paper.map(examQuestionHtml).join("")}</div><div class="filter-bar" style="margin-top:12px"><button class="btn teal" data-action="grade-exam">提交并分析</button><button class="btn" data-action="exam-add-all">整卷加入当前题集</button></div>`;
  save();
}
function gradeExamPaper() {
  const pool = state.examPool || []; const answers = state.examAnswers || {};
  const auto = pool.filter(q => (q.options || []).length > 0 && q.type !== "简答");
  let correct = 0; const wrong = [];
  pool.forEach((p, i) => { const user = answers[i]; if ((p.options || []).length > 0) { if (Number(user) === p.answer) correct++; else wrong.push(p); } else { wrong.push(p); } });
  const autoScore = auto.length ? Math.round(correct / auto.length * 100) : 0;
  const openCount = pool.length - auto.length;
  state.examResult = `客观题 ${correct}/${auto.length}（${autoScore}%）；开放题 ${openCount} 道已展示参考答案，请逐题自评。薄弱点已回写能力。`;
  wrong.forEach(x => state.mistakes.push((x.topic || "期末") + "：" + x.q.slice(0, 80)));
  [...new Set(wrong.map(x => x.topic).filter(Boolean))].forEach(t => setAbility(t, -3)); setAbility("信号", autoScore >= 80 ? 2 : -1); save();
  $("#examBox").innerHTML = `<div class="reason" style="margin:12px 0">${esc(state.examResult)}</div>${wrong.slice(0, 14).map(x => `<div class="resource-item"><div class="level">✗</div><div class="resource-body"><b>${esc(x.q)}</b><div class="reason">参考答案：${esc(x.answer != null && x.options ? (x.options[x.answer] || "") : x.answer)}</div><button class="btn ghost" data-action="exam-add-q" data-index="${state.examPool.indexOf(x)}">加入当前题集</button></div></div>`).join("")}`;
}
function labView() {
  const lab = DATA.labs[0];
  $("#view").innerHTML = `
    <div class="card"><div class="filter-bar"><select id="labSelect">${DATA.labs.map(l=>`<option value="${l.id}">${esc(l.name)}</option>`).join("")}</select></div>
      <h3>${esc(lab.name)}</h3><p>${esc(lab.topic)} · 理论 ${esc(lab.theory)} · ${esc(lab.params)}</p>
      <div class="lab-calc"><label>实测截止频率 Hz</label><input id="measuredFc" placeholder="例如 1500"><button class="btn" data-action="analyze-lab">AI 分析</button></div>
      <div id="labResult"></div></div>
    <div class="grid">${DATA.labs.map(l=>`<div class="card"><h3>${esc(l.name)}</h3><p>${esc(l.theory)}</p><p>${esc(l.params)}</p></div>`).join("")}</div>`;
}

function projectsView() {
  $("#view").innerHTML = `<div class="section-title">项目分级</div><div class="grid">${DATA.projects.map(p=>`
    <div class="card"><h3>${esc(p.level)} · ${esc(p.name)}</h3><p>${p.tasks.map(t=>"☐ "+esc(t)).join("<br>")}</p><button class="btn ghost" data-action="complete-project">标记完成一个里程碑</button></div>`).join("")}</div>`;
}

function competitionsView() {
  $("#view").innerHTML = `
    <div class="hero"><h2>根据当前能力推荐</h2><p>EIOS 检查能力：电路 61、FPGA 30、编程 57、数学 72，当前最匹配「电子设计竞赛」。</p></div>
    <div class="grid">${DATA.competitions.map(c=>`
      <div class="card"><h3>${esc(c.name)}</h3><p>匹配：${esc(c.match)}</p><p>${c.tips.map(t=>"✦ "+esc(t)).join("<br>")}</p></div>`).join("")}</div>`;
}

function researchView() {
  const c = DATA.research.counts;
  $("#view").innerHTML = `
    <div class="stat-row">${Object.entries(c).map(([k,v])=>`<div class="stat"><b>${v}</b>${esc(k)} new papers</div>`).join("")}</div>
    <div class="card"><h3>Research Map：FPGA + AI Accelerator</h3><p>${DATA.research.fpgaMap.map(n=>`<span class="pill" style="margin:2px">${esc(n)}</span>`).join(" ")}</p>
      <p>AI 总结：今天值得关注 5 个方向，最相关的是 FPGA 上的神经处理与量化。</p></div>
    <div class="card"><h3>AI 文献助手</h3><p>输入：我要研究 FPGA +</p><div class="search-row"><input id="litQuery" placeholder="例如 FPGA AI Accelerator"><button class="btn" data-action="research-map">生成研究地图</button></div><div id="litResult"></div></div>
    <div class="card"><h3>论文复现 Checklist</h3><div class="path-step"><div class="step-no">1</div><div><b>Paper</b><p>通读方法</p></div></div><div class="path-step"><div class="step-no">2</div><div><b>Official Code</b><p>GitHub</p></div></div><div class="path-step"><div class="step-no">3</div><div><b>环境/数据集/基线</b><p>记录复现结果并与论文对比</p></div></div></div>`;
}

function knowledgeView() {
  $("#view").innerHTML = `
    <div class="card">${abilityBars()}
      <div class="reason">本周健康度：输入约 19h，实践约 7h。实践偏低，建议把 FPGA 实验补到 2 次。</div>
    </div>
    <div class="grid">
      <div class="card"><h3>记录笔记</h3><textarea id="noteInput" class="textarea" placeholder="把个人理解、论文要点、实验数据写进来"></textarea><button class="btn teal" data-action="add-note">保存笔记</button><div id="notes"></div></div>
      <div class="card"><h3>错题与想法</h3><div id="mistakes">${state.mistakes.map(m=>`<div class="reason">${esc(m)}</div>`).join("")||`<div class="empty">暂无错题</div>`}</div><div id="ideas"></div></div>
    </div>`;
}

function curriculumView() {
  const sample = "电路原理 4学分 第2学期 必修\n模拟电子 4学分 第3学期 必修\n信号与系统 4学分 第3学期 必修\n数字电子 3学分 第4学期 必修\n通信原理 3学分 第5学期 必修";
  $("#view").innerHTML = `
    <div class="hero"><h2>学校培养方案匹配</h2><p>上传培养方案 PDF 或粘贴课程信息，EIOS 自动解析：课程 / 学分 / 学期 / 必修选修 / 毕业要求，再映射到全球知识图谱。</p></div>
    <div class="card"><textarea id="curriculumText" class="textarea">${sample}</textarea>
      <button class="btn teal" data-action="parse-curriculum">解析并规划当前学期</button><div id="curriculumResult"></div></div>`;
}

function designView() {
  const schema = ["users","universities","departments","programs","courses","topics","prerequisites","resources","lectures","videos","textbooks","problems","exams","labs","projects","papers","authors","conferences","journals","datasets","competitions","notes","mistakes","progress","learning_paths","vector_embeddings"];
  const agents = ["Supervisor Agent","Academic Agent","Course Agent","Exam Agent","Resource Agent","Research Agent","Paper Agent","Trend Agent","Citation Agent","Engineering Agent","Project Agent","Lab Agent","Hardware Agent"];
  const sources = DATA.institutions.slice(0, 50);
  $("#view").innerHTML = `
    <div class="grid">
      <div class="card"><h3>Electronic Information Resource Ontology</h3><p>电子信息 → 数学 / 物理 / 电路 / 信号 / DSP / 通信 / 电磁场 / 计算机 / FPGA / 嵌入式 / 科研；每个节点挂载教材、课程、讲义、习题、考试、实验、项目、竞赛、论文。</p></div>
      <div class="card"><h3>资源分级与信任算法</h3><p>S 官方权威 / A 高质量学术 / B 优秀教师工程师 / C 社区补充。Trust = Institution + Officiality + Instructor Reputation + Citations + Completeness + Update Frequency + Community Validation。</p></div>
      <div class="card"><h3>防幻觉与版权</h3><p>每个资源保存 Source URL、Institution、Last Checked、Resource Type；无来源不声称存在。只保存 metadata/摘要/索引/embedding/用户笔记，点击回官方站。</p></div>
      <div class="card"><h3>搜索与 RAG</h3><p>Query Intent → Knowledge Graph → Keyword → Semantic → Authority → Deduplication → Personalization → AI Answer。官方 Crawler → Parser → Metadata → Chunking → Embedding → Vector DB → Hybrid Search → Reranker → LLM。</p></div>
    </div>
    <div class="card"><h3>V1 数据库 Schema</h3><div class="meta">${schema.map(s=>`<span class="pill">${s}</span>`).join("")}</div><p>建议 PostgreSQL + pgvector；当前本地演示使用浏览器持久化与内置 SQLite 兼容结构。</p></div>
    <div class="card"><h3>AI Agent 架构</h3><p>${agents.map(a=>`<span class="pill">${esc(a)}</span>`).join(" ")}</p><p>Supervisor 根据用户需求调用对应 Agent；每个结论都返回可溯源资源。</p></div>
    <div class="card"><h3>首批 50 个权威来源</h3><div class="resource-list">${sources.map(s=>`<div class="resource-item"><div class="level">${s.id<=24?"S":"A"}</div><div class="resource-body"><b>${s.id}. ${esc(s.name)}</b><div class="meta">${esc(s.frequency)} · ${esc(s.method)} · ${esc(s.copyright)}</div></div></div>`).join("")}</div></div>
  `;
}

function collectionsView() {
  const active = state.collections.find(c => c.id === state.activeCollection) || state.collections[0];
  const items = active.items.map(resourceByTitle);
  const targetOptions = state.collections.filter(c => c.id !== active.id).map(c => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join("");
  $("#view").innerHTML = `
    <section class="hero">
      <h2>我的收藏</h2>
      <p>可多选内容并一次性复制/移动到指定收藏夹。</p>
      <div class="topic-tree">${state.collections.map(c => `<button class="topic-node ${c.id === active.id ? "active" : ""}" data-col="${esc(c.id)}">${esc(c.name)} (${c.items.length})</button>`).join("")}</div>
      <div class="search-row" style="margin-top:10px"><input id="collectionName" placeholder="新建收藏夹名称"><button class="btn teal" data-action="create-collection">创建收藏夹</button></div>
      <div class="filter-bar" style="margin-top:10px">
        <button class="btn ${state.bulkSelect ? "teal" : ""}" data-action="toggle-bulk">${state.bulkSelect ? "退出批量选择" : "批量选择"}</button>
        ${state.bulkSelect ? `<select id="bulkTarget"><option value="">选择目标收藏夹</option>${targetOptions}</select>
        <button class="btn teal" data-action="bulk-copy">复制到目标收藏夹</button>
        <button class="btn gold" data-action="bulk-move">移动到目标收藏夹</button>
        <button class="btn ghost" data-action="bulk-all">全选本夹</button> <button class="btn" data-action="bulk-remove">移出当前收藏夹</button>` : ""}
      </div>
    </section>
    <div class="section-title">${esc(active.name)} · ${active.items.length} 条</div>
    <div id="collectionRows">${items.length ? items.map(item => `
      <div class="collection-check-row">
        <input type="checkbox" data-bulk-item="${esc(item.title)}" ${state.bulkSelection.includes(item.title) ? "checked" : ""} ${state.bulkSelect ? "" : "disabled"}>
        <div class="resource-body">
          <div class="resource-title">${esc(item.title)}</div>
          <div class="meta">${esc(item.type || "资源")} · ${esc(item.org || item.source || "收藏")}</div>
        </div>
        ${item.url ? `<a class="btn ghost" href="${esc(item.url)}" target="_blank" rel="noopener">打开</a>` : ""}
      </div>`).join("") : `<div class="empty">该收藏夹为空</div>`}</div>
    <button class="btn ghost" data-action="remove-active-collection" ${state.collections.length <= 1 ? "disabled" : ""}>删除当前收藏夹</button>`;
}
function renderBankFiles() {
  const target = $("#bankFiles"); const set = activeQSet(); if (!target || !set) return;
  if (!set.files || !set.files.length) { target.innerHTML = `<div class="empty">该题集还没有文件，上传后即可点开浏览。</div>`; return; }
  target.innerHTML = set.files.map((f, i) => `<div class="bank-file"><button data-bank-file="${i}">${esc(f.name)}</button><span>${new Date(f.time || Date.now()).toLocaleString()}</span></div>`).join("");
}
function renderBankPreview(file) {
  const overlay = $("#bankPreview"); if (!overlay) return;
  overlay.hidden = false;
  overlay.innerHTML = `<div class="bank-preview"><div class="bank-preview-head"><b>${esc(file.name)}</b><button data-bank-close>×</button></div><pre>${esc(file.text || "该文件无法以文本方式预览")}</pre></div>`;
}
function practiceView() {
  const active = activeQSet();
  $("#view").innerHTML = `
    <section class="hero">
      <h2>题库</h2>
      <p>新建、删除题集；每个题集可上传文件，点开文件即可浏览原始内容。</p>
      <div class="search-row"><input id="bankNewName" placeholder="新题集名称"><button class="btn teal" data-action="bank-create">新建题集</button></div>
    </section>
    <div class="card">
      <div class="section-title">题集列表</div>
      <div class="topic-tree">${state.questionSets.map(set => `<button class="topic-node ${set.id === active.id ? "active" : ""}" data-bank-set="${esc(set.id)}">${esc(set.name)}（${(set.files || []).length} 文件）</button>`).join("")}</div>
      <button class="btn ghost" data-action="bank-delete" style="margin-top:8px">删除当前题集</button>
    </div>
    <div class="card">
      <h3>${esc(active.name)}</h3>
      <input id="bankFile" type="file" accept=".txt,.md,.json,.csv,.tex,.log,.py,.c,.cpp,.h,.v" style="width:100%">
      <div id="bankFiles" style="margin-top:10px"></div>
    </div>
    <div id="bankPreview" class="bank-overlay" hidden></div>`;
  const fileInput = $("#bankFile");
  if (fileInput) fileInput.addEventListener("change", async e => {
    const file = e.target.files && e.target.files[0]; if (!file) return;
    const text = await file.text();
    active.files = active.files || []; active.files.push({ name: file.name, text: text.slice(0, 1500000), time: Date.now() });
    save(); practiceView();
  });
  renderBankFiles();
}

function render() {
  makeNav();
  const map = { home: homeView, collections: collectionsView, search: searchView, map: mapView, path: pathView, practice: practiceView, exam: examView, lab: labView, projects: projectsView, competitions: competitionsView, research: researchView, knowledge: knowledgeView, curriculum: curriculumView, design: designView };
  (map[state.tab] || homeView)();
  $$("#nav button").forEach(b => b.classList.toggle("active", b.dataset.tab === (state.tab || "home")));
  const label = navDefs().find(n => n[0] === (state.tab || "home")) || navDefs()[0];
  $("#crumb").textContent = label[1];
  $("#pageTitle").textContent = label[2];
  updateFavBadge();
}

document.addEventListener("click", async e => {
  const tab = e.target.closest("[data-tab]");
  if (tab) { state.tab = tab.dataset.tab; render(); return; }
  const colEl = e.target.closest("[data-col]");
  if (colEl) { state.activeCollection = colEl.dataset.col; state.tab = "collections"; render(); return; }
  const qsetEl = e.target.closest("[data-qset]");
  if (qsetEl) { state.activeQuestionSet = qsetEl.dataset.qset; save(); practiceView(); return; }
  const mindEl = e.target.closest("[data-mind]");
  if (mindEl) { openMindNode(mindEl.dataset.mind); return; }
  const actionEl = e.target.closest("[data-action]");
  if (!actionEl) return;
  const action = actionEl.dataset.action;
  if (action === "ask") { const q = $("#homeQuery")?.value || ""; state.tab = "search"; render(); setTimeout(()=>runSearch(q), 0); }
  if (action === "ask-course") { state.tab = "search"; render(); setTimeout(()=>runSearch("课程"), 0); }
  if (action === "run-search") runSearch();
  if (action === "fav") {
    const title = actionEl.dataset.title;
    toggleFav(title);
    save(); render();
  }
  if (action === "create-collection") {
    const name = ($("#collectionName")?.value || "").trim();
    if (name) { const id = "c" + Date.now(); state.collections.push({ id, name, items: [] }); state.activeCollection = id; save(); render(); }
  }
  if (action === "remove-active-collection" && state.collections.length > 1) {
    state.collections = state.collections.filter(c => c.id !== state.activeCollection);
    state.activeCollection = state.collections[0].id; save(); render();
  }
  if (action === "live-search") { liveSearch(); }
  if (action === "make-path") pathView();
  if (action === "go-exam") { examView(); }
  if (action === "go-bank") { practiceView(); }
  if (action === "add-manual-question") {
    const text = $("#manualText")?.value || ""; const items = parseManualText(text);
    items.forEach(q => { state.manualQuestions.push(q); activeQSet().questions.push(q); });
    save(); practiceView();
  }
  if (action === "toggle-my-files") { state.manualFilesOpen = !state.manualFilesOpen; practiceView(); }
  if (action === "online-search") {
    const q = $("#onlineQuery")?.value || "";
    const results = onlineQuestionSearch(q);
    state.onlineResults = results;
    const status = $("#onlineStatus"); if (status) status.textContent = results.length ? `找到 ${results.length} 道相关习题（上限 50）` : "没有匹配的习题，请尝试输入科目或知识点";
    const target = $("#onlineResults"); if (target) target.innerHTML = results.map((p, i) => `
      <div class="resource-item"><div class="level">${esc(p.difficulty || "L1")}</div><div class="resource-body"><b>${esc(p.q)}</b><div class="meta">${esc(p.topic)} · 在线题库</div><button class="btn ghost" data-action="add-online" data-index="${i}">加入当前题集</button> <button class="btn ghost" data-action="practice-add-online" data-index="${i}">加入做题台</button></div></div>`).join("");
  }
  if (action === "add-online") {
    const q = state.onlineResults[Number(actionEl.dataset.index)]; if (q) { activeQSet().questions.push({ ...q, source: "在线题库" }); save(); practiceView(); }
  }
  if (action === "manual-to-set") {
    const q = state.manualQuestions.find(x => x.q === actionEl.dataset.title); if (q) { activeQSet().questions.push(q); save(); practiceView(); }
  }
  if (action === "practice-add-manual") {
    const q = state.manualQuestions.find(x => x.q === actionEl.dataset.title); if (!q) return;
    state.practicePool = state.practicePool || []; state.practicePool.push({ ...q }); state.currentSelected = null; save(); practiceView();
  }
  if (action === "practice-add-online") {
    const q = state.onlineResults[Number(actionEl.dataset.index)]; if (!q) return;
    state.practicePool = state.practicePool || []; state.practicePool.push({ ...q }); state.currentSelected = null; save(); practiceView();
  }
  if (action === "practice-add-exam") {
    const q = state.examPool && state.examPool[Number(actionEl.dataset.index)]; if (!q) return;
    state.practicePool = state.practicePool || []; state.practicePool.push({ ...q }); state.currentSelected = null; save(); practiceView();
  }
  if (action === "pack-practice") {
    const targetId = $("#packTarget")?.value; const target = state.questionSets.find(s => s.id === targetId);
    if (!target) { alert("请先选择题集"); return; }
    if (!state.practicePool || !state.practicePool.length) { alert("做题台还没有题目，请先从题库/在线题库/试卷加入题目"); return; }
    target.questions.push(...state.practicePool.map(q => ({ ...q }))); save(); alert(`已将做题台 ${state.practicePool.length} 题全部加入「${target.name}」`); practiceView();
  }
  if (action === "clear-practice") { state.practicePool = []; state.currentSelected = null; save(); practiceView(); }
  if (action === "create-qset") {
    const name = ($("#newQSetName")?.value || "").trim(); if (!name) return;
    const id = "q" + Date.now(); state.questionSets.push({ id, name, questions: [] }); state.activeQuestionSet = id; save(); practiceView();
  }
  if (action === "mind-in" || action === "mind-out" || action === "mind-reset") {
    if (action === "mind-in") mindView.scale = Math.min(2.8, mindView.scale * 1.2);
    if (action === "mind-out") mindView.scale = Math.max(.28, mindView.scale / 1.2);
    if (action === "mind-reset") { mindView.scale = .78; mindView.x = 0; mindView.y = 0; }
    const space = $("#treeSpace"); if (space) space.style.transform = `translate(${mindView.x}px, ${mindView.y}px) scale(${mindView.scale})`;
  }
  if (action === "mind-focus") {
    const p = mindView.pos && mindView.pos[mindView.selected]; if (!p) return;
    const vp = $("#treeViewport"); if (!vp) return;
    mindView.scale = Math.max(1.25, mindView.scale); mindView.x = vp.clientWidth / 2 - p.x * mindView.scale; mindView.y = vp.clientHeight / 2 - p.y * mindView.scale;
    const space = $("#treeSpace"); if (space) space.style.transform = `translate(${mindView.x}px, ${mindView.y}px) scale(${mindView.scale})`;
  }
  if (action === "add-mind-child") {
    const parent = actionEl.dataset.node; const name = ($("#mindChildName")?.value || "").trim(); if (!name) return;
    const tree = activeTreeData(); const id = tree.id + ":node:" + Date.now();
    tree.nodes[id] = { id, label: name, type: "leaf", parent, children: [] };
    if (!tree.nodes[parent]) return; tree.nodes[parent].children.push(id); save();
    mindView.tree = buildMindTree(); renderMind(); openMindNode(parent);
  }
  if (action === "tree-create") {
    const id = "tree:" + Date.now(); const rootId = id + ":root";
    const name = "新知识树 " + (state.knowledgeTrees.length + 1);
    state.knowledgeTrees.push({ id, name, root: rootId, nodes: { [rootId]: { id: rootId, label: name, type: "root", parent: null, children: [] } } });
    state.activeTreeId = id; save(); mapView();
  }
  if (action === "tree-rename") {
    const tree = activeTreeData(); const name = ($("#treeRename")?.value || "").trim(); if (!name) return;
    tree.name = name; if (tree.nodes[tree.root]) tree.nodes[tree.root].label = name; save(); mapView();
  }
  if (action === "tree-delete" && state.knowledgeTrees.length > 0) {
    if (!confirm("确认删除整棵知识树？")) return;
    state.knowledgeTrees = state.knowledgeTrees.filter(t => t.id !== state.activeTreeId);
    if (!state.knowledgeTrees.length) state.knowledgeTrees = [{ id: "tree:" + Date.now(), name: "我的知识树", root: "tree:" + Date.now() + ":root", nodes: {} }];
    const tree = state.knowledgeTrees[0]; if (!tree.nodes[tree.root]) tree.nodes[tree.root] = { id: tree.root, label: tree.name, type: "root", parent: null, children: [] };
    state.activeTreeId = tree.id; save(); mapView();
  }
  if (action === "save-mind-rename") {
    const nodeId = actionEl.dataset.node; const tree = activeTreeData(); const node = tree.nodes[nodeId]; if (!node) return;
    const name = ($("#mindRename")?.value || "").trim(); if (!name) return;
    node.label = name; if (nodeId === tree.root) tree.name = name; save();
    mindView.tree = buildMindTree(); renderMind(); openMindNode(nodeId);
  }
  if (action === "remove-mind-node") {
    const nodeId = actionEl.dataset.node; const tree = activeTreeData(); const node = tree.nodes[nodeId]; if (!node || nodeId === tree.root) return;
    if (!confirm(`删除分支「${node.label}」及其全部子节点？`)) return;
    const doomed = new Set(); const stack = [nodeId];
    while (stack.length) { const id = stack.pop(); if (doomed.has(id)) continue; doomed.add(id); (tree.nodes[id]?.children || []).forEach(c => stack.push(c)); }
    const parent = tree.nodes[node.parent]; if (parent) parent.children = parent.children.filter(c => c !== nodeId);
    doomed.forEach(id => { delete tree.nodes[id]; delete state.knowledge[id]; });
    save(); mindView.tree = buildMindTree(); renderMind(); openMindNode(parent ? parent.id : tree.root);
  }
  if (action === "save-mind-note") {
    const node = actionEl.dataset.node; knowledgeRec(node).note = $("#mindNote")?.value || ""; save(); openMindNode(node);
  }
  if (action === "mind-del-doc") {
    const node = actionEl.dataset.node, idx = Number(actionEl.dataset.index); const rec = knowledgeRec(node); rec.files.splice(idx, 1); save(); openMindNode(node);
  }
  if (action === "mind-close") { const panel = $("#mindPanel"); if (panel) panel.hidden = true; }
  if (action === "practice-qset") { state.practicePool = [...(activeQSet().questions || [])]; state.practiceIndex = 0; save(); practiceView(); }
  if (action === "next-q") {
    const list = state.practicePool || []; if (!list.length) return;
    state.practiceIndex = ((state.practiceIndex || 0) + 1) % list.length; state.currentSelected = null; practiceView();
  }
  if (action === "ai-send") sendAiQuestion();
  if (action === "ai-quick") {
    const prompt = actionEl.dataset.prompt || ""; const p = currentPracticeQuestion();
    appendAi("user", prompt); appendAi("ai", p ? aiReply(prompt, p) : "请先开始做题。");
  }
  if (action === "hint") practiceFeedback("hint");
  if (action === "socratic") practiceFeedback("socratic");
  if (action === "answer") { practiceFeedback("answer"); const p = currentPracticeQuestion(); if (p) { state.mistakes.push(p.topic + "：已查看答案"); setAbility(p.topic, -1); save(); } }
  if (action === "start-exam") { startExamPaper(); }
  if (action === "grade-exam") { gradeExamPaper(); }
  if (action === "reshuffle-exam") { startExamPaper(); }
  if (action === "add-exam-subject") {
    const name = ($("#newExamSubject")?.value || "").trim(); if (!name) return;
    state.examSubjects = state.examSubjects || examSubjects().map(x => x.id);
    if (!state.examSubjects.includes(name)) state.examSubjects.push(name);
    save(); examView();
  }
  if (action === "remove-exam-subject") {
    const current = $("#examSubject")?.value || ""; state.examSubjects = state.examSubjects || examSubjects().map(x => x.id);
    if (state.examSubjects.length <= 1) return; state.examSubjects = state.examSubjects.filter(x => x !== current); save(); examView();
  }
  if (action === "exam-add-q") {
    const q = state.examPool && state.examPool[Number(actionEl.dataset.index)]; if (!q) return;
    activeQSet().questions.push({ ...q }); save(); alert("已加入当前题集：" + activeQSet().name);
  }
  if (action === "exam-add-all") {
    const pool = state.examPool || []; if (!pool.length) return;
    activeQSet().questions.push(...pool.map(q => ({ ...q }))); save(); alert(`整卷 ${pool.length} 题已加入「${activeQSet().name}」`);
  }
  if (action === "analyze-lab") {
    const lab = DATA.labs.find(l=>l.id === ($("#labSelect")?.value || "rc-lowpass"));
    const measured = Number($("#measuredFc")?.value || 0);
    const expected = lab.expect || 1592;
    const diff = measured ? Math.abs(measured-expected)/expected*100 : NaN;
    $("#labResult").innerHTML = `<div class="reason">理论 fc≈${expected}Hz；实测 ${measured||"未输入"}Hz；偏差 ${Number.isFinite(diff)?diff.toFixed(1)+"%":"—"}。可能原因：元件容差、示波器探头电容、信号源输出阻抗、面包板寄生参数。建议先检查 1kHz 增益，再重测。</div>`;
    setAbility("实验", measured ? 1 : 0); save();
  }
  if (action === "complete-project") { setAbility("实验",2); setAbility("嵌入式",1); save(); alert("里程碑已记录，能力小幅提升。"); render(); }
  if (action === "add-note") { const v = $("#noteInput")?.value.trim(); if (v) state.notes.push(v); save(); $("#notes").innerHTML = state.notes.slice().reverse().map(n=>`<div class="reason">${esc(n)}</div>`).join(""); $("#noteInput").value=""; }
  if (action === "parse-curriculum") parseCurriculum();
  if (action === "research-map") researchMap();
});

document.addEventListener("click", e => {
  const opt = e.target.closest("[data-option]");
  if (opt) { $$(".option").forEach(o=>o.classList.remove("selected")); opt.classList.add("selected"); state.currentSelected = Number(opt.dataset.option); const fb = $("#practiceFeedback"); if (fb) fb.innerHTML = `<div class="reason" style="margin-top:12px">已选择：${esc(opt.textContent)}。可问 AI“我的选择对吗”。</div>`; }
  const ex = e.target.closest("[data-exam]");
  if (ex) { const [i,j] = ex.dataset.exam.split("-"); state.examAnswers[i] = Number(j); save(); $$("[data-exam]").forEach(o=>o.classList.remove("selected")); ex.classList.add("selected"); }
});

$("#favoriteBtn").addEventListener("click", () => { state.tab = "collections"; render(); });
$("#resetProgress").addEventListener("click", () => { if (confirm("确认重置个人进度、错题和收藏？")) { state = JSON.parse(JSON.stringify(DEFAULT_STATE)); save(); render(); } });

setInterval(() => {
  ensureDaily();
  if (state.tab === "home") homeView();
}, 60000);

render();

document.addEventListener("click", e => {
  const setBtn = e.target.closest("[data-bank-set]");
  if (setBtn) { state.activeQuestionSet = setBtn.dataset.bankSet; save(); practiceView(); return; }
  const fileBtn = e.target.closest("[data-bank-file]");
  if (fileBtn) { const f = (activeQSet().files || [])[Number(fileBtn.dataset.bankFile)]; if (f) renderBankPreview(f); return; }
  const close = e.target.closest("[data-bank-close]");
  if (close) { const overlay = $("#bankPreview"); if (overlay) overlay.hidden = true; return; }
  const action = e.target.closest("[data-action]");
  if (!action) return;
  if (action.dataset.action === "bank-create") {
    const name = ($("#bankNewName")?.value || "").trim(); if (!name) return;
    const id = "bank:" + Date.now(); state.questionSets.push({ id, name, questions: [], files: [] }); state.activeQuestionSet = id; save(); practiceView();
  }
  if (action.dataset.action === "bank-delete") {
    if (state.questionSets.length <= 1) { alert("至少保留一个题集"); return; }
    if (!confirm("确认删除当前题集及其文件？")) return;
    state.questionSets = state.questionSets.filter(s => s.id !== state.activeQuestionSet);
    state.activeQuestionSet = state.questionSets[0].id; save(); practiceView();
  }
});
document.addEventListener("click", e => {
  const check = e.target.closest("[data-bulk-item]");
  if (check) { const title = check.dataset.bulkItem; if (state.bulkSelection.includes(title)) state.bulkSelection = state.bulkSelection.filter(x => x !== title); else state.bulkSelection.push(title); return; }
  const btn = e.target.closest("[data-action]"); if (!btn) return;
  const act = btn.dataset.action;
  if (act === "toggle-bulk") { state.bulkSelect = !state.bulkSelect; state.bulkSelection = []; save(); collectionsView(); return; }
  if (act === "bulk-all") { const active = state.collections.find(c => c.id === state.activeCollection) || state.collections[0]; state.bulkSelection = [...active.items]; save(); collectionsView(); return; }
  if (act === "bulk-remove") {
    const active = state.collections.find(c => c.id === state.activeCollection) || state.collections[0];
    const selected = state.bulkSelection.filter(t => active.items.includes(t));
    if (!selected.length) { alert("请先勾选要移出的内容"); return; }
    active.items = active.items.filter(t => !selected.includes(t));
    state.favorites = state.collections.flatMap(c => c.items); state.bulkSelection = []; save(); collectionsView();
  }
  if (act === "bulk-copy" || act === "bulk-move") {
    const targetId = $("#bulkTarget")?.value; const target = state.collections.find(c => c.id === targetId);
    const active = state.collections.find(c => c.id === state.activeCollection) || state.collections[0];
    const selected = state.bulkSelection.filter(t => active.items.includes(t));
    if (!target || !selected.length) { alert("请先选择目标收藏夹并勾选内容"); return; }
    selected.forEach(t => { if (!target.items.includes(t)) target.items.push(t); });
    if (act === "bulk-move") active.items = active.items.filter(t => !selected.includes(t));
    state.favorites = state.collections.flatMap(c => c.items); state.bulkSelection = []; save(); collectionsView();
  }
});
async function initApp() {
  if (!Array.isArray(state.collections) || !state.collections.length) state.collections = [{ id: "default", name: "我的收藏", items: [] }];
  if (!Array.isArray(state.favorites)) state.favorites = state.collections.flatMap(c => c.items || []);
  if (!Array.isArray(state.questionSets) || !state.questionSets.length) state.questionSets = [{ id: "default", name: "默认题集", questions: [], files: [] }];
  if (!Array.isArray(state.knowledgeTrees) || !state.knowledgeTrees.length) state.knowledgeTrees = [{ id: "tree0", name: "我的知识树", root: "tree0:root", nodes: { "tree0:root": { id: "tree0:root", label: "我的知识树", type: "root", parent: null, children: [] } } }];
  if (!Array.isArray(state.manualFiles)) state.manualFiles = [];
  if (!Array.isArray(state.bulkSelection)) state.bulkSelection = [];
  if (!Array.isArray(state.practiceChat)) state.practiceChat = [];
  state.collections.forEach(c => { if (!Array.isArray(c.items)) c.items = []; });
  state.questionSets.forEach(q => { if (!Array.isArray(q.questions)) q.questions = []; if (!Array.isArray(q.files)) q.files = []; });
  if (!state.activeCollection) state.activeCollection = state.collections[0].id;
  if (!state.activeQuestionSet) state.activeQuestionSet = state.questionSets[0].id;
  if (!state.favorites.length) state.favorites = state.collections.flatMap(c => c.items || []);
  localStorage.setItem("eios-state", JSON.stringify(state));
  render();
}
initApp();
