"use strict";

const types = {
  land: {name:"陆军", tint:"#ffda74", tags:["深耕基本盘","上线有底气"], line:"把老业务做成别人追不上的业务", detail:"别人打开新项目群，你打开监控大盘。你最擅长把现有业务做得更稳、更快，也更赚钱。", alt:"戴绿色迷彩帽的毛绒企鹅，旁边有荷花"},
  navy: {name:"海军", tint:"#9fd5ff", tags:["AI 原生","原型先行"], line:"别人还在对齐，你已经拉人内测", detail:"你喜欢从零试新方向。路线图还空着没关系，先拿一个能跑的原型去问用户。", bubble:["先跑个","Demo"], alt:"戴白色水手帽和红围巾的毛绒企鹅"},
  marine: {name:"海军陆战队", tint:"#9cdec5", tags:["存量提效","新活照接"], line:"上午看留存，下午调提示词", detail:"你能从现有业务里找到新技术的落点。线上照常跑，小流量实验也排上了。", alt:"戴白色水手帽、穿迷彩裤的毛绒企鹅站在港口"},
  island: {name:"海岛奇兵", tint:"#ffba8b", tags:["小团队","低资源高机动"], line:"预算是一张白纸，白纸也能写代码", detail:"你习惯带着有限资源找生路。主航线很热闹，你的小岛也能养出一群忠实用户。", alt:"戴旧帽子的毛绒企鹅坐在有棕榈树的小岛上"}
};

const questionPool = [
  ["业务选择","团队只能做一个项目，你选哪个？",[
    "改顺主产品的付款流程。",
    "用 AI 做一款新产品。",
    "给主产品加个 AI 助手，先试用。",
    "给冷门需求做个小工具。"]],
  ["团队气质","哪句话最像你的周报？",[
    "主产品更快了，报错也少了。",
    "周一提想法，周五就有人试。",
    "少量用户试了新功能，老功能照常用。",
    "我的小工具多了十个付费用户。"]],
  ["AI 浪潮","出了个新 AI 工具，你怎么试？",[
    "拿客服记录试试，看能省多少时间。",
    "试做个以前做不了的功能。",
    "接进常用流程，随时能切回旧版。",
    "用免费额度做个自己想用的工具。"]],
  ["发布现场","周五快下班了，大家催你上线。你会怎么做？",[
    "确认出问题能及时发现和撤回，再上线。",
    "先发给愿意尝鲜的用户听反馈。",
    "只给少数用户开放，对比新旧版表现。",
    "先发到熟人群，请几个人试用。"]],
  ["资源分配","项目只能再加一个人，你想找谁？",[
    "熟悉现有业务、能一起解决老问题的人。",
    "愿意拿初版去找用户聊的人。",
    "能和技术团队商量怎么改现有产品的人。",
    "样样能搭把手、能一起把小项目做完的人。"]],
  ["会议室","会上有人提议组个小组，你会说什么？",[
    "先弄清现有业务哪里出了问题。",
    "给我两周，做两个新方案来试。",
    "先定好谁管现有业务、谁试新办法。",
    "我先做个小东西，有结果再来聊。"]],
  ["复盘时刻","忙了一个月，哪件事最让你开心？",[
    "主产品有更多用户付费了。",
    "有用户愿意为新点子付费。",
    "新办法给原团队省下了时间。",
    "小客户开始催我更新工具了。"]],
  ["工位日常","今天没会，你想做什么？",[
    "修一修用户最常抱怨的问题。",
    "试几种新用法，请用户挑挑看。",
    "把新功能接到测试版里，留好撤回办法。",
    "做完搁置的小工具，发给同事试。"]],
  ["港口来信","群里招人做新业务，你会怎么回？",[
    "我先把手上的主项目做完。",
    "算我一个，先说说要试什么。",
    "我能用现有入口和数据先做个试点。",
    "我可以独立做完一项具体的小需求。"]],
  ["下一站","你想给半年后的自己留哪句话？",[
    "希望主业务更稳，周末更安静。",
    "希望找到一个值得做的新方向。",
    "希望试过的新功能能用到日常业务里。",
    "希望小项目能赚钱，也能留点时间做新东西。"]],
  ["新手引导","不少人注册完就走了，你先做什么？",[
    "找出最多人卡住的一步，把它改顺。",
    "试试让新用户用对话说出自己想做什么。",
    "在最难的一步试加 AI 提示。",
    "给一类新用户做个能直接用的模板。"]],
  ["客服流程","客服总收到重复问题，你先改什么？",[
    "把最常被问到的说明写清楚。",
    "做个能让用户自己问答的助手。",
    "在现有客服后台加回复草稿。",
    "做个小工具帮值班同事整理常见问题。"]],
  ["用户访谈","三位用户想要同一个功能，用法却不同。你怎么办？",[
    "先查反馈和数据，看需求有多常见。",
    "做个可试用的版本，请三人现场试。",
    "挑最贴近现有流程的用法，加个试用入口。",
    "先做一种具体用法，给需要的人用。"]],
  ["功能复用","新功能大多只被用过一次，你先做什么？",[
    "找出第一次使用时哪里最容易卡住。",
    "请没再用的人试两种新做法。",
    "把新功能放到大家常用的页面里。",
    "问问常用的人还缺什么。"]],
  ["需求协作","几个团队各记各的进度，你会怎么改？",[
    "大家用同一份进度表。",
    "试做一个把会议和群聊变成待办的工具。",
    "给现有工具加个自动汇总功能。",
    "先给自己小组做张共用清单。"]],
  ["工具试用","你有半天试用新 AI 工具，会拿它做什么？",[
    "用现成任务试试它准不准、快不快。",
    "试做一个能边聊天边完成设置的功能。",
    "接到常用工具的测试版里试试。",
    "用它帮自己整理每周的零散反馈。"]],
  ["评审准备","五天后开评审会，你会带什么？",[
    "带现有业务的问题数据和改进目标。",
    "带一个能操作的新产品和用户反馈。",
    "演示新功能怎么接进现有产品。",
    "先做完一个小需求，带上试用反馈。"]],
  ["接手产品","刚接手一个老产品，你第一个月想做什么？",[
    "改掉一个老用户常碰到的问题。",
    "做个全新用法的试用版，找用户看看。",
    "在现有流程里加个新功能，先小范围试。",
    "单独上线一个帮特定用户的小功能。"]],
  ["大促优惠","用户看不懂优惠就不买了，你先改什么？",[
    "把最容易弄错的优惠规则写清楚。",
    "试做一个帮用户挑商品、凑优惠的助手。",
    "在购物车里小范围试加优惠说明。",
    "先给一类商品做张优惠对照表。"]],
  ["搜索体验","用户得换好几次词才搜到东西，你会怎么改？",[
    "先改好常用词的匹配和结果排序。",
    "试做能用整句话找东西的新搜索。",
    "搜不到好结果时，替用户换个说法再搜。",
    "先给最难找的一类商品做张指南。"]],
  ["创作者发布","不少人开了账号却没发内容，你先试什么？",[
    "简化大家最容易放弃的那一步。",
    "试做工具，边聊天边把点子写成初稿。",
    "给现有发布页加个草稿助手。",
    "先给一类创作者做套选题模板。"]],
  ["云服务成本","这个月服务器账单突然涨了，你先做什么？",[
    "查查最贵的几项是不是都用得上。",
    "试做一个能解释账单为什么上涨的助手。",
    "给现有监控加个费用提醒。",
    "先关掉自己负责的闲置测试服务器。"]],
  ["海外本地化","海外用户看不懂部分页面，你会先改什么？",[
    "先改好注册和付款页面的翻译。",
    "试做一个能按地区更换说法和示例的功能。",
    "在现有翻译流程里加入机器翻译草稿。",
    "先给一个地区做一页当地语言的指南。"]],
  ["运营周报","周报做得慢，数字还总被问，你先改什么？",[
    "统一常用数字的来源和算法。",
    "试做一个能回答「数字为什么变了」的工具。",
    "让现有看板生成带数据出处的周报草稿。",
    "先把自己最费时间的表格自动生成。"]],
  ["合作方接入","合作方下周就要看系统接入演示，你准备什么？",[
    "用现成接口和示例演示。",
    "试做一个能按对方资料生成接入方案的工具。",
    "给现有接口加个临时转换，先跑通一种用法。",
    "做个小工具，先解决对方最急的问题。"]],
  ["新人入职","新人总问一样的问题，你会怎么办？",[
    "把常见问题放到同一页，安排人维护。",
    "试做一个能按岗位回答入职问题的助手。",
    "给现有知识库加个能查到出处的问答功能。",
    "先给自己小组做张入职清单。"]],
  ["应用评价","最近差评变多了，你第一天会做什么？",[
    "找出影响最多用户的问题，先修它。",
    "试做一个能按版本回答投诉情况的工具。",
    "给现有监控加个相似差评提醒。",
    "挑一个差评多的手机型号，找用户重现问题。"]],
  ["客户需求","客户愿意付钱，但功能不在计划里。你怎么办？",[
    "先看看现有功能能不能解决。",
    "看看这能不能做成一项新业务。",
    "在现有产品里加个限时试用入口。",
    "用现有功能拼个小方案，看看能不能成交。"]],
  ["会员续费","续费的人少了，很多会员只用一种福利。你会先试什么？",[
    "查查最常用的福利是不是变难用了。",
    "试做按会员需求提供服务的新方案。",
    "在现有会员页提醒大家还有哪些福利。",
    "问问只用一种福利的人愿不愿买小套餐。"]],
  ["团队交付","一个月内做样东西给其他团队用，你会做什么？",[
    "把已经用顺手的流程做成通用工具。",
    "用新技术做个能试用的版本，请两个团队来试。",
    "把试过的新功能加到公司现有工具里。",
    "给一个常来求助的团队做个小工具。"]],
  ["消息提醒","用户嫌提醒太多，你先做什么？",[
    "先关掉最容易被投诉的提醒。",
    "试做一个每天只提醒一次的摘要。",
    "给现有提醒加个智能合并开关。",
    "先给一个小组做一份每日提醒清单。"]],
  ["首页卡顿","首页打开很慢，你先做什么？",[
    "找出最慢的部分，优先加快它。",
    "试做先显示用户最想看的新首页。",
    "给现有首页试加按需加载。",
    "先做个轻量入口给网速慢的人用。"]],
  ["误删文件","用户常误删文件，你怎么改？",[
    "让删除前的提示更清楚。",
    "试做一个能找回文件的新助手。",
    "给现有文件页加个限时撤销。",
    "先给最常误删的团队做个备份工具。"]],
  ["晚间值班","值班群每天响个不停，你先改什么？",[
    "清理没必要的告警。",
    "试做一个会解释告警原因的助手。",
    "给现有告警加相似消息合并。",
    "先给本组做一份值班检查清单。"]],
  ["退款进度","用户总问退款到哪一步了，你怎么改？",[
    "把现有退款页面的状态写清楚。",
    "试做一个能回答退款问题的助手。",
    "给现有订单页加退款进度提醒。",
    "先给一个店铺做张退款进度表。"]],
  ["旧手机适配","旧手机打开页面老闪退，你怎么办？",[
    "找出影响最大的原因，先修好。",
    "试做一个更省内存的新版页面。",
    "给现有页面加低内存模式。",
    "先为问题最多的机型做个轻量入口。"]],
  ["评论区管理","评论区垃圾广告多了，你先做什么？",[
    "把常见广告关键词的拦截规则补齐。",
    "试做一个懂上下文的评论审核助手。",
    "在现有审核页试加自动标记。",
    "先给一个社区做个批量清理工具。"]],
  ["交接项目","同事要休假，你怎么安排交接？",[
    "核对最重要的任务和截止时间。",
    "试做一个能回答交接问题的助手。",
    "给现有任务表加自动交接摘要。",
    "先为自己接手的那件事做张清单。"]],
  ["导出失败","用户导出大表总失败，你先改什么？",[
    "先修好最常出错的导出步骤。",
    "试做一个用一句话就能取数据的工具。",
    "给现有导出功能加后台下载。",
    "先帮最着急的客户做个分批导出工具。"]],
  ["高峰排队","赶上使用高峰，用户一直在排队。你怎么办？",[
    "先找出最慢的一步，把它加快。",
    "试做一套可以预约时间的新流程。",
    "在现有排队页加预计等候时间。",
    "先为一个小组做个预约名额表。"]],
  ["内容分享","用户想把结果发给朋友，你怎么做？",[
    "把现有分享按钮放到好找的位置。",
    "试做一种可一起编辑的分享卡片。",
    "给现有结果页加一键生成图片。",
    "先给一个社群做套可分享的模板。"]],
  ["用户回访","试用结束，用户没再回来。你先做什么？",[
    "看他们最后在哪一步离开。",
    "约几位用户试试全新的用法。",
    "在原试用流程加一条到期提醒。",
    "先回访一小群需求明确的用户。"]],
  ["多端同步","手机和电脑上的记录对不上，你先做什么？",[
    "先找出哪一步没同步。",
    "试做一套离线也能用的新同步方式。",
    "在现有记录页加同步状态提示。",
    "先给遇到问题的团队做个导出工具。"]],
  ["权限申请","同事总忘记申请权限，你怎么帮？",[
    "把现有申请步骤写清楚。",
    "试做一个能按岗位申请权限的入口。",
    "给现有表单加缺少权限时的提醒。",
    "先给自己小组做张权限清单。"]],
  ["新手直播","新人开直播总卡在准备阶段，你先做什么？",[
    "找出最常卡住的一步，把它改简单。",
    "试做一个会带新人开播的助手。",
    "在现有开播页加准备进度提示。",
    "先为一类主播做个开播模板。"]],
  ["老数据整理","团队积了很多旧表格，你从哪下手？",[
    "先整理大家最常用的几张表。",
    "试做一个能直接提问找数据的工具。",
    "给现有表格系统加重复数据提示。",
    "先给自己小组做个表格整理工具。"]],
  ["续约提醒","团队常忘记客户快到期了，你怎么改？",[
    "把客户到期时间统一记清楚。",
    "试做一个会规划回访时间的助手。",
    "让现有客户表自动提醒快到期的客户。",
    "先给自己负责的客户做个到期清单。"]],
  ["帮助文档","帮助文档没人看，问题还在重复。你怎么办？",[
    "把最常被问的答案放到文档开头。",
    "试做一个能当场回答问题的助手。",
    "在现有操作页面加相关帮助提示。",
    "先给一个小组做一页常见问题速查表。"]],
  ["内部报名","活动报名总要来回确认，你怎么做？",[
    "把现有表单里的必填项改清楚。",
    "试做一个能直接在对话里报名的入口。",
    "给现有报名表加自动确认消息。",
    "先给一场小活动做个报名小工具。"]],
  ["小项目去留","小项目有人用，但增长停了。你怎么办？",[
    "查清现有用户为什么留下。",
    "试一个全新的使用方向。",
    "把好用的功能接进主产品试试。",
    "继续服务最常用的一小群人。"]]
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

function showHome() {
  app.innerHTML = '<section class="frame hero"><div class="hero-copy"><h1 aria-label="你是陆军还是海军？">你是<span class="row" aria-hidden="true"><span class="tile">陆军</span><span class="or">还是</span><span class="tile sea">海军</span><span aria-hidden="true">？</span></span></h1><p class="intro">按你平时的做法答题，测出你的职场兵种。</p><button id="start" class="button start">开始测试</button><small class="meta">10 道情境题 · 约 2 分钟</small></div><div class="photo"><img src="hero.jpg" alt="戴水手帽和迷彩帽的两只毛绒企鹅在码头打闹"></div></section>';
  document.querySelector("#start").onclick = start;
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

