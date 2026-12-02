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
let posterData = null;
let posterTask = null;

function clearPosterState() {
  if (posterUrl) URL.revokeObjectURL(posterUrl);
  posterUrl = "";
  posterData = null;
  posterTask = null;
  closePosterModal();
}

function showHome() {
  clearPosterState();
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
  clearPosterState();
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
const fontStack = '"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';
// ISO/IEC 18004 Version 3-M (29x29) QR code for https://andpan.github.io/workstyle-quiz/
const quizQrMatrix = [
  "11111110100101000010001111111",
  "10000010011000101000001000001",
  "10111010110011011100001011101",
  "10111010011011101111001011101",
  "10111010011000100010101011101",
  "10000010100000001110001000001",
  "11111110101010101010101111111",
  "00000000010000101011000000000",
  "10100011000100001011100100101",
  "10011101100001110101101100011",
  "00000110111000110001011111101",
  "11001101011010001010110001000",
  "01001011010000111001001000001",
  "01101000000001011011101100011",
  "10010010100110011001100110001",
  "10110100101010101010001100000",
  "10000111010001101000111100001",
  "01001001101000011101101100111",
  "11101010100011110001100101001",
  "00100100110010000010101110000",
  "11110010100101100001111111010",
  "00000000111001011011100011101",
  "11111110100000011010101010001",
  "10000010010001001001100010000",
  "10111010011001010001111111010",
  "10111010001100011101010011101",
  "10111010110110010011010010011",
  "10000010001000010010110101000",
  "11111110100000010000100111001"
];

function buildQrSvg() {
  const size = quizQrMatrix.length;
  const pad = 1;
  const viewSize = size + pad * 2;
  let path = "";
  for (let row = 0; row < size; row++) {
    const line = quizQrMatrix[row];
    for (let col = 0; col < size; col++) {
      if (line[col] === "1") path += "M"+(col + pad)+","+(row + pad)+"h1v1h-1z";
    }
  }
  return '<svg class="qr-svg" viewBox="0 0 '+viewSize+' '+viewSize+'" role="img" aria-label="扫码打开职场兵种鉴定所"><rect width="'+viewSize+'" height="'+viewSize+'" fill="#fff"/><path d="'+path+'" fill="#152b46"/></svg>';
}

function isInAppWebView() {
  return /MicroMessenger|wxwork|QQ\/|DingTalk|AlipayClient|Weibo|Lark|Feishu|ByteLocale|Toutiao/i.test(navigator.userAgent);
}

function isMobileDevice() {
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && window.innerWidth <= 900);
}

function closePosterModal() {
  const existing = document.querySelector("#poster-modal");
  if (!existing) return;
  document.removeEventListener("keydown", onModalKeydown);
  existing.remove();
}

function onModalKeydown(event) {
  if (event.key === "Escape") {
    closePosterModal();
    document.querySelector("#download")?.focus();
  }
}

function triggerFileDownload(poster) {
  const link = document.createElement("a");
  link.href = poster.objectUrl || poster.dataUrl;
  link.download = poster.fileName;
  link.rel = "noopener";
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  setTimeout(() => link.remove(), 120);
}

function openPosterModal(poster, tipText) {
  closePosterModal();
  const modal = document.createElement("div");
  modal.id = "poster-modal";
  modal.className = "poster-modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", "结果图片预览");
  modal.innerHTML = '<div class="poster-dialog"><div class="poster-head"><h3 class="poster-title">保存你的职场兵种卡</h3><button type="button" class="poster-close" id="poster-close">关闭</button></div><div class="poster-stage"><img src="'+poster.dataUrl+'" alt="'+poster.fileName+'"></div><p class="poster-tip">'+tipText+'</p><div class="poster-foot"><button type="button" class="button" id="poster-save-direct">下载图片</button><button type="button" class="button secondary" id="poster-done">返回</button></div></div>';
  document.body.appendChild(modal);
  const close = () => {
    closePosterModal();
    document.querySelector("#download")?.focus();
  };
  modal.onclick = event => { if (event.target === modal) close(); };
  modal.querySelector("#poster-close").onclick = close;
  modal.querySelector("#poster-done").onclick = close;
  modal.querySelector("#poster-save-direct").onclick = () => triggerFileDownload(poster);
  document.addEventListener("keydown", onModalKeydown);
  modal.querySelector("#poster-close").focus();
}

function showResult() {
  clearPosterState();
  const {key,values} = score(answers);
  const type = types[key];
  const fileName = "职场兵种鉴定-"+type.name+".jpg";
  const metrics = labels.map((label, index) => '<div class="meter"><span>'+label+'</span><div class="bar" aria-hidden="true"><i style="width:'+values[index]+'%"></i></div><span>'+values[index]+'%</span></div>').join("");
  const bubble = type.bubble ? '<div class="bubble">'+type.bubble.join("<br>")+'</div>' : "";
  app.innerHTML = '<article class="frame result" style="--tint:'+type.tint+'"><div class="resulthead"><div class="resulthead-main"><p class="kicker">你的职场兵种</p><h2 tabindex="-1">'+type.name+'</h2><div class="tags">'+type.tags.map(tag => '<span class="tag">'+tag+'</span>').join("")+'</div></div><div class="qr-badge">'+buildQrSvg()+'<span class="qr-caption">扫码测测</span></div></div><div class="art"><img id="result-art" src="'+key+'.jpg" alt="'+type.alt+'">'+bubble+'</div><div class="resultbody"><h3>'+type.line+'</h3><p>'+type.detail+'</p><div class="meters">'+metrics+'</div></div></article><div class="result-actions"><button type="button" class="button" id="download">保存结果图片</button><button type="button" class="button secondary" id="restart">重新测试</button></div><p class="status" id="status" role="status"></p>';
  document.querySelector("#restart").onclick = start;
  const download = document.querySelector("#download");
  const image = document.querySelector("#result-art");
  const status = document.querySelector("#status");

  const ensurePoster = () => {
    if (posterData) return Promise.resolve(posterData);
    if (posterTask) return posterTask;
    posterTask = makePoster(type, values, image, key+".jpg", fileName).then(result => {
      posterTask = null;
      if (!download.isConnected) {
        if (result.objectUrl) URL.revokeObjectURL(result.objectUrl);
        return null;
      }
      posterUrl = result.objectUrl;
      posterData = result;
      return result;
    }).catch(error => {
      posterTask = null;
      throw error;
    });
    return posterTask;
  };

  // Pre-warm poster generation in the background without blocking or locking the button.
  ensurePoster().catch(() => {});

  const setDesktopStatus = poster => {
    status.innerHTML = '图片已开始保存，可在浏览器下载记录中查看。<button type="button" class="status-link" id="open-preview">预览图片（右键另存为）</button>';
    status.querySelector("#open-preview").onclick = () => openPosterModal(poster, "右键点击上方图片选择「图片另存为」，或点击下方按钮下载。");
  };

  download.onclick = async () => {
    download.disabled = true;
    download.textContent = "正在生成图片…";
    status.textContent = "";
    try {
      const poster = await ensurePoster();
      if (!poster || !download.isConnected) return;
      if (isInAppWebView()) {
        openPosterModal(poster, "长按上方图片即可保存到手机相册");
        status.textContent = "已打开图片预览，长按图片即可保存到相册。";
      } else if (isMobileDevice()) {
        let shared = false;
        if (typeof File === "function" && navigator.canShare && navigator.share && poster.blob) {
          try {
            const file = new File([poster.blob], poster.fileName, {type:poster.mimeType || "image/jpeg"});
            if (navigator.canShare({files:[file]})) {
              await navigator.share({files:[file], title:"职场兵种鉴定 - "+type.name});
              shared = true;
              status.textContent = "已调用系统保存/分享面板。";
            }
          } catch (shareError) {
            if (shareError && shareError.name === "AbortError") shared = true;
          }
        }
        if (!shared) {
          openPosterModal(poster, "长按上方图片保存到相册，或点击下方「下载图片」");
          status.textContent = "已打开图片预览，长按图片即可保存到相册。";
        }
      } else {
        triggerFileDownload(poster);
        setDesktopStatus(poster);
      }
    } catch (error) {
      if (!download.isConnected) return;
      const isFileProtocol = location.protocol === "file:";
      const isTainted = error && (error.name === "SecurityError" || /tainted|security/i.test(String(error.message)));
      status.textContent = isFileProtocol && isTainted
        ? "当前为本地 file:// 直接打开，受浏览器安全策略限制无法导出画布；请通过本地 HTTP 服务或线上页面访问。"
        : "图片生成失败，请再次点击「保存结果图片」重试。";
    } finally {
      if (download.isConnected) {
        download.disabled = false;
        download.textContent = "保存结果图片";
      }
    }
  };
  moveToHeading();
}

function waitForImage(img) {
  if (img.complete && img.naturalWidth > 0) {
    return typeof img.decode === "function" ? img.decode().catch(() => {}) : Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    const cleanup = () => {
      img.removeEventListener("load", onLoad);
      img.removeEventListener("error", onError);
    };
    const onLoad = () => {
      cleanup();
      if (typeof img.decode === "function") img.decode().catch(() => {}).finally(resolve);
      else resolve();
    };
    const onError = () => {
      cleanup();
      reject(new Error("插图加载失败"));
    };
    img.addEventListener("load", onLoad, {once:true});
    img.addEventListener("error", onError, {once:true});
  });
}

async function fetchCleanImage(src) {
  const response = await fetch(src, {credentials:"same-origin"});
  if (!response.ok) throw new Error("插图拉取失败");
  const blob = await response.blob();
  const tempUrl = URL.createObjectURL(blob);
  try {
    const cleanImg = new Image();
    cleanImg.src = tempUrl;
    await waitForImage(cleanImg);
    return {image:cleanImg, revoke:() => URL.revokeObjectURL(tempUrl)};
  } catch (error) {
    URL.revokeObjectURL(tempUrl);
    throw error;
  }
}

function roundedRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawTrackedText(ctx, text, x, y, tracking) {
  if (!tracking) {
    ctx.fillText(text, x, y);
    return;
  }
  let cursor = x;
  for (const ch of Array.from(text)) {
    ctx.fillText(ch, cursor, y);
    cursor += ctx.measureText(ch).width + tracking;
  }
}

function wrapText(ctx, text, maxWidth) {
  const tokens = text.match(/[A-Za-z0-9_.-]+|\s+|./g) || [];
  const lines = [];
  let line = "";
  const noLeadPunct = /^[，。！？、；：）》】」』,.!?;:)]$/;
  for (const token of tokens) {
    const candidate = line + token;
    if (line && ctx.measureText(candidate).width > maxWidth) {
      if (noLeadPunct.test(token)) {
        lines.push(candidate);
        line = "";
      } else {
        lines.push(line.trimEnd());
        line = token.trimStart();
      }
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line.trimEnd());
  return lines;
}

function drawCoverImage(ctx, img, x, y, w, h) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  const scale = Math.max(w / iw, h / ih);
  const sw = w / scale;
  const sh = h / scale;
  const sx = (iw - sw) / 2;
  const sy = (ih - sh) / 2;
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function dataUrlToBlob(dataUrl) {
  const parts = dataUrl.split(",");
  const mime = (parts[0].match(/:(.*?);/) || [])[1] || "image/png";
  const binary = atob(parts[1]);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], {type:mime});
}

function renderPosterCanvas(type, values, drawImg) {
  const scale = 2;
  const ink = "#152b46";
  const muted = "#405a77";
  const padL = 28;
  const padT = 28;
  const padR = 36;
  const padB = 36;
  const cardW = 620;
  const borderW = 3;
  const radius = 24;
  const innerX = padL + borderW;
  const innerW = cardW - borderW * 2;
  const bodyPadX = 28;
  const contentW = innerW - bodyPadX * 2;

  // Measure wrapped text height first so canvas height fits every card cleanly.
  const measureCtx = document.createElement("canvas").getContext("2d");
  measureCtx.font = "800 28px "+fontStack;
  const headlineLines = wrapText(measureCtx, type.line, contentW);
  const headlineLineH = 38;
  measureCtx.font = "400 16px "+fontStack;
  const detailLines = wrapText(measureCtx, type.detail, contentW);
  const detailLineH = 26.4;

  const headH = 186;
  const artH = innerW;
  const bodyTopPad = 23;
  const headlineH = headlineLines.length * headlineLineH;
  const afterHeadlineGap = 11;
  const detailTopPad = 12;
  const detailH = detailLines.length * detailLineH;
  const afterDetailGap = 18;
  const meterRowH = 20;
  const meterGap = 8;
  const metersH = labels.length * meterRowH + (labels.length - 1) * meterGap;
  const bodyBottomPad = 27;
  const bodyH = Math.ceil(bodyTopPad + headlineH + afterHeadlineGap + detailTopPad + detailH + afterDetailGap + metersH + bodyBottomPad);

  const cardH = borderW + headH + borderW + artH + borderW + bodyH + borderW;
  const totalW = padL + cardW + padR;
  const totalH = padT + cardH + padB;

  const canvas = document.createElement("canvas");
  canvas.width = totalW * scale;
  canvas.height = totalH * scale;
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  ctx.textBaseline = "top";

  // 1. Page ice-blue background + subtle dot grid (matching body CSS)
  ctx.fillStyle = "#dceafb";
  ctx.fillRect(0, 0, totalW, totalH);
  ctx.fillStyle = "rgba(33, 78, 129, 0.114)";
  for (let y = 10; y < totalH; y += 20) {
    for (let x = 10; x < totalW; x += 20) {
      ctx.beginPath();
      ctx.arc(x, y, 1.15, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 2. Hard offset drop shadow (box-shadow: 8px 8px #152b46)
  roundedRectPath(ctx, padL + 8, padT + 8, cardW, cardH, radius);
  ctx.fillStyle = ink;
  ctx.fill();

  // 3. Clipped .frame.result interior
  ctx.save();
  roundedRectPath(ctx, padL, padT, cardW, cardH, radius);
  ctx.clip();

  const innerY = padT + borderW;
  const contentX = innerX + bodyPadX;

  // 3a. .resulthead
  ctx.fillStyle = type.tint;
  ctx.fillRect(innerX, innerY, innerW, headH);

  ctx.font = "800 14px "+fontStack;
  ctx.fillStyle = "#274a70";
  drawTrackedText(ctx, "你的职场兵种", contentX, innerY + 23, 1.8);

  ctx.font = "900 66px "+fontStack;
  ctx.fillStyle = ink;
  drawTrackedText(ctx, type.name, contentX, innerY + 48, -2.5);

  // Pill tags
  ctx.font = "700 14px "+fontStack;
  let tagX = contentX;
  const tagY = innerY + 135;
  const tagH = 28;
  for (const tag of type.tags) {
    const textW = ctx.measureText(tag).width;
    const tagW = textW + 22;
    roundedRectPath(ctx, tagX, tagY, tagW, tagH, 14);
    ctx.fillStyle = "rgba(255, 255, 255, 0.26)";
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(21, 43, 70, 0.6)";
    ctx.stroke();
    ctx.fillStyle = ink;
    ctx.textBaseline = "middle";
    ctx.fillText(tag, tagX + 11, tagY + tagH / 2 + 0.5);
    ctx.textBaseline = "top";
    tagX += tagW + 8;
  }

  // Top-right QR badge inside .resulthead
  const qrCount = quizQrMatrix.length;
  const qrCell = 3.5; // 7px per module at 2x scale
  const qrSize = qrCount * qrCell;
  const badgeW = 122;
  const badgeH = 140;
  const badgeX = contentX + contentW - badgeW;
  const badgeY = innerY + 22;

  roundedRectPath(ctx, badgeX + 3, badgeY + 4, badgeW, badgeH, 12);
  ctx.fillStyle = ink;
  ctx.fill();

  roundedRectPath(ctx, badgeX, badgeY, badgeW, badgeH, 12);
  ctx.fillStyle = "#fff";
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = ink;
  ctx.stroke();

  const qrStartX = badgeX + (badgeW - qrSize) / 2;
  const qrStartY = badgeY + 9.5;
  ctx.fillStyle = ink;
  for (let row = 0; row < qrCount; row++) {
    const line = quizQrMatrix[row];
    for (let col = 0; col < qrCount; col++) {
      if (line[col] === "1") {
        ctx.fillRect(qrStartX + col * qrCell, qrStartY + row * qrCell, qrCell, qrCell);
      }
    }
  }

  ctx.font = "800 12px "+fontStack;
  ctx.fillStyle = ink;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("扫码测测", badgeX + badgeW / 2, badgeY + badgeH - 13.5);
  ctx.textAlign = "start";
  ctx.textBaseline = "top";

  // Divider between header and art
  const div1Y = innerY + headH;
  ctx.fillStyle = ink;
  ctx.fillRect(innerX, div1Y, innerW, borderW);

  // 3b. .art
  const artY = div1Y + borderW;
  ctx.fillStyle = "#a1c6ef";
  ctx.fillRect(innerX, artY, innerW, artH);
  drawCoverImage(ctx, drawImg, innerX, artY, innerW, artH);

  if (type.bubble) {
    const bw = innerW * 0.36;
    const bh = 152;
    const cx = innerX + innerW * (1 - 0.05) - bw / 2;
    const cy = artY + artH * 0.07 + bh / 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy, bw / 2, bh / 2, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#171717";
    ctx.stroke();
    ctx.font = "900 30px "+fontStack;
    ctx.fillStyle = "#111";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const lineStep = 36;
    const startY = cy - ((type.bubble.length - 1) * lineStep) / 2;
    type.bubble.forEach((line, index) => ctx.fillText(line, cx, startY + index * lineStep));
    ctx.textAlign = "start";
    ctx.textBaseline = "top";
  }

  // Divider between art and body
  const div2Y = artY + artH;
  ctx.fillStyle = ink;
  ctx.fillRect(innerX, div2Y, innerW, borderW);

  // 3c. .resultbody
  const bodyY = div2Y + borderW;
  ctx.fillStyle = "#fffdf6";
  ctx.fillRect(innerX, bodyY, innerW, bodyH);

  let cursorY = bodyY + bodyTopPad;
  ctx.font = "800 28px "+fontStack;
  ctx.fillStyle = ink;
  for (const line of headlineLines) {
    ctx.fillText(line, contentX, cursorY);
    cursorY += headlineLineH;
  }

  cursorY += afterHeadlineGap;
  ctx.save();
  ctx.beginPath();
  ctx.setLineDash([4, 4]);
  ctx.moveTo(contentX, cursorY + 0.5);
  ctx.lineTo(contentX + contentW, cursorY + 0.5);
  ctx.lineWidth = 1;
  ctx.strokeStyle = "#acb7c4";
  ctx.stroke();
  ctx.restore();

  cursorY += detailTopPad;
  ctx.font = "400 16px "+fontStack;
  ctx.fillStyle = muted;
  for (const line of detailLines) {
    ctx.fillText(line, contentX, cursorY);
    cursorY += detailLineH;
  }

  cursorY += afterDetailGap;
  const labelColW = 72;
  const pctColW = 48;
  const colGap = 9;
  const barX = contentX + labelColW + colGap;
  const barW = contentW - labelColW - pctColW - colGap * 2;
  const barH = 7;

  ctx.font = "800 13px "+fontStack;
  labels.forEach((label, index) => {
    const rowY = cursorY + index * (meterRowH + meterGap);
    const midY = rowY + meterRowH / 2;
    const pct = Math.max(0, Math.min(100, values[index]));

    ctx.fillStyle = ink;
    ctx.textAlign = "start";
    ctx.textBaseline = "middle";
    ctx.fillText(label, contentX, midY);

    const trackY = midY - barH / 2;
    roundedRectPath(ctx, barX, trackY, barW, barH, barH / 2);
    ctx.fillStyle = "#e1eaf5";
    ctx.fill();

    const fillW = (barW * pct) / 100;
    if (fillW > 0) {
      roundedRectPath(ctx, barX, trackY, Math.max(fillW, barH), barH, barH / 2);
      ctx.fillStyle = "#2b5b8e";
      ctx.fill();
    }

    ctx.fillStyle = ink;
    ctx.textAlign = "right";
    ctx.fillText(pct+"%", contentX + contentW, midY);
  });
  ctx.textAlign = "start";
  ctx.textBaseline = "top";
  ctx.restore();

  // 4. Crisp outer rounded border (3px solid #152b46)
  roundedRectPath(ctx, padL + borderW / 2, padT + borderW / 2, cardW - borderW, cardH - borderW, radius - borderW / 2);
  ctx.lineWidth = borderW;
  ctx.strokeStyle = ink;
  ctx.stroke();

  return canvas;
}

async function encodeCanvas(canvas, mimeType, quality) {
  const dataUrl = canvas.toDataURL(mimeType, quality);
  let blob = null;
  if (typeof canvas.toBlob === "function") {
    blob = await new Promise(resolve => {
      try {
        canvas.toBlob(result => resolve(result || null), mimeType, quality);
      } catch {
        resolve(null);
      }
    });
  }
  if (!blob) blob = dataUrlToBlob(dataUrl);
  return {blob, dataUrl, mimeType};
}

async function exportCanvas(canvas, fileName) {
  const maxBytes = 950 * 1024;
  const qualities = [0.9, 0.84, 0.78, 0.72];
  let encoded = null;
  for (const quality of qualities) {
    encoded = await encodeCanvas(canvas, "image/jpeg", quality);
    if (encoded.blob.size <= maxBytes) break;
  }
  let objectUrl = "";
  try {
    objectUrl = URL.createObjectURL(encoded.blob);
  } catch {
    objectUrl = "";
  }
  return {blob:encoded.blob, dataUrl:encoded.dataUrl, objectUrl, fileName, mimeType:encoded.mimeType};
}

async function makePoster(type, values, image, imageSrc, fileName) {
  await waitForImage(image);
  try {
    const canvas = renderPosterCanvas(type, values, image);
    return await exportCanvas(canvas, fileName);
  } catch (error) {
    // Retry once via same-origin fetch -> blob URL if the DOM <img> tainted the canvas (e.g. proxy redirect).
    if (location.protocol !== "file:") {
      const fetched = await fetchCleanImage(imageSrc);
      try {
        const retryCanvas = renderPosterCanvas(type, values, fetched.image);
        return await exportCanvas(retryCanvas, fileName);
      } finally {
        fetched.revoke();
      }
    }
    throw error;
  }
}

showHome();

