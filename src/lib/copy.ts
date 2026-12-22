// 這套版型的固定文案（不是客戶資料）。寵物美容專用版（meta.json 的 industries）：
// 只能用 neutral-copy.json 的通用字與 industryPhrases["pet-grooming"]（tests/copy.test.mjs）。
// 寫法依 cape 寵物美容產業規格第 1、8 節：只用功能文字，不寫感性句。
export const COPY = {
  nav: { menu: '選單', services: '服務項目', pricing: '價目', team: '美容師', map: '交通方式', articles: '文章' },
  hours: '營業時間',
  about: '店家介紹',
  news: '最新消息',
  services: '服務項目',
  features: '特色與安全',
  gallery: '照片',
  pricing: { title: '價目表', name: '服務項目', duration: '所需時間', note: '計價條件' },
  process: '第一次來',
  team: { title: '美容師', experience: '年資' },
  map: { title: '交通方式', address: '地址', transit: '交通', parking: '停車', area: '接送範圍', open: '開啟地圖' },
  contact: '聯絡與預約',
  footer: { address: '地址', phone: '電話', hours: '營業時間', license: '特定寵物業許可證字號', evaluation: '評鑑等級' },
};

// 對象（service.audience 的代碼 → 顯示的字，給 core 的 AudienceLabel；五個代碼都要有，寵物美容只用 all、dog、cat）
export const AUDIENCE = { all: '犬貓', dog: '狗', cat: '貓', exotic: '全部', aquatic: '全部' };

// 範例照片（meta.json 的 photos 用 stock 指定寵物美容圖庫；服務照依規格第 6 節的順序：小美容、大美容、住宿、安親、貓咪美容、居家照護、接送、SPA 泡澡）
export const SERVICE_IMAGES = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/assets/template/service-${n}.jpg`);
// 照片：大張是客戶的 gallery 圖位（範例：坐墊上的柴犬），旁邊兩張範例（層板床上的貓、洗澡台的備品）
export const GALLERY_IMAGES = [
  { src: '/assets/template/gallery-7.jpg', w: 800, h: 1200 },
  { src: '/assets/template/gallery-5.jpg', w: 900, h: 900 },
];
// 美容師照片輪流用的範例圖（meta.json 的 photos 標成 team；順序對範例人員：林育萱 team-1、陳品妤 team-3、王志豪 team-2）
export const TEAM_IMAGES = [1, 3, 2].map((n) => `/assets/template/team-${n}.jpg`);
