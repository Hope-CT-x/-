const stages = [
  {
    name: "能量站",
    badge: "潮汐补给员",
    badgeNote: "找到属于你的能量源",
    badgeIcon: "☼",
    axis: "EI",
    left: "E",
    right: "I",
    leftLabel: "与人互动",
    rightLabel: "独自整理",
    questions: [
      { category: "途中偶遇", prompt: "抵达营地时，几位刚认识的旅伴正围坐聊天。你会……", left: "放下行李加入聊天，边聊边熟悉大家", right: "先找个安静角落安顿好，观察一会儿再决定" },
      { category: "篝火夜谈", prompt: "忙完一天的探索，营地亮起篝火。你更可能……", left: "提议大家围在一起分享今天的新发现", right: "带着热饮去海边走走，让脑子慢慢安静下来" },
      { category: "临时组队", prompt: "岛上发来一则可自由参加的寻宝邀请。你的第一步是……", left: "看看谁也想去，找人一起出发", right: "先自己读完邀请内容，想清楚是否想参加" },
      { category: "风暴之后", prompt: "一阵骤雨让计划暂停，你和同行者暂时困在屋檐下。你会……", left: "主动找话题，让等待变得热闹些", right: "享受这段空档，听雨或整理自己的思绪" },
      { category: "岛民来信", prompt: "岛民邀请你参加一场有许多陌生人的庆典。你会……", left: "到现场再认识人，看看会发生什么", right: "先了解活动内容，给自己留个随时离开的空间" },
      { category: "共享地图", prompt: "队伍要交换各自记录的路线。你更愿意……", left: "一边展示一边聊，借交流补全记忆", right: "先整理自己的地图和想法，再找合适时机分享" },
    ],
  },
  {
    name: "线索室",
    badge: "遗迹拾光者",
    badgeNote: "带走细节，也留下想象",
    badgeIcon: "⌕",
    axis: "SN",
    left: "S",
    right: "N",
    leftLabel: "具体线索",
    rightLabel: "可能联系",
    questions: [
      { category: "墙上的刻痕", prompt: "一面古墙留着几道模糊刻痕，没有说明文字。你会先……", left: "记录刻痕的位置、形状和彼此距离", right: "猜测这些符号可能讲着怎样的故事" },
      { category: "陌生植物", prompt: "路边长着一株没见过的植物，叶片有独特纹理。你会……", left: "仔细观察叶片、气味和生长环境", right: "联想到它在岛上生态或传说中的角色" },
      { category: "旧日记", prompt: "你读到一本只剩几页的航海日记。你会先关注……", left: "作者写下的日期、地点与具体经历", right: "字里行间暗示的情绪和没说完的事" },
      { category: "山谷回声", prompt: "穿过山谷时，回声听起来像一段重复的旋律。你会……", left: "留意声音从哪里传来、怎样变化", right: "想象这段旋律是否对应着某种暗号" },
      { category: "拼图碎片", prompt: "在遗迹里找到几块没有图案的陶片。你会……", left: "按大小、边缘和材质把它们分类", right: "试着设想它们曾属于什么物件或场景" },
      { category: "迷雾路牌", prompt: "雾中出现一块看不清的路牌，只能辨认出半个箭头。你会……", left: "靠近确认符号和周围可见的路标", right: "根据地形和已走过的路线推测方向" },
    ],
  },
  {
    name: "裁决台",
    badge: "平衡裁定者",
    badgeNote: "让依据与人心都被看见",
    badgeIcon: "⚖",
    axis: "TF",
    left: "T",
    right: "F",
    leftLabel: "一致依据",
    rightLabel: "关系与价值",
    questions: [
      { category: "物资分配", prompt: "补给不够每个人都选到心仪的东西，队伍请你协助分配。你会……", left: "先和大家定一套相同的分配规则", right: "了解每个人的处境和需要，再一起协调" },
      { category: "路线争议", prompt: "两位队友都认为自己的路线更好，时间只够走一条。你会……", left: "把路线的耗时、风险和收益摆出来比较", right: "先听清他们各自在意什么，再寻找都能接受的方案" },
      { category: "修复失误", prompt: "同伴因一次疏忽弄坏了共享设备。你会先……", left: "弄清设备怎样损坏、需要什么修复步骤", right: "确认对方是否还好，再讨论如何弥补影响" },
      { category: "岛民委托", prompt: "两个岛民都希望你优先帮忙，你只能先完成一件事。你会……", left: "根据紧急程度和影响范围排出先后", right: "结合你对两人的承诺与处境作决定" },
      { category: "不同意见", prompt: "一场讨论里，有人的提议听起来可行，却让另一位成员不太舒服。你会……", left: "检查提议的依据，再判断是否需要调整", right: "先问清楚对方不舒服的原因，再继续讨论" },
      { category: "分享发现", prompt: "你的新发现可能让队伍多绕一段路，但也能帮助一位岛民。你会……", left: "估算时间成本和整体收益后再作决定", right: "想想这件事对受影响的人意味着什么" },
    ],
  },
  {
    name: "远征计划",
    badge: "风向领航员",
    badgeNote: "既看航线，也听风的变化",
    badgeIcon: "➶",
    axis: "JP",
    left: "J",
    right: "P",
    leftLabel: "提前规划",
    rightLabel: "保留弹性",
    questions: [
      { category: "明日航线", prompt: "明天可以穿越森林或沿岸前进。你会……", left: "今晚确定路线，查好出发时间和补给", right: "先选个大致方向，明早看天气再决定" },
      { category: "自由下午", prompt: "岛上留给你一个没有安排的下午。你会……", left: "列出想做的几件事，按顺序慢慢完成", right: "出门看看有什么吸引自己，再临时决定" },
      { category: "潮汐窗口", prompt: "一条近路只在特定潮汐时段安全，你会……", left: "设好提醒，提前备妥路线和装备", right: "记住大概时段，临近时再看情况选择" },
      { category: "营地迁移", prompt: "队伍明天要换营地，收拾东西时你会……", left: "按清单逐项打包，确认没有遗漏", right: "先收最要紧的物品，其他边走边调整" },
      { category: "突发晴天", prompt: "原定的室内休息日忽然放晴了。你会……", left: "挑一个附近的目标，重新安排当天行程", right: "先到户外走走，沿途发现什么再说" },
      { category: "返程时刻", prompt: "回程时间还没定，队友想法各不相同。你会……", left: "提议现在确定集合和出发时间", right: "先保留几种可能，等新情况出现再敲定" },
    ],
  },
];

const typeNames = {
  ISTJ: "细节守望者", ISFJ: "安静的守护者", INFJ: "远见倾听者", INTJ: "蓝图思考者",
  ISTP: "现场解题者", ISFP: "感受采集者", INFP: "理想拾光者", INTP: "思路探勘者",
  ESTP: "即兴行动派", ESFP: "现场体验家", ENFP: "灵感连接者", ENTP: "可能性玩家",
  ESTJ: "行动组织者", ESFJ: "团队联结者", ENFJ: "同行引路人", ENTJ: "目标领航者",
};

const dimensionMeta = [
  { axis: "EI", stage: "能量站", left: "E", right: "I", leftName: "与人互动", rightName: "独自整理" },
  { axis: "SN", stage: "线索室", left: "S", right: "N", leftName: "具体线索", rightName: "可能联系" },
  { axis: "TF", stage: "裁决台", left: "T", right: "F", leftName: "一致依据", rightName: "关系与价值" },
  { axis: "JP", stage: "远征计划", left: "J", right: "P", leftName: "提前规划", rightName: "保留弹性" },
];

const dimensionDescriptions = {
  E: "偏向互动交流、边聊边整理想法",
  I: "偏向安静独处、先自己整理想法",
  S: "留意具体细节与已知经验",
  N: "留意模式联系与其他可能",
  T: "优先一致标准与逻辑依据",
  F: "重视关系处境与个人价值",
  J: "偏好提前安排、确定步骤",
  P: "偏好保留弹性、随情境调整",
};

const endings = {
  EJ: ["路线织网者", "你喜欢把方向、行动和同行者连成一张可走的网。岛上的人会记得你让旅程逐渐清晰。"],
  IP: ["潮汐漫游者", "你会先听听自己的感受，再给变化留出位置。岛上的人记得你发现了地图之外的路。"],
  SN: ["遗迹讲述者", "你把眼前的细节和它可能讲述的故事一起带走。岛上的人愿意把更多线索交到你手里。"],
  TF: ["平衡守望者", "你会在分析依据与顾及彼此之间寻找落点。岛上的人记得你让不同声音都有位置。"],
  default: ["岛屿共创者", "你沿着自己的方式收集线索，也为旅伴留下了改变航线的余地。下一次登岛，还会有新的路径。"],
};

const welcomeView = document.querySelector("#welcome");
const gameView = document.querySelector("#game");
const resultsView = document.querySelector("#results");
const progressBar = document.querySelector(".progress-track");
const progressFill = document.querySelector("#progress-fill");
const answerList = document.querySelector("#answer-list");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let deck = [];
let currentIndex = 0;
let answers = [];

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function buildDeck() {
  return stages.flatMap((stage, stageIndex) =>
    shuffle(stage.questions).map((question, questionIndex) => ({
      ...question,
      stageIndex,
      stagePosition: questionIndex + 1,
      axis: stage.axis,
      leftCode: stage.left,
      rightCode: stage.right,
      leftLabel: stage.leftLabel,
      rightLabel: stage.rightLabel,
    })),
  );
}

function beginExpedition() {
  deck = buildDeck();
  currentIndex = 0;
  answers = [];
  welcomeView.hidden = true;
  resultsView.hidden = true;
  gameView.hidden = false;
  renderQuestion();
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
}

function renderQuestion() {
  const question = deck[currentIndex];
  const stage = stages[question.stageIndex];
  document.querySelector("#stage-title").textContent = stage.name;
  document.querySelector("#question-number").textContent = String(currentIndex + 1).padStart(2, "0");
  document.querySelector("#question-index").textContent = String(question.stagePosition).padStart(2, "0");
  document.querySelector("#question-category").textContent = question.category;
  document.querySelector("#question-prompt").textContent = question.prompt;
  const progress = ((currentIndex + 1) / deck.length) * 100;
  progressFill.style.width = `${progress}%`;
  progressBar.setAttribute("aria-valuenow", String(currentIndex + 1));
  document.querySelectorAll("[data-stage-pill]").forEach((pill) => {
    const index = Number(pill.dataset.stagePill);
    pill.classList.toggle("is-current", index === question.stageIndex);
    pill.classList.toggle("is-done", index < question.stageIndex);
  });
  answerList.replaceChildren();
  [
    { key: "left", label: "A", value: question.left },
    { key: "right", label: "B", value: question.right },
  ].forEach((option) => {
    const button = document.createElement("button");
    button.className = "answer-option";
    button.type = "button";
    button.innerHTML = `<span class="answer-letter">${option.label}</span><span class="answer-text"></span>`;
    button.querySelector(".answer-text").textContent = option.value;
    button.addEventListener("click", () => selectAnswer(question, option.key));
    answerList.append(button);
  });
  document.querySelector(".question-card").classList.remove("question-arrive");
  requestAnimationFrame(() => document.querySelector(".question-card").classList.add("question-arrive"));
}

function selectAnswer(question, direction) {
  const selectedText = question[direction];
  answers.push({
    axis: question.axis,
    direction: direction === "left" ? question.leftCode : question.rightCode,
    directionName: direction === "left" ? question.leftLabel : question.rightLabel,
    text: selectedText,
  });
  currentIndex += 1;
  if (currentIndex === deck.length) {
    gameView.hidden = true;
    resultsView.hidden = false;
    renderResults();
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
    return;
  }
  renderQuestion();
}

function tallyAnswers() {
  return Object.fromEntries(dimensionMeta.map((dimension) => {
    const selected = answers.filter((answer) => answer.axis === dimension.axis);
    const leftCount = selected.filter((answer) => answer.direction === dimension.left).length;
    const rightCount = selected.length - leftCount;
    return [dimension.axis, {
      ...dimension,
      leftCount,
      rightCount,
      selected,
      unclear: Math.abs(leftCount - rightCount) <= 1,
      direction: leftCount >= rightCount ? dimension.left : dimension.right,
    }];
  }));
}

function getCandidates(tallies) {
  const combinations = [{ code: "", evidence: 0 }];
  dimensionMeta.forEach((dimension) => {
    const tally = tallies[dimension.axis];
    const choices = tally.unclear ? [dimension.left, dimension.right] : [tally.direction];
    const next = [];
    combinations.forEach((combination) => choices.forEach((choice) => {
      const directionCount = choice === dimension.left ? tally.leftCount : tally.rightCount;
      next.push({ code: combination.code + choice, evidence: combination.evidence + directionCount });
    }));
    combinations.splice(0, combinations.length, ...next);
  });
  return combinations.sort((a, b) => b.evidence - a.evidence || a.code.localeCompare(b.code));
}

function getEnding(tallies) {
  const mostConsistent = dimensionMeta
    .map((dimension) => ({ axis: dimension.axis, margin: Math.abs(tallies[dimension.axis].leftCount - tallies[dimension.axis].rightCount) }))
    .sort((a, b) => b.margin - a.margin);
  const clearAxes = mostConsistent.filter((item) => item.margin > 1).map((item) => item.axis);
  if (clearAxes.includes("EI") && clearAxes.includes("JP")) {
    const directionA = tallies.EI.direction;
    const directionB = tallies.JP.direction;
    const endingKey = directionA === "E" && directionB === "J" ? "EJ" : directionA === "I" && directionB === "P" ? "IP" : null;
    if (endingKey) return endings[endingKey];
  }
  if (clearAxes.includes("SN")) return endings.SN;
  if (clearAxes.includes("TF")) return endings.TF;
  return endings.default;
}

function appendText(parent, tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = text;
  parent.append(element);
  return element;
}

function renderResults() {
  const tallies = tallyAnswers();
  const candidates = getCandidates(tallies);
  const code = dimensionMeta.map((dimension) => tallies[dimension.axis].unclear ? "?" : tallies[dimension.axis].direction).join("");
  const unclearCount = dimensionMeta.filter((dimension) => tallies[dimension.axis].unclear).length;
  document.querySelector("#type-code").textContent = code;
  document.querySelector("#type-caption").textContent = unclearCount
    ? `${unclearCount} 个维度倾向不明显 · 以下类型仅为候选`
    : "本次情境选择呈现出较清晰的方向 · 仍不是固定标签";
  const dimensionLegend = document.querySelector("#dimension-legend");
  dimensionLegend.replaceChildren();
  dimensionMeta.forEach((dimension) => {
    const row = document.createElement("div");
    const first = document.createElement("strong");
    first.textContent = dimension.left;
    row.append(first, document.createTextNode(` ${dimensionDescriptions[dimension.left]}`));
    const second = document.createElement("strong");
    second.textContent = ` / ${dimension.right}`;
    row.append(second, document.createTextNode(` ${dimensionDescriptions[dimension.right]}`));
    dimensionLegend.append(row);
  });
  const candidatesNode = document.querySelector("#type-candidates");
  candidatesNode.replaceChildren();
  candidates.forEach((candidate) => {
    const chip = document.createElement("span");
    chip.className = "candidate-chip";
    chip.append(document.createTextNode(candidate.code));
    appendText(chip, "span", "", typeNames[candidate.code]);
    candidatesNode.append(chip);
  });
  const [endingTitle, endingCopy] = getEnding(tallies);
  document.querySelector("#ending-title").textContent = endingTitle;
  document.querySelector("#ending-copy").textContent = endingCopy;

  const badgeList = document.querySelector("#badge-list");
  badgeList.replaceChildren();
  stages.forEach((stage) => {
    const badge = document.createElement("div");
    badge.className = "badge";
    appendText(badge, "span", "badge-icon", stage.badgeIcon);
    const label = document.createElement("div");
    appendText(label, "strong", "", stage.badge);
    appendText(label, "small", "", stage.badgeNote);
    badge.append(label);
    badgeList.append(badge);
  });

  const insightList = document.querySelector("#insight-list");
  insightList.replaceChildren();
  dimensionMeta.forEach((dimension) => {
    const tally = tallies[dimension.axis];
    const card = document.createElement("article");
    card.className = "insight-card";
    const head = document.createElement("div");
    head.className = "insight-head";
    appendText(head, "h3", "", dimension.stage);
    const label = tally.unclear
      ? "倾向不明显"
      : `较偏 ${tally.direction === dimension.left ? dimension.leftName : dimension.rightName}`;
    appendText(head, "span", `insight-direction${tally.unclear ? " is-unclear" : ""}`, label);
    card.append(head);
    const detail = tally.unclear
      ? `这组选择比较均衡（${tally.leftCount} / ${tally.rightCount}）。你可能会随具体情境切换做法。`
      : `这组选择更多落在「${tally.direction === dimension.left ? dimension.leftName : dimension.rightName}」这一侧（${Math.max(tally.leftCount, tally.rightCount)} / 6）。这只是本次回答中的相对倾向。`;
    appendText(card, "p", "insight-copy", detail);
    const quotes = document.createElement("div");
    quotes.className = "choice-quotes";
    const selectedForAxis = tally.selected.slice(0, 3);
    selectedForAxis.forEach((answer) => {
      const quote = document.createElement("span");
      quote.className = `choice-quote${answer.direction === dimension.right ? " opposite" : ""}`;
      quote.textContent = `“${answer.text}”`;
      quotes.append(quote);
    });
    card.append(quotes);
    insightList.append(card);
  });
}

document.querySelector("#begin-button").addEventListener("click", beginExpedition);
document.querySelector("#replay-button").addEventListener("click", beginExpedition);
document.querySelector("#back-to-top").addEventListener("click", () => {
  resultsView.hidden = true;
  welcomeView.hidden = false;
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
});
