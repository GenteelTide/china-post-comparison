"use strict";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

let dimensions = [
  { key: "coverage", label: "覆盖面" },
  { key: "speed", label: "时效体验" },
  { key: "supply", label: "仓配供应" },
  { key: "cost", label: "成本效率" },
  { key: "digital", label: "数字平台" },
  { key: "global", label: "国际能力" },
  { key: "public", label: "公共乡村" }
];

let baseline = {
  name: "中国邮政",
  scores: {
    coverage: 5,
    speed: 4,
    supply: 3,
    cost: 3,
    digital: 4,
    global: 4,
    public: 5
  }
};

let companies = [
  {
    id: "sf",
    name: "顺丰",
    english: "SF EXPRESS",
    monogram: "顺",
    category: "direct",
    categoryLabel: "直营品质",
    type: "直营综合物流",
    color: "#f56a3f",
    short: "中高端快递、直营控制与综合供应链",
    thesis: "以直营网络、时效产品和综合物流能力建立中高端市场认知。",
    strength: "高时效、直营控制、供应链与国际网络",
    model: "品质与确定性驱动，向综合物流解决方案延伸",
    limit: "服务成本相对较高，低价电商件并非主要优势",
    fit: "商务急件、高价值货、仓配与国际物流",
    check: "服务层级、报价、偏远附加、货类限制与时效承诺",
    scores: { coverage: 4, speed: 5, supply: 5, cost: 2, digital: 5, global: 5, public: 2 }
  },
  {
    id: "jd",
    name: "京东物流",
    english: "JD LOGISTICS",
    monogram: "京",
    category: "supply",
    categoryLabel: "仓配供应链",
    type: "一体化供应链",
    color: "#1ba878",
    short: "仓网、履约与供应链数字化",
    thesis: "以仓网、库存布局和履约系统为核心，把物流能力嵌入客户供应链。",
    strength: "仓配一体、库存协同、供应链数字化",
    model: "用仓网与系统提高周转和履约确定性，并向外部客户开放能力",
    limit: "仓配模式需要一定订单规模与协同成本，灵活小件未必最经济",
    fit: "电商仓配、常温与冷链、企业库存协同",
    check: "入仓门槛、库存考核、仓配服务范围、退换货与大促弹性",
    scores: { coverage: 4, speed: 5, supply: 5, cost: 3, digital: 5, global: 4, public: 2 }
  },
  {
    id: "zto",
    name: "中通",
    english: "ZTO EXPRESS",
    monogram: "中",
    category: "scale",
    categoryLabel: "规模快递",
    type: "加盟规模网络",
    color: "#3d7fea",
    short: "规模密度、成本控制与电商件",
    thesis: "依托加盟网络与庞大量级形成规模效应，把成本效率放在竞争核心。",
    strength: "网络规模、成本效率、电商件运营经验",
    model: "用密度摊薄中转与运输成本，强调加盟网络和自动化投入",
    limit: "价格竞争会压缩单票收益，末端服务体验存在区域差异",
    fit: "价格敏感、标准化、有稳定单量的电商包裹",
    check: "分地区时效、赔付规则、丢损率、旺季限收与末端派送标准",
    scores: { coverage: 5, speed: 4, supply: 3, cost: 5, digital: 4, global: 3, public: 3 }
  },
  {
    id: "yto",
    name: "圆通",
    english: "YTO EXPRESS",
    monogram: "圆",
    category: "scale",
    categoryLabel: "规模快递",
    type: "加盟综合网络",
    color: "#3d7fea",
    short: "规模网络、航空与国际布局",
    thesis: "在规模快递基础上持续投入航空、数字化与国际网络，寻找多元增长。",
    strength: "网络覆盖、航空资源、国际与数字化探索",
    model: "用加盟网络形成规模，同时通过航空和国际化增加服务层次",
    limit: "多元投入需要与加盟网络的执行一致性保持平衡",
    fit: "标准电商件、部分地区时效件与跨境物流需求",
    check: "具体线路是否使用航空资源、国际服务范围与末端网点表现",
    scores: { coverage: 5, speed: 4, supply: 3, cost: 4, digital: 4, global: 4, public: 3 }
  },
  {
    id: "sto",
    name: "申通",
    english: "STO EXPRESS",
    monogram: "申",
    category: "scale",
    categoryLabel: "规模快递",
    type: "加盟快递网络",
    color: "#3d7fea",
    short: "电商快递、网络覆盖与产能协同",
    thesis: "依托广泛加盟网络承接电商件，通过产能与运营协同提升稳定交付。",
    strength: "电商件基础、网络覆盖、产能协同",
    model: "规模流量与网络产能协同，持续改善中转和末端效率",
    limit: "不同区域网点能力不完全一致，价格与体验需按线路确认",
    fit: "常规电商件、对覆盖有要求但价格敏感的业务",
    check: "目的地区网点评价、时效中位数、异常处理和旺季保障",
    scores: { coverage: 5, speed: 3, supply: 3, cost: 4, digital: 3, global: 3, public: 3 }
  },
  {
    id: "yunda",
    name: "韵达",
    english: "YUNDA EXPRESS",
    monogram: "韵",
    category: "scale",
    categoryLabel: "规模快递",
    type: "加盟快递网络",
    color: "#3d7fea",
    short: "加盟网络、成本效率与电商件",
    thesis: "以加盟网络和成本效率服务电商市场，核心在规模、价格与运营稳定。",
    strength: "网络密度、成本控制、电商件规模",
    model: "加盟网络叠加自动化与流程优化，依靠规模降低单票成本",
    limit: "价格与件量波动会传导到网点，区域服务质量需单独观察",
    fit: "高频、标准化、以成本为主要约束的电商件",
    check: "线路价格、时效、投诉率、保价赔付和网点稳定性",
    scores: { coverage: 5, speed: 3, supply: 3, cost: 5, digital: 3, global: 3, public: 3 }
  },
  {
    id: "jnt",
    name: "极兔",
    english: "J&T EXPRESS",
    monogram: "极",
    category: "scale",
    categoryLabel: "规模快递",
    type: "区域扩张型网络",
    color: "#3d7fea",
    short: "电商流量、快速扩张与区域网络",
    thesis: "以电商包裹和区域网络扩张形成规模，重视单价、密度与市场进入速度。",
    strength: "电商件增长、区域扩张、价格与网络密度",
    model: "以电商流量和区域加盟网络拉动规模，持续完善中转与末端",
    limit: "快速扩张后的服务一致性、末端稳定和盈利质量需要持续观察",
    fit: "成长型电商、价格敏感且单量稳定的标准包裹",
    check: "目标区域网点成熟度、旺季能力、赔付标准与服务指标",
    scores: { coverage: 5, speed: 3, supply: 3, cost: 5, digital: 4, global: 4, public: 3 }
  },
  {
    id: "deppon",
    name: "德邦",
    english: "DEPPON",
    monogram: "德",
    category: "supply",
    categoryLabel: "大件与快运",
    type: "直营大件快运",
    color: "#1ba878",
    short: "大件快递、零担快运与上门服务",
    thesis: "围绕大件快递与零担快运建立直营能力，解决重量、体积和上门服务问题。",
    strength: "大件运输、零担网络、上门与安装协同",
    model: "以直营和快运网络服务大件货，强调末端上楼与交付体验",
    limit: "小件规模与成本不占优，大件产品也需按地区确认操作能力",
    fit: "家具家电、设备、批量货物与零担快运",
    check: "上楼费、超长超重、保价、安装协同、偏远范围与破损赔付",
    scores: { coverage: 4, speed: 4, supply: 5, cost: 3, digital: 4, global: 3, public: 2 }
  },
  {
    id: "cainiao",
    name: "菜鸟",
    english: "CAINIAO",
    monogram: "菜",
    category: "platform",
    categoryLabel: "平台协同",
    type: "平台化物流网络",
    color: "#5378ca",
    short: "数据、仓网、系统与合作伙伴协同",
    thesis: "用数据、仓网和系统组织合作伙伴，为商家提供一体化的物流与供应链服务。",
    strength: "平台调度、仓网协同、跨境与数字化",
    model: "整合仓储、运输和配送伙伴，以系统和数据提高履约弹性",
    limit: "最终交付依赖合作伙伴，跨环节体验一致性需要治理",
    fit: "电商一体化履约、多仓协同、跨境与平台商家",
    check: "实际承运与仓配主体、SLA、数据接口、赔付责任与异常升级",
    scores: { coverage: 5, speed: 4, supply: 5, cost: 4, digital: 5, global: 5, public: 2 }
  }
];

let scenarios = [
  {
    id: "remote",
    short: "覆盖优先",
    title: "寄往偏远乡镇",
    summary: "首要约束通常不是“大城市之间多快”，而是能否真正到达、由谁完成末端交付，以及退换和异常是否有明确责任。",
    candidates: [
      { name: "中国邮政", reason: "广覆盖和普遍服务是网络底色，对偏远、乡村与低密度区域更有天然适配性。", tag: "优先匹配" },
      { name: "顺丰", reason: "部分偏远区域也提供高品质服务，但需要逐地确认范围、时效和附加费。", tag: "同时比较" },
      { name: "京东物流", reason: "在可覆盖区域内仓配与配送体验稳定，应核实目的乡镇是否属于服务范围。", tag: "同时比较" }
    ],
    check: "输入详细到乡镇、村组的地址询价；确认是否上门、是否转交第三方、时效承诺、退件路径和附加费用。"
  },
  {
    id: "urgent",
    short: "确定性优先",
    title: "商务急件与重要文件",
    summary: "这类货物价值不只等于重量，延误、丢失或无法追踪造成的损失更高，应优先比较承诺时效、轨迹密度和异常处理。",
    candidates: [
      { name: "顺丰", reason: "时效产品、直营控制和航空资源形成较强的确定性认知，适合高价值与时间敏感件。", tag: "优先匹配" },
      { name: "中国邮政 EMS", reason: "特快专递网络覆盖商务、政务与国际寄递，适合需要广覆盖与正式凭证属性的件。", tag: "同时比较" },
      { name: "京东物流", reason: "在其优势区域和仓配场景中履约稳定，需确认单点寄件的产品范围。", tag: "同时比较" }
    ],
    check: "确认收件截单时间、承诺时效、必达赔付、航班或延误预案、保价上限和签收凭证。"
  },
  {
    id: "fulfillment",
    short: "供应链优先",
    title: "电商仓配一体化",
    summary: "比拼的不只是每票快递费，还包括入仓、库存准确、订单分配、大促弹性、退换货与数据协同。",
    candidates: [
      { name: "京东物流", reason: "仓网、库存管理和履约系统高度协同，适合需要仓配一体的品牌与商家。", tag: "优先匹配" },
      { name: "菜鸟", reason: "整合仓、配与系统资源，对平台商家、多仓与跨境协同有较强适配性。", tag: "同时比较" },
      { name: "顺丰", reason: "仓配、冷链与高时效产品可组合，适合高价值或服务要求较高的商品。", tag: "同时比较" }
    ],
    check: "比较仓储操作费、库存准确率、订单截单、逆向退货、系统对接和旺季资源锁定时长。"
  },
  {
    id: "bulky",
    short: "操作优先",
    title: "家具、家电与大件货",
    summary: "重量、体积、上楼、安装和破损赔付决定成本。能否稳妥交付，比普通小件速度更关键。",
    candidates: [
      { name: "德邦", reason: "大件快递与零担快运是核心场景，对上门和重货操作更有针对性。", tag: "优先匹配" },
      { name: "京东物流", reason: "家电家具仓配、配送与安装协同具备场景优势，适合电商履约。", tag: "同时比较" },
      { name: "顺丰", reason: "可比较重货、冷链或高价值大件方案，但需确认产品限制与费用结构。", tag: "同时比较" }
    ],
    check: "提前提交尺寸、重量、是否上楼和安装需求；确认超规费、破损责任、签收验货流程和逆向运输。"
  },
  {
    id: "value",
    short: "成本优先",
    title: "低成本电商小件",
    summary: "标准化、轻小、稳定单量的包裹更适合规模网络。低价之外，还要看目的地区表现和售后成本。",
    candidates: [
      { name: "中通", reason: "规模与成本效率突出，适合稳定、价格敏感的电商件。", tag: "优先匹配" },
      { name: "韵达", reason: "加盟规模与成本控制明显，可作为分区域报价的候选。", tag: "同时比较" },
      { name: "极兔", reason: "电商流量和扩张速度快，适合对增长区域进行分区试单。", tag: "同时比较" }
    ],
    check: "不要只比较面单价：把中转费、耗材、保价、拦截退回、赔付和丢损后的客服成本一起计入。"
  },
  {
    id: "rural",
    short: "双向流通优先",
    title: "助农上行与城乡配送",
    summary: "寄递只是一段。产地组织、包装预冷、城市渠道、资金结算和回程利用，决定农品能否持续卖。",
    candidates: [
      { name: "中国邮政", reason: "乡村网点、邮路和综合服务触点深，适合把寄递、渠道与金融协同起来。", tag: "优先匹配" },
      { name: "京东物流", reason: "冷链、仓网、产地仓与城市履约可组合，适合有规模的标准化农品。", tag: "同时比较" },
      { name: "菜鸟", reason: "平台、仓配与数据能帮助整合多渠道，适合已有电商运营能力的产地商家。", tag: "同时比较" }
    ],
    check: "测算每箱综合成本、预计损耗、揽收频次、冷链覆盖、回程装载、结算周期和消费者复购。"
  }
];

let activeCompanyId = "sf";
let activeFilter = "all";
let activeScenarioId = "remote";

function createElement(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderCompanyChips() {
  const container = $("#company-chips");
  const fragment = document.createDocumentFragment();
  companies.forEach((company) => {
    const button = createElement("button", "company-chip", company.name);
    button.type = "button";
    button.dataset.company = company.id;
    button.setAttribute("aria-pressed", String(company.id === activeCompanyId));
    fragment.append(button);
  });
  container.replaceChildren(fragment);
}

function renderCompanyGrid() {
  const grid = $("#company-grid");
  const fragment = document.createDocumentFragment();
  companies.forEach((company) => {
    const card = createElement("article", "company-card");
    card.dataset.company = company.id;
    card.dataset.category = company.category;

    const top = createElement("div", "company-card-top");
    top.append(createElement("span", "company-monogram", company.monogram), createElement("span", "company-type", company.type));

    const facts = createElement("dl", "company-facts");
    [
      ["主导逻辑", company.model],
      ["最突出能力", company.strength],
      ["需要权衡", company.limit]
    ].forEach(([label, value]) => {
      const row = createElement("div");
      row.append(createElement("dt", "", label), createElement("dd", "", value));
      facts.append(row);
    });

    const select = createElement("button", "company-select");
    select.type = "button";
    select.dataset.selectCompany = company.id;
    select.append(document.createTextNode("拿到上方与中国邮政对比"), createElement("span", "", "→"));

    card.append(
      top,
      createElement("small", "", company.english),
      createElement("h3", "", company.name),
      createElement("p", "", company.thesis),
      facts,
      select
    );
    fragment.append(card);
  });
  grid.replaceChildren(fragment);
}

function polarPoint(index, ratio, radius = 137) {
  const centerX = 220;
  const centerY = 204;
  const angle = (-90 + index * (360 / dimensions.length)) * Math.PI / 180;
  return [
    centerX + Math.cos(angle) * radius * ratio,
    centerY + Math.sin(angle) * radius * ratio
  ];
}

function svgElement(tag, attributes = {}, text) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, String(value)));
  if (text !== undefined) node.textContent = text;
  return node;
}

function drawRadar() {
  const svg = $("#radar-chart");
  const rival = companies.find((company) => company.id === activeCompanyId);
  if (!rival) return;
  const existing = [...svg.children].filter((node) => !["title", "desc"].includes(node.tagName));
  existing.forEach((node) => node.remove());

  // Concentric guides
  [1, 2, 3, 4, 5].forEach((level) => {
    const points = dimensions.map((_, index) => polarPoint(index, level / 5).join(",")).join(" ");
    svg.append(svgElement("polygon", { points, class: "radar-grid-line" }));
  });

  // Axes and labels
  dimensions.forEach((dimension, index) => {
    const [endX, endY] = polarPoint(index, 1);
    svg.append(svgElement("line", { x1: 220, y1: 204, x2: endX, y2: endY, class: "radar-axis-line" }));
    const [labelX, labelY] = polarPoint(index, 1, 165);
    let anchor = "middle";
    if (labelX < 190) anchor = "end";
    if (labelX > 250) anchor = "start";
    svg.append(svgElement("text", {
      x: labelX,
      y: labelY + 3,
      "text-anchor": anchor,
      class: "radar-axis-label"
    }, dimension.label));
  });

  const postPoints = dimensions.map((dimension, index) => polarPoint(index, baseline.scores[dimension.key] / 5).join(",")).join(" ");
  const rivalPoints = dimensions.map((dimension, index) => polarPoint(index, rival.scores[dimension.key] / 5).join(",")).join(" ");
  svg.append(
    svgElement("polygon", { points: postPoints, class: "radar-post-shape" }),
    svgElement("polygon", { points: rivalPoints, class: "radar-rival-shape" })
  );

  dimensions.forEach((dimension, index) => {
    const [postX, postY] = polarPoint(index, baseline.scores[dimension.key] / 5);
    const [rivalX, rivalY] = polarPoint(index, rival.scores[dimension.key] / 5);
    svg.append(
      svgElement("circle", { cx: postX, cy: postY, r: 3.4, class: "radar-dot-post" }),
      svgElement("circle", { cx: rivalX, cy: rivalY, r: 3.4, class: "radar-dot-rival" })
    );
  });
  $("#radar-desc").textContent = `中国邮政与${rival.name}在覆盖面、时效体验、仓配供应、成本效率、数字平台、国际能力和公共乡村七个维度的编辑观察对比。`;
}

function selectCompany(companyId, fromCard = false) {
  const company = companies.find((item) => item.id === companyId) || companies[0];
  activeCompanyId = company.id;

  $$(".company-chip").forEach((chip) => {
    const selected = chip.dataset.company === company.id;
    chip.classList.toggle("active", selected);
    chip.setAttribute("aria-pressed", String(selected));
  });
  $$(".company-card").forEach((card) => card.classList.toggle("selected", card.dataset.company === company.id));

  $("#rival-monogram").textContent = company.monogram;
  $("#rival-monogram").style.background = company.color;
  $("#rival-type").textContent = `${company.english} / ${company.type}`;
  $("#rival-name").textContent = company.name;
  $("#rival-thesis").textContent = company.thesis;
  $("#rival-strength").textContent = company.strength;
  $("#rival-model").textContent = company.model;
  $("#rival-limit").textContent = company.limit;
  $("#rival-fit").textContent = company.fit;
  $("#rival-check").textContent = company.check;
  $("#rival-legend-name").textContent = company.name;
  $("#rival-legend").style.background = company.color;
  drawRadar();

  if (fromCard) {
    const compareTop = $("#compare").getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: compareTop, behavior: "smooth" });
  }
}

function applyCompanyFilter(filter) {
  activeFilter = filter;
  $$(".filter-button").forEach((button) => button.classList.toggle("active", button.dataset.filter === filter));
  $$(".company-card").forEach((card) => {
    card.hidden = filter !== "all" && card.dataset.category !== filter;
  });
}

function renderScenarios() {
  const tabs = $("#scenario-tabs");
  const fragment = document.createDocumentFragment();
  scenarios.forEach((scenario, index) => {
    const button = createElement("button", "scenario-tab");
    button.type = "button";
    button.id = `scenario-tab-${scenario.id}`;
    button.dataset.scenario = scenario.id;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", "scenario-result");
    button.setAttribute("aria-selected", String(scenario.id === activeScenarioId));
    button.append(createElement("span", "", String(index + 1).padStart(2, "0")));
    button.append(createElement("strong", "", scenario.title), createElement("small", "", scenario.short));
    fragment.append(button);
  });
  tabs.replaceChildren(fragment);
}

function selectScenario(scenarioId) {
  const scenario = scenarios.find((item) => item.id === scenarioId) || scenarios[0];
  activeScenarioId = scenario.id;
  const index = scenarios.indexOf(scenario);
  $$(".scenario-tab").forEach((tab) => {
    const selected = tab.dataset.scenario === scenario.id;
    tab.classList.toggle("active", selected);
    tab.setAttribute("aria-selected", String(selected));
  });
  $("#scenario-result").setAttribute("aria-labelledby", `scenario-tab-${scenario.id}`);
  $("#scenario-label").textContent = `SCENARIO ${String(index + 1).padStart(2, "0")}`;
  $("#scenario-title").textContent = scenario.title;
  $("#scenario-summary").textContent = scenario.summary;
  $("#scenario-check").textContent = scenario.check;

  const fragment = document.createDocumentFragment();
  scenario.candidates.forEach((candidate, candidateIndex) => {
    const card = createElement("article", "candidate-card");
    card.append(
      createElement("span", "candidate-rank", String(candidateIndex + 1).padStart(2, "0")),
      createElement("span", "candidate-tag", candidate.tag),
      createElement("h4", "", candidate.name),
      createElement("p", "candidate-reason", candidate.reason)
    );
    fragment.append(card);
  });
  $("#candidate-grid").replaceChildren(fragment);
}

function bindEvents() {
  const menuButton = $(".menu-button");
  const nav = $("#site-nav");
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("open", !open);
  });
  $$(".site-nav a").forEach((link) => link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  }));

  $("#company-chips").addEventListener("click", (event) => {
    const chip = event.target.closest("button[data-company]");
    if (chip) selectCompany(chip.dataset.company);
  });
  $("#company-grid").addEventListener("click", (event) => {
    if (event.target.closest(".company-card")) {
      const card = event.target.closest(".company-card");
      selectCompany(card.dataset.company, true);
    }
  });
  $$(".filter-button").forEach((button) => {
    button.addEventListener("click", () => applyCompanyFilter(button.dataset.filter));
  });
  $("#scenario-tabs").addEventListener("click", (event) => {
    const tab = event.target.closest("button[data-scenario]");
    if (tab) selectScenario(tab.dataset.scenario);
  });
}

function setupObservers() {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.07, rootMargin: "0px 0px -30px" });
  $$(".reveal").forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index % 3, 2) * 50}ms`;
    revealObserver.observe(element);
  });

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      $$(".site-nav a").forEach((link) => link.classList.toggle("active", link.hash === `#${entry.target.id}`));
    });
  }, { rootMargin: "-32% 0px -58%" });
  ["compare", "companies", "logic", "scenarios", "future"].forEach((id) => {
    const section = document.getElementById(id);
    if (section) navObserver.observe(section);
  });
}

renderCompanyChips();
renderCompanyGrid();
renderScenarios();
bindEvents();
selectCompany(activeCompanyId);
selectScenario(activeScenarioId);
setupObservers();

function applySiteContent(site) {
  document.title = site.title;
  const description = $('meta[name="description"]');
  if (description) description.setAttribute("content", site.description);

  const heading = $(".hero h1");
  const accent = createElement("span", "accent-orange", site.heroAccent);
  heading.replaceChildren(
    document.createTextNode(site.heroLine1),
    document.createElement("br"),
    document.createTextNode(site.heroLine2),
    accent
  );
  $(".hero-lead").textContent = site.heroLead;
}

function applyBaselineContent() {
  const baselinePill = $(".baseline-pill");
  if (baselinePill) {
    baselinePill.replaceChildren(
      createElement("i", "", "邮"),
      document.createTextNode(` ${baseline.name}`)
    );
  }
  const profileName = $(".post-profile h3");
  if (profileName) profileName.textContent = baseline.name;

  const legend = $(".radar-legend > span:first-child");
  if (legend) {
    legend.replaceChildren(
      createElement("i", "legend-post"),
      document.createTextNode(baseline.name)
    );
  }
}

async function loadPublishedContent() {
  if (!window.location.protocol.startsWith("http")) return;
  try {
    const response = await fetch("/api/content", { cache: "no-store" });
    if (!response.ok) return;
    const data = await response.json();
    const published = data.content;
    if (!published) return;

    dimensions = published.dimensions;
    baseline = published.baseline;
    companies = published.companies;
    scenarios = published.scenarios;
    activeCompanyId = companies.some((company) => company.id === activeCompanyId)
      ? activeCompanyId
      : companies[0]?.id;
    activeScenarioId = scenarios.some((scenario) => scenario.id === activeScenarioId)
      ? activeScenarioId
      : scenarios[0]?.id;

    applySiteContent(published.site);
    applyBaselineContent();
    renderCompanyChips();
    renderCompanyGrid();
    renderScenarios();
    selectCompany(activeCompanyId);
    selectScenario(activeScenarioId);
    applyCompanyFilter(activeFilter);
  } catch {
    // Direct file preview and static hosting keep the embedded fallback content.
  }
}

function setupIdentityVerification() {
  const modal = $("#identity-modal");
  const dialog = $(".identity-dialog", modal);
  const openButton = $("#identity-open");
  const formStep = $("#identity-form-step");
  const resultStep = $("#identity-result-step");
  const form = $("#identity-form");
  const input = $("#identity-name");
  const error = $("#identity-error");
  const special = $("#identity-special");
  const random = $("#identity-random");
  const specialMessage = $("#special-message");
  const randomGreeting = $("#random-greeting");
  const randomBlessing = $("#random-blessing");
  const specialText = "葛文婷老师您好！相聚虽短，收获颇丰。短短数月，不仅学到了知识，更打开了看世界的眼界，这段时光格外珍贵。";
  const blessings = [
    "愿你所求皆如愿，所行化坦途，每一天都有值得珍藏的小欢喜。",
    "愿你眼里有光，心中有梦，脚下有路，在新的旅程里遇见更好的风景。",
    "愿每一次出发都有收获，每一次抵达都有惊喜，前路温柔且明亮。",
    "愿日子滚烫，生活明朗，万事顺遂；既有迎风而上的勇气，也有满载而归的喜悦。",
    "愿你保持热爱，奔赴山海，所遇皆善意，所行皆坦途。",
    "愿好运常伴，平安喜乐，心想事成；愿你珍惜的时光，也温柔地回应你。",
    "愿你带着好奇继续看世界，带着笃定继续成为自己，未来繁花似锦。"
  ];
  let lastBlessing = -1;

  function openModal() {
    modal.hidden = false;
    modal.classList.remove("special-mode");
    formStep.hidden = false;
    resultStep.hidden = true;
    special.hidden = true;
    random.hidden = true;
    error.textContent = "";
    input.value = "";
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => input.focus());
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    openButton.focus();
  }

  function resetVerification() {
    modal.classList.remove("special-mode");
    resultStep.hidden = true;
    formStep.hidden = false;
    special.hidden = true;
    random.hidden = true;
    input.value = "";
    error.textContent = "";
    dialog.scrollTo({ top: 0, behavior: "auto" });
    requestAnimationFrame(() => input.focus());
  }

  openButton.addEventListener("click", openModal);
  $$("[data-identity-close]", modal).forEach((control) => control.addEventListener("click", closeModal));
  $("#identity-reset").addEventListener("click", resetVerification);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = input.value.trim().replace(/\s+/g, " ");
    if (!name) {
      error.textContent = "请先输入您的姓名";
      input.focus();
      return;
    }

    const compactName = name.replace(/\s/g, "");
    formStep.hidden = true;
    resultStep.hidden = false;
    dialog.scrollTo({ top: 0, behavior: "auto" });

    if (compactName === "葛文婷" || compactName === "葛文婷老师") {
      modal.classList.add("special-mode");
      special.hidden = false;
      random.hidden = true;
      specialMessage.textContent = specialText;
    } else {
      modal.classList.remove("special-mode");
      special.hidden = true;
      random.hidden = false;
      randomGreeting.textContent = `${name}，你好！`;
      let index = Math.floor(Math.random() * blessings.length);
      if (index === lastBlessing) index = (index + 1) % blessings.length;
      lastBlessing = index;
      randomBlessing.textContent = blessings[index];
    }
  });
}

function setupHeroShowcase() {
  const showcase = $("#hero-showcase");
  const slides = $$(".hero-slide", showcase);
  const dots = $$(".showcase-dot", showcase);
  const progress = $("#showcase-progress-bar");
  const pauseButton = $("#showcase-pause");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let current = 0;
  let timer = null;
  let paused = reducedMotion;

  showcase.setAttribute("tabindex", "0");

  function restartProgress() {
    progress.classList.remove("run");
    void progress.offsetWidth;
    if (!paused) progress.classList.add("run");
  }

  function schedule() {
    clearInterval(timer);
    timer = null;
    if (paused || document.hidden) return;
    timer = setInterval(() => showSlide(current + 1), 6000);
  }

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === current;
      slide.classList.toggle("active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });
    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === current;
      dot.classList.toggle("active", active);
      dot.setAttribute("aria-selected", String(active));
    });
    restartProgress();
    schedule();
  }

  function updatePauseState() {
    showcase.classList.toggle("hero-showcase-paused", paused);
    pauseButton.textContent = paused ? "▶" : "Ⅱ";
    pauseButton.setAttribute("aria-label", paused ? "继续自动轮播" : "暂停自动轮播");
  }

  pauseButton.addEventListener("click", () => {
    paused = !paused;
    updatePauseState();
    if (!paused) restartProgress();
    schedule();
  });
  $("#showcase-prev").addEventListener("click", () => showSlide(current - 1));
  $("#showcase-next").addEventListener("click", () => showSlide(current + 1));
  dots.forEach((dot) => dot.addEventListener("click", () => showSlide(Number(dot.dataset.slideTo))));
  showcase.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showSlide(current - 1);
    if (event.key === "ArrowRight") showSlide(current + 1);
    if (event.key === " ") {
      event.preventDefault();
      pauseButton.click();
    }
  });
  document.addEventListener("visibilitychange", schedule);

  updatePauseState();
  showSlide(0);
}

setupIdentityVerification();
setupHeroShowcase();
loadPublishedContent();
