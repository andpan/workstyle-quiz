"use strict";

const types = {
  land: {name:"陆军", tint:"#ffda74", tags:["深耕基本盘","上线有底气"], line:"把老业务做成别人追不上的业务", detail:"别人打开新项目群，你打开监控大盘。你最擅长把现有业务做得更稳、更快，也更赚钱。", alt:"戴绿色迷彩帽的毛绒企鹅，旁边有荷花"},
  navy: {name:"海军", tint:"#9fd5ff", tags:["AI 原生","原型先行"], line:"别人还在对齐，你已经拉人内测", detail:"你喜欢从零试新方向。路线图还空着没关系，先拿一个能跑的原型去问用户。", bubble:["先跑个","Demo"], alt:"戴白色水手帽和红围巾的毛绒企鹅"},
  marine: {name:"海军陆战队", tint:"#9cdec5", tags:["存量提效","新活照接"], line:"上午看留存，下午调提示词", detail:"你能从现有业务里找到新技术的落点。线上照常跑，小流量实验也排上了。", alt:"戴白色水手帽、穿迷彩裤的毛绒企鹅站在港口"},
  island: {name:"海岛奇兵", tint:"#ffba8b", tags:["小团队","低资源高机动"], line:"预算是一张白纸，白纸也能写代码", detail:"你习惯带着有限资源找生路。主航线很热闹，你的小岛也能养出一群忠实用户。", alt:"戴旧帽子的毛绒企鹅坐在有棕榈树的小岛上"}
};

const questionPool = [
  ["业务选择","新季度只够人手做一个项目，你最想接哪个？",[
    "优化主产品的付费漏斗，把卡住的转化做上去。","做一个从交互到流程都围绕 AI 设计的新产品。","给主产品接个 AI 助手，留一组用户验证效果。","翻翻冷门需求，找个两个人就能上线的小工具。"]],
  ["团队气质","选一条你最愿意发到部门群的周报。",[
    "核心链路延迟又降了，终于可以删一条告警。","周一还是个点子，周五已经有用户在试了。","老入口上的新功能跑完灰度，两边指标都过了。","没人来催我的小工具，它倒是多了十个付费用户。"]],
  ["AI 浪潮","群里刷屏讨论新出的 AI 模型，你先做什么？",[
    "拿它测现有客服工单，算清真实节省的时间。","把它接到原型上，看看能不能做出以前做不了的事。","选一条高频老流程，走一遍接入和回退。","拿免费额度做个自己最想用的小玩意。"]],
  ["发布现场","周五傍晚，大家都催你点发布。你怎么做？",[
    "检查监控和回滚预案，条件齐了再发。","发给约好的种子用户，晚上收一轮反馈。","用开关只放 1% 流量，盯着新旧指标一起看。","先发到熟人的小群，约几个人试完直接改。"]],
  ["资源分配","老板说，下个月只能给你一个同事。你想找谁？",[
    "懂核心业务的老搭档，能一起啃长期积压的问题。","敢拿半成品找用户的搭档，越会问问题越好。","能跟业务谈需求，也能和模型团队评估方案的人。","一个什么都肯搭把手的人，我们自己把链路串起来。"]],
  ["会议室","跨部门会上，有人说『建议先拉个专项』。你会接哪句？",[
    "先确认现有指标出了什么问题，别把分母忘了。","给我两周，拿两个方向的原型回来讨论。","先分出主业务负责人和试点负责人，再定验收线。","先给我一个沙箱，我做完再来占会议室。"]],
  ["复盘时刻","做了一个月，哪种结果最让你有成就感？",[
    "核心漏斗涨了几个点，结论站得住。","终于有用户说，他愿意为这个新场景付钱。","试点节约的工时，足够给老团队腾出下轮迭代。","几个小客户隔三差五来问更新，说明它真有人用。"]],
  ["工位日常","周三终于没有会，你想把这段时间花在哪？",[
    "梳理最常被投诉的一段体验，把历史坑填上。","去试三种新交互，再约人看哪种最自然。","把实验代码接到测试环境，补齐回退开关。","把那个搁置的个人工具做完，发给同事试试。"]],
  ["港口来信","群里问谁愿意去新业务帮忙，你会怎么回？",[
    "我现在手上的核心项目到关键节点了，先把它交付。","算我一个，先告诉我第一个要验证的假设。","我能拿现在的入口和数据，带着一个试点一起过去。","我可以接一块边界清楚的小需求，独立交付。"]],
  ["下一站","如果能给半年后的自己留一句话，你会写什么？",[
    "希望主业务越来越稳，周末越来越安静。","希望我们找到一个值得押注的新需求。","希望又有一个试点长成了真正的业务。","希望小项目能自己赚钱，还留得出时间做新东西。"]],
  ["新手引导","新用户经常注册完就走，团队只有一周能处理。你会先做什么？",[
    "找出注册后流失最集中的一步，先拆掉那个障碍。",
    "做一个对话式引导原型，看看用户能不能直接用一句话说清自己要做什么。",
    "保留现有引导，在卡住最多的那一步试加 AI 提示，比较完成率。",
    "先挑一类需求明确的新用户，给他们做一份能直接上手的模板。"]],
  ["客服流程","现在的客服系统每周收到很多重复问题。你最想先试哪种改法？",[
    "把高频问题对应的产品提示和帮助文档改清楚，减少重复咨询。",
    "做一个能查知识库、追问细节的自助助手，找用户试试能否独立解决问题。",
    "在现有客服后台加回复草稿，让客服确认后再发，观察能省多少时间。",
    "单独做一个小工具，先帮值班同事整理每周最常见的问题。"]],
  ["用户访谈","用户访谈里，三个人提到同一个新需求，但使用场景各不相同。你会怎么推进？",[
    "先查工单和使用数据，确认这是主产品用户普遍遇到的问题，还是少数个案。",
    "请他们各带一份真实材料来，做个原型，当场看他们怎么用。",
    "挑一个和现有流程最接近的场景，在原入口里加试用开关，收集真实使用数据。",
    "找出其中最具体、最容易交付的一种场景，先做给那批用户用。"]],
  ["功能复用","一项新功能上线两周，点击很多，但用户用过一次后很少再回来。你会先做什么？",[
    "拆一下首次使用流程，看用户在哪一步放弃，优先修最常见的卡点。",
    "找几位流失用户，拿两种不同的交互原型验证这项功能还能怎么做。",
    "把新功能放进用户原本就会经过的流程里，小范围比较复用率。",
    "找到少数反复使用的人，看看能否围绕他们的需求做深。"]],
  ["需求协作","设计、研发和运营各有一套需求记录，同一件事经常要同步三遍。你会怎么解决？",[
    "和三方约定一处为准，把状态、负责人和更新时间写清楚。",
    "做个能读会议纪要和群聊记录的原型，试试看它能不能直接生成待办。",
    "在现有需求系统里自动汇总跨团队更新，让各方确认后再同步。",
    "先给自己小组做一份共用清单，把每周最容易漏掉的更新管起来。"]],
  ["工具试用","公司新开放了一套 AI 能力，你有半天可以自由试用。你最想拿它做什么？",[
    "拿一批现有案例跑个对照，看看准确率、耗时和成本。",
    "做一个之前很难实现的交互原型，比如让用户通过多轮对话直接完成配置。",
    "接进现有工具的测试环境，从一段低风险的人工流程开始试。",
    "用它解决一个每周都要重复的小麻烦，比如把零散反馈整理成可筛选的清单。"]],
  ["评审准备","距离评审还有五天，你手头有两份想法，但只来得及把一份做具体。你更愿意怎么用这五天？",[
    "把现有业务的问题量化，给出一个能明确验收的改进方案。",
    "做一个可以实际操作的新产品原型，带着用户反馈去评审。",
    "接通新能力和现有产品的一小段流程，演示接入效果和回退方式。",
    "选一个范围足够小的需求，五天内交给一批真实用户试用。"]],
  ["接手产品","你刚加入一个团队，接手的产品既有一批老用户，也有一些还没验证的新想法。你第一个月想交付什么？",[
    "一项老用户能立刻感受到的体验改进。",
    "一个新场景的试用版，以及几次真实用户的使用反馈。",
    "一个接在现有流程里的新能力，有小流量数据能看出效果。",
    "一个能独立上线的小功能，先为一群需求明确的用户解决问题。"]],
  ["大促优惠","大促前还有两天，你发现购物车里有一批商品经常因为优惠规则算不清而被放弃。你会先做什么？",[
    "查出影响订单最多的一条优惠规则，先把提示和计算逻辑改清楚。",
    "做一个原型，让用户说出怎么买最划算的目标，再帮他组合商品和优惠。",
    "保留现有结算流程，在购物车里小范围试用优惠解释功能，观察是否影响下单。",
    "找一个商品类目，做张能直接看懂的优惠对照表，先看看有没有人用。"]],
  ["搜索体验","搜索数据显示，用户搜得到结果，却经常要换两三个关键词才能找到想要的东西。你会怎么改？",[
    "从改词最频繁的搜索词入手，修正同义词和结果排序。",
    "试做一种能理解整句话的搜索方式，让用户用自己的话描述需求。",
    "给现有搜索加一层查询改写，仅在原结果质量较差时试用，比较效果。",
    "选一个问题最集中的类目，先补一页人工整理的搜索指引。"]],
  ["创作者发布","一批创作者在开通账号后迟迟没发第一条内容。你最想先试哪种办法？",[
    "找出开通到发布之间最容易放弃的一步，把流程简化。",
    "做一个从选题到成稿的对话工具，邀请创作者用真实素材试一次。",
    "在原有发布器里试加草稿辅助，观察它能否帮人从草稿走到发布。",
    "为其中一个垂直领域做一套可直接套用的选题和模板。"]],
  ["云服务成本","云服务账单这个月突然涨了不少。你拿到一周时间，准备先做什么？",[
    "先定位最贵的几项资源，逐项核对使用量、配置和业务需求。",
    "做一个成本助手原型，试试能不能回答「这周是谁把账单拉高了」。",
    "把成本异常检测接进现有监控，先在一个服务上跑一周。",
    "先清点自己负责的测试环境，把闲置资源回收，并记录实际节省的金额。"]],
  ["海外本地化","海外用户增长了，但本地化预算只够先做好一件事。你会选哪件？",[
    "优先修复注册、支付和报错提示里最影响转化的翻译。",
    "做个原型，测试能否按用户所在地自动调整产品解释、例子和表达方式。",
    "在现有翻译流程里加机器翻译草稿，由本地同事审核后再上线。",
    "找一个需求明确的地区，先做一页当地用户看得懂的使用指南。"]],
  ["运营周报","运营每周要花半天汇总数据，周报里又经常有人追问数字怎么来的。你会先做什么？",[
    "统一关键指标的统计口径和数据来源，先把大家最常争论的数字对齐。",
    "做一个可以直接追问数据变化原因的分析原型，让团队用真实问题试用。",
    "在现有看板里加周报草稿和数据链接，让运营确认后发布。",
    "先把自己这条业务线最耗时的那张表自动生成，试用两周。"]],
  ["合作方接入","一家合作方想接入你们的产品，下周就要看效果，但对方的系统和你们差异很大。你会准备什么？",[
    "用现有接口和标准样例做演示，尽早确认双方长期维护得起的接入方式。",
    "做个能根据对方资料自动生成接入方案的原型，拿给对方工程师试用。",
    "在现有接口上加一层临时适配，先接通一个真实场景，再检查是否值得复用。",
    "做一个只解决对方最紧急需求的轻量工具，先跑通一次。"]],
  ["新人入职","新同事经常在群里问同样的问题，答案散落在几个文档和历史消息里。你会如何处理？",[
    "把高频问题合并到统一入口，为每块内容指定维护人。",
    "做一个能根据岗位给出入职路线、还能回答追问的原型。",
    "在现有知识库里试加问答搜索，每条回答都带原文出处。",
    "先为自己的小组做一张入职首周清单，当周就用起来。"]],
  ["应用评价","应用商店的评价突然变差，但反馈集中在几个不同版本。你会把第一天花在哪？",[
    "按版本和设备拆开看，找出影响用户最多的问题并安排修复。",
    "做个原型，让团队可以直接追问「哪些投诉在这个版本才开始出现」。",
    "给现有版本监控加上评论聚类和告警，先验证能不能更早发现问题。",
    "先盯住一个反馈最集中的设备型号，联系用户复现并确认可行的解决办法。"]],
  ["客户需求","一家小客户愿意付费，但要求的功能暂时不在团队路线图上。你会怎么回应？",[
    "先判断这项需求能不能通过现有功能解决，再决定要不要调整优先级。",
    "约对方把实际流程走一遍，看看背后是不是一个值得开产品线的新需求。",
    "在现有产品里加一个可关闭的试点入口，限定交付范围和观察周期。",
    "用现有能力拼出一个范围明确的小方案，试着拿到第一笔订单。"]],
  ["会员续费","年度会员续费率下滑，团队发现不少人买了会员，却只用过一个权益。你最想验证什么？",[
    "从使用最多的权益入手，确认老用户是不是因为体验变差而放弃续费。",
    "做一个按用户目标提供服务的会员方案原型，看看用户愿不愿意为这种体验续费。",
    "在现有会员页试加使用提醒和相关权益推荐，观察能否提升使用率。",
    "挑一群只用某项权益的人，看看他们是否愿意为一个更简单的小套餐付费。"]],
  ["团队交付","公司给每个小组留出一个月，要求交付一项能被其他团队实际使用的成果。你会做什么？",[
    "把已经反复验证过的一套流程整理成标准工具，解决其他团队也在踩的坑。",
    "做一个用新技术解决跨团队难题的原型，请两个团队带真实需求来试。",
    "把一项已验证的新能力接入公司现有工具，选两个团队做试点。",
    "找一个经常来找你帮忙的团队，给他们交付一个边界清楚的小工具。"]]
];

const keys = Object.keys(types);
const weights = {land:[1,-1],navy:[-1,1],marine:[1,1],island:[-1,-1]};
const app = document.querySelector("#app");
const roundSize = 10;
const rememberedRounds = 2;
const roundStorageKey = "workstyle-quiz.previous-round";
let recentRounds = [];
let questions = [];
let page = 0;
let answers = [];
let posterUrl = "";
let roundId;
const hasCounter = location.protocol === "https:" || location.protocol === "http:";
const counterEndpoint = location.origin === "https://ballade0d.github.io"
  ? "https://workstyle-quiz-pxca.vercel.app/api/test-count"
  : "./api/test-count";

function showHome() {
  app.innerHTML = '<section class="frame hero"><div class="hero-copy"><h1 aria-label="你是陆军还是海军？">你是<span class="row" aria-hidden="true"><span class="tile">陆军</span><span class="or">还是</span><span class="tile sea">海军</span><span aria-hidden="true">？</span></span></h1><p class="intro">按你平时的做法答题，测出你的职场兵种。</p><button id="start" class="button start">开始测试</button><small class="meta">10 道情境题 · 约 2 分钟<span id="test-count" hidden></span></small></div><div class="photo"><img src="hero.jpg" alt="戴水手帽和迷彩帽的两只毛绒企鹅在码头打闹"></div></section>';
  document.querySelector("#start").onclick = start;
  if (hasCounter) loadTestCount(document.querySelector("#test-count"));
}

async function loadTestCount(element) {
  try {
    const response = await fetch(counterEndpoint);
    if (!response.ok) return;
    const {count} = await response.json();
    if (!element.isConnected || !Number.isSafeInteger(count) || count < 0) return;
    element.textContent = "已有" + count.toLocaleString("zh-CN") + "人进行测试";
    element.hidden = false;
  } catch {
    // The counter is optional when the service cannot be reached.
  }
}

async function recordCompletion(id) {
  if (!id) return;

  for (const delay of [0, 1000, 3000]) {
    if (delay) await new Promise(resolve => setTimeout(resolve, delay));
    try {
      const response = await fetch(counterEndpoint, {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({roundId:id}),
        keepalive:true
      });
      if (response.ok || response.status < 500) return;
    } catch {
      // Retry with the same ID so a lost response cannot double-count.
    }
  }
}

function readRecentRounds() {
  try {
    const saved = JSON.parse(localStorage.getItem(roundStorageKey));
    if (!Array.isArray(saved) || saved.length === 0) return null;
    // Earlier versions stored a flat list for one round.
    const rounds = Array.isArray(saved[0]) ? saved : [saved];
    return rounds.filter(Array.isArray).slice(0, rememberedRounds).map(ids =>
      ids.filter(id => Number.isInteger(id) && id >= 0 && id < questionPool.length)
    );
  } catch {
    return null;
  }
}

function shuffle(items) {
  for (let index = items.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [items[index], items[other]] = [items[other], items[index]];
  }
  return items;
}

function drawQuestions() {
  const history = readRecentRounds() ?? recentRounds;
  const previous = new Set(history.flat());
  const ids = shuffle(questionPool.map((_, id) => id));
  const fresh = ids.filter(id => !previous.has(id));
  const repeat = ids.filter(id => previous.has(id));
  const nextIds = shuffle([...fresh, ...repeat].slice(0, roundSize));
  recentRounds = [nextIds, ...history].slice(0, rememberedRounds);
  try {
    localStorage.setItem(roundStorageKey, JSON.stringify(recentRounds));
  } catch {
    // The current tab keeps its history when browser storage is unavailable.
  }
  return nextIds.map(id => questionPool[id]);
}

function start() {
  if (posterUrl) URL.revokeObjectURL(posterUrl);
  posterUrl = "";
  questions = drawQuestions();
  page = 0;
  answers = [];
  roundId = hasCounter ? globalThis.crypto?.randomUUID?.() : undefined;
  showQuestion();
}

function moveToHeading() {
  window.scrollTo(0,0);
  app.querySelector("h2")?.focus({preventScroll:true});
}

function showQuestion() {
  const [category, prompt, choices] = questions[page];
  const optionOrder = keys.map((_, index) => (index + page * 3) % keys.length);
  const steps = questions.map((_, index) => '<b class="'+(index === page ? "current" : answers[index] ? "done" : "")+'"></b>').join("");
  const options = optionOrder.map((choiceIndex, row) => '<button type="button" class="option" data-key="'+keys[choiceIndex]+'" aria-pressed="'+(answers[page] === keys[choiceIndex])+'"><span class="letter" aria-hidden="true">'+"ABCD"[row]+'</span>'+choices[choiceIndex]+'</button>').join("");
  app.innerHTML = '<section class="frame quiz"><div class="quiz-meta"><span class="category">'+category+'</span><span aria-label="第 '+(page+1)+' 题，共 '+questions.length+' 题">'+String(page+1).padStart(2,"0")+' / '+questions.length+'</span></div><div class="track" aria-hidden="true">'+steps+'</div><h2 tabindex="-1">'+prompt+'</h2><div class="options" role="group" aria-label="选一个最像你的做法">'+options+'</div><div class="actions"><button class="button secondary" id="previous">'+(page === 0 ? "返回首页" : "上一题")+'</button><button class="button" id="next" '+(answers[page] ? "" : "disabled")+'>'+(page === questions.length-1 ? "生成结果" : "下一题")+'</button></div></section><p class="footer">选一个最接近你平时做法的答案</p>';
  const next = document.querySelector("#next");
  app.querySelectorAll(".option").forEach(button => {
    button.onclick = () => {
      answers[page] = button.dataset.key;
      app.querySelectorAll(".option").forEach(option => option.setAttribute("aria-pressed", String(option === button)));
      next.disabled = false;
    };
  });
  document.querySelector("#previous").onclick = () => {
    if (page === 0) {
      showHome();
      document.querySelector("#start").focus();
      return;
    }
    page--;
    showQuestion();
  };
  next.onclick = () => {
    if (!answers[page]) return;
    if (page === questions.length - 1) {
      showResult();
      return;
    }
    page++;
    showQuestion();
  };
  moveToHeading();
}

function score(picks) {
  const sums = [0,0];
  picks.forEach(key => weights[key].forEach((point,axis) => sums[axis] += point));
  // On an exact split, use the answer to the last question.
  const high = sums.map((sum, axis) => (sum || weights[picks.at(-1)][axis]) > 0);
  const key = high[0] ? (high[1] ? "marine" : "land") : (high[1] ? "navy" : "island");
  return {key, values:sums.map(sum => Math.round(50 + 50*sum/picks.length))};
}

const labels = ["深耕存量","探索新业务"];
function showResult() {
  void recordCompletion(roundId);
  const {key,values} = score(answers);
  const type = types[key];
  const metrics = labels.map((label, index) => '<div class="meter"><span>'+label+'</span><div class="bar" aria-hidden="true"><i style="width:'+values[index]+'%"></i></div><span>'+values[index]+'%</span></div>').join("");
  const bubble = type.bubble ? '<div class="bubble">'+type.bubble.join("<br>")+'</div>' : "";
  app.innerHTML = '<article class="frame result" style="--tint:'+type.tint+'"><div class="resulthead"><p class="kicker">你的职场兵种</p><h2 tabindex="-1">'+type.name+'</h2><div class="tags">'+type.tags.map(tag => '<span class="tag">'+tag+'</span>').join("")+'</div></div><div class="art"><img id="result-art" src="'+key+'.jpg" alt="'+type.alt+'">'+bubble+'</div><div class="resultbody"><h3>'+type.line+'</h3><p>'+type.detail+'</p><div class="meters">'+metrics+'</div></div></article><div class="result-actions"><a class="button" id="download" aria-disabled="true" download="职场兵种鉴定-'+type.name+'.png">正在生成图片…</a><button class="button secondary" id="restart">重新测试</button></div><p class="status" id="status" role="status"></p>';
  document.querySelector("#restart").onclick = start;
  const download = document.querySelector("#download");
  const image = document.querySelector("#result-art");
  const status = document.querySelector("#status");
  makePoster(type, values, image).then(blob => {
    if (!download.isConnected) return;
    posterUrl = URL.createObjectURL(blob);
    download.href = posterUrl;
    download.removeAttribute("aria-disabled");
    download.textContent = "保存结果图片";
    download.onclick = () => {status.textContent = "图片已生成，可在浏览器的下载记录里找到。";};
  }).catch(() => {
    if (!download.isConnected) return;
    download.textContent = "保存失败";
    status.textContent = "结果图片未能生成。可重新加载页面后再试。";
  });
  moveToHeading();
}

async function makePoster(type, values, image) {
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = 1000;
  canvas.height = 1410;
  const ctx = canvas.getContext("2d");
  const ink = "#152b46";
  function box(x,y,w,h,fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(x,y,w,h);
  }
  function write(value,x,y,size,bold=true,color=ink) {
    ctx.font = (bold ? "bold " : "")+size+'px "Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif';
    ctx.fillStyle = color;
    ctx.fillText(value,x,y);
  }
  box(0,0,1000,1410,"#dceafb");
  box(40,40,932,1328,ink);
  box(34,32,932,1328,ink);
  box(39,37,922,217,type.tint);
  write("职场兵种鉴定所 · 你的职场兵种",74,89,25);
  write(type.name,74,176,74);
  write(type.tags.join("  ·  "),76,226,25,false);
  ctx.drawImage(image,39,259,922,922);
  if (type.bubble) {
    ctx.beginPath();
    ctx.ellipse(766,430,144,106,0,0,2*Math.PI);
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = "#171717";
    ctx.lineWidth = 6;
    ctx.fill();
    ctx.stroke();
    ctx.textAlign = "center";
    type.bubble.forEach((line,index) => write(line,766,422+index*54,47));
    ctx.textAlign = "start";
  }
  box(39,1186,922,169,"#fffdf6");
  write(type.line,74,1245,38);
  write(labels.map((label,index) => label+" "+values[index]+"%").join("   ·   "),76,1302,26,false);
  return new Promise((resolve,reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error("PNG 编码失败")), "image/png"));
}

showHome();

