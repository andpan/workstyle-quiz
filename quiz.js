"use strict";

const types = {
  land: {name:"陆军", tint:"#ffda74", tags:["深耕基本盘","上线有底气"], line:"把老业务做成别人追不上的业务", detail:"别人打开新项目群，你打开监控大盘。你最擅长把现有业务做得更稳、更快，也更赚钱。", alt:"戴绿色迷彩帽的毛绒企鹅，旁边有荷花"},
  navy: {name:"海军", tint:"#9fd5ff", tags:["AI 原生","原型先行"], line:"别人还在对齐，你已经拉人内测", detail:"你喜欢从零试新方向。路线图还空着没关系，先拿一个能跑的原型去问用户。", bubble:["先跑个","Demo"], alt:"戴白色水手帽和红围巾的毛绒企鹅"},
  marine: {name:"海军陆战队", tint:"#9cdec5", tags:["存量提效","新活照接"], line:"上午看留存，下午调提示词", detail:"你能从现有业务里找到新技术的落点。线上照常跑，小流量实验也排上了。", alt:"戴白色水手帽、穿迷彩裤的毛绒企鹅站在港口"},
  island: {name:"海岛奇兵", tint:"#ffba8b", tags:["小团队","低资源高机动"], line:"预算是一张白纸，白纸也能写代码", detail:"你习惯带着有限资源找生路。主航线很热闹，你的小岛也能养出一群忠实用户。", alt:"戴旧帽子的毛绒企鹅坐在有棕榈树的小岛上"}
};

const questionPool = [
  ["业务选择","团队只能做一个项目，你最想接哪个？",[
    "让主产品的付费流程更顺。",
    "用 AI 做一款全新的产品。",
    "给主产品加个 AI 助手，找一小批用户试试。",
    "找个冷门需求，做个两个人就能上线的小工具。"]],
  ["团队气质","你最愿意在周报里写哪句话？",[
    "主产品响应更快了，报错也少了。",
    "周一还是个点子，周五已经有用户在试了。",
    "新功能先给一小批用户试，原来的功能也照常跑。",
    "我的小工具又多了十个付费用户。"]],
  ["AI 浪潮","群里在聊刚出的 AI 工具，你会先怎么试？",[
    "拿几条客服记录来试，看看能省多少时间。",
    "用它做个小样，试试能不能做出以前做不了的功能。",
    "接进一个常用流程试试，先留好切回原流程的办法。",
    "用免费额度做个自己想用的小工具。"]],
  ["发布现场","周五快下班了，大家催你上线。你会怎么做？",[
    "先确认出了问题能发现、能撤回，再上线。",
    "先发给愿意尝鲜的用户，看看他们怎么用。",
    "先给一小部分用户开放，对比新旧版本的表现。",
    "先发到熟人的小群，约几个人试完直接改。"]],
  ["资源分配","老板说，下个月只能给你一个同事。你想找谁？",[
    "懂核心业务的老搭档，能一起啃长期积压的问题。","敢拿半成品找用户的搭档，越会问问题越好。","能跟业务谈需求，也能和模型团队评估方案的人。","一个什么都肯搭把手的人，我们自己把链路串起来。"]],
  ["会议室","跨部门开会，有人提议专门组个小组。你会说什么？",[
    "先弄清现有业务出了什么问题。",
    "给我两周，做两份小样回来讨论。",
    "先定好谁负责日常业务、谁负责试新做法，再说清怎么验收。",
    "先给我个地方试，我做出个小版本再来聊。"]],
  ["复盘时刻","忙了一个月，哪件事最让你有成就感？",[
    "主产品的付费比例确实提高了。",
    "终于有用户愿意为这个新功能付钱。",
    "新办法省下了时间，原团队可以腾手做下一个版本。",
    "几个小客户隔三差五来问更新，说明它真有人用。"]],
  ["工位日常","周三终于没有会，你想把这段时间花在哪？",[
    "梳理最常被投诉的一段体验，把历史坑填上。","去试三种新交互，再约人看哪种最自然。","把实验代码接到测试环境，补齐回退开关。","把那个搁置的个人工具做完，发给同事试试。"]],
  ["港口来信","群里问谁愿意去新业务帮忙，你会怎么回？",[
    "我现在手上的核心项目到关键节点了，先把它交付。","算我一个，先告诉我第一个要验证的假设。","我能拿现在的入口和数据，带着一个试点一起过去。","我可以接一块边界清楚的小需求，独立交付。"]],
  ["下一站","如果能给半年后的自己留一句话，你会写什么？",[
    "希望主业务越来越稳，周末越来越安静。","希望我们找到一个值得押注的新需求。","希望又有一个试点长成了真正的业务。","希望小项目能自己赚钱，还留得出时间做新东西。"]],
  ["新手引导","不少用户注册完就走。你只有一周，先做什么？",[
    "找出最多人卡住的那一步，把它改顺。",
    "做个对话引导的小样，让用户先说自己想做什么。",
    "在最难的一步试加 AI 提示，看看更多人能不能做完。",
    "挑一类新用户，给他们做个能直接用的模板。"]],
  ["客服流程","现在的客服系统每周收到很多重复问题。你最想先试哪种改法？",[
    "把高频问题对应的产品提示和帮助文档改清楚，减少重复咨询。",
    "做一个能查知识库、追问细节的自助助手，找用户试试能否独立解决问题。",
    "在现有客服后台加回复草稿，让客服确认后再发，观察能省多少时间。",
    "单独做一个小工具，先帮值班同事整理每周最常见的问题。"]],
  ["用户访谈","三个用户想要同一个功能，用法却各不相同。你会怎么办？",[
    "查查反馈和数据，看这个问题有多常见。",
    "做个小样，请三个人带着自己的材料现场试。",
    "选一种最贴近现有流程的用法，加个试用入口。",
    "先把最具体的一种用法做出来，给需要的人用。"]],
  ["功能复用","新功能很多人点开，却很少有人用第二次。你先做什么？",[
    "找出大家第一次用到哪儿就放弃了，先修那里。",
    "找几位没再用的人，请他们试两种新做法。",
    "把功能放到大家平时会用的页面里，看看会不会多用几次。",
    "问问那些经常用的人，他们还缺什么。"]],
  ["需求协作","设计、研发、运营各记各的进度，信息总要说三遍。你会怎么改？",[
    "三方用同一份记录，写清谁负责、做到哪了。",
    "做个小样，试试能不能把会议和群聊自动变成待办。",
    "给现有工具加个自动汇总，让三方确认后再同步。",
    "先给自己小组做张共用清单，防止漏掉更新。"]],
  ["工具试用","公司开放了一个新 AI 工具，你有半天试用。你会拿它做什么？",[
    "拿现成的任务对比一下，看它准不准、快不快、贵不贵。",
    "做个小样，让用户边聊天边完成设置。",
    "接到常用工具的测试版里，先试一段简单的流程。",
    "用它整理每周的零散反馈，先省点自己的时间。"]],
  ["评审准备","五天后要开评审会，你会拿什么去讲？",[
    "用数据说清现在的问题，列出改法和目标。",
    "带一个能操作的新产品小样，再带几条用户反馈。",
    "演示新功能怎么接进现有产品，也演示怎么撤回。",
    "先做完一个小需求，找一批用户试过再去。"]],
  ["接手产品","刚接手一个有老用户的产品，你第一个月想做出什么？",[
    "做一项老用户马上就能感受到的改进。",
    "做个新功能的试用版，找用户聊聊用得怎么样。",
    "在现有流程里加个新功能，先给少量用户试试。",
    "独立上线一个小功能，帮一群用户解决具体问题。"]],
  ["大促优惠","大促快到了，用户看不懂优惠就不买了。你会先改什么？",[
    "找出最影响下单的一条规则，把优惠怎么算写清楚。",
    "做个小样，试试能不能帮用户搭配商品和优惠。",
    "在购物车里先给少量用户显示优惠说明，看看下单有没变化。",
    "先给一类商品做张简单的优惠对照表。"]],
  ["搜索体验","用户要换好几次关键词才搜到想要的东西。你会怎么改？",[
    "先把最常搜错的词和结果顺序调好。",
    "试做一种新搜索，让用户用完整的一句话找东西。",
    "在搜不到好结果时，试着替用户换个说法再搜。",
    "先给最难搜的一类商品做张查找指南。"]],
  ["创作者发布","一批创作者在开通账号后迟迟没发第一条内容。你最想先试哪种办法？",[
    "找出开通到发布之间最容易放弃的一步，把流程简化。",
    "做一个从选题到成稿的对话工具，邀请创作者用真实素材试一次。",
    "在原有发布器里试加草稿辅助，观察它能否帮人从草稿走到发布。",
    "为其中一个垂直领域做一套可直接套用的选题和模板。"]],
  ["云服务成本","这个月服务器账单突然涨了。你会先查什么或做什么？",[
    "先查最贵的几项，看看是不是都用得上。",
    "做个能回答「这周为什么变贵了」的小助手。",
    "给现有监控加个费用提醒，先在一个服务上试一周。",
    "先清理自己负责的空闲测试服务器，算算省了多少钱。"]],
  ["海外本地化","海外用户多了，但预算只够先改一件事。你会做什么？",[
    "先把注册、付款和报错时最难懂的翻译改好。",
    "做个小样，看看能不能按用户所在地换成当地说法和例子。",
    "让机器先翻译，再由当地同事检查后发布。",
    "先选一个地区，做一页当地用户看得懂的使用指南。"]],
  ["运营周报","做周报要花半天，大家还常问数字怎么算的。你先改什么？",[
    "把常用数字的来源和算法统一起来。",
    "做个能直接问「这个数字为什么变了」的小工具。",
    "让现有看板生成周报草稿，附上数据出处，确认后再发。",
    "先把自己最费时间的那张表自动生成。"]],
  ["合作方接入","合作方想把你们的功能接进自己的系统，下周就要看演示。你会准备什么？",[
    "用现有接口和示例演示，先找双方都能长期维护的接法。",
    "做个小样，试试能不能根据对方资料自动给出接入方案。",
    "给现有接口加个临时转换，先跑通一个实际场景。",
    "单独做个小工具，先解决对方最急的问题。"]],
  ["新人入职","新同事经常在群里问同样的问题，答案散落在几个文档和历史消息里。你会如何处理？",[
    "把高频问题合并到统一入口，为每块内容指定维护人。",
    "做一个能根据岗位给出入职路线、还能回答追问的原型。",
    "在现有知识库里试加问答搜索，每条回答都带原文出处。",
    "先为自己的小组做一张入职首周清单，当周就用起来。"]],
  ["应用评价","最近几个版本的差评变多了。你第一天会做什么？",[
    "按版本和手机型号看差评，先修影响最大的问题。",
    "做个小样，让团队能直接问「这个版本多了哪些投诉」。",
    "给现有监控加个功能，把相似差评分在一起，集中出现时提醒。",
    "选一个差评多的手机型号，找用户一起重现问题。"]],
  ["客户需求","有客户愿意付钱，但他要的功能原本不在计划里。你会怎么办？",[
    "先看看现有功能能不能解决，再决定要不要提前做。",
    "跟客户走一遍实际流程，看看这能不能做成一项新业务。",
    "在现有产品里加个能关闭的试用入口，约好试多久。",
    "用手头的功能拼个小方案，先试试能不能成交。"]],
  ["会员续费","续费的人少了，许多会员只用过一个会员福利。你想先试什么？",[
    "查查最常用的福利是不是变难用了。",
    "做个小样，按会员想做的事提供服务，看看他们愿不愿意续费。",
    "在现有会员页提醒大家还有哪些福利可以用。",
    "问问只用一种福利的人，愿不愿意买个更简单的小套餐。"]],
  ["团队交付","公司给你们一个月，做一样其他团队用得上的东西。你会做什么？",[
    "把自己用顺手的一套流程做成工具，给其他团队用。",
    "用新技术做个小样，请两个团队带真实问题来试。",
    "把试过的新功能加进公司现有工具，选两个团队先用。",
    "找一个常来求助的团队，给他们做个解决具体问题的小工具。"]]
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

