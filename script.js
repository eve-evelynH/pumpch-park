(() => {
const EXERCISES = {
"胸": ["槓鈴臥推", "槓鈴上斜臥推", "槓鈴下斜臥推", "槓鈴地板臥推", "啞鈴臥推", "啞鈴上斜推舉", "啞鈴下斜臥推", "交替啞鈴臥推", "啞鈴對握臥推 / 啞鈴擠壓臥推", "錘式胸臥推", "雙腳抬高臥推", "反握臥推", "停頓臥推", "史波多臥推", "啞鈴飛鳥", "啞鈴仰臥上拉", "啞鈴環繞", "伏地挺身", "負重伏地挺身", "跪姿伏地挺身", "上斜伏地挺身", "下斜伏地挺身", "單手伏地挺身", "擊掌伏地挺身", "派克伏地挺身", "印式伏地挺身", "射手伏地挺身", "窄距伏地挺身 / 鑽石伏地挺身", "雙槓撐體", "負重雙槓撐體", "輔助雙槓撐體機", "史密斯機臥推", "史密斯機上斜臥推", "胸推機", "單臂胸部推舉機", "上斜胸推機", "單臂上斜胸推機", "下斜胸推機", "躺式胸推機", "坐姿胸推機", "蝴蝶機", "滑輪臥推", "站姿滑輪胸推", "滑輪飛鳥", "單手滑輪飛鳥", "滑輪上斜飛鳥", "低滑輪飛鳥", "站姿滑輪飛鳥", "坐姿滑輪飛鳥", "躺姿滑輪下拉"],
"背": ["引體向上", "負重引體向上", "對握引體向上", "負重對握引體向上", "反握引體向上", "負重反握引體向上", "單手引體向上", "輔助引體向上機", "滑輪下拉", "寬握滑輪下拉", "窄握滑輪下拉", "對握滑輪下拉", "反握滑輪下拉", "頸後滑輪下拉", "頸前滑輪下拉", "單臂滑輪下拉", "單臂寬握下拉", "滑輪直臂下拉", "滑輪 EZ 槓直臂下拉", "分動式寬握下拉", "機械式下拉", "槓鈴划船", "潘德雷划船", "停頓槓鈴划船", "反握槓鈴划船", "俯臥槓鈴划船", "胸靠槓鈴划船", "啞鈴划船", "單臂啞鈴划船", "胸靠啞鈴划船", "坐姿划船機", "坐姿滑輪划船", "地板坐姿滑輪划船", "單臂坐姿划船機", "單臂坐姿滑輪划船", "站姿滑輪划船", "T槓划船機", "胸靠T槓划船", "線性划船機", "史密斯機划船", "懸吊划船 / 澳洲引體向上", "機械高位划船", "反握機械高位划船", "單臂機械高位划船", "高滑輪划船", "單臂高滑輪划船", "低滑輪划船", "單臂低滑輪划船", "六角槓划船", "分動式 D.Y 划船機", "單臂壺鈴划船", "架上硬舉", "史密斯機架上硬舉", "羅馬椅挺身 / 腰背伸展", "負重羅馬椅挺身", "俯臥挺身 / 超人式", "早安運動", "仰臥槓鈴直臂上拉"],
"肩": ["肩推", "槓鈴頸後推舉", "坐姿槓鈴肩推", "啞鈴肩推", "坐姿啞鈴肩推", "啞鈴阿諾肩推", "壺鈴肩推", "單臂壺鈴肩推", "肩部推舉機", "站姿肩推機", "史密斯機過頭肩推", "史密斯機坐姿頸後推舉", "槓片肩推", "地雷管推舉", "單臂地雷管推舉", "六角槓推舉", "借力推", "槓鈴前平舉", "EZ槓前平舉", "啞鈴前平舉", "上斜槓鈴前平舉", "上斜EZ槓前平舉", "上斜啞鈴前平舉", "胸靠上斜槓鈴前平舉", "胸靠上斜EZ槓前平舉", "胸靠上斜啞鈴前平舉", "槓片方向盤", "滑輪前平舉", "啞鈴側平舉", "坐姿啞鈴側平舉", "單手啞鈴側平舉", "上斜單手啞鈴側平舉", "滑輪側平舉", "單手滑輪側平舉", "側平舉機", "站姿側平舉機", "側臥側平舉", "俯身啞鈴側平舉", "俯身滑輪側平舉", "側臥後三角平舉", "坐姿啞鈴反向飛鳥", "槓鈴後三角划船", "坐姿滑輪後三角划船", "滑輪後三角划船", "滑輪反向飛鳥", "反向蝴蝶機 / 蝴蝶機反向飛鳥", "俯身側平舉機", "臉拉", "單臂臉拉", "Y字上舉", "啞鈴Y字上舉", "上斜啞鈴Y字平舉", "槓鈴直立划船", "啞鈴直立划船", "EZ槓直立划船", "滑輪直立划船", "史密斯機直立划船", "槓鈴聳肩", "啞鈴聳肩", "滑輪聳肩", "史密斯機聳肩", "聳肩機", "滑輪肩內旋", "滑輪肩外旋"],
"手": ["槓鈴二頭肌彎舉", "EZ槓彎舉", "啞鈴二頭肌彎舉", "啞鈴錘式彎舉", "坐姿彎舉", "坐姿啞鈴彎舉", "坐姿啞鈴錘式彎舉", "上斜啞鈴彎舉", "上斜啞鈴錘式彎舉", "單臂啞鈴彎舉", "集中彎舉", "滑輪彎舉", "二頭彎舉機", "槓鈴牧師椅彎舉", "EZ槓牧師椅彎舉", "啞鈴牧師椅彎舉", "啞鈴牧師椅錘式彎舉", "牧師椅彎舉機", "槓鈴蜘蛛彎舉", "EZ槓蜘蛛彎舉", "啞鈴蜘蛛彎舉", "反握槓鈴彎舉", "反握啞鈴彎舉", "槓鈴窄握臥推", "史密斯機窄握臥推", "仰臥三頭肌伸展 / 碎顱者", "EZ槓三頭肌屈伸", "EZ槓仰臥三頭肌屈伸", "啞鈴仰臥三頭肌屈伸", "坐姿槓鈴三頭肌屈伸", "坐姿啞鈴三頭肌屈伸", "單臂啞鈴三頭肌伸展", "啞鈴後踢", "滑輪三頭肌下壓", "滑輪三頭肌下拉", "滑輪三頭肌屈伸", "滑輪交叉三頭肌伸展", "三頭肌下壓機", "三頭肌伸展機", "反握伏地挺身", "槓鈴手腕彎舉", "背後腕彎舉", "EZ槓手腕彎舉", "啞鈴手腕彎舉", "單手啞鈴腕彎舉", "槓鈴腕伸展", "反握EZ槓手腕彎舉", "啞鈴腕伸展", "啞鈴腕橈側偏移", "握力器"],
"腿": ["深蹲", "前蹲舉 / 前頸深蹲", "澤奇深蹲", "槓鈴保加利亞分腿蹲", "啞鈴保加利亞分腿蹲", "史密斯機保加利亞分腿蹲", "啞鈴分腿蹲", "徒手分腿蹲", "槓鈴分腿蹲", "史密斯機分腿蹲", "傳統硬舉", "羅馬尼亞硬舉", "啞鈴羅馬尼亞硬舉", "俯臥髖伸", "單腳臀橋", "單腳箱上深蹲 / 單腿起立", "側臥髖外展", "徒手單腿硬舉", "槓鈴單腿硬舉", "啞鈴單腿硬舉", "壺鈴單腳硬舉", "滑輪髖外展", "站姿髖外展", "四足跪姿髖外展", "哈克深蹲機", "槓鈴哈克深蹲", "史密斯機哈克深蹲", "線性哈克深蹲機", "停頓硬舉", "停頓相撲硬舉", "槓鈴箱上深蹲", "槓鈴前負重分腿蹲", "槓鈴深蹲跳", "徒手深蹲跳", "登階", "負重登階", "臀橋", "臀推", "槓鈴臀推", "史密斯機臀推", "臀推機", "臀部推舉機", "V字深蹲機", "反向V字深蹲機", "站姿臀部後踢機", "坐姿大腿外展機", "坐姿大腿內收機", "站姿大腿內收機", "坐姿提踵機", "站姿提踵機", "槓鈴站姿提踵", "史密斯機站姿提踵", "徒手提踵", "啞鈴單腳提踵", "驢式提踵", "停頓深蹲", "六角槓硬舉", "六角槓深蹲", "史密斯機硬舉", "史密斯機深蹲", "徒手深蹲", "啞鈴深蹲", "徒手弓箭步", "槓鈴弓箭步", "啞鈴原地弓箭步下蹲", "槓鈴側向弓箭步", "啞鈴側向弓箭步", "壺鈴側向弓箭步", "徒手側向弓箭步", "槓鈴後跨步 / 槓鈴向後弓箭步", "壺鈴後跨步 / 壺鈴向後弓箭步", "徒手後跨步 / 徒手向後弓箭步", "直膝硬舉", "啞鈴直膝硬舉", "徒手過頭深蹲", "徒手相撲深蹲", "槓鈴相撲深蹲", "啞鈴相撲深蹲", "壺鈴相撲深蹲", "相撲硬舉", "壺鈴硬舉", "壺鈴相撲硬舉", "啞鈴相撲硬舉", "坐姿腿部伸展機", "坐姿腿彎舉機", "俯臥腿彎舉機", "單臥腿彎舉機", "站姿腿彎舉機", "坐姿單腿彎舉機", "單腿腿推機", "水平腿推機", "單腿水平腿推機", "45度腿推機", "北歐式腿彎舉 / 腿後肌彎舉", "手槍蹲 / 單腳深蹲", "驢子踢腿", "滑輪驢子踢腿", "墊高硬舉", "弓箭步轉體", "壺鈴弓箭步轉體", "站姿滑輪髖後伸", "鐘擺深蹲機", "腰帶深蹲機", "安全槓深蹲", "啞鈴前蹲舉", "啞鈴高腳杯深蹲", "壺鈴高腳杯深蹲", "BOSU球單腳硬舉", "BOSU球啞鈴單腳硬舉", "寬距深蹲", "西斯深蹲", "負重西斯深蹲"],
"腹部": ["仰臥起坐", "V字上舉", "捲腹", "腳踝觸碰", "仰臥抬腿", "懸垂抬腿", "俄羅斯轉體", "中空搖搖船", "中空維持 / 船式", "棒式 / 平板式", "啞鈴側彎", "腹肌滾輪", "空中腳踏車 / 腳踏車捲腹", "腳尖碰槓", "捲腹機", "跪姿滑輪捲腹", "肩倒立 / 蠟燭式", "反向捲腹", "側棒式", "羅馬椅側彎", "RKC 棒式", "滑輪側彎", "下斜捲腹", "負重下斜捲腹", "下斜反向捲腹", "下斜仰臥起坐", "負重下斜仰臥起坐", "側捲腹", "滑輪砍柴式", "仰臥抬臀", "負重仰臥抬臀", "坐姿轉體機", "坐姿收腿", "腹肌滑行機", "棒式轉體", "死蟲式", "鳥狗式", "垂直舉腿架抬腿 / 騎士椅抬腿", "貓牛式伸展"],
"有氧": ["跑步機", "健身車 / 飛輪", "划船機", "爬樓梯", "跳繩", "雙迴旋", "高抬腿跳", "風扇車", "樓梯機", "橢圓機", "步行", "跑步", "游泳", "滑雪測力計"],
"全身": ["火箭推", "啞鈴火箭推", "波比跳", "啞鈴波比跳", "惡魔推舉 / 惡魔波比", "壺鈴擺盪", "單臂壺鈴擺盪", "相撲硬舉高拉", "壺鈴相撲高拉", "農夫走路", "藥球砸牆 / 牆球", "登山者式", "跳箱", "開合跳", "暴力上槓", "吊環暴力上槓", "站姿下橋", "戰繩", "毛毛蟲爬行", "土耳其起立", "瑜珈", "踢拳", "泰森伏地挺身", "偽俄挺伏地挺身", "倒立", "倒立伏地挺身", "碰肩", "壺鈴抓舉", "懸垂抓舉", "抓舉平衡", "懸垂抓舉", "抓舉高拉", "懸垂上搏", "上搏高拉"]
};

const STORAGE_KEY = 'pumpchPark.v1';

const MONSTERS = [
  {key:'cookie',lv:1,name:'碎餅巨人',weight:25},
  {key:'cola',lv:2,name:'宅氣泡泡',weight:20},
  {key:'burger',lv:3,name:'堡到兔',weight:18},
  {key:'puff',lv:4,name:'熔岩泡彈',weight:12},
  {key:'pizza',lv:5,name:'披薩斜塔',weight:9},
  {key:'cake',lv:6,name:'奶油暴君',weight:6},
  {key:'chicken',lv:7,name:'脆雞霸王',weight:4},
  {key:'hotpot',lv:8,name:'哈特趴特',weight:3},
  {key:'fries',lv:9,name:'地獄三頭薯',weight:2},
  {key:'satan',lv:10,name:'地獄宵旦',weight:1}
];

const CHARS = {
  pig:{
    name:'肥豬',
    img:'assets/characters/pig.png',
    button:'assets/buttons/pink_btn.png',
    buttonL:'assets/buttons/pink_btn_L.png',
    normal:['肥肚衝撞','鼻孔氣砲','豬尾連抽'],
    ultimate:'豬蹄狂踏',
    empty:'香噴噴烤豬'
  },
  worm:{
    name:'懶蟲',
    img:'assets/characters/worm.png',
    button:'assets/buttons/green_btn.png',
    buttonL:'assets/buttons/green_btn_L.png',
    normal:['黏液噴射','肉身滾滾','百足亂踢'],
    ultimate:'蝴蝶粉掃',
    empty:'原地結蛹'
  },
  ghost:{
    name:'廢幽',
    img:'assets/characters/ghost.png',
    button:'assets/buttons/gray_btn.png',
    buttonL:'assets/buttons/gray_btn_L.png',
    normal:['鬼火亂飄','陰風呼呼','靈魂頭槌'],
    ultimate:'祖先動員',
    empty:'蒙主寵召'
  }
};

const SKILL_RULES = {
  ultimateChance:0.08,
  ultimateUnlockValidDays:3,
  emptyChance:0.18,
  inactivityDays:7
};

/* 15 種攻擊招式對應圖片名稱 */
const ATTACK_SPRITES = {
  pig:{
    '肥肚衝撞':'belly_bump',
    '鼻孔氣砲':'nose_blast',
    '豬尾連抽':'tail_whip',
    '豬蹄狂踏':'hoof_stomp',
    '香噴噴烤豬':'roast_pig'
  },
  worm:{
    '黏液噴射':'slime_spray',
    '肉身滾滾':'body_roll',
    '百足亂踢':'many_feet_kick',
    '蝴蝶粉掃':'butterfly_dust',
    '原地結蛹':'cocoon'
  },
  ghost:{
    '鬼火亂飄':'ghost_fire',
    '陰風呼呼':'ghost_wind',
    '靈魂頭槌':'soul_hammer',
    '祖先動員':'ancestor',
    '蒙主寵召':'ascend'
  }
};

const ATTACK_PHASE_MS = [380,420,850];
const HIT_MS = 750;

const app = document.getElementById('app');
let state = loadState();
let screen = '';
let selectedChar = state.profile?.character || 'pig';
let setupUsernameDraft = '';
let calendarCursor = new Date();
let bookView = 'characters';

let battleTransient = {
  victory:false,
  skill:'',
  pendingSkill:null,
  attacking:false
};

const spritePreloads = new Map();
const assetUrl = path => path;
const sleep = ms => new Promise(resolve => setTimeout(resolve,ms));

function preloadSprite(url){
  if(!spritePreloads.has(url)){
    const image = new Image();
    const ready = new Promise(resolve=>{
      image.onload=()=>resolve(true);
      image.onerror=()=>resolve(false);
    });
    image.src=assetUrl(url);
    spritePreloads.set(
      url,
      image.complete && image.naturalWidth>0
        ? Promise.resolve(true)
        : ready
    );
  }
  return spritePreloads.get(url);
}

function preloadMonsterStates(key){
  for(const phase of [1,2,3]){
    preloadSprite(`assets/monsters/${key}_${phase}.png`);
  }
}

function attackFrames(character,skillName){
  const stem=ATTACK_SPRITES[character]?.[skillName];
  return stem
    ? [1,2,3].map(n=>`assets/attacks/${character}/${stem}_${n}.png`)
    : [];
}

function preloadSkill(character,skill){
  if(skill){
    attackFrames(character,skill.name).forEach(preloadSprite);
  }
}

function defaultState(){
  return {
    profile:null,
    workouts:{},
    daily:{},
    validDates:[],
    unlockedChars:[],
    discovered:[],
    currentMonster:null
  };
}

function loadState(){
  try{
    return Object.assign(
      defaultState(),
      JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}')
    );
  }catch(e){
    return defaultState();
  }
}

function save(){
  localStorage.setItem(STORAGE_KEY,JSON.stringify(state));
}

function ymd(d=new Date()){
  return d.getFullYear()+'-'
    +String(d.getMonth()+1).padStart(2,'0')+'-'
    +String(d.getDate()).padStart(2,'0');
}

function escapeHtml(s=''){
  return String(s).replace(/[&<>'"]/g,c=>({
    '&':'&amp;',
    '<':'&lt;',
    '>':'&gt;',
    "'":'&#39;',
    '"':'&quot;'
  }[c]));
}

function go(name){
  screen=name;
  render();
  window.scrollTo(0,0);
}

function render(){
  if(!state.profile) return renderSetup();
  if(!screen) screen='dashboard';

  if(screen==='loading') return renderLoading();
  if(screen==='dashboard') return renderDashboard();
  if(screen==='calendar') return renderCalendar();
  if(screen==='dateDetail') return renderDateDetail(window.__selectedDate || ymd());
  if(screen==='monthly') return renderMonthly();
  if(screen==='book') return renderBook();
  if(screen==='workout') return renderWorkout();
  if(screen==='addWorkout') return renderAddWorkout();
  if(screen==='settlement') return renderSettlement();
  if(screen==='battle') return renderBattle();
}

/* 選擇角色 */
function renderSetup(){
  const order=['pig','worm','ghost'];
  const idx=order.indexOf(selectedChar);
  const left=order[(idx+2)%3];
  const right=order[(idx+1)%3];
  const c=CHARS[selectedChar];

  app.innerHTML=`
    <section class="screen setup">
      <img class="setup-logo" src="assets/logo/pumpchPark_logo.png">
      <div class="username-box">
        <label>輸入使用者名稱</label>
        <input id="username" maxlength="16"
          placeholder="請輸入使用者名稱"
          value="${escapeHtml(setupUsernameDraft)}">
      </div>
      <div class="choose-copy">選取一個角色</div>
      <div class="character-carousel">
        <img class="side-char tap" data-char="${left}" src="${CHARS[left].img}">
        <div class="selected-char">
          <img src="${c.img}">
          <button id="createBtn" class="char-confirm tap"
            style="background-image:url('${c.button}')">${c.name}</button>
        </div>
        <img class="side-char tap" data-char="${right}" src="${CHARS[right].img}">
      </div>
      <div class="setup-note">角色名稱建立後不可修改</div>
    </section>`;

  const input=app.querySelector('#username');

  input.addEventListener('input',()=>{
    setupUsernameDraft=input.value;
  });

  app.querySelectorAll('[data-char]').forEach(el=>{
    el.onclick=()=>{
      setupUsernameDraft=input.value;
      selectedChar=el.dataset.char;
      renderSetup();
    };
  });

  app.querySelector('#createBtn').onclick=()=>{
    const username=input.value.trim();
    if(!username) return alert('請先輸入使用者名稱');

    setupUsernameDraft=username;
    state.profile={
      username,
      character:selectedChar,
      createdAt:new Date().toISOString()
    };

    state.unlockedChars=[selectedChar];
    save();
    screen='loading';
    render();
  };
}

/* Loading */
function renderLoading(){
  app.innerHTML=`
    <section class="screen loading-screen">
      <div class="loading-track">
        <img id="runner" class="loading-runner" src="assets/logo/loading.png">
      </div>
    </section>`;

  app.querySelector('#runner').addEventListener('animationend',()=>{
    screen='dashboard';
    render();
  });
}

function todayDaily(){
  return state.daily[ymd()]||null;
}

function dashCta(){
  const d=todayDaily();
  if(!d||!d.completed) return '開始今日訓練';
  if(d.attacksLeft>0&&!d.hasBattled) return '進入 Battle!';
  return '今日已健打';
}

/* 公園 Dashboard */
function renderDashboard(){
  if(state.currentMonster && state.currentMonster.hp<=0){
    state.currentMonster=null;
    save();
  }

  const c=CHARS[state.profile.character];
  const m=state.currentMonster;
  const cta=dashCta();

  app.innerHTML=`
    <section class="screen dashboard">
      <img class="dash-logo" src="assets/logo/pumpchPark_logo.png">
      <img class="dash-slogan" src="assets/logo/loading_short.png">

      ${m?`
        <div class="monster-mini-wrap">
          <img class="monster-fire" src="assets/ui/fire.png">
          <img class="monster-mini" src="assets/monsters/${m.key}_1.png">
        </div>
        <div class="dash-monster-label">Lv${m.lv}. ${m.name}</div>
      `:''}

      <div class="dash-icons">
        <button class="dash-icon tap" data-go="calendar">
          <img src="assets/ui/calendar.png" width="75">
        </button>
        <button class="dash-icon tap" data-go="monthly">
          <img src="assets/ui/dumbbell.png" width="75">
        </button>
        <button class="dash-icon tap" data-go="book">
          <img src="assets/ui/book.png" width="75">
        </button>
      </div>

      <div class="dash-char-name"
        style="background-image:url('${c.buttonL}')">
        ${escapeHtml(state.profile.username)}${c.name}
      </div>
      <img class="dash-char" src="${c.img}">

      ${cta==='今日已健打'
        ? '<div class="main-cta completed-cta">今日已健打</div>'
        : `<button id="mainCta" class="main-cta tap">${cta}</button>`
      }
    </section>`;

  app.querySelectorAll('[data-go]').forEach(b=>{
    b.onclick=()=>go(b.dataset.go);
  });

  if(app.querySelector('#mainCta')){
    app.querySelector('#mainCta').onclick=()=>{
      const d=todayDaily();

      if(!d||!d.completed) return go('workout');
      if(d.attacksLeft>0&&!d.hasBattled) return go('battle');
    };
  }
}

/* 運動行事曆 */
function renderCalendar(){
  const y=calendarCursor.getFullYear();
  const m=calendarCursor.getMonth();
  const first=new Date(y,m,1);
  const last=new Date(y,m+1,0);

  let cells=[];
  const mondayOffset=(first.getDay()+6)%7;

  for(let i=0;i<mondayOffset;i++){
    cells.push({n:'',muted:true});
  }
  for(let n=1;n<=last.getDate();n++){
    cells.push({
      n,
      muted:false,
      date:ymd(new Date(y,m,n))
    });
  }
  while(cells.length%7){
    cells.push({n:'',muted:true});
  }

  const monthName=new Intl.DateTimeFormat(
    'en-US',{month:'long'}
  ).format(new Date(y,m,1)).toUpperCase();

  app.innerHTML=`
    <section class="screen calendar-screen">
      <div class="calendar-head figma-calendar-head">
        <button class="month-nav tap" id="prev">◀</button>
        <div class="month-label">${monthName} | ${y}</div>
        <button class="month-nav tap" id="next">▶</button>
      </div>

      <div class="calendar-content">
        <div class="weekdays">
          ${['MON.','TUE.','WED.','THU.','FRI.','SAT.','SUN.']
            .map(x=>`<div>${x}</div>`).join('')}
        </div>

        <div class="calendar-grid">
          ${cells.map(c=>{
            const today=c.date===ymd();
            const has=c.date&&state.workouts[c.date]?.length;
            return `
              <div class="day-cell
                ${c.muted?'muted':''}
                ${today?'today':''}
                ${has?'has-workout':''}">
                ${c.date
                  ? `<button data-date="${c.date}"><span>${c.n}</span></button>`
                  : ''}
              </div>`;
          }).join('')}
        </div>
      </div>

      <div class="second-level-footer">
        <button id="backPark" class="footer-btn tap">回到公園</button>
      </div>
    </section>`;

  app.querySelector('#backPark').onclick=()=>go('dashboard');
  app.querySelector('#prev').onclick=()=>{
    calendarCursor=new Date(y,m-1,1);
    renderCalendar();
  };
  app.querySelector('#next').onclick=()=>{
    calendarCursor=new Date(y,m+1,1);
    renderCalendar();
  };

  app.querySelectorAll('[data-date]').forEach(b=>{
    b.onclick=()=>{
      window.__selectedDate=b.dataset.date;
      go('dateDetail');
    };
  });
}

function workoutRow(w){
  return `
    <div class="workout-row">
      <strong>${escapeHtml(w.category)}｜${escapeHtml(w.exercise)}</strong>
      <small>
        ${w.category==='有氧'
          ? `${w.minutes} 分鐘`
          : `${w.weight||0}kg × ${w.reps||0} 次`}
      </small>
    </div>`;
}

function renderDateDetail(date){
  const list=state.workouts[date]||[];
  const d=new Date(date+'T00:00:00');

  const title=new Intl.DateTimeFormat(
    'en-US',{month:'long'}
  ).format(d).toUpperCase()+` . ${d.getDate()} | ${d.getFullYear()}`;

  app.innerHTML=`
    <section class="screen paper-screen">
      <div class="paper-header">
        <button class="back-btn tap" id="back">‹</button>
        <h1 class="paper-title">${title}</h1>
        <h2 class="paper-subtitle">當日訓練內容</h2>
      </div>
      <div class="rule"></div>
      ${list.length
        ? `<div class="date-detail-list">${list.map(workoutRow).join('')}</div>`
        : '<div class="empty-state">無訓練內容</div>'}
    </section>`;

  app.querySelector('#back').onclick=()=>go('calendar');
}

/* 保留原本訓練總覽，不新增統計 */
function renderMonthly(){
  const y=calendarCursor.getFullYear();
  const m=calendarCursor.getMonth();

  const monthName=new Intl.DateTimeFormat(
    'en-US',{month:'long'}
  ).format(new Date(y,m,1)).toUpperCase();

  app.innerHTML=`
    <section class="screen paper-screen second-level-paper">
      <div class="calendar-head overview-head">
        <button class="month-nav tap" id="prev">◀</button>
        <div class="month-label">${monthName} | ${y}</div>
        <button class="month-nav tap" id="next">▶</button>
      </div>
      <h2 class="center-section-title">訓練總覽</h2>
      <div class="rule"></div>
      <div class="monthly-copy">無訓練內容</div>
      <div class="second-level-footer">
        <button id="backPark" class="footer-btn tap">回到公園</button>
      </div>
    </section>`;

  app.querySelector('#backPark').onclick=()=>go('dashboard');
  app.querySelector('#prev').onclick=()=>{
    calendarCursor=new Date(y,m-1,1);
    renderMonthly();
  };
  app.querySelector('#next').onclick=()=>{
    calendarCursor=new Date(y,m+1,1);
    renderMonthly();
  };
}

/* 角色及怪物圖鑑 */
function renderBook(){
  const header=`
    <div class="book-topline">
      <button class="book-switch tap ${bookView==='characters'?'ghost-switch':''}"
        id="bookPrev" aria-label="上一頁圖鑑">◀</button>
      <div class="book-current-title">
        ${bookView==='characters'?'角色圖鑑':'怪物圖鑑'}
      </div>
      <button class="book-switch tap ${bookView==='monsters'?'ghost-switch':''}"
        id="bookNext" aria-label="下一頁圖鑑">▶</button>
    </div>`;

  let body='';

  if(bookView==='characters'){
    const order=['pig','worm','ghost'];

    body=`
      <div class="rule book-rule"></div>
      <div class="character-book-grid">
        ${order.map(k=>{
          const c=CHARS[k];
          const unlocked=state.unlockedChars.includes(k);

          return `
            <div class="book-card ${unlocked?'':'locked'}">
              <div class="book-img-wrap">
                <img class="book-img" src="${c.img}">
                ${unlocked?'':'<div class="lock-label">LOCKED</div>'}
              </div>
              <div class="book-name">${unlocked?c.name:'??'}</div>
            </div>`;
        }).join('')}
      </div>`;
  }else{
    body=`
      <div class="rule book-rule"></div>
      <div class="book-grid">
        ${MONSTERS.map(m=>{
          const unlocked=state.discovered.includes(m.key);
          return `
            <div class="book-card ${unlocked?'':'locked'}">
              <div class="book-img-wrap">
                <img class="book-img" src="assets/monsters/${m.key}_1.png">
                ${unlocked?'':'<div class="lock-label">LOCKED</div>'}
              </div>
              <div class="book-name">
                ${unlocked?`Lv${m.lv}. ${m.name}`:'??'}
              </div>
            </div>`;
        }).join('')}
      </div>`;
  }

  app.innerHTML=`
    <section class="screen paper-screen second-level-paper book-screen">
      ${header}
      <div class="book-scroll">${body}</div>
      <div class="second-level-footer">
        <button id="backPark" class="footer-btn tap">回到公園</button>
      </div>
    </section>`;

  app.querySelector('#backPark').onclick=()=>go('dashboard');

  app.querySelector('#bookPrev').onclick=()=>{
    if(bookView==='monsters'){
      bookView='characters';
      renderBook();
    }
  };

  app.querySelector('#bookNext').onclick=()=>{
    if(bookView==='characters'){
      bookView='monsters';
      renderBook();
    }
  };
}

/* 今日訓練 */
function renderWorkout(){
  const date=ymd();
  const list=state.workouts[date]||[];
  const d=new Date();

  const title=new Intl.DateTimeFormat(
    'en-US',{month:'long'}
  ).format(d).toUpperCase()+` . ${d.getDate()} | ${d.getFullYear()}`;

  const completed=todayDaily()?.completed;

  app.innerHTML=`
    <section class="screen paper-screen">
      <div class="paper-header">
        <h1 class="paper-title">${title}</h1>
        <h2 class="paper-subtitle">今日訓練內容</h2>
      </div>
      <div class="rule"></div>
      <div class="today-list">
        ${list.map(workoutRow).join('')}
        ${completed?'':`
          <button class="add-link tap" id="add">＋ 新增訓練內容</button>`}
      </div>

      <div class="workout-footer">
        <button id="footer" class="footer-btn ${list.length?'':'yellow'} tap">
          ${completed?'回到公園':(list.length?'完成今日訓練':'回到公園')}
        </button>
      </div>
    </section>`;

  if(app.querySelector('#add')){
    app.querySelector('#add').onclick=()=>go('addWorkout');
  }

  app.querySelector('#footer').onclick=()=>{
    if(completed||!list.length) return go('dashboard');
    completeTraining();
  };
}

/* 新增訓練內容 */
function renderAddWorkout(){
  const cats=Object.keys(EXERCISES);

  app.innerHTML=`
    <section class="screen modal-screen">
      <div class="add-popup">
        <div class="popup-heading">新增</div>

        <div class="field">
          <label>動作種類</label>
          <select id="cat">
            ${cats.map(c=>`<option>${c}</option>`).join('')}
          </select>
        </div>

        <div class="field">
          <label>動作名稱</label>
          <select id="exercise"></select>
        </div>

        <div class="field strength-field">
          <label>重量</label>
          <input id="weight" type="number" min="0" step="0.5" value="0">
        </div>

        <div class="field">
          <label id="repLabel">次數</label>
          <input id="reps" type="number" min="1" step="1" value="10">
        </div>

        <button id="done" class="modal-done tap">完成</button>
      </div>
    </section>`;

  const cat=app.querySelector('#cat');
  const exsel=app.querySelector('#exercise');
  const label=app.querySelector('#repLabel');
  const strength=app.querySelector('.strength-field');
  const reps=app.querySelector('#reps');

  function sync(){
    exsel.innerHTML=EXERCISES[cat.value]
      .map(x=>`<option>${escapeHtml(x)}</option>`).join('');

    const cardio=cat.value==='有氧';
    strength.classList.toggle('hidden',cardio);
    label.textContent=cardio?'分鐘':'次數';
    reps.value=cardio?'40':'10';
  }

  cat.onchange=sync;
  sync();

  app.querySelector('#done').onclick=()=>{
    const w={
      category:cat.value,
      exercise:exsel.value,
      createdAt:new Date().toISOString()
    };

    if(cat.value==='有氧'){
      w.minutes=Math.max(1,Number(reps.value)||0);
    }else{
      w.weight=Math.max(0,Number(app.querySelector('#weight').value)||0);
      w.reps=Math.max(1,Number(reps.value)||1);
    }

    (state.workouts[ymd()] ||= []).push(w);
    save();
    go('workout');
  };
}

/* 計算攻擊次數 */
function completeTraining(){
  const date=ymd();
  const list=state.workouts[date]||[];

  const strengthSets=list.filter(x=>x.category!=='有氧').length;

  const cardioMinutes=list
    .filter(x=>x.category==='有氧')
    .reduce((a,x)=>a+(Number(x.minutes)||0),0);

  let attacks=0;

  if(strengthSets>=10) attacks=4;
  else if(strengthSets>=7) attacks=3;
  else if(strengthSets>=5) attacks=2;
  else if(strengthSets>=4) attacks=1;

  if(cardioMinutes>=40) attacks+=1;

  const valid=strengthSets>=4||cardioMinutes>=40;

  const previousValid=state.validDates.length
    ? state.validDates[state.validDates.length-1]
    : null;

  let inactivityDays=0;

  if(previousValid){
    inactivityDays=Math.floor(
      (new Date(date)-new Date(previousValid))/86400000
    );
  }

  if(valid&&!state.validDates.includes(date)){
    state.validDates.push(date);
  }

  state.daily[date]={
    completed:true,
    strengthSets,
    cardioMinutes,
    attackCount:attacks,
    attacksLeft:attacks,
    hasBattled:false,
    valid,
    inactivityDays
  };

  updateCharUnlocks();
  save();
  go('settlement');
}

/* 角色解鎖 */
function updateCharUnlocks(){
  const n=state.validDates.length;
  const order=['pig','worm','ghost'];

  if(n>=10){
    const second=order.find(x=>!state.unlockedChars.includes(x));
    if(second)state.unlockedChars.push(second);
  }

  if(n>=30){
    order.forEach(x=>{
      if(!state.unlockedChars.includes(x)){
        state.unlockedChars.push(x);
      }
    });
  }
}

/* 運動結算 */
function renderSettlement(){
  const d=todayDaily();

  app.innerHTML=`
    <section class="screen modal-screen">
      <div class="settlement">
        <h2>熱量健打結算</h2>
        <p>獲得可攻擊次數：</p>
        <div class="attack-count">${d?.attackCount||0}次</div>
        <button id="enter" class="tap">
          ${(d?.attackCount||0)>0?'進入 Battle!':'回到公園'}
        </button>
      </div>
    </section>`;

  app.querySelector('#enter').onclick=()=>{
    if((d?.attackCount||0)>0){
      ensureMonster();
      go('battle');
    }else{
      go('dashboard');
    }
  };
}

/* 怪物隨機出現 */
function weightedMonster(){
  let pool=MONSTERS.filter(m=>m.lv<10||state.validDates.length>=30);
  let total=pool.reduce((a,m)=>a+m.weight,0);
  let r=Math.random()*total;

  for(const m of pool){
    r-=m.weight;
    if(r<=0)return m;
  }

  return pool[0];
}

function ensureMonster(){
  if(state.currentMonster?.hp<=0){
    state.currentMonster=null;
    save();
  }

  if(state.currentMonster){
    preloadMonsterStates(state.currentMonster.key);
    return;
  }

  const m=weightedMonster();

  state.currentMonster={
    key:m.key,
    lv:m.lv,
    name:m.name,
    maxHp:m.lv+1,
    hp:m.lv+1
  };

  if(!state.discovered.includes(m.key)){
    state.discovered.push(m.key);
  }

  preloadMonsterStates(m.key);
  save();
}

/* 隨機選擇角色招式 */
function chooseSkill(){
  const c=CHARS[state.profile.character];
  const d=todayDaily();

  if(
    (d?.inactivityDays||0)>=SKILL_RULES.inactivityDays &&
    Math.random()<SKILL_RULES.emptyChance
  ){
    return {
      name:c.empty,
      damage:0,
      type:'empty'
    };
  }

  if(
    state.validDates.length>=SKILL_RULES.ultimateUnlockValidDays &&
    Math.random()<SKILL_RULES.ultimateChance
  ){
    return {
      name:c.ultimate,
      damage:1,
      type:'ultimate'
    };
  }

  return {
    name:c.normal[Math.floor(Math.random()*c.normal.length)],
    damage:1,
    type:'normal'
  };
}

/* 戰鬥主畫面 */
function renderBattle(){

  if(!battleTransient.victory){
    ensureMonster();
  }

  const m=state.currentMonster;
  const d=todayDaily();

  if(!m||!d)return go('dashboard');

  const ratio=Math.max(0,m.hp/m.maxHp);

  if(
    !battleTransient.victory &&
    d.attacksLeft>0 &&
    !battleTransient.pendingSkill
  ){
    battleTransient.pendingSkill=chooseSkill();
  }

  preloadSkill(
    state.profile.character,
    battleTransient.pendingSkill
  );

  const actionLabel=battleTransient.victory
    ? (d.attacksLeft>0?'下一隻怪物':'回到公園')
    : (d.attacksLeft>0
      ? (battleTransient.pendingSkill?.name||'攻擊！')
      : '回到公園');

  app.innerHTML=`
    <section class="screen battle-screen">
      <img class="battle-title-img" src="assets/logo/battle.png">

      <div class="nameplate">
        <img class="nameplate-base" src="assets/ui/name.png">
        <div class="nameplate-fill" style="width:${ratio*100}%">
          <img src="assets/ui/name.png">
        </div>
        <div class="monster-name">Lv${m.lv}. ${m.name}</div>
      </div>

      <img class="battle-fire" src="assets/ui/fire.png">

      <img id="monster" class="battle-monster"
        src="assets/monsters/${m.key}_${battleTransient.victory?3:1}.png">

      ${battleTransient.victory
        ? '<img class="victory-img" src="assets/logo/victory.png">'
        : ''}

      <div class="remaining">剩餘次數：${d.attacksLeft}次</div>

      <button id="attack" class="battle-action tap">
        ${escapeHtml(actionLabel)}
      </button>

      <div id="toast" class="toast"></div>
    </section>`;

  app.querySelector('#attack').onclick=()=>{

    if(battleTransient.attacking)return;

    if(battleTransient.victory){

      battleTransient={
        victory:false,
        skill:'',
        pendingSkill:null,
        attacking:false
      };

      state.currentMonster=null;
      save();

      if(d.attacksLeft>0){
        ensureMonster();
        renderBattle();
      }else{
        d.hasBattled=true;
        save();
        go('dashboard');
      }

      return;
    }

    if(d.attacksLeft<=0){
      d.hasBattled=true;
      save();
      go('dashboard');
      return;
    }

    performAttack();
  };
}

/* 三階段攻擊動畫 */
async function playAttackAnimation(character,skill){

  const scene=app.querySelector('.battle-screen');

  if(!scene)return false;

  const frames=attackFrames(character,skill.name);

  if(!frames.length)return false;

  const ready=await Promise.race([
    Promise.all(frames.map(preloadSprite)),
    new Promise(resolve=>setTimeout(()=>resolve(null),4000))
  ]);

  if(
    !ready ||
    !ready.every(Boolean) ||
    screen!=='battle' ||
    !scene.isConnected
  ){
    return false;
  }

  const stage=document.createElement('div');
  stage.className='attack-animation';
  stage.setAttribute('role','img');
  stage.setAttribute('aria-label',skill.name);

  const frame=document.createElement('img');
  frame.className='attack-animation-frame';
  frame.alt=skill.name;
  frame.src=assetUrl(frames[0]);

  stage.appendChild(frame);
  scene.appendChild(stage);

  try{
    for(let i=0;i<frames.length;i++){

      if(screen!=='battle'||!scene.isConnected){
        return false;
      }

      stage.dataset.phase=String(i+1);
      frame.src=assetUrl(frames[i]);

      await sleep(ATTACK_PHASE_MS[i]);
    }
  }finally{
    stage.remove();
  }

  return true;
}

/* 執行攻擊及怪物受擊效果 */
async function performAttack(){

  const d=todayDaily();
  const m=state.currentMonster;

  if(
    !d ||
    !m ||
    battleTransient.attacking ||
    battleTransient.victory ||
    d.attacksLeft<=0
  ){
    return;
  }

  battleTransient.attacking=true;

  const button=app.querySelector('#attack');

  if(button)button.disabled=true;

  const skill=battleTransient.pendingSkill||chooseSkill();

  battleTransient.pendingSkill=null;

  await playAttackAnimation(
    state.profile.character,
    skill
  );

  if(screen!=='battle'||state.currentMonster!==m){
    battleTransient.attacking=false;
    return;
  }

  d.attacksLeft=Math.max(0,d.attacksLeft-1);
  battleTransient.skill=skill.name;

  if(skill.damage>0){
    m.hp=Math.max(0,m.hp-skill.damage);
  }

  save();

  const newHpRatio=Math.max(0,m.hp/m.maxHp);
  const nameFill=app.querySelector('.nameplate-fill');

  if(nameFill){
    nameFill.style.width=`${newHpRatio*100}%`;
  }

  const remaining=app.querySelector('.remaining');

  if(remaining){
    remaining.textContent=`剩餘次數：${d.attacksLeft}次`;
  }

  if(skill.damage>0){

    const img=app.querySelector('#monster');

    const hurtSrc=`assets/monsters/${m.key}_2.png`;

    const hurtReady=await Promise.race([
      preloadSprite(hurtSrc),
      sleep(2000).then(()=>false)
    ]);

    if(screen!=='battle'||state.currentMonster!==m){
      battleTransient.attacking=false;
      return;
    }

    if(img){
      if(hurtReady){
        img.src=assetUrl(hurtSrc);
      }
      img.classList.add('hit');
    }

  }else{

    /* 空招：顯示 MISS，不扣除怪物血量 */
    const toast=app.querySelector('#toast');

    if(toast){
      toast.textContent='MISS';
      toast.classList.add('show','miss-toast');
    }
  }

  await sleep(HIT_MS);

  if(screen!=='battle'||state.currentMonster!==m){
    battleTransient.attacking=false;
    return;
  }

  if(m.hp<=0){

    await Promise.race([
      preloadSprite(`assets/monsters/${m.key}_3.png`),
      sleep(2000)
    ]);

    battleTransient.victory=true;
    battleTransient.pendingSkill=null;

  }else{

    battleTransient.pendingSkill=d.attacksLeft>0
      ? chooseSkill()
      : null;

    if(d.attacksLeft<=0){
      d.hasBattled=true;
    }
  }

  battleTransient.attacking=false;

  save();
  renderBattle();
}

render();
})();
