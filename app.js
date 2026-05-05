const titles = {
  onboarding: '登入 / 選擇角色',
  auth: '註冊 / 登入',
  providerRole: '供給端身份選擇',
  providerProfile: '供給端角色建檔',
  home: '運動許願池',
  locationPrompt: '定位授權',
  storyPrompt: '寫下願望故事',
  storyDetail: '願望故事',
  wishType: '選擇你的願望',
  wishForm: '選擇題式許願',
  results: 'AI 推薦結果',
  detail: '方案詳情',
  booking: '預約確認',
  success: '預約成功',
  memberProfile: '會員資料',
  records: '我的許願紀錄',
  reviewForm: '留下評價',
  provider: '主辦端機會看板',
  providerCreate: '承接熱門願望'
};

const subs = {
  onboarding: 'Welcome',
  auth: 'Sign in / Sign up',
  providerRole: 'Provider Role',
  providerProfile: 'Provider Profile',
  memberProfile: 'Member Profile',
  reviewForm: 'Trust Loop',
  provider: 'Provider Dashboard',
  providerCreate: 'Wish Opportunity',
  default: 'Sports Wish Pool'
};

function getHeatStatus(score) {
  if (score >= 85) return '已達啟動門檻';
  if (score >= 65) return '接近成局';
  if (score >= 40) return '累積中';
  return '尚在暖身';
}

const storyRanking = [
  {
    title: '想幫孩子找到真正喜歡的籃球活動',
    author: '新竹家長 A',
    views: 1284,
    tag: '親子活動',
    cover: '🏀',
    demandHeat: 88,
    supplyHeat: 74,
    matchHeat: 82,
    excerpt: '希望孩子不是只去上課，而是真正喜歡運動、願意持續參與。',
    content: '我一直想幫孩子找到一個真正願意持續參加的籃球活動。不是只上幾堂體驗課就結束，而是能兼顧樂趣、基礎訓練與人際互動。若平台能聚集足夠多有相同需求的家庭，也許就有機會促成更穩定的方案。'
  },
  {
    title: '公司想辦一場有參與感的運動日',
    author: '企業人資 B',
    views: 1036,
    tag: '企業活動',
    cover: '🎉',
    demandHeat: 79,
    supplyHeat: 68,
    matchHeat: 73,
    excerpt: '我們不想再辦制式化康樂活動，而是想規劃一場讓員工真的願意參加的運動日。',
    content: '公司每年都會安排活動，但員工常覺得流於形式。我希望這次能規劃成真正有參與感的企業運動日，包含團隊合作、簡單上手的運動關卡與適合不同年齡層的設計。'
  },
  {
    title: '希望新竹可以有更多初學者羽球比賽',
    author: '上班族 C',
    views: 912,
    tag: '比賽願望',
    cover: '🏸',
    demandHeat: 94,
    supplyHeat: 42,
    matchHeat: 86,
    excerpt: '很多人想參加比賽，但正式賽事門檻太高，如果有入門型比賽，應該會有不少人願意報名。',
    content: '我很喜歡打羽球，但一直找不到適合初學者的比賽。若平台可以先收集想參加的人，再媒合場地、裁判與主辦單位，等熱度到一定程度再啟動賽事，會很有價值。'
  },
  {
    title: '希望社區有適合長者的防跌肌力課',
    author: '社區照護者 D',
    views: 768,
    tag: '銀髮健康',
    cover: '🧓',
    demandHeat: 83,
    supplyHeat: 58,
    matchHeat: 72,
    excerpt: '長輩需要的不只是散步，而是安全、有陪伴、能降低跌倒風險的體適能訓練。',
    content: '家裡長輩年紀漸長後，最擔心的是跌倒與肌力流失。希望社區附近能有專為銀髮族設計的防跌肌力課，強度不要太高，但要有教練協助、動作安全、可以持續追蹤進步。若有足夠多家庭與社區住戶有相同需求，平台就能媒合教練、場地與合適時段。'
  },
  {
    title: '想和毛孩一起參加寵物友善戶外活動',
    author: '毛孩飼主 E',
    views: 684,
    tag: '毛孩活動',
    cover: '🐾',
    demandHeat: 77,
    supplyHeat: 46,
    matchHeat: 64,
    excerpt: '希望有安全、寵物友善、能讓飼主和狗狗一起活動的戶外運動聚會。',
    content: '平常很想帶狗狗一起運動，但一般路跑或戶外活動不一定適合毛孩。希望能有寵物友善的共跑路線、補水點、休息區與基本安全規劃，讓飼主和狗狗都能安心參加。若平台可以先聚集有興趣的飼主，再媒合場地、活動執行與寵物友善合作夥伴，應該能形成新的長尾運動需求。'
  }
];

const recommendations = [
  {
    title: '新手肌力入門小班',
    type: '課程',
    match: 96,
    location: '新竹東區｜愛瘋運動',
    time: '週二 / 週四 19:30',
    price: 'NT$ 650 / 堂',
    coach: 'Kevin 教練',
    tags: ['增肌', '姿勢矯正', '小班制']
  },
  {
    title: '親子籃球啟蒙課',
    type: '課程',
    match: 91,
    location: '竹北運動中心',
    time: '週六 10:30',
    price: 'NT$ 500 / 堂',
    coach: 'Chris 教練',
    tags: ['親子', '協調性', '兒童運動']
  },
  {
    title: '銀髮健康體適能',
    type: '課程',
    match: 88,
    location: '新竹市區教室',
    time: '週三 14:00',
    price: 'NT$ 450 / 堂',
    coach: 'May 老師',
    tags: ['銀髮', '平衡', '安全訓練']
  }
];

const ecosystemServices = [
  {
    type: '住宿',
    name: '竹北運動旅宿',
    desc: '適合早場比賽前一晚入住，提供運動裝備寄放。',
    meta: '距場館 8 分鐘'
  },
  {
    type: '餐飲',
    name: '賽後能量餐盒',
    desc: '高蛋白輕食與親子友善餐點，可配合活動時段預訂。',
    meta: '報名者 9 折'
  },
  {
    type: '旅遊',
    name: '新竹半日輕旅行',
    desc: '活動後可接續城市散步、親子景點與戶外行程。',
    meta: '適用週末活動'
  },
  {
    type: '名產',
    name: '在地伴手禮組',
    desc: '合作店家提供賽後取貨，適合外縣市參與者。',
    meta: '場館取貨'
  },
  {
    type: '保險',
    name: '活動安心保障',
    desc: '針對課程、活動與比賽情境的短期意外保障。',
    meta: '一鍵加購'
  }
];

const resultFlows = {
  '想參加活動': {
    notice: '🎟️ 已依地點、時間與活動偏好找出適合參加的活動',
    items: [
      {
        title: '竹北親子籃球體驗日',
        type: '活動推薦',
        match: 93,
        location: '竹北運動中心',
        time: '週六 10:00–12:00',
        audience: '親子家庭、國小低中年級、運動初學者',
        demandHeat: 82,
        supplyHeat: 68,
        tags: ['親子', '籃球', '初學友善']
      },
      {
        title: '新竹企業運動交流日',
        type: '活動推薦',
        match: 88,
        location: '新竹市多功能運動館',
        time: '週五 14:00–17:00',
        audience: '企業團隊、部門共創、想提升參與感的人資',
        demandHeat: 76,
        supplyHeat: 72,
        tags: ['企業活動', '團隊合作', '低門檻']
      }
    ]
  },
  '想參加比賽': {
    notice: '🏅 已依程度、報名條件與賽事時間找出適合參加的比賽',
    items: [
      {
        title: '新竹初學者羽球交流賽',
        type: '比賽推薦',
        match: 95,
        level: '初階組 / 新手友善 / 不限性別',
        eligibility: '可單人報名，由平台協助配對；需具基本發球與計分概念',
        time: '週日 09:00–16:00',
        demandHeat: 94,
        supplyHeat: 42,
        tags: ['羽球', '初階組', '可單人報名']
      },
      {
        title: '竹北三對三籃球社群賽',
        type: '比賽推薦',
        match: 86,
        level: '休閒組 / 社群組 / 分級賽制',
        eligibility: '每隊 3–5 人，適合一般愛好者與朋友組隊參加',
        time: '週六 13:00–18:00',
        demandHeat: 81,
        supplyHeat: 66,
        tags: ['籃球', '3v3', '休閒賽']
      }
    ]
  },
  '想辦活動': {
    notice: '🎉 已依活動目標與預算整理可媒合資源與需求熱度',
    resources: [
      {
        title: '教練資源',
        provider: 'Kevin 教練團隊',
        support: '籃球啟蒙、肌力暖身、親子互動關卡設計',
        demandHeat: 84,
        tags: ['教練', '活動帶領', '親子友善']
      },
      {
        title: '場地資源',
        provider: '竹北運動中心',
        support: '半日場租、多功能球場、基本音響與報到動線',
        demandHeat: 78,
        tags: ['場地', '週末檔期', '室內空間']
      },
      {
        title: '活動執行支援',
        provider: 'Sports Wish Pool 執行夥伴',
        support: '報名頁、通知參與者、現場流程與工作人員配置',
        demandHeat: 81,
        tags: ['執行支援', '報名管理', '現場流程']
      }
    ]
  },
  '想辦比賽': {
    notice: '🏆 已依賽事規模與成局條件整理可媒合資源與承接建議',
    resources: [
      {
        title: '裁判媒合',
        provider: '新竹羽球裁判群',
        support: '初階賽制執裁、計分規則說明、賽前注意事項',
        matchHeat: 86,
        condition: '至少 32 位參賽者或 16 組雙打完成預報名',
        suggestion: '目前需求高、供給偏低，建議先開放預報名測試成局速度。',
        tags: ['裁判', '羽球', '初階賽制']
      },
      {
        title: '場地媒合',
        provider: '竹北羽球館',
        support: '4 面場地、週末單日檔期、報到與候賽區安排',
        matchHeat: 79,
        condition: '預估需 4 面場地、6 小時檔期與至少 2 名工作人員',
        suggestion: '可先鎖定週末單日，降低場租風險並提高參賽轉換。',
        tags: ['場地', '週末單日', '候賽區']
      },
      {
        title: '賽務支援',
        provider: 'Sports Wish Pool 賽務夥伴',
        support: '賽程表、報名名單、現場叫號、成績紀錄',
        matchHeat: 83,
        condition: '報名與分級資料完整後，可產出基本賽程與現場流程',
        suggestion: '建議先以初階組作為第一波承接，後續再擴充分級。',
        tags: ['賽務', '賽程', '現場執行']
      }
    ]
  }
};

const memberProfile = {
  nickname: '運科人',
  area: '新竹市東區 / 竹北生活圈',
  favoriteSports: ['籃球', '羽球', '肌力訓練'],
  notifications: '熱度達標、推薦更新、預約提醒',
  wishCount: 12
};

let currentScreen = 'onboarding';
let historyStack = [];
let selectedType = '找課程';
let selectedItem = recommendations[0];
let selectedStory = storyRanking[0];
let locationGranted = false;
let providerRole = 'coach';
let isLoggedIn = false;
let pendingAuthAction = null;
let reviewSubmitted = false;
let reviewRatings = {
  organizer: 0,
  venue: 0,
  staff: 0,
  ecosystem: 0
};
let wearableSync = {
  appleHealth: false,
  garminConnect: false
};
let wishCoins = 120;
const reviewRewardCoins = 50;
let reviewRewardGranted = false;
let wishAnswersByType = {};

function setNav(active) {
  document.querySelectorAll('.nav-btn').forEach(el => {
    el.classList.remove('active');
    el.classList.remove('provider-active');
  });
  const map = {
    home: 'nav-home',
    results: 'nav-results',
    provider: 'nav-provider',
    memberProfile: 'nav-records',
    records: 'nav-records'
  };
  if (map[active]) {
    const el = document.getElementById(map[active]);
    if (active === 'provider') el.classList.add('provider-active');
    else el.classList.add('active');
  }
}

function go(screen, resetHistory = false, data = null) {
  if (!resetHistory) historyStack.push(currentScreen);
  else historyStack = [];
  currentScreen = screen;
  applyRouteData(data);
  render();
}

function applyRouteData(data) {
  if (data && data.type) selectedType = data.type;
  if (data && data.item) selectedItem = data.item;
  if (data && data.story) selectedStory = data.story;
  if (data && data.providerRole) providerRole = data.providerRole;
}

function requireAuth(screen, data = null, resetAfterAuth = false) {
  if (isLoggedIn) {
    go(screen, resetAfterAuth, data);
    return;
  }
  pendingAuthAction = { screen, data, resetAfterAuth };
  go('auth');
}

function completeAuth(screen = null, data = null, resetAfterAuth = null) {
  isLoggedIn = true;
  const action = screen
    ? { screen, data, resetAfterAuth: resetAfterAuth === null ? true : resetAfterAuth }
    : (pendingAuthAction || { screen: 'memberProfile', data: null, resetAfterAuth: true });
  pendingAuthAction = null;
  if (action.resetAfterAuth) historyStack = [];
  currentScreen = action.screen;
  applyRouteData(action.data);
  render();
}

function goBack() {
  if (historyStack.length > 0) {
    currentScreen = historyStack.pop();
    render();
  }
}

function goBackOr(fallbackScreen) {
  if (historyStack.length > 0) {
    goBack();
  } else {
    go(fallbackScreen, true);
  }
}

function getWishTypeFromStory(story) {
  const text = `${story.tag || ''} ${story.title || ''} ${story.excerpt || ''} ${story.content || ''}`;
  if (text.includes('比賽') || text.includes('賽事')) return '想參加比賽';
  if (
    text.includes('活動') ||
    text.includes('親子') ||
    text.includes('企業') ||
    text.includes('銀髮') ||
    text.includes('長者') ||
    text.includes('毛孩') ||
    text.includes('寵物')
  ) return '想參加活動';
  return null;
}

function wantSameWish(story) {
  const wishType = getWishTypeFromStory(story);
  if (!wishType) {
    go('wishType');
    return;
  }
  go('wishForm', false, { type: wishType });
}

function toggleWearableSync(device) {
  wearableSync[device] = !wearableSync[device];
  render();
}

function setReviewRating(category, rating) {
  reviewRatings[category] = rating;
  render();
}

function getReviewSummary() {
  return [
    ['主辦', reviewRatings.organizer],
    ['場地', reviewRatings.venue],
    ['教練/裁判', reviewRatings.staff],
    ['生態圈', reviewRatings.ecosystem]
  ].map(item => `${item[0]} ${item[1]} 星`).join(' · ');
}

function fillMissingReviewRatings() {
  Object.keys(reviewRatings).forEach(key => {
    if (reviewRatings[key] === 0) reviewRatings[key] = 5;
  });
}

function submitReview() {
  fillMissingReviewRatings();
  reviewSubmitted = true;
  if (!reviewRewardGranted) {
    wishCoins += reviewRewardCoins;
    reviewRewardGranted = true;
  }
  go('records', true);
}

function renderRatingRow(category, label, hint) {
  return `
    <div class="form-row" style="align-items:flex-start; margin-top:12px;">
      <div>
        <div class="tile-title" style="margin:0; font-size:15px;">${label}</div>
        <div class="tile-desc">${hint}</div>
        <div class="small" style="margin-top:8px;">${reviewRatings[category] > 0 ? `目前評分：${reviewRatings[category]} 星` : '請選擇 1～5 星'}</div>
      </div>
      <div style="display:flex; gap:1px; flex:0 0 auto;">
        ${[1, 2, 3, 4, 5].map(star => `
          <button style="border:none; background:transparent; color:${star <= reviewRatings[category] ? '#f59e0b' : '#cbd5e1'}; font-size:22px; line-height:1; padding:0 1px; cursor:pointer;" onclick="setReviewRating('${category}', ${star})">★</button>
        `).join('')}
      </div>
    </div>
  `;
}

function renderDemoHint(title, desc, tags = []) {
  return `
    <div class="card">
      <div class="section-title">
        <span>${title}</span>
        <span class="linkish">Demo 亮點</span>
      </div>
      <div class="muted" style="line-height:1.78; margin-top:8px;">${desc}</div>
      ${tags.length ? `
        <div class="tags" style="margin-top:12px;">
          ${tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

function getWishQuestionConfig(type) {
  const defaultAreas = locationGranted
    ? ['定位附近', '新竹市區', '竹北生活圈', '新豐 / 湖口', '其他']
    : ['新竹市區', '竹北生活圈', '新豐 / 湖口', '桃竹通勤圈', '其他'];

  const map = {
    '找課程': {
      sport: ['健身', '羽球', '籃球', '跑步', '瑜伽', '其他'],
      level: ['新手體驗', '一般愛好', '固定訓練', '進階競技'],
      time: ['平日白天', '平日晚上', '週末上午', '週末下午'],
      area: defaultAreas,
      defaults: {
        sport: '健身',
        level: '一般愛好',
        time: '平日晚上',
        area: locationGranted ? '定位附近' : '新竹市區'
      },
      noteLabel: '補充說明',
      notePlaceholder: '例如：希望同程度一起上課，不想一開始強度太高。',
      noteValue: '希望課程不要太制式，能依我的體能狀態調整強度。'
    },
    '想參加活動': {
      sport: ['羽球', '籃球', '跑步', '健身', '親子活動', '其他'],
      level: ['新手體驗', '一般愛好', '固定訓練', '進階競技'],
      time: ['平日白天', '平日晚上', '週末上午', '週末下午'],
      area: defaultAreas,
      defaults: {
        sport: '親子活動',
        level: '新手體驗',
        time: '週末上午',
        area: locationGranted ? '定位附近' : '竹北生活圈'
      },
      noteLabel: '補充說明',
      notePlaceholder: '例如：希望氣氛輕鬆、也適合和家人或朋友一起參加。',
      noteValue: '希望活動氣氛輕鬆、適合初學者，也能和朋友或家人一起參加。'
    },
    '想參加比賽': {
      sport: ['羽球', '籃球', '網球', '跑步', '桌球', '其他'],
      level: ['新手體驗', '一般愛好', '固定訓練', '進階競技'],
      time: ['平日白天', '平日晚上', '週末上午', '週末下午'],
      area: defaultAreas,
      defaults: {
        sport: '羽球',
        level: '一般愛好',
        time: '週末上午',
        area: locationGranted ? '定位附近' : '新竹市區'
      },
      noteLabel: '補充說明',
      notePlaceholder: '例如：希望是分級清楚、流程友善、適合第一次參賽的比賽。',
      noteValue: '希望比賽程度不要過高，適合一般愛好者參與。'
    },
    '想辦活動': {
      sport: ['親子活動', '企業運動日', '銀髮健康', '毛孩活動', '品牌體驗', '其他'],
      level: ['新手體驗', '一般愛好', '固定訓練', '進階競技'],
      time: ['平日白天', '平日晚上', '週末上午', '週末下午'],
      area: defaultAreas,
      defaults: {
        sport: '企業運動日',
        level: '新手體驗',
        time: '週末上午',
        area: locationGranted ? '定位附近' : '竹北生活圈'
      },
      noteLabel: '補充說明',
      notePlaceholder: '例如：希望平台協助媒合場地、教練與活動執行人力。',
      noteValue: '希望平台能協助媒合場地、教練與執行人力。'
    },
    '想辦比賽': {
      sport: ['羽球', '籃球', '網球', '跑步', '桌球', '其他'],
      level: ['新手體驗', '一般愛好', '固定訓練', '進階競技'],
      time: ['平日白天', '平日晚上', '週末上午', '週末下午'],
      area: defaultAreas,
      defaults: {
        sport: '羽球',
        level: '一般愛好',
        time: '週末上午',
        area: locationGranted ? '定位附近' : '新竹市區'
      },
      noteLabel: '補充說明',
      notePlaceholder: '例如：希望先確認參賽熱度，再媒合裁判、場地與賽務資源。',
      noteValue: '希望平台協助確認市場熱度是否達標，並同步媒合場地、裁判、工作人員與參賽隊伍。'
    }
  };

  return map[type] || null;
}

function getWishAnswers(type) {
  const config = getWishQuestionConfig(type);
  if (!config) return null;
  if (!wishAnswersByType[type]) {
    wishAnswersByType[type] = {
      sport: config.defaults.sport,
      level: config.defaults.level,
      time: config.defaults.time,
      area: config.defaults.area
    };
  }
  return wishAnswersByType[type];
}

function setWishAnswer(field, value) {
  const answers = getWishAnswers(selectedType);
  if (!answers) return;
  answers[field] = value;
  render();
}

function renderWishQuestion(title, field, options, answers, hint = '') {
  return `
    <div class="card" style="border:1px solid rgba(49,94,251,.16);">
      <div class="section-title">
        <span style="font-size:17px;">${title}</span>
        ${hint ? `<span class="linkish">${hint}</span>` : ''}
      </div>
      <div class="grid-2" style="margin-top:12px; margin-bottom:0;">
        ${options.map(option => `
          <button
            class="${answers[field] === option ? 'primary-btn' : 'secondary-btn'}"
            style="height:auto; min-height:48px; padding:10px 12px; border-radius:16px; font-size:14px; line-height:1.35;"
            onclick="setWishAnswer('${field}', '${option}')"
          >${option}</button>
        `).join('')}
      </div>
    </div>
  `;
}

function getFormConfig(type) {
  const base = {
    title1: '地點',
    value1: locationGranted ? '依定位推估：新竹市東區，車程 20 分鐘內' : '請手動選擇地區',
    title2: '可上課時間',
    value2: '平日晚上、週六上午',
    title3: '需求目標',
    value3: '增肌、減脂、改善姿勢',
    title4: '預算',
    value4: '每堂 NT$ 400–800',
    note: '希望課程不要太制式，能依我的體能狀態調整強度。'
  };

  const map = {
    '想參加活動': {
      title1: '活動地區',
      value1: locationGranted ? '依定位推估：新竹 / 竹北生活圈' : '請手動選擇活動區域',
      title2: '可參加時間',
      value2: '週末白天、國定假日',
      title3: '活動偏好',
      value3: '親子、體驗型、互動感高',
      title4: '預算',
      value4: '每人 NT$ 300–1,200',
      note: '希望活動氣氛輕鬆、適合初學者，也能和朋友或家人一起參加。'
    },
    '想參加比賽': {
      title1: '比賽地區',
      value1: locationGranted ? '依定位推估：新竹縣市優先' : '請手動選擇比賽區域',
      title2: '可參賽時間',
      value2: '週末、寒暑假',
      title3: '比賽需求',
      value3: '初階組、分級清楚、流程完整',
      title4: '報名預算',
      value4: '每人 / 每隊 NT$ 500–3,000',
      note: '希望比賽程度不要過高，適合一般愛好者參與。'
    },
    '想辦活動': {
      title1: '活動地點',
      value1: locationGranted ? '依定位推估：新竹市區 / 竹北可辦理' : '請手動選擇活動地區',
      title2: '預計時間',
      value2: '暑假、週末、企業指定時段',
      title3: '活動目標',
      value3: '親子互動、品牌體驗、企業凝聚',
      title4: '總預算',
      value4: 'NT$ 20,000–80,000',
      note: '希望平台能協助媒合場地、教練與執行人力。'
    },
    '想辦比賽': {
      title1: '比賽地點',
      value1: locationGranted ? '依定位推估：新竹縣市場館優先' : '請手動選擇比賽地區',
      title2: '預計賽期',
      value2: '週末單日、連續兩日或暑假檔期',
      title3: '賽事需求',
      value3: '賽程規劃、裁判配置、現場執行',
      title4: '總預算',
      value4: 'NT$ 50,000–200,000',
      note: '希望平台協助確認市場熱度是否達標，並同步媒合場地、裁判、工作人員與參賽隊伍。'
    }
  };

  return Object.assign({}, base, map[type] || {});
}

function renderPool(story, large = false) {
  const hot = story.matchHeat >= 85 ? 'hot' : '';
  const cta = getPoolCTA(story);
  return `
    <div class="pool-card">
      <div class="wish-pool ${large ? 'large' : 'small'}">
        <div class="pool-water ${hot}" style="height:${story.matchHeat}%;">
          <div class="pool-wave"></div>
        </div>
        <div class="pool-content">
          <div class="pool-label">許願池滿水位</div>
          <div class="pool-percent">${story.matchHeat}%</div>
          <div class="pool-status">${getHeatStatus(story.matchHeat)}</div>
          ${cta ? `
            <div class="pool-cta-inline ${cta.emphasisClass}">
              <div class="pool-cta-copy">
                <div class="pool-cta-title">${cta.title}</div>
                <div class="pool-cta-desc">${cta.desc}</div>
              </div>
              <button
                class="${cta.buttonClass} pool-cta-btn"
                onclick="event.stopPropagation()"
              >${cta.buttonLabel}</button>
            </div>
          ` : ''}
        </div>
      </div>
      <div class="pool-breakdown">
        <span class="heat-pill"><span class="heat-dot demand"></span>需求注水 ${story.demandHeat}%</span>
        <span class="heat-pill"><span class="heat-dot supply"></span>供給注水 ${story.supplyHeat}%</span>
      </div>
      ${cta ? `
        <div class="pool-cta-strip ${cta.emphasisClass}">
          <div>
            <div class="pool-cta-strip-title">${cta.title}</div>
            <div class="pool-cta-strip-desc">${cta.shortDesc}</div>
          </div>
          <button class="${cta.buttonClass} pool-cta-strip-btn" onclick="event.stopPropagation()">${cta.buttonLabel}</button>
        </div>
      ` : ''}
    </div>
  `;
}

function getPoolCTA(story) {
  if (story.matchHeat < 70) return null;

  const text = `${story.tag || ''} ${story.title || ''} ${story.excerpt || ''}`;
  const isCompetition = text.includes('比賽') || text.includes('賽事');

  if (story.matchHeat >= 85) {
    return {
      title: isCompetition ? '再差 1 組即可成局' : '還差 2 人即可解鎖開團',
      desc: '熱度池已接近滿水位，現在分享給朋友或社群，最容易把這個願望推到正式成局。',
      shortDesc: '現在邀請朋友，最容易推到正式成局。',
      buttonLabel: isCompetition ? '邀請隊友加入' : '邀請好友加入',
      buttonClass: 'primary-btn',
      emphasisClass: 'urgent'
    };
  }

  return {
    title: isCompetition ? '再差 1 組即可成局' : '還差 2 人即可解鎖開團',
    desc: '每一次分享都在幫熱度池補水。現在最適合把需求轉成行動，讓平台更快完成媒合。',
    shortDesc: '已接近成局，快邀請好友一起加入。',
    buttonLabel: isCompetition ? '邀請隊友加入' : '分享至 LINE',
    buttonClass: 'secondary-btn',
    emphasisClass: 'warm'
  };
}

function renderTags(tags) {
  return `<div class="tags">${tags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div>`;
}

function getObjectiveTrustBadge(item, context = 'course') {
  const badges = {
    course: {
      label: '客觀程度已驗證',
      meta: 'Garmin 心率 / 配速已驗證',
      chip: 'L2 體能分級'
    },
    activity: {
      label: '穿戴裝置同步完成',
      meta: 'Apple Health 體能等級：L2',
      chip: '客觀能力已對齊'
    },
    competition: {
      label: '客觀程度已驗證',
      meta: 'Garmin 配速 / 心率同步完成',
      chip: '競賽程度驗證'
    }
  };

  const config = badges[context] || badges.course;
  return `
    <div class="form-row" style="margin-top:12px; margin-bottom:0; padding:12px 14px; border-radius:18px; background:rgba(255,255,255,.72); box-shadow:none;">
      <div>
        <div class="row" style="justify-content:flex-start; gap:8px; margin-bottom:4px;">
          <span class="badge-blue">硬體認證</span>
          <span class="tag">${config.chip}</span>
        </div>
        <div class="tile-title" style="margin:0; font-size:14px;">${config.label}</div>
        <div class="tile-desc" style="margin-top:4px;">${config.meta}</div>
      </div>
      <div style="font-size:18px; color:var(--primary);">⌁</div>
    </div>
  `;
}

function renderObjectiveTrustCompact(context = 'course') {
  const map = {
    course: 'Garmin 心率已認證',
    activity: 'Apple Health 等級 L2',
    competition: '客觀程度已驗證'
  };
  return `
    <div style="margin-top:8px; display:inline-flex; align-items:center; gap:6px; padding:7px 10px; border-radius:999px; background:rgba(49,94,251,.1); color:var(--primary); border:1px solid rgba(49,94,251,.18); font-size:12px; font-weight:900; white-space:nowrap;">
      <span>硬體認證</span>
      <span style="opacity:.76;">${map[context] || map.course}</span>
    </div>
  `;
}

function renderEcosystemRecommendations(title = '活動生態圈推薦') {
  return `
    <div class="card">
      <div class="section-title">
        <span>${title}</span>
        <span class="linkish">合作廠商</span>
      </div>
      <div class="muted" style="line-height:1.75; margin-top:8px;">
        依活動 / 比賽情境串接周邊服務，讓參與者從報名到進場、旅宿、用餐與保障形成完整 O2O 體驗。
      </div>
      ${ecosystemServices.map(service => `
        <div class="form-row" style="align-items:flex-start; margin-top:12px; margin-bottom:0;">
          <div>
            <span class="tag">${service.type}</span>
            <div class="tile-title" style="margin-top:8px; font-size:15px;">${service.name}</div>
            <div class="tile-desc">${service.desc}</div>
          </div>
          <div class="small" style="text-align:right; min-width:66px;">${service.meta}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderCourseResults() {
  return `
    <div class="notice">✨ 已依地點、時間、預算與目標完成智能媒合</div>
    <button class="secondary-btn" style="margin-bottom:14px;" onclick="goBackOr('home')">返回上一頁</button>

    ${recommendations.map((item, i) => `
      <div class="result-card" onclick="go('detail', false, {item: recommendations[${i}]})">
        <div class="result-top">
          <div>
            <span class="badge-blue">${item.type}</span>
            <div class="tile-title" style="font-size:20px; margin-top:10px;">${item.title}</div>
            <div class="muted">${item.coach}</div>
          </div>
          <div style="display:flex; flex-direction:column; align-items:flex-end;">
            <div class="match-box">${item.match}%<div style="font-size:11px; margin-top:2px;">匹配</div></div>
            ${renderObjectiveTrustCompact('course')}
          </div>
        </div>
        <div class="muted" style="margin-top:12px; line-height:1.85;">📍 ${item.location}<br>🕒 ${item.time}</div>
        ${getObjectiveTrustBadge(item, 'course')}
        ${renderTags(item.tags)}
      </div>
    `).join('')}
  `;
}

function renderParticipationResults(config, kind) {
  return `
    <div class="notice">${config.notice}</div>
    <button class="secondary-btn" style="margin-bottom:14px;" onclick="goBackOr('home')">返回上一頁</button>

    ${config.items.map(item => `
      <div class="result-card">
        <div class="result-top">
          <div>
            <span class="badge-blue">${item.type}</span>
            <div class="tile-title" style="font-size:20px; margin-top:10px;">${item.title}</div>
            <div class="muted">${kind === 'activity' ? item.audience : item.level}</div>
          </div>
          <div style="display:flex; flex-direction:column; align-items:flex-end;">
            <div class="match-box">${item.match}%<div style="font-size:11px; margin-top:2px;">匹配</div></div>
            ${renderObjectiveTrustCompact(kind)}
          </div>
        </div>
        <div class="muted" style="margin-top:12px; line-height:1.85;">
          ${kind === 'activity' ? `📍 ${item.location}<br>🕒 ${item.time}<br>👥 ${item.audience}` : `🏷️ ${item.level}<br>📝 ${item.eligibility}<br>🕒 ${item.time}`}
        </div>
        ${getObjectiveTrustBadge(item, kind)}
        <div class="pool-breakdown">
          <span class="heat-pill"><span class="heat-dot demand"></span>需求熱度 ${item.demandHeat}%</span>
          <span class="heat-pill"><span class="heat-dot supply"></span>供給熱度 ${item.supplyHeat}%</span>
        </div>
        ${renderTags(item.tags)}
      </div>
    `).join('')}
  `;
}

function renderOrganizerResults(config, kind) {
  return `
    <div class="notice">${config.notice}</div>
    <button class="secondary-btn" style="margin-bottom:14px;" onclick="goBackOr('home')">返回上一頁</button>

    ${config.resources.map(resource => `
      <div class="result-card">
        <div class="result-top">
          <div>
            <span class="${kind === 'competition' ? 'badge-purple' : 'badge-blue'}">${resource.title}</span>
            <div class="tile-title" style="font-size:20px; margin-top:10px;">${resource.provider}</div>
            <div class="muted">${resource.support}</div>
          </div>
          <div class="match-box">${kind === 'competition' ? resource.matchHeat : resource.demandHeat}%<div style="font-size:11px; margin-top:2px;">${kind === 'competition' ? '成局' : '需求'}</div></div>
        </div>
        <div class="muted" style="margin-top:12px; line-height:1.85;">
          ${kind === 'competition' ? `成局條件：${resource.condition}<br>承接建議：${resource.suggestion}` : `可提供：${resource.support}<br>需求熱度：${resource.demandHeat}%`}
        </div>
        ${renderTags(resource.tags)}
      </div>
    `).join('')}
  `;
}

function renderResultsContent() {
  const config = resultFlows[selectedType];
  if (!config) return renderCourseResults();
  if (selectedType === '想參加活動') return renderParticipationResults(config, 'activity');
  if (selectedType === '想參加比賽') return renderParticipationResults(config, 'competition');
  if (selectedType === '想辦活動') return renderOrganizerResults(config, 'activity');
  if (selectedType === '想辦比賽') return renderOrganizerResults(config, 'competition');
  return renderCourseResults();
}

function render() {
  const backBtn = document.getElementById('backBtn');
  const header = document.getElementById('appHeader');
  const bottomNav = document.getElementById('bottomNav');
  const content = document.getElementById('content');
  const titleEl = document.getElementById('pageTitle');
  const subEl = document.getElementById('pageSub');

  if (currentScreen === 'onboarding') {
    header.style.display = 'none';
    bottomNav.style.display = 'none';
    content.style.height = '100%';
    content.style.paddingBottom = '18px';
  } else {
    header.style.display = 'flex';
    bottomNav.style.display = 'grid';
    content.style.height = 'calc(100% - 140px)';
    content.style.paddingBottom = '98px';
    titleEl.textContent = titles[currentScreen] || '運動許願池';
    subEl.textContent = subs[currentScreen] || subs.default;
    backBtn.style.display = (['home', 'provider'].includes(currentScreen) || historyStack.length === 0) ? 'none' : 'inline-flex';
  }

  if (['home', 'results', 'provider', 'memberProfile', 'records'].includes(currentScreen)) {
    setNav(currentScreen);
  } else {
    document.querySelectorAll('.nav-btn').forEach(el => {
      el.classList.remove('active');
      el.classList.remove('provider-active');
    });
  }

  if (currentScreen === 'onboarding') {
    content.innerHTML = `
      <div class="hero onboarding" style="margin-top:20px;">
        <div style="font-size:48px; margin-bottom:12px;">🌟</div>
        <h2 style="color:white; font-size:28px;">Sports Wish Pool</h2>
        <p style="color:#94a3b8; margin-top:8px; line-height:1.6;">需求造浪 活動成局</p>
      </div>

      <div class="card">
        <div class="section-title">
          <span>Demo 展示模式</span>
          <span class="linkish">建議路線</span>
        </div>
        <div class="muted" style="line-height:1.82; margin-top:8px;">
          建議從需求端開始，看完許願、推薦、預約成功、評價與會員資料，再切到供給端承接熱門願望與活動生態圈夥伴建檔，會最容易理解平台完整閉環。
        </div>
        <div class="tags" style="margin-top:12px;">
          <span class="tag">需求端</span>
          <span class="tag">智慧門禁</span>
          <span class="tag">信任迴圈</span>
          <span class="tag">供給端</span>
          <span class="tag">生態圈夥伴</span>
        </div>
        <div class="grid-2" style="margin-top:14px; margin-bottom:0;">
          <button class="primary-btn" onclick="go('home', true)">從需求端開始 Demo</button>
          <button class="secondary-btn" onclick="go('provider', true)">先看供給端亮點</button>
        </div>
      </div>

      <div class="section-title" style="margin-top:26px;">
        <span>請選擇你的角色入口</span>
        <span class="linkish">雙邊平台</span>
      </div>

      <div class="result-card" onclick="go('home', true)" style="border:2px solid rgba(49,94,251,.22); padding:20px;">
        <div class="row">
          <div style="display:flex; gap:16px; align-items:center;">
            <div class="icon-chip" style="margin:0; width:54px; height:54px; font-size:26px;">🏃</div>
            <div>
              <div class="tile-title" style="font-size:18px;">我是需求端</div>
              <div class="tile-desc">想參加活動、比賽、課程，或直接提出願望</div>
            </div>
          </div>
          <div style="font-size:22px; color:var(--primary);">→</div>
        </div>
      </div>

      <div class="result-card" onclick="go('provider', true)" style="border:2px solid rgba(192,38,211,.22); padding:20px;">
        <div class="row">
          <div style="display:flex; gap:16px; align-items:center;">
            <div class="icon-chip provider" style="margin:0; width:54px; height:54px; font-size:26px;">🚀</div>
            <div>
              <div class="tile-title" style="font-size:18px;">我是供給 / 主辦端</div>
              <div class="tile-desc">想承接熱門願望、規劃活動、籌辦比賽</div>
            </div>
          </div>
          <div style="font-size:22px; color:var(--provider);">→</div>
        </div>
      </div>
    `;
    return;
  }

  if (currentScreen === 'auth') {
    content.innerHTML = `
      <div class="hero" style="margin-top:12px;">
        <p>先登入，才能儲存與承接</p>
        <h2>註冊 / 登入</h2>
      </div>

      <div class="card">
        <div class="tile-title">快速登入方式</div>
        <div class="grid-2" style="margin-top:12px;">
          <button class="secondary-btn" onclick="completeAuth()">Line</button>
          <button class="secondary-btn" onclick="completeAuth()">Google</button>
          <button class="secondary-btn" onclick="completeAuth()">Apple</button>
          <button class="secondary-btn" onclick="completeAuth()">Facebook</button>
        </div>
        <button class="primary-btn" onclick="completeAuth()">以 Email 註冊 / 登入</button>
      </div>

      <div class="card">
        <div class="section-title">
          <span>個人資料告知與同意</span>
          <span class="linkish">必填</span>
        </div>
        <label class="form-row" style="justify-content:flex-start; gap:10px; margin-top:12px; margin-bottom:10px; box-shadow:none; background:rgba(241,246,255,.95);">
          <input type="checkbox" checked style="width:18px; height:18px; accent-color:var(--primary);">
          <span class="tile-title" style="margin:0; font-size:14px;">我已閱讀並同意個人資料蒐集、處理及利用告知事項。</span>
        </label>
        <div class="muted" style="font-size:12px; line-height:1.75;">
          本平台為提供會員註冊、願望媒合、預約報名、通知提醒與會員管理服務，將蒐集您提供之姓名、聯絡方式、所在地區、帳號資訊及相關服務資料，並於服務目的必要範圍內處理及利用。您得依法行使查詢、閱覽、複製、更正、停止利用及刪除等權利；若不提供必要資料，可能無法完成註冊或使用相關功能。
        </div>
        <div class="notice" style="margin-top:12px; margin-bottom:0; font-size:12px; font-weight:700;">
          <label style="display:flex; gap:10px; align-items:flex-start; margin-bottom:10px;">
            <input type="checkbox" checked style="width:16px; height:16px; accent-color:var(--primary); margin-top:1px;">
            <span>我同意接收活動通知與預約提醒。</span>
          </label>
          <label style="display:flex; gap:10px; align-items:flex-start;">
            <input type="checkbox" style="width:16px; height:16px; accent-color:var(--primary); margin-top:1px;">
            <span>我同意於使用相關功能時，另行授權定位或穿戴裝置資料供媒合分析使用。</span>
          </label>
        </div>
      </div>

      <div class="provider-box">
        <div class="tile-title">供給端入口</div>
        <div class="muted" style="line-height:1.82; margin-top:8px;">
          若你是教練、裁判、場地供給端或主辦單位，登入後請先完成角色建檔，才能承接熱門願望。
        </div>
        <div class="grid-2" style="margin-top:14px;">
          <button class="secondary-btn" onclick="goBackOr('home')">返回上一頁</button>
          <button class="primary-btn provider" onclick="completeAuth('providerRole', null, false)">開始建檔</button>
        </div>
      </div>
    `;
    return;
  }

  if (currentScreen === 'providerRole') {
    content.innerHTML = `
      <div class="hero provider" style="margin-top:12px;">
        <p>Provider Setup</p>
        <h2>選擇你的供給身份</h2>
      </div>

      ${renderDemoHint(
        '供應側角色總覽',
        '這一頁可直接展示平台不只媒合教練、裁判、場地與主辦，也把住宿、餐飲、旅遊、名產與保險等合作商家納入活動生態圈供給側。',
        ['角色建檔', '主辦承接', '活動生態圈']
      )}

      <div class="result-card" onclick="go('providerProfile', false, {providerRole:'coach'})" style="border:2px solid rgba(192,38,211,.16);">
        <div class="row">
          <div style="display:flex; gap:14px; align-items:center;">
            <div class="icon-chip provider" style="margin:0;">🧑‍🏫</div>
            <div>
              <div class="tile-title">教練</div>
              <div class="tile-desc">提供課程、帶隊、專項指導</div>
            </div>
          </div>
          <div style="color:var(--provider); font-size:20px;">→</div>
        </div>
      </div>

      <div class="result-card" onclick="go('providerProfile', false, {providerRole:'referee'})" style="border:2px solid rgba(192,38,211,.16);">
        <div class="row">
          <div style="display:flex; gap:14px; align-items:center;">
            <div class="icon-chip provider" style="margin:0;">🧑‍⚖️</div>
            <div>
              <div class="tile-title">裁判</div>
              <div class="tile-desc">提供執裁、賽務支援</div>
            </div>
          </div>
          <div style="color:var(--provider); font-size:20px;">→</div>
        </div>
      </div>

      <div class="result-card" onclick="go('providerProfile', false, {providerRole:'venue'})" style="border:2px solid rgba(192,38,211,.16);">
        <div class="row">
          <div style="display:flex; gap:14px; align-items:center;">
            <div class="icon-chip provider" style="margin:0;">🏟️</div>
            <div>
              <div class="tile-title">場地供給端</div>
              <div class="tile-desc">提供場地檔期、可租時段與空間資源</div>
            </div>
          </div>
          <div style="color:var(--provider); font-size:20px;">→</div>
        </div>
      </div>

      <div class="result-card" onclick="go('providerProfile', false, {providerRole:'organizer'})" style="border:2px solid rgba(192,38,211,.16);">
        <div class="row">
          <div style="display:flex; gap:14px; align-items:center;">
            <div class="icon-chip provider" style="margin:0;">🎯</div>
            <div>
              <div class="tile-title">主辦單位</div>
              <div class="tile-desc">承接熱門願望、規劃活動 / 比賽</div>
            </div>
          </div>
          <div style="color:var(--provider); font-size:20px;">→</div>
        </div>
      </div>

      <div class="result-card" onclick="go('providerProfile', false, {providerRole:'ecosystemPartner'})" style="border:2px solid rgba(192,38,211,.16);">
        <div class="row">
          <div style="display:flex; gap:14px; align-items:center;">
            <div class="icon-chip provider" style="margin:0;">🤝</div>
            <div>
              <div class="tile-title">活動生態圈夥伴</div>
              <div class="tile-desc">住宿、餐飲、旅遊、名產、保險等合作商家</div>
            </div>
          </div>
          <div style="color:var(--provider); font-size:20px;">→</div>
        </div>
      </div>
    `;
    return;
  }

  if (currentScreen === 'providerProfile') {
    const roleMap = {
      coach: {
        title: '教練角色建檔',
        desc: '請完成教練專業檔案，以提升媒合效率與信任基礎。',
        fields: [
          ['專長項目', '籃球 / 體適能 / 肌力訓練'],
          ['可服務區域', '新竹市、竹北、可到府'],
          ['證照上傳區', '教練證、體適能證照'],
          ['個人經歷', '教學年資、合作單位、帶隊經驗']
        ]
      },
      referee: {
        title: '裁判角色建檔',
        desc: '請完成裁判專業資料，方便平台媒合賽務需求。',
        fields: [
          ['裁判項目', '籃球 / 羽球 / 桌球'],
          ['裁判級別', 'C級 / B級 / A級'],
          ['證照上傳區', '裁判證照'],
          ['個人經歷', '執裁年資、曾執裁賽事']
        ]
      },
      venue: {
        title: '場地供給端建檔',
        desc: '請填寫場地資訊與可開放時段，方便活動與比賽媒合。',
        fields: [
          ['場地名稱', '竹北羽球館 / 多功能教室'],
          ['場地類型', '羽球場 / 籃球場 / 活動空間'],
          ['可開放日期與時段填寫區', '週一至週五 18:00–22:00；週末全天'],
          ['場地照片 / 設備', '燈光、冷氣、停車資訊']
        ]
      },
      organizer: {
        title: '主辦單位建檔',
        desc: '請建立主辦單位資料，以利承接熱門願望與平台派案。',
        fields: [
          ['可承接類型', '活動 / 比賽 / 營隊 / 企業日'],
          ['可承接規模', '20人 / 100人 / 500人'],
          ['過往主辦經驗', '活動經歷、合作單位'],
          ['平台通知設定', '接受熱門願望承接通知']
        ]
      },
      ecosystemPartner: {
        title: '活動生態圈夥伴建檔',
        desc: '請先登記合作商家資訊，平台未來可依活動 / 比賽情境，將住宿、餐飲、旅遊、名產與保險等服務導流給適合的參與者。',
        fields: [
          ['商家名稱', '竹北運動旅宿 / 賽後能量餐盒'],
          ['商家類型', '住宿 / 餐飲 / 旅遊 / 名產 / 保險'],
          ['可服務地區', '新竹市、竹北、活動場館周邊'],
          ['服務內容簡介', '活動前後住宿、餐飲補給、旅遊行程或保障服務'],
          ['適用活動類型', '親子活動、企業運動日、賽事、營隊'],
          ['優惠方案', '報名者專屬折扣、場館取貨、團體方案'],
          ['聯絡方式', '聯絡人、電話、Email、官方 Line'],
          ['是否接受平台導流', '接受依活動情境媒合曝光與名單導流']
        ]
      }
    };

    const role = roleMap[providerRole] || roleMap.coach;

    content.innerHTML = `
      <div class="hero provider" style="margin-top:12px;">
        <p>Provider Profile</p>
        <h2>${role.title}</h2>
      </div>

      <div class="card">
        <div class="tile-title">建檔說明</div>
        <div class="muted" style="line-height:1.82; margin-top:8px;">${role.desc}</div>
      </div>

      ${role.fields.map(field => `
        <div class="form-row">
          <div>
            <div class="small">${field[0]}</div>
            <div class="tile-title" style="margin:2px 0 0; font-size:15px;">${field[1]}</div>
          </div>
          <div>›</div>
        </div>
      `).join('')}

      <div class="grid-2" style="margin-top:8px;">
        <button class="secondary-btn" onclick="goBack()">返回上一頁</button>
        <button class="primary-btn provider" onclick="go('provider', true)">完成建檔</button>
      </div>
    `;
    return;
  }

  if (currentScreen === 'home') {
    content.innerHTML = `
      <div class="hero home-hero">
        <p>需求造浪 活動成局</p>
        <h2>找到最適合你的運動方案</h2>
        <div class="floating-status">
          <div class="floating-pill">
            <div class="small">已媒合方案</div>
            <div class="num">128+</div>
          </div>
          <div class="floating-pill">
            <div class="small">本週達標願望</div>
            <div class="num">12</div>
          </div>
        </div>
        <button class="white-btn" onclick="go('locationPrompt')">我要許願</button>
      </div>

      <div class="notice" style="margin-top:0;">
        <b>Demo 建議：</b>從這裡依序展示 <b>我要許願 → 推薦結果 → 方案詳情 → 預約成功 → 我的紀錄 / 評價 → 會員資料</b>，最後再切到供給端看承接與夥伴建檔。
      </div>

      <input class="search" placeholder="搜尋籃球、瑜伽、肌力、親子活動...">

      <div class="section-title">
        <span>願望故事熱度榜 TOP 5</span>
        <span class="linkish">點進去看熱度池</span>
      </div>

      ${storyRanking.map((story, index) => `
        <div class="result-card" onclick="go('storyDetail', false, {story: storyRanking[${index}]})">
          <div class="row" style="align-items:flex-start; margin-bottom:12px;">
            <div style="display:flex; gap:12px; flex:1; align-items:flex-start;">
              <div class="icon-chip" style="margin:0; min-width:48px; width:48px; height:48px; font-size:22px;">${story.cover}</div>
              <div style="flex:1;">
                <div class="row" style="align-items:center; margin-bottom:6px; gap:8px; justify-content:flex-start;">
                  <span class="badge-blue">TOP ${index + 1}</span>
                  <span class="tag">${story.tag}</span>
                </div>
                <div class="tile-title" style="margin-top:2px; line-height:1.4;">${story.title}</div>
                <div class="tile-desc">${story.author}</div>
              </div>
            </div>
            <div style="text-align:right; min-width:64px;">
              <div class="small">點擊數</div>
              <div class="tile-title" style="font-size:18px; margin-top:2px;">${story.views}</div>
            </div>
          </div>
          <div class="tile-desc" style="line-height:1.7;">${story.excerpt}</div>
          ${renderPool(story, false)}
        </div>
      `).join('')}
    `;
    return;
  }

  if (currentScreen === 'provider') {
    const hotStory = storyRanking[2];
    content.innerHTML = `
      <div class="hero provider">
        <p>Provider Dashboard</p>
        <h2>主辦端承接熱門願望</h2>
        <div class="floating-status">
          <div class="floating-pill">
            <div class="small">潛在客源</div>
            <div class="num">8421</div>
          </div>
          <div class="floating-pill">
            <div class="small">可承接熱門案</div>
            <div class="num">3</div>
          </div>
        </div>
      </div>

      <div class="notice" style="background:rgba(192,38,211,.08); color:var(--provider); border-color:rgba(192,38,211,.14);">
        💡 當熱度池達到啟動門檻，主辦端就能直接承接這個願望。
      </div>

      <div class="card">
        <div class="section-title">
          <span>供給端 Demo 重點</span>
          <span class="linkish">承接商機</span>
        </div>
        <div class="muted" style="line-height:1.78; margin-top:8px;">
          這裡展示平台如何把需求熱度轉成主辦端商機。完成這段後，可再到角色建檔頁查看「活動生態圈夥伴」如何先登記，等待平台依活動情境導流。
        </div>
        <div class="tags" style="margin-top:12px;">
          <span class="tag">熱門願望</span>
          <span class="tag">承接建議</span>
          <span class="tag">夥伴導流</span>
        </div>
      </div>

      <div class="provider-box">
        <div class="row" style="align-items:flex-start; margin-bottom:10px;">
          <div style="display:flex; gap:12px; align-items:flex-start; flex:1;">
            <div class="icon-chip provider" style="margin:0; min-width:48px; width:48px; height:48px; font-size:22px;">${hotStory.cover}</div>
            <div>
              <div class="row" style="gap:8px; justify-content:flex-start; margin-bottom:6px;">
                <span class="badge-purple">建議承接</span>
                <span class="tag">${hotStory.tag}</span>
              </div>
              <div class="tile-title">${hotStory.title}</div>
              <div class="tile-desc">${hotStory.excerpt}</div>
            </div>
          </div>
        </div>

        ${renderPool(hotStory, false)}

        <div class="tile-desc" style="margin-top:10px; line-height:1.7;">
          這個願望目前需求注水很高，但供給注水仍不足，對主辦單位來說正是承接市場空缺的好時機。
        </div>

        <div class="grid-2" style="margin-top:14px;">
          <button class="secondary-btn" onclick="requireAuth('providerRole')">開始供給端建檔</button>
          <button class="primary-btn provider" onclick="requireAuth('providerCreate', {story: storyRanking[2]})">我要承接</button>
        </div>
      </div>
    `;
    return;
  }

  if (currentScreen === 'providerCreate') {
    content.innerHTML = `
      <div class="hero provider" style="padding:18px 20px;">
        <p>承接熱門願望</p>
        <h2 style="font-size:28px;">${selectedStory.title}</h2>
      </div>

      <div class="card">
        <div class="tile-title">承接理由</div>
        <div class="muted" style="line-height:1.82; margin-top:8px;">
          平台已經幫你驗證市場：需求注水已達 ${selectedStory.demandHeat}%，成局熱度達 ${selectedStory.matchHeat}%。你現在承接，可以大幅降低冷啟動風險。
        </div>
      </div>

      <div class="form-row">
        <div>
          <div class="small">擬辦名稱</div>
          <div class="tile-title" style="margin:2px 0 0; font-size:15px;">新竹初學者羽球交流賽</div>
        </div>
        <div>✎</div>
      </div>

      <div class="form-row">
        <div>
          <div class="small">預計檔期</div>
          <div class="tile-title" style="margin:2px 0 0; font-size:15px;">週末單日 / 暑假檔期</div>
        </div>
        <div>›</div>
      </div>

      <div class="form-row">
        <div>
          <div class="small">平台支援</div>
          <div class="tile-title" style="margin:2px 0 0; font-size:15px;">通知潛在參與者、收集預報名、持續灌注熱度池</div>
        </div>
        <div>›</div>
      </div>

      <div class="grid-2" style="margin-top:8px;">
        <button class="secondary-btn" onclick="goBack()">返回上一頁</button>
        <button class="primary-btn provider" onclick="go('provider', true)">確認承接並發送通知</button>
      </div>
    `;
    return;
  }

  if (currentScreen === 'locationPrompt') {
    content.innerHTML = `
      <div class="hero" style="background: linear-gradient(135deg, #142346 0%, #2144d8 62%, #46c2ff 100%);">
        <p>開始媒合前</p>
        <h2>是否同意使用定位你的位置？</h2>
      </div>

      <div class="card">
        <div class="tile-title">為什麼需要定位？</div>
        <div class="muted" style="line-height:1.82; margin-top:8px;">
          平台會依照你的所在區域優先推薦附近的活動、比賽、場地與主辦單位，也讓熱度池更精準反映在地需求。
        </div>
      </div>

      <div class="grid-2" style="margin-top:8px;">
        <button class="secondary-btn" onclick="goBack()">返回上一頁</button>
        <button class="primary-btn" onclick="locationGranted=true; go('storyPrompt')">同意並繼續</button>
      </div>
      <button class="secondary-btn" style="margin-top:-4px;" onclick="locationGranted=false; go('storyPrompt')">暫不開啟，直接繼續</button>
    `;
    return;
  }

  if (currentScreen === 'storyPrompt') {
    content.innerHTML = `
      <div class="hero" style="background: linear-gradient(135deg, #142346 0%, #2144d8 62%, #46c2ff 100%);">
        <p>讓願望更容易被看見</p>
        <h2>想要寫下你的願望故事嗎？</h2>
      </div>

      <div class="card">
        <div class="tile-title">為什麼要寫願望故事？</div>
        <div class="muted" style="line-height:1.8; margin-top:8px;">
          你的願望故事可以被放上首頁熱門榜，透過點擊與共鳴讓更多人看見，提升需求聚集速度。
        </div>
      </div>

      <div class="card">
        <div class="tile-title">故事預覽</div>
        <textarea class="textarea" placeholder="例如：我想替孩子找到一個真正願意持續參加、又能兼顧樂趣與基礎訓練的籃球活動。"></textarea>
      </div>

      <div class="grid-2" style="margin-top:8px;">
        <button class="secondary-btn" onclick="goBack()">返回上一頁</button>
        <button class="primary-btn" onclick="go('wishType')">我要寫故事</button>
      </div>
      <button class="secondary-btn" style="margin-top:-4px;" onclick="go('wishType')">先不用，直接許願</button>
    `;
    return;
  }

  if (currentScreen === 'storyDetail') {
    content.innerHTML = `
      <div class="hero" style="background: linear-gradient(135deg, #142346 0%, #2144d8 62%, #46c2ff 100%);">
        <div class="row" style="justify-content:flex-start; gap:10px; position:relative; z-index:1;">
          <div class="icon-chip" style="margin:0; background:rgba(255,255,255,.14); color:white;">${selectedStory.cover}</div>
          <span class="badge">${selectedStory.tag}</span>
        </div>
        <h2 style="margin-top:18px; font-size:28px; position:relative; z-index:1;">${selectedStory.title}</h2>
        <p style="margin-top:8px; position:relative; z-index:1;">${selectedStory.author} ・ 點擊 ${selectedStory.views}</p>
      </div>

      <div class="card">
        <div class="tile-title">供需熱度概況</div>
        <div class="muted" style="line-height:1.82; margin-top:8px;">
          當需求注水與供給注水同步累積時，許願池水位會逐步上升；當滿水位達到啟動門檻，就能通知雙方開始下一步。
        </div>
        ${renderPool(selectedStory, true)}
      </div>

      <div class="card">
        <div class="tile-title">完整願望故事</div>
        <div class="muted" style="line-height:1.95; margin-top:8px;">${selectedStory.content}</div>
      </div>

      <div class="grid-2" style="margin-top:8px;">
        <button class="secondary-btn" onclick="goBack()">返回上一頁</button>
        <button class="primary-btn provider" onclick="requireAuth('providerCreate', {story: selectedStory})">我是主辦，我要承接</button>
      </div>
      <button class="secondary-btn" style="margin-top:-4px;" onclick="wantSameWish(selectedStory)">我也想要這個</button>
    `;
    return;
  }

  if (currentScreen === 'wishType') {
    content.innerHTML = `
      <div class="card">
        <div class="tile-title" style="margin:0 0 8px;">選擇你的願望</div>
        <div class="muted">先選擇你現在的需求方向，平台將依照不同情境提供媒合、推薦與後續服務。</div>
      </div>

      <div class="section-title">
        <span>想參加</span>
        <span class="linkish">Participation</span>
      </div>

      <div class="card">
        <div class="muted">找課程、參加活動或比賽，也支援銀髮健康、毛孩友善、親子與初學需求。</div>
        <div class="tags" style="margin-top:12px;">
          <span class="tag">銀髮健康</span>
          <span class="tag">毛孩活動</span>
          <span class="tag">親子友善</span>
          <span class="tag">初學友善</span>
        </div>
      </div>

      <div class="tile" onclick="go('wishForm', false, {type:'找課程'})">
        <div class="row">
          <div>
            <div class="tile-title">找課程</div>
            <div class="tile-desc">適合想培養規律運動習慣、提升體能，或尋找分級合適課程的使用者。</div>
          </div>
          <div class="icon-chip" style="margin:0;">🏋️</div>
        </div>
      </div>

      <div class="tile" onclick="go('wishForm', false, {type:'想參加活動'})" style="margin-top:12px;">
        <div class="row">
          <div>
            <div class="tile-title">想參加活動</div>
            <div class="tile-desc">聚焦親子、企業、銀髮健康、毛孩友善等多元活動需求。</div>
          </div>
          <div class="icon-chip" style="margin:0;">🎟️</div>
        </div>
      </div>

      <div class="tile" onclick="go('wishForm', false, {type:'想參加比賽'})" style="margin-top:12px;">
        <div class="row">
          <div>
            <div class="tile-title">想參加比賽</div>
            <div class="tile-desc">尋找符合自身程度、報名條件與時程安排的競賽機會。</div>
          </div>
          <div class="icon-chip" style="margin:0;">🏅</div>
        </div>
      </div>

      <div class="section-title" style="margin-top:18px;">
        <span>想發起</span>
        <span class="linkish">Initiation</span>
      </div>

      <div class="card">
        <div class="muted">發起活動、規劃比賽，或加入活動生態圈成為合作夥伴。</div>
      </div>

      <div class="tile" onclick="go('wishForm', false, {type:'想辦活動'})">
        <div class="row">
          <div>
            <div class="tile-title">想辦活動</div>
            <div class="tile-desc">規劃企業日、親子日、社區活動、品牌體驗或主題運動企劃。</div>
          </div>
          <div class="icon-chip" style="margin:0;">🎉</div>
        </div>
      </div>

      <div class="tile" onclick="go('wishForm', false, {type:'想辦比賽'})" style="margin-top:12px;">
        <div class="row">
          <div>
            <div class="tile-title">想辦比賽</div>
            <div class="tile-desc">發起聯賽、校園賽、品牌賽或社區競賽，媒合賽務與執行資源。</div>
          </div>
          <div class="icon-chip" style="margin:0;">🏆</div>
        </div>
      </div>

      <div class="tile" onclick="requireAuth('providerProfile', {providerRole:'ecosystemPartner'})" style="margin-top:12px;">
        <div class="row">
          <div>
            <div class="tile-title">想加入生態圈</div>
            <div class="tile-desc">住宿、餐飲、旅遊、名產、保險等合作商家可先登錄，等待平台依活動情境導流。</div>
          </div>
          <div class="icon-chip provider" style="margin:0;">🤝</div>
        </div>
      </div>
    `;
    return;
  }

  if (currentScreen === 'wishForm') {
    const form = getFormConfig(selectedType);
    const questionConfig = getWishQuestionConfig(selectedType);
    const answers = getWishAnswers(selectedType);

    if (questionConfig && answers) {
      content.innerHTML = `
        <div class="hero" style="padding:18px 20px;">
          <p>選擇題為主 填空為輔</p>
          <h2 style="font-size:28px;">選擇題式許願流程</h2>
        </div>

        <div class="card">
          <div class="section-title">
            <span>目前願望：${selectedType}</span>
            <span class="linkish">快速問答</span>
          </div>
          <div class="tile-title" style="margin:0 0 8px;">先用選擇題完成主要條件</div>
          <div class="muted" style="line-height:1.78;">
            平台會優先收集標準化條件，幫助 AI 更快判斷熱度、相似需求與適合的媒合方案；最後再用少量補充說明保留你的個人需求。
          </div>
        </div>

        ${renderWishQuestion('你想玩什麼？', 'sport', questionConfig.sport, answers, '運動項目')}
        ${renderWishQuestion('你的程度在哪？', 'level', questionConfig.level, answers, '能力分級')}
        ${renderWishQuestion('你偏好的時間？', 'time', questionConfig.time, answers, '可參與時段')}
        ${renderWishQuestion('你偏好的地區？', 'area', questionConfig.area, answers, locationGranted ? '已結合定位' : '快速地區')}

        <div class="card">
          <div class="tile-title">${questionConfig.noteLabel}</div>
          <div class="muted" style="line-height:1.75; margin-top:6px;">
            若還有想補充的條件，可以再留一句話；但不填也能先完成媒合。
          </div>
          <textarea class="textarea" placeholder="${questionConfig.notePlaceholder}" style="margin-top:12px;">${questionConfig.noteValue}</textarea>
        </div>

        <div class="grid-2" style="margin-top:8px;">
          <button class="secondary-btn" onclick="goBack()">返回上一頁</button>
          <button class="primary-btn" onclick="go('results')">先看推薦結果</button>
        </div>
        <button class="secondary-btn" style="margin-top:-4px;" onclick="requireAuth('results')">正式送出願望並接收通知</button>
      `;
      return;
    }

    content.innerHTML = `
      <div class="hero" style="padding:18px 20px;">
        <p>目前願望</p>
        <h2 style="font-size:28px;">${selectedType}</h2>
      </div>

      <div class="form-row">
        <div>
          <div class="small">${form.title1}</div>
          <div class="tile-title" style="margin:2px 0 0; font-size:15px;">${form.value1}</div>
        </div>
        <div>›</div>
      </div>

      <div class="form-row">
        <div>
          <div class="small">${form.title2}</div>
          <div class="tile-title" style="margin:2px 0 0; font-size:15px;">${form.value2}</div>
        </div>
        <div>›</div>
      </div>

      <div class="form-row">
        <div>
          <div class="small">${form.title3}</div>
          <div class="tile-title" style="margin:2px 0 0; font-size:15px;">${form.value3}</div>
        </div>
        <div>›</div>
      </div>

      <div class="form-row">
        <div>
          <div class="small">${form.title4}</div>
          <div class="tile-title" style="margin:2px 0 0; font-size:15px;">${form.value4}</div>
        </div>
        <div>›</div>
      </div>

      <div class="card">
        <div class="tile-title">補充說明</div>
        <textarea class="textarea">${form.note}</textarea>
      </div>

      <div class="grid-2" style="margin-top:8px;">
        <button class="secondary-btn" onclick="goBack()">返回上一頁</button>
        <button class="primary-btn" onclick="go('results')">先看推薦結果</button>
      </div>
      <button class="secondary-btn" style="margin-top:-4px;" onclick="requireAuth('results')">正式送出願望並接收通知</button>
    `;
    return;
  }

  if (currentScreen === 'results') {
    content.innerHTML = `
      ${renderResultsContent()}
      <button class="primary-btn" style="margin-top:2px;" onclick="requireAuth('memberProfile', null, true)">儲存願望 / 接收通知</button>
    `;
    return;
  }

  if (currentScreen === 'detail') {
    content.innerHTML = `
      <div class="hero">
        <div class="row">
          <span class="badge">${selectedItem.type}</span>
          <span style="font-size:22px; position:relative; z-index:1;">🔖</span>
        </div>
        <div style="margin-top:20px; position:relative; z-index:1;">
          <h2 style="font-size:28px; margin:0;">${selectedItem.title}</h2>
          <p style="margin-top:6px;">${selectedItem.coach}</p>
        </div>
      </div>

      <div class="mini-grid">
        <div class="mini-stat">
          <div class="small">匹配度</div>
          <div class="tile-title" style="font-size:22px;">${selectedItem.match}%</div>
        </div>
        <div class="mini-stat">
          <div class="small">評分</div>
          <div class="tile-title" style="font-size:22px;">4.9</div>
        </div>
        <div class="mini-stat">
          <div class="small">名額</div>
          <div class="tile-title" style="font-size:22px;">剩 3</div>
        </div>
      </div>

      <div class="card">
        <div class="tile-title">方案說明</div>
        <div class="muted" style="line-height:1.82; margin-top:8px;">
          本方案依據你的地點、可上課時間、預算與運動目標推薦，適合希望透過規律訓練改善體態、提升健康與建立持續運動習慣的使用者。
        </div>
        <div class="muted" style="line-height:1.95; margin-top:12px;">
          📍 ${selectedItem.location}<br>
          📅 ${selectedItem.time}<br>
          💳 ${selectedItem.price}
        </div>
        ${getObjectiveTrustBadge(selectedItem, selectedItem.type === '比賽推薦' ? 'competition' : selectedItem.type === '活動推薦' ? 'activity' : 'course')}
      </div>

      ${renderDemoHint(
        '活動生態圈',
        '除了活動本身，平台也能串接住宿、餐飲、旅遊、名產與保險等周邊服務，讓報名後的延伸需求也能被接住。',
        ['住宿', '餐飲', '旅遊', '保險']
      )}

      ${renderEcosystemRecommendations()}

      <div class="grid-2" style="margin-top:8px;">
        <button class="secondary-btn" onclick="goBack()">返回上一頁</button>
        <button class="primary-btn" onclick="requireAuth('booking')">立即預約</button>
      </div>
    `;
    return;
  }

  if (currentScreen === 'booking') {
    content.innerHTML = `
      <div class="card">
        <div class="tile-title" style="font-size:22px;">${selectedItem.title}</div>
        <div class="muted" style="line-height:1.95; margin-top:10px;">
          👤 ${selectedItem.coach}<br>
          📍 ${selectedItem.location}<br>
          🕒 ${selectedItem.time}<br>
          💳 ${selectedItem.price}
        </div>
      </div>

      <div class="card">
        <div class="tile-title">付款方式</div>
        <div class="form-row" style="margin-top:12px; margin-bottom:0;">
          <div>
            <div class="tile-title" style="font-size:15px; margin:0;">信用卡 / Apple Pay</div>
            <div class="tile-desc">此處為展示用付款模擬</div>
          </div>
          <div style="color:#1d4ed8; font-weight:900;">✔</div>
        </div>
      </div>

      <div class="warning">這是原型展示版，按下確認後會模擬完成預約，不會產生真實付款。</div>

      <div class="grid-2" style="margin-top:8px;">
        <button class="secondary-btn" onclick="goBack()">返回上一頁</button>
        <button class="primary-btn" onclick="go('success')">確認預約</button>
      </div>
    `;
    return;
  }

  if (currentScreen === 'success') {
    content.innerHTML = `
      <div class="success-box">
        <div class="success-icon">✓</div>
        <div class="tile-title" style="font-size:28px;">預約成功</div>
        <div class="muted" style="line-height:1.82; margin-top:10px;">
          你的願望已成功轉換成具體行動。平台將依時程發送課前提醒。
        </div>
        <div class="notice" style="margin-top:16px; text-align:left;">
          <b>Demo 亮點：</b>這一頁可一起展示 <b>IoT 智慧門禁</b> 與 <b>活動生態圈推薦</b>，讓評審快速看懂平台不只媒合，還能延伸到進場與周邊服務。
        </div>
        <div class="card" style="text-align:left; margin-top:18px;">
          <div class="section-title">
            <span>IoT 智慧門禁</span>
            <span class="linkish">O2O Access</span>
          </div>
          <div class="row" style="align-items:center; margin-top:12px;">
            <div>
              <div class="tile-title" style="font-size:18px;">預約 / 媒合成功</div>
              <div class="muted" style="line-height:1.75; margin-top:6px;">
                抵達後可直接以 QR Code 或 NFC 感應進場。
              </div>
              <div class="small" style="margin-top:10px;">竹北運動中心</div>
            </div>
            <div style="width:86px; height:86px; border-radius:18px; background:
              linear-gradient(90deg, #0f172a 12px, transparent 12px) 0 0 / 24px 24px,
              linear-gradient(#0f172a 12px, transparent 12px) 0 0 / 24px 24px,
              #ffffff; border:8px solid #f1f6ff; box-shadow:var(--soft-shadow); flex:0 0 86px;"></div>
          </div>
          <div class="notice" style="margin-top:14px; margin-bottom:0;">
            場館閘機 / 燈光 / 場控已同步啟用
          </div>
        </div>
        ${renderEcosystemRecommendations('你可能還需要')}
        <div class="grid-2" style="margin-top:22px;">
          <button class="secondary-btn" onclick="requireAuth('records', null, true)">查看紀錄</button>
          <button class="primary-btn" onclick="go('home', true)">回首頁</button>
        </div>
      </div>
    `;
    return;
  }

  if (currentScreen === 'memberProfile') {
    content.innerHTML = `
      <div class="hero">
        <p>需求端會員</p>
        <h2>${memberProfile.nickname}</h2>
        <div class="floating-status">
          <div class="floating-pill">
            <div class="small">我的願望數量</div>
            <div class="num">${memberProfile.wishCount}</div>
          </div>
          <div class="floating-pill">
            <div class="small">常用地區</div>
            <div class="num" style="font-size:16px;">新竹</div>
          </div>
        </div>
      </div>

      <div class="provider-box" style="border-width:2px; box-shadow:0 16px 34px rgba(192,38,211,.14);">
        <div class="section-title">
          <span style="font-size:18px;">一鍵切換身份</span>
          <span class="linkish">Switch Mode</span>
        </div>
        <div class="row" style="justify-content:flex-start; gap:10px; margin-top:8px;">
          <span class="badge-purple">目前：需求端</span>
          <span class="tag">可切換教練</span>
          <span class="tag">裁判 / 主辦 / 生態圈夥伴</span>
        </div>
        <div class="muted" style="line-height:1.82; margin-top:8px;">
          你目前以需求端身份使用平台；如果今天想參加，週末也能成為裁判、教練、主辦方或活動生態圈夥伴。
        </div>
        <div class="notice" style="margin-top:12px; margin-bottom:0;">
          一個帳號，多種角色切換。平台會保留你的會員資料，直接帶你進入供給端角色選擇與建檔流程。
        </div>
        <div class="grid-2" style="margin-top:14px; margin-bottom:0;">
          <button class="secondary-btn" onclick="go('provider', true)">先看主辦端機會</button>
          <button class="primary-btn provider" onclick="go('providerRole', false)">切換為供給端模式</button>
        </div>
      </div>

      ${renderDemoHint(
        '客觀能力分級',
        '這裡展示平台如何透過穿戴裝置資料與 AI 分析，補強主觀描述不足的問題，讓後續媒合、推薦與信任資料更精準。',
        ['Apple Health', 'Garmin', '能力分級']
      )}

      <div class="card">
        <div class="section-title">
          <span>我的許願幣</span>
          <span class="linkish">Rewards</span>
        </div>
        <div class="row" style="align-items:flex-end; margin-top:8px;">
          <div>
            <div class="tile-title" style="font-size:30px; color:var(--primary); margin:0;">${wishCoins} 枚許願幣</div>
            <div class="muted" style="line-height:1.75; margin-top:6px;">
              可作為未來活動生態圈服務折抵與平台回饋獎勵基礎。
            </div>
          </div>
          <span class="tag">評價回饋</span>
        </div>
      </div>

      <div class="card">
        <div class="section-title">
          <span>AI 客觀能力分級</span>
          <span class="linkish">Wearable</span>
        </div>
        <div class="grid-2" style="margin-top:12px;">
          <button class="${wearableSync.appleHealth ? 'primary-btn' : 'secondary-btn'}" onclick="toggleWearableSync('appleHealth')">${wearableSync.appleHealth ? '✅ 已連動' : 'Apple Health'}</button>
          <button class="${wearableSync.garminConnect ? 'primary-btn' : 'secondary-btn'}" onclick="toggleWearableSync('garminConnect')">${wearableSync.garminConnect ? '✅ 已同步' : 'Garmin Connect'}</button>
        </div>
        ${(wearableSync.appleHealth || wearableSync.garminConnect) ? `
          <div class="notice" style="margin-top:12px; margin-bottom:0; font-size:12px; font-weight:700;">
            ${wearableSync.appleHealth && wearableSync.garminConnect ? '已完成穿戴裝置資料同步，最新心率與配速資料已更新。' : wearableSync.appleHealth ? '已同步最新心率與配速資料。' : '已完成 Garmin Connect 穿戴資料同步。'}
          </div>
        ` : ''}
        <div class="muted" style="line-height:1.82; margin-top:8px;">
          透過穿戴裝置數據，AI 已為使用者進行客觀能力分級，提升媒合精準度。
        </div>
        <div class="tags" style="margin-top:12px;">
          <span class="tag">羽球（進階）</span>
          <span class="tag">肌力（初學）</span>
        </div>
        <div class="muted" style="font-size:12px; line-height:1.7; margin-top:10px;">
          免責聲明：本平台產生之能力分級僅供運動媒合參考，不具備醫療診斷或專業生理檢測之效力。
        </div>
      </div>

      <div class="card">
        <div class="tile-title">會員資料</div>
        <div class="muted" style="line-height:1.82; margin-top:8px;">
          這些偏好會用來協助平台理解你的運動需求，讓許願與推薦更貼近你所在的生活圈。
        </div>
      </div>

      <div class="form-row">
        <div>
          <div class="small">姓名 / 暱稱</div>
          <div class="tile-title" style="margin:2px 0 0; font-size:15px;">${memberProfile.nickname}</div>
        </div>
        <div>›</div>
      </div>

      <div class="form-row">
        <div>
          <div class="small">常用地區</div>
          <div class="tile-title" style="margin:2px 0 0; font-size:15px;">${memberProfile.area}</div>
        </div>
        <div>›</div>
      </div>

      <div class="card">
        <div class="small">喜歡的運動類型</div>
        <div class="tags" style="margin-top:10px;">
          ${memberProfile.favoriteSports.map(sport => `<span class="tag">${sport}</span>`).join('')}
        </div>
      </div>

      <div class="form-row">
        <div>
          <div class="small">通知設定</div>
          <div class="tile-title" style="margin:2px 0 0; font-size:15px;">${memberProfile.notifications}</div>
        </div>
        <div>›</div>
      </div>

      <div class="mini-grid">
        <div class="mini-stat">
          <div class="small">我的願望</div>
          <div class="tile-title" style="font-size:22px;">${memberProfile.wishCount}</div>
        </div>
        <div class="mini-stat">
          <div class="small">熱度累積中</div>
          <div class="tile-title" style="font-size:22px;">2</div>
        </div>
        <div class="mini-stat">
          <div class="small">已預約</div>
          <div class="tile-title" style="font-size:22px;">1</div>
        </div>
      </div>

      <div class="grid-2" style="margin-top:8px;">
        <button class="secondary-btn" onclick="requireAuth('records')">查看紀錄</button>
        <button class="primary-btn" onclick="go('home', true)">回首頁</button>
      </div>
    `;
    return;
  }

  if (currentScreen === 'records') {
    content.innerHTML = `
      <div class="notice">
        <b>Demo 亮點：</b>完成活動後可進入 <b>分項評價</b>，平台再把真實回饋轉成 <b>信任資料</b> 與 <b>許願幣獎勵</b>，形成留存閉環。
      </div>

      <div class="card">
        <div class="small">目前累積許願</div>
        <div class="tile-title" style="font-size:42px; color:var(--primary); margin-top:6px;">12</div>
        <div class="tile-desc">你已經逐步建立自己的運動行動紀錄與偏好資料。</div>
      </div>

      <div class="result-card" onclick="go('detail', false, {item: recommendations[0]})">
        <div class="row">
          <div>
            <div class="tile-title">新手肌力入門小班</div>
            <div class="tile-desc">週二 19:30</div>
          </div>
          <span class="tag">已完成</span>
        </div>
        <div class="card" style="margin-top:12px; margin-bottom:0; box-shadow:none;">
          <div class="section-title">
            <span>信任迴圈</span>
            <span class="linkish">雙向評價</span>
          </div>
          <div class="muted" style="line-height:1.82; margin-top:8px;">
            完成活動後，你可以評價教練 / 場地；主辦方也可回饋參與者準時、互動與安全配合狀況，讓平台持續提升媒合品質。
          </div>
          <div class="tags" style="margin-top:12px;">
            <span class="tag">評價教練</span>
            <span class="tag">評價場地</span>
            <span class="tag">主辦回評參與者</span>
          </div>
          ${reviewSubmitted ? `
            <div class="notice" style="margin-top:14px; margin-bottom:0;">已完成分項評價：${getReviewSummary()}。感謝你的真實回饋。</div>
            ${reviewRewardGranted ? `<div class="notice" style="margin-top:10px; margin-bottom:0;">感謝您的真實評價，已發送 ${reviewRewardCoins} 枚許願幣！</div>` : ''}
          ` : `
            <button class="primary-btn" style="margin-top:14px;" onclick="event.stopPropagation(); go('reviewForm')">我要評價</button>
          `}
        </div>
      </div>

      <div class="result-card">
        <div class="row">
          <div>
            <div class="tile-title">親子籃球啟蒙課</div>
            <div class="tile-desc">週六 10:30</div>
          </div>
          <span class="tag">熱度池 82%</span>
        </div>
      </div>
    `;
    return;
  }

  if (currentScreen === 'reviewForm') {
    content.innerHTML = `
      <div class="hero" style="padding:18px 20px;">
        <p>完成活動後</p>
        <h2 style="font-size:28px;">留下真實評價</h2>
      </div>

      <div class="card">
        <div class="tile-title">新手肌力入門小班</div>
        <div class="muted" style="line-height:1.82; margin-top:8px;">
          你的評價會協助平台累積信任資料，讓後續媒合更精準。
        </div>
      </div>

      <div class="card">
        <div class="section-title">
          <span>分項評價</span>
          <span class="linkish">1～5 星</span>
        </div>
        <div class="muted" style="line-height:1.75; margin-top:8px;">
          請依照這次活動體驗，分別評價不同服務對象。
        </div>
        ${renderRatingRow('organizer', '主辦單位', '流程安排、通知、現場控管')}
        ${renderRatingRow('venue', '場地品質', '空間、設備、動線與清潔')}
        ${renderRatingRow('staff', '教練 / 裁判', '專業度、互動、安全提醒')}
        ${renderRatingRow('ecosystem', '生態圈服務', '餐飲、住宿、旅遊、保險等加值服務')}
      </div>

      <div class="card">
        <div class="tile-title">文字回饋</div>
        <textarea class="textarea" placeholder="請填寫你的真實建議與回饋"></textarea>
      </div>

      <div class="grid-2" style="margin-top:8px;">
        <button class="secondary-btn" onclick="goBack()">返回上一頁</button>
        <button class="primary-btn" onclick="submitReview()">送出評價</button>
      </div>
    `;
    return;
  }
}

document.getElementById('backBtn').addEventListener('click', goBack);
render();
