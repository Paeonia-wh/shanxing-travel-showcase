const modules={"seed":function(module,require){
/**
 * v2 演示数据：三层分销（供应商 — 渠道商 — 业务员）+ 双价 + 团期余位。
 * 金额一律「分」。日期用 2026 年 12 月起的真实日期。
 * 结构与 docs/data-model-v2.md 对齐（字段名去掉下划线，便于小程序端使用）。
 */

const IMG = {
  lijiang: 'assets/lijiang.jpg',
  yili: 'assets/yili.jpg',
  sanya: 'assets/sanya.jpg',
  kyoto: 'assets/kyoto.jpg',
  zjj: 'assets/zjj.jpg',
  dunhuang: 'assets/dunhuang.jpg',
};

const supplier = {
  id: 'sup_1',
  name: '远山文旅',
  short: '远山',
  full: '远山文旅（杭州）· 旅游批发商',
  verified: true,
  rating: '4.9',
  settleCycle: '出行后 15 天',
};

const channel = {
  id: 'ch_1',
  name: '示例合作旅行社 · 城西门店',
  short: '合作门店',
  level: '金牌销售商',
  owner: '袁凌',
  settleAccount: '演示结算账户',
  invoice: '可开增值税专用',
};

const staffs = [
  { id: 'st_1', name: '林小满', staffNo: '0217', title: '销售顾问', leader: '袁凌', store: '城西门店 · 销售二组', rank: 2, rankTotal: 12 },
  { id: 'st_2', name: '陈可', staffNo: '0221', title: '销售顾问', leader: '袁凌', store: '城西门店 · 销售二组' },
  { id: 'st_3', name: '阿泽', staffNo: '0226', title: '销售顾问', leader: '袁凌', store: '城西门店 · 销售二组' },
];

const commissionTiers = [
  { minGmvCent: 0, rate: 0.03 },
  { minGmvCent: 5000000, rate: 0.045 },
  { minGmvCent: 8000000, rate: 0.06 },
];

/** 产品（含团期） */
const raw = [
  {
    id: 'p1', name: '丽江·香格里拉 6日5晚 亲子小团', dest: '云南', from: '杭州',
    days: 6, nights: 5, settle: 268000, retail: 358000, rate: 0.25, img: 'lijiang',
    type: 'group', typeLabel: '跟团游', tags: ['亲子', '小团', '纯玩'],
    resource: '云南康辉国旅', rating: '4.9', sold: 186,
    plan: [
      ['D1', '杭州 → 丽江', '直飞丽江，专车接机，入住束河古镇纳西客栈'],
      ['D2', '玉龙雪山 · 蓝月谷', '大索道登冰川公园，下午《印象丽江》'],
      ['D3', '丽江 → 香格里拉', '普达措国家公园，属都湖栈道徒步'],
      ['D4', '独克宗古城', '藏民家访、松赞林寺，高原星空'],
      ['D5', '香格里拉 → 丽江', '自由活动，可选古城慢游'],
      ['D6', '丽江 → 杭州', '送机返程'],
    ],
    inc: ['全程 5 晚精选客栈 / 酒店', '5 早 6 正餐（含 1 顿藏餐）', '全程空调旅游车 + 专车接送机', '首道大门票及索道', '中文导游 + 亲子领队'],
    exc: ['往返大交通（可代订，+¥1,240/人起）', '个人消费及单房差', '旅游意外险（¥35/人）'],
    trips: [['2026-12-12', 6], ['2026-12-19', 9], ['2026-12-26', 12], ['2027-01-02', 0]],
  },
  {
    id: 'p2', name: '伊犁·那拉提 8日7晚 深度环线', dest: '新疆', from: '杭州',
    days: 8, nights: 7, settle: 428000, retail: 568000, rate: 0.28, img: 'yili',
    type: 'group', typeLabel: '跟团游', tags: ['摄影', '深度', '小团'],
    resource: '新疆远山国旅', rating: '4.8', sold: 94,
    plan: [
      ['D1', '杭州 → 伊宁', '经停乌鲁木齐，入住伊宁'],
      ['D2', '赛里木湖', '环湖公路，果子沟大桥观景'],
      ['D3', '那拉提草原', '空中草原骑马，哈萨克家访'],
      ['D4', '巴音布鲁克', '九曲十八弯日落'],
    ],
    inc: ['7 晚精选酒店', '7 早 10 正', '全程旅游车', '首道门票'],
    exc: ['往返大交通', '单房差', '个人消费'],
    trips: [['2027-06-13', 8], ['2027-06-27', 12], ['2027-07-11', 16]],
  },
  {
    id: 'p3', name: '三亚·亚龙湾 5日4晚 亲子度假', dest: '海南', from: '杭州',
    days: 5, nights: 4, settle: 198000, retail: 268000, rate: 0.30, img: 'sanya',
    type: 'free', typeLabel: '自由行', tags: ['亲子', '海岛', '酒店好'],
    resource: '海南康辉国旅', rating: '4.9', sold: 312,
    plan: [
      ['D1', '杭州 → 三亚', '专车接机，入住亚龙湾海景酒店'],
      ['D2', '亚龙湾自由活动', '沙滩、泳池、儿童俱乐部'],
      ['D3', '蜈支洲岛', '含往返船票与岛上电瓶车'],
      ['D4', '亚特兰蒂斯水世界', '可选夜场'],
      ['D5', '三亚 → 杭州', '送机返程'],
    ],
    inc: ['4 晚海景房含双早', '接送机', '蜈支洲岛套票'],
    exc: ['往返机票', '正餐', '水上项目'],
    trips: [['2026-12-10', 14], ['2026-12-24', 6], ['2027-01-07', 20]],
  },
  {
    id: 'p4', name: '日本关西 · 京都奈良 6日5晚 赏枫', dest: '日本', from: '杭州',
    days: 6, nights: 5, settle: 698000, retail: 898000, rate: 0.22, img: 'kyoto',
    type: 'outbound', typeLabel: '出境游', tags: ['赏枫', '深度', '小团'],
    resource: '日本 JTB 合作方', rating: '4.7', sold: 78,
    plan: [
      ['D1', '杭州 → 大阪', '直飞关西机场，入住大阪'],
      ['D2', '京都', '清水寺、二年坂三年坂、祇园'],
      ['D3', '岚山', '竹林小径、渡月桥、嵯峨野小火车'],
      ['D4', '奈良', '东大寺、奈良公园喂鹿'],
      ['D5', '大阪', '心斋桥自由购物'],
      ['D6', '大阪 → 杭州', '送机返程'],
    ],
    inc: ['5 晚市区酒店含早', '关西机场接送', '行程内交通', '首道门票'],
    exc: ['往返机票', '签证费', '正餐', '个人消费'],
    trips: [['2026-11-28', 0], ['2026-12-05', 4], ['2026-12-12', 10]],
  },
  {
    id: 'p5', name: '张家界·天门山 4日3晚 云海纯玩', dest: '湖南', from: '杭州',
    days: 4, nights: 3, settle: 158000, retail: 218000, rate: 0.27, img: 'zjj',
    type: 'group', typeLabel: '跟团游', tags: ['纯玩', '爬山', '摄影'],
    resource: '张家界中青旅', rating: '4.6', sold: 205,
    plan: [
      ['D1', '杭州 → 张家界', '入住武陵源'],
      ['D2', '张家界国家森林公园', '袁家界、天子山'],
      ['D3', '天门山', '玻璃栈道、99 道弯'],
      ['D4', '张家界 → 杭州', '返程'],
    ],
    inc: ['3 晚酒店含早', '3 早 5 正', '景区环保车', '首道门票'],
    exc: ['往返大交通', '索道自选段', '个人消费'],
    trips: [['2026-12-16', 16], ['2026-12-23', 20], ['2026-12-30', 24]],
  },
  {
    id: 'p6', name: '敦煌·青甘大环线 7日6晚 摄影线', dest: '甘肃', from: '杭州',
    days: 7, nights: 6, settle: 398000, retail: 498000, rate: 0.22, img: 'dunhuang',
    type: 'group', typeLabel: '跟团游', tags: ['摄影', '深度'],
    resource: '甘肃丝路国旅', rating: '4.7', sold: 63,
    plan: [
      ['D1', '杭州 → 兰州', '入住兰州'],
      ['D2', '张掖丹霞', '七彩丹霞日落'],
      ['D3', '嘉峪关', '天下第一关'],
      ['D4', '敦煌', '莫高窟、鸣沙山月牙泉'],
    ],
    inc: ['6 晚酒店含早', '全程旅游车', '首道门票', '摄影指导'],
    exc: ['往返大交通', '正餐', '个人消费'],
    trips: [['2026-12-28', 6], ['2027-01-11', 12], ['2027-02-08', 18]],
  },
];

const products = raw.map(p => ({
  id: p.id,
  supplierId: supplier.id,
  name: p.name,
  dest: p.dest,
  departCity: p.from,
  days: p.days,
  nights: p.nights,
  settleCent: p.settle,
  retailCent: p.retail,
  commissionRate: p.rate,
  cover: IMG[p.img],
  type: p.type,
  typeLabel: p.typeLabel,
  tags: p.tags,
  resource: p.resource,
  rating: p.rating,
  soldTotal: p.sold,
  plan: p.plan.map(x => ({ day: x[0], title: x[1], desc: x[2] })),
  includes: p.inc,
  excludes: p.exc,
  status: 'on',
}));

/** 团期：capacity 固定 24~32，sold = capacity − 余位 */
const trips = [];
raw.forEach(p => {
  p.trips.forEach(([date, seats], i) => {
    const capacity = 24 + (i % 3) * 4;
    trips.push({
      id: 't_' + p.id + '_' + (i + 1),
      productId: p.id,
      date,
      capacity,
      sold: capacity - seats,
      seats,
      guide: ['和丽萍', '王海燕', '马建军', '李春'][i % 4],
      status: seats === 0 ? 'full' : 'open',
    });
  });
});

const clients = [
  { id: 'c1', name: '示例客户1', phone: '10000000001', tags: ['亲子'], source: '门店转介', totalSpentCent: 8640000, tripCount: 6, nextFollowAt: '2026-12-05', ownerId: 'st_1', note: '女儿 8 岁，怕晒；习惯提前 1 个月定；对酒店房型敏感', owner: '林小满' },
  { id: 'c2', name: '示例客户2', phone: '10000000002', tags: ['银发'], source: '老客户', totalSpentCent: 4260000, tripCount: 4, nextFollowAt: '2026-12-10', ownerId: 'st_1', note: '喜欢慢节奏，厌恶购物店', owner: '林小满' },
  { id: 'c3', name: '示例客户3', phone: '10000000003', tags: ['企业'], source: '企业合作', totalSpentCent: 31600000, tripCount: 3, nextFollowAt: '2026-12-08', ownerId: 'st_1', note: '公司团建，走对公账，需专票', owner: '林小满' },
  { id: 'c4', name: '示例客户4', phone: '10000000004', tags: ['闺蜜游'], source: '小红书', totalSpentCent: 2890000, tripCount: 3, nextFollowAt: '2026-12-12', ownerId: 'st_1', note: '爱拍照，愿意为住宿加钱', owner: '林小满' },
  { id: 'c5', name: '示例客户5', phone: '10000000005', tags: ['摄影'], source: '摄影社群', totalSpentCent: 5120000, tripCount: 5, nextFollowAt: '2026-12-20', ownerId: 'st_1', note: '追日出日落，行程要留自由度', owner: '林小满' },
  { id: 'c6', name: '示例客户6', phone: '10000000006', tags: ['亲子'], source: '门店转介', totalSpentCent: 1980000, tripCount: 2, nextFollowAt: '2026-12-15', ownerId: 'st_1', note: '两个孩子，需要三人房', owner: '林小满' },
  { id: 'c7', name: '示例客户7', phone: '10000000007', tags: ['企业'], source: '企业合作', totalSpentCent: 13800000, tripCount: 3, nextFollowAt: '2027-02-01', ownerId: 'st_1', note: '年会出行，规模 40+', owner: '林小满' },
  { id: 'c8', name: '示例客户8', phone: '10000000008', tags: ['亲子'], source: '朋友圈', totalSpentCent: 716000, tripCount: 1, nextFollowAt: '2026-12-28', ownerId: 'st_2', note: '首次出行，预算 1 万内', owner: '陈可' },
  { id: 'c9', name: '示例客户9', phone: '10000000009', tags: ['亲子'], source: '门店转介', totalSpentCent: 0, tripCount: 0, nextFollowAt: '2026-12-18', ownerId: 'st_2', note: '咨询中，未成交', owner: '陈可' },
  { id: 'c10', name: '示例客户10', phone: '10000000010', tags: ['银发'], source: '老客户转介', totalSpentCent: 0, tripCount: 0, nextFollowAt: '2026-12-26', ownerId: 'st_3', note: '想带父母去海南过冬', owner: '阿泽' },
];

/** 订单：3 待确认 + 3 待出行 + 2 已完成 */
const orders = [
  { id: 'o1', no: 'NB12031', tripId: 't_p3_2', productId: 'p3', staffId: 'st_1', qty: 6, sellUnitCent: 268000, settleUnitCent: 198000, status: 'pending', contactName: '示例客户1', contactPhone: '10000000001', tripDate: '2026-12-24', createdAt: '2026-12-10T09:31:00+08:00' },
  { id: 'o2', no: 'SX1202J', tripId: 't_p1_1', productId: 'p1', staffId: 'st_1', qty: 2, sellUnitCent: 358000, settleUnitCent: 268000, status: 'pending', contactName: '示例客户6', contactPhone: '10000000006', tripDate: '2026-12-12', createdAt: '2026-12-10T08:12:00+08:00' },
  { id: 'o3', no: 'NB12028', tripId: 't_p2_1', productId: 'p2', staffId: 'st_3', qty: 4, sellUnitCent: 568000, settleUnitCent: 428000, status: 'pending', contactName: '示例客户10', contactPhone: '10000000010', tripDate: '2027-06-13', createdAt: '2026-12-09T17:40:00+08:00' },
  { id: 'o4', no: 'HG1203A', tripId: 't_p3_1', productId: 'p3', staffId: 'st_1', qty: 3, sellUnitCent: 268000, settleUnitCent: 198000, status: 'booked', contactName: '示例客户1', contactPhone: '10000000001', tripDate: '2026-12-10', createdAt: '2026-12-01T10:20:00+08:00' },
  { id: 'o5', no: 'HG1201B', tripId: 't_p1_2', productId: 'p1', staffId: 'st_1', qty: 4, sellUnitCent: 358000, settleUnitCent: 268000, status: 'booked', contactName: '示例客户6', contactPhone: '10000000006', tripDate: '2026-12-19', createdAt: '2026-12-02T15:05:00+08:00' },
  { id: 'o6', no: 'HG1203G', tripId: 't_p1_1', productId: 'p1', staffId: 'st_1', qty: 2, sellUnitCent: 358000, settleUnitCent: 268000, status: 'booked', contactName: '示例客户8', contactPhone: '10000000008', tripDate: '2026-12-12', createdAt: '2026-12-03T11:30:00+08:00' },
  { id: 'o7', no: 'HG1128C', tripId: 't_p6_1', productId: 'p6', staffId: 'st_1', qty: 2, sellUnitCent: 498000, settleUnitCent: 398000, status: 'done', contactName: '示例客户5', contactPhone: '10000000005', tripDate: '2026-11-02', createdAt: '2026-10-20T09:00:00+08:00' },
  { id: 'o8', no: 'HG1112D', tripId: 't_p4_1', productId: 'p4', staffId: 'st_1', qty: 2, sellUnitCent: 898000, settleUnitCent: 698000, status: 'done', contactName: '示例客户4', contactPhone: '10000000004', tripDate: '2026-11-28', createdAt: '2026-11-10T16:00:00+08:00' },
  { id: 'o9', no: 'HG1116E', tripId: 't_p5_1', productId: 'p5', staffId: 'st_1', qty: 6, sellUnitCent: 218000, settleUnitCent: 158000, status: 'done', contactName: '示例客户7', contactPhone: '10000000007', tripDate: '2026-11-16', createdAt: '2026-11-01T10:00:00+08:00' },
  { id: 'o10', no: 'HG1201C', tripId: 't_p5_2', productId: 'p5', staffId: 'st_2', qty: 2, sellUnitCent: 218000, settleUnitCent: 158000, status: 'booked', contactName: '示例客户9', contactPhone: '10000000009', tripDate: '2026-12-23', createdAt: '2026-12-04T14:00:00+08:00' },
  { id: 'o11', no: 'HG1205F', tripId: 't_p3_3', productId: 'p3', staffId: 'st_3', qty: 3, sellUnitCent: 268000, settleUnitCent: 198000, status: 'done', contactName: '示例客户2', contactPhone: '10000000002', tripDate: '2026-11-30', createdAt: '2026-11-18T09:00:00+08:00' },
];

const promotions = [
  { id: 'pr1', staffId: 'st_1', productId: 'p1', code: 'LM0317', visits: 128, leads: 24, orders: 3 },
  { id: 'pr2', staffId: 'st_1', productId: 'p2', code: 'LM0318', visits: 96, leads: 18, orders: 2 },
  { id: 'pr3', staffId: 'st_1', productId: 'p3', code: 'LM0319', visits: 74, leads: 12, orders: 1 },
  { id: 'pr4', staffId: 'st_2', productId: 'p3', code: 'CK0201', visits: 41, leads: 7, orders: 0 },
];

/** 渠道自定价（演示：把一个产品调高 300 元卖） */
const priceOverrides = { p1: 388000 };

const profile = {
  staff: staffs[0],
  monthGmvCent: 7052000,
  monthCommissionCent: 317300,
  monthTargetCent: 8000000,
  dueFollow: 3,
  newClientsThisMonth: 9,
};

module.exports = { supplier, channel, staffs, commissionTiers, products, trips, clients, orders, promotions, priceOverrides, profile, IMG };

},"money":function(module,require){
/** 金额工具：内部一律整数分，只在显示时转元 */

function thousands(n) {
  const neg = n < 0;
  const s = String(Math.abs(Math.round(n)));
  const out = s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (neg ? '-' : '') + out;
}

/** 分 → 元字符串（不带 ¥），四舍五入到元，如 268000 → '2,680' */
function fmt(cent) {
  return thousands(Math.round((Number(cent) || 0) / 100));
}

/** 分 → 元字符串，保留分（用于对账、单价这类需要精确的地方） */
function fmtExact(cent) {
  const v = (Number(cent) || 0) / 100;
  const fixed = Math.round(v * 100) / 100;
  if (Number.isInteger(fixed)) return thousands(fixed);
  const s = fixed.toFixed(2).replace(/0$/, '');
  const [i, d] = s.split('.');
  return thousands(Number(i)) + '.' + d;
}

/** 元字符串 → 分 */
function toCent(yuan) {
  const n = Number(String(yuan == null ? '' : yuan).replace(/[^\d.-]/g, ''));
  if (!isFinite(n)) return 0;
  return Math.round(n * 100);
}

/** 比例 → '25%' */
function pct(rate, digits) {
  const v = (Number(rate) || 0) * 100;
  const d = digits == null ? 0 : digits;
  return (Math.round(v * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d) + '%';
}

module.exports = { thousands, fmt, fmtExact, toCent, pct };

},"pricing":function(module,require){
/**
 * 计价：双价（同行结算 / 建议零售）+ 渠道自定价 + 阶梯提成
 * 所有金额单位为「分」。
 */

/** 渠道实际卖价：有自定价用自定价，否则用建议零售 */
function sellCent(product, override) {
  const base = override != null && override > 0 ? override : product.retailCent;
  return base;
}

/** 渠道可赚（每人）= 卖价 − 结算价 */
function marginCent(product, override) {
  return sellCent(product, override) - product.settleCent;
}

/** 阶梯取档：返回命中的最高档 rate */
function tierRate(gmvCent, tiers) {
  let rate = 0;
  (tiers || []).forEach(t => {
    if (gmvCent >= t.minGmvCent && t.rate > rate) rate = t.rate;
  });
  return rate;
}

/** 下一档（用于进度条），没有下一档返回 null */
function nextTier(gmvCent, tiers) {
  const list = (tiers || []).slice().sort((a, b) => a.minGmvCent - b.minGmvCent);
  for (let i = 0; i < list.length; i++) {
    if (gmvCent < list[i].minGmvCent) {
      const prev = i > 0 ? list[i - 1].minGmvCent : 0;
      return {
        minGmvCent: list[i].minGmvCent,
        rate: list[i].rate,
        progress: list[i].minGmvCent === prev ? 1 : (gmvCent - prev) / (list[i].minGmvCent - prev),
      };
    }
  }
  return null;
}

/** 业务员提成（分） */
function commissionCent(totalCent, rate) {
  return Math.round(totalCent * (rate || 0));
}

/** 订单四种钱一次算清（下单时冻结成快照） */
function orderMoney(product, trip, qty, override, rate) {
  const sellUnit = sellCent(product, override);
  const settleUnit = trip && trip.settleCent != null ? trip.settleCent : product.settleCent;
  const total = sellUnit * qty;
  const settleTotal = settleUnit * qty;
  return {
    sellUnit,
    totalCent: total,
    settleUnit,
    settleTotalCent: settleTotal,
    marginCent: total - settleTotal,
    commissionCent: commissionCent(total, rate),
    rate: rate || 0,
  };
}

module.exports = { sellCent, marginCent, tierRate, nextTier, commissionCent, orderMoney };

},"store":function(module,require){
/**
 * 状态与业务规则（本地演示版）。
 * 所有金额为分；所有权限/归属判断在这里做，页面只渲染。
 */
const seed = require('./seed');
const P = require('./pricing');
const M = require('./money');

const KEY = 'lvpi-v2';

const clone = o => JSON.parse(JSON.stringify(o));

function fresh() {
  return clone({
    supplier: seed.supplier,
    channel: seed.channel,
    staffs: seed.staffs,
    commissionTiers: seed.commissionTiers,
    products: seed.products,
    trips: seed.trips,
    clients: seed.clients,
    orders: seed.orders,
    promotions: seed.promotions,
    priceOverrides: seed.priceOverrides,
    profile: seed.profile,
    shelf: ['p1', 'p2', 'p3'],
    events: [],
    attributions: {},
    applications: [],
  });
}

const shopFields = ['channel','staffs','commissionTiers','clients','orders','promotions','priceOverrides','profile','shelf','events','attributions','applications'];
function snapshot(db) {
  const record = {};
  shopFields.forEach(key => { record[key] = db[key]; });
  return record;
}
function directShop() {
  const record = snapshot(fresh());
  record.channel = {...record.channel,id:'direct',name:'远山文旅 · 自营门店',short:'远山自营',owner:'顾宁',level:'自营门店',settleAccount:'自营示例账户'};
  record.staffs = [{...record.staffs[0],name:'许禾',store:'远山自营门店',leader:'顾宁',staffNo:'0101'}];
  record.profile = {...record.profile,staff:record.staffs[0]};
  record.clients = [{...record.clients[0],id:'direct-client',name:'周女士',phone:'10000000011',owner:'许禾',ownerId:'st_1',tripCount:0,totalSpentCent:0,note:'自营门店示例客户'}];
  record.orders=[];record.promotions=[{id:'direct-pr1',code:'ZY0101',productId:'p1',staffId:'st_1',visits:0,leads:0,orders:0}];record.priceOverrides={};return record;
}
// One shared supplier catalog and seat pool, independent selling ledgers.
function selectShop(db, key, supplierView=false) {
  if(!['direct','partner'].includes(key)) return;
  if(!db.shopRecords) db.shopRecords={partner:snapshot(db),direct:directShop()};
  if(db.shopKey){
    const current=db.shopRecords[db.shopKey], changed=snapshot(db);
    if(db.supplierView){changed.orders=current.orders;changed.applications=current.applications;}
    Object.assign(current,changed);
  }
  Object.assign(db,db.shopRecords[key]);
  db.shopKey=key;db.supplierView=supplierView;
  if(supplierView){
    db.orders=db.shopRecords.partner.orders.concat(db.shopRecords.direct.orders);
    db.applications=db.supplierApplications||(db.supplierApplications=[]);
  }
}
function load() {
  try {
    const raw = wx.getStorageSync(KEY);
    if(raw && raw.products){
      const key=raw.shopKey||'partner';
      if(raw.shopRecords&&!raw.shopRecords[key])raw.shopRecords[key]=snapshot(raw);
      delete raw.shopKey;
      selectShop(raw,key);
      return raw;
    }
  } catch (e) { /* ignore */ }
  const db=fresh();selectShop(db,'partner');return db;
}

function save(db) {
  try {
    if(!db.shopRecords) selectShop(db,'partner');
    selectShop(db,db.shopKey,db.supplierView);
    const data={...db,...db.shopRecords[db.shopKey],supplierView:false};
    // Persist the active shop once, in its legacy location.
    const other=db.shopKey==='direct'?'partner':'direct';
    data.shopRecords={ [other]:db.shopRecords[other] };
    wx.setStorageSync(KEY,data);return true;
  } catch (e) { return false; }
}

/* ---------------- 查询 ---------------- */

const product = (db, id) => db.products.find(p => p.id === id) || null;
const trip = (db, id) => db.trips.find(t => t.id === id) || null;
const staff = (db, id) => db.staffs.find(s => s.id === id) || db.staffs[0];

function tripsOf(db, productId) {
  return db.trips.filter(t => t.productId === productId);
}

function sellOf(db, p) {
  return P.sellCent(p, db.priceOverrides[p.id]);
}

/** 市场：渠道商选货列表 */
function marketList(db, opt) {
  const o = opt || {};
  const isStaff = o.role === 'staff';
  const rate = isStaff?P.tierRate(monthGmvOf(db,'st_1'),db.commissionTiers):0;
  let items = db.products.filter(p => p.status === 'on');
  if(isStaff)items=items.filter(p=>db.shelf.includes(p.id));
  if (o.type && o.type !== 'all') items = items.filter(p => p.type === o.type);
  if (o.city) items = items.filter(p => p.departCity === o.city);
  if (o.q) {
    const q = String(o.q).trim();
    items = items.filter(p => [p.name, p.dest, p.departCity, seed.supplier.name].join(' ').indexOf(q) >= 0);
  }
  items = items.map(p => {
    const sell = sellOf(db, p);
    const margin = sell - p.settleCent;
    const ts = tripsOf(db, p.id);
    const first = ts.filter(t => t.status === 'open' && t.seats > 0)[0] || ts[0];
    return {
      id: p.id,
      name: p.name,
      dest: p.dest,
      days: p.days,
      nights: p.nights,
      departCity: p.departCity,
      supplierName: seed.supplier.name,
      cover: p.cover,
      sellCent: sell,
      sellText: M.fmt(sell),
      retailText: M.fmt(p.retailCent),
      settleText: isStaff ? '' : M.fmt(p.settleCent),
      marginCent: isStaff ? null : margin,
      marginText: isStaff ? '' : M.fmt(margin),
      sellText: isStaff ? M.fmt(sell) : M.fmt(sell),
      estimateText:isStaff?M.fmtExact(P.commissionCent(sell,rate)):'',
      rateText: M.pct(isStaff?rate:p.commissionRate,1),
      firstTripText: first ? first.date.slice(5).replace('-', '/') : '—',
      seatsText: first ? (first.seats > 0 ? '余 ' + first.seats + ' 位' : '已满') : '—',
      tripCount: ts.length,
      tags: p.tags,
    };
  });
  if (o.sort === 'new') items.sort((a, b) => (a.tripCount < b.tripCount ? 1 : -1));
  else items.sort((a, b) => b.marginCent - a.marginCent);
  return items;
}

/** 产品详情（销售视角：带价差） */
function detail(db, id, role) {
  const isStaff = role === 'staff';
  const p = product(db, id);
  if (!p) return null;
  const sell = sellOf(db, p);
  const ts = tripsOf(db, id).map(t => ({
    id: t.id,
    dateText: t.date.slice(5).replace('-', '/'),
    year: t.date.slice(0, 4),
    capacity: t.capacity,
    seats: t.seats,
    seatsText: t.seats > 0 ? '余 ' + t.seats + ' 位' : '已满',
    status: t.status,
    disabled: t.status !== 'open' || t.seats <= 0,
  }));
  return {
    id: p.id,
    name: p.name,
    dest: p.dest,
    days: p.days,
    nights: p.nights,
    cover: p.cover,
    tags: p.tags,
    resource: p.resource,
    rating: p.rating,
    soldTotal: p.soldTotal,
    supplierName: seed.supplier.name,
    supplierVerified: seed.supplier.verified,
    sellCent: sell,
    sellText: M.fmt(sell),
    retailText: M.fmt(p.retailCent),
    settleText: isStaff ? '' : M.fmt(p.settleCent),
    marginText: isStaff ? '' : M.fmt(sell - p.settleCent),
    marginCent: isStaff ? null : (sell - p.settleCent),
    estimateText:isStaff?M.fmtExact(P.commissionCent(sell,P.tierRate(monthGmvOf(db,'st_1'),db.commissionTiers))):'',
    isStaff: isStaff,
    plan: p.plan,
    includes: p.includes,
    excludes: p.excludes,
    file: fileMeta(p.file),
    trips: ts,
    inShelf: db.shelf.indexOf(p.id) >= 0,
  };
}

/** 货架 */
function shelfList(db) {
  const items = db.shelf.map(id => {
    const p = product(db, id);
    if (!p) return null;
    const sell = sellOf(db, p);
    const sold = db.orders.filter(o => o.productId === id && o.status !== 'cancelled').reduce((s, o) => s + o.qty, 0);
    const cum = db.orders
      .filter(o => o.productId === id && o.status !== 'cancelled')
      .reduce((s, o) => s + (o.sellUnitCent - o.settleUnitCent) * o.qty, 0);
    const ts = tripsOf(db, id);
    return {
      id: p.id,
      name: p.name,
      cover: p.cover,
      sellCent: sell,
      sellText: M.fmt(sell),
      marginText: M.fmt(sell - p.settleCent),
      soldCount: sold,
      stock: ts.reduce((s, t) => s + Math.max(0, t.seats), 0),
      cumText: M.fmt(cum),
    };
  }).filter(Boolean);
  const pending = db.orders.filter(o => o.status === 'booked');
  return {
    items,
    stats: {
      products: items.length,
      monthOrders: db.orders.filter(o => o.status !== 'cancelled').length,
      pendingSettleText: M.fmt(pending.reduce((s, o) => s + (o.sellUnitCent - o.settleUnitCent) * o.qty, 0)),
    },
  };
}

/* ---------------- 对客视图（脱敏：不给结算价、不给提成、不给资源方成本） ---------------- */
function guestView(db, id) {
  const p = product(db, id);
  if (!p) return null;
  const sell = sellOf(db, p);
  const ts = tripsOf(db, id).filter(t => t.status === 'open' && t.seats > 0);
  return {
    title: p.name,
    dest: p.dest,
    departCity: p.departCity,
    days: p.days,
    nights: p.nights,
    cover: p.cover,
    tags: p.tags,
    plan: p.plan,
    includes: p.includes,
    excludes: p.excludes,
    priceText: M.fmt(sell),
    unit: '人',
    trips: ts.map(t => ({ date: t.date, dateText: t.date.slice(5).replace('-', '/'), seatsText: t.seats > 0 ? '余 ' + t.seats + ' 位' : '已满' })),
    contactLine: '服务提供方：' + db.channel.name,
  };
}

/* ---------------- 申请（提现 / 开票） ---------------- */
function applyWithdraw(db, opt) {
  const booked = db.orders.filter(o => o.status === 'booked');
  const payable = booked.reduce((s, o) => s + (o.sellUnitCent - o.settleUnitCent) * o.qty, 0);
  if (payable <= 0) return { error: 'INVALID', message: '暂无可提现金额' };
  db.applications = db.applications || [];
  const app = {
    id: 'ap' + Date.now(), type: 'withdraw', amountCent: payable,
    account: db.channel.settleAccount, status: 'pending',
    createdAt: new Date().toISOString(),
  };
  db.applications.unshift(app);
  return { application: app };
}

function applyInvoice(db, opt) {
  // 单供应商演示：已完成订单都算这家供应商的应付
  const done = db.orders.filter(o => o.status === 'done');
  const amount = done.reduce((s, o) => s + o.settleUnitCent * o.qty, 0);
  if (amount <= 0) return { error: 'INVALID', message: '暂无可开票金额' };
  db.applications = db.applications || [];
  const app = {
    id: 'ap' + Date.now(), type: 'invoice', amountCent: amount,
    title: (opt && opt.title) || db.channel.name, status: 'pending',
    createdAt: new Date().toISOString(),
  };
  db.applications.unshift(app);
  return { application: app };
}

function applicationsOf(db, type) {
  return (db.applications || []).filter(a => !type || a.type === type).map(a => ({
    id: a.id,
    typeText: a.type === 'withdraw' ? '结算' : '开票',
    amountText: M.fmt(a.amountCent),
    status: a.status,
    statusText: a.status === 'pending' ? '待处理' : a.status === 'done' ? '已完成' : '已驳回',
    at: (a.createdAt || '').slice(0, 10),
    extra: a.account || a.title || '',
  }));
}

/* ---------------- 团期余位维护 ---------------- */
function setCapacity(db, tripId, capacity) {
  const t = trip(db, tripId);
  if (!t) return { error: 'NOT_FOUND', message: '团期不存在' };
  const cap = Number(capacity);
  if (!(cap >= t.sold)) return { error: 'INVALID', message: '总位不得少于已售 ' + t.sold + ' 位' };
  if (cap > 200) return { error: 'INVALID', message: '总位 1–200' };
  t.capacity = cap;
  t.seats = cap - t.sold;
  if (t.status === 'full' && t.seats > 0) t.status = 'open';
  if (t.seats <= 0 && t.status === 'open') t.status = 'full';
  return { trip: t, seats: t.seats };
}

function closeTrip(db, tripId) {
  const t = trip(db, tripId);
  if (!t) return { error: 'NOT_FOUND' };
  t.status = 'closed';
  return { ok: true };
}

/* ---------------- 附件 ---------------- */
const MAX_FILE_BYTES = 1024 * 1024;
const FILE_NAME_OK = /\.(pdf|docx?)$/i;

/** 上传前校验：类型白名单 + ≤1 MB（服务端也要再校验一次，前端只是提前拦） */
function validateFile(name, size) {
  if (!name) return { error: 'INVALID', message: '没有选到文件' };
  if (!FILE_NAME_OK.test(String(name))) return { error: 'INVALID', message: '只支持 PDF / Word 文件' };
  if (!(Number(size) > 0)) return { error: 'INVALID', message: '文件为空' };
  if (Number(size) > MAX_FILE_BYTES) return { error: 'INVALID', message: '文件需在 1 MB 以内' };
  return { ok: true };
}

function fileMeta(file) {
  if (!file) return null;
  const kb = Math.round((file.size || 0) / 1024);
  return { name: file.name, size: file.size, sizeText: kb >= 1024 ? (kb / 1024).toFixed(1) + ' MB' : kb + ' KB' };
}

/* ---------------- 归属（推广链接 90 天） ---------------- */
const DAY = 24 * 3600 * 1000;
const ATTR_DAYS = 90;

function attributionOwner(db, phone, nowMs) {
  const a = (db.attributions || {})[phone];
  if (!a) return null;
  return new Date(a.expireAt).getTime() > (nowMs || Date.now()) ? a.staffId : null;
}

function bindAttribution(db, phone, promoCode, nowMs) {
  const now = nowMs || Date.now();
  const pr = (db.promotions || []).find(p => p.code === promoCode);
  if (!pr) return null;
  db.attributions = db.attributions || {};
  const exist = db.attributions[phone];
  // 已有未过期归属：保持原业务员，仅刷新 90 天
  const staffId = exist && new Date(exist.expireAt).getTime() > now ? exist.staffId : pr.staffId;
  db.attributions[phone] = {
    phone,
    staffId,
    channelId: db.channel.id,
    firstAt: exist ? exist.firstAt : new Date(now).toISOString(),
    lastOrderAt: new Date(now).toISOString(),
    expireAt: new Date(now + ATTR_DAYS * DAY).toISOString(),
  };
  return db.attributions[phone];
}

/* ---------------- 订单 ---------------- */

const STATUS = { pending: '待确认', booked: '待出行', done: '已完成', cancelled: '已取消' };

function orderView(db, o) {
  const p = product(db, o.productId) || {};
  const st = staff(db, o.staffId);
  const total = o.sellUnitCent * o.qty;
  const settleTotal = o.settleUnitCent * o.qty;
  return {
    id: o.id,
    no: o.no,
    status: o.status,
    statusText: STATUS[o.status],
    title: p.name || '',
    cover: p.cover || '',
    qty: o.qty,
    dateText: (o.tripDate || '').slice(5).replace('-', '/'),
    totalCent: total,
    totalText: M.fmt(total),
    settleTotalText: M.fmt(settleTotal),
    marginText: M.fmt(total - settleTotal),
    commissionText: M.fmt(o.commissionCent || 0),
    contactName: o.contactName,
    contactPhone: o.contactPhone,
    staffName: st ? st.name : '',
    placedBy: o.placedBy || 'staff',
    placedText: o.placedBy === 'channel' ? '门店代录' : '业务员报单',
    channelName: o.channelName || seed.channel.short,
    deadlineText: o.confirmDeadline ? o.confirmDeadline.slice(11, 16) : '',
  };
}

function ordersFor(db, role, staffId, status) {
  let list = db.orders.slice();
  if (role === 'staff') list = list.filter(o => o.staffId === staffId);
  if (role === 'supplier') list = list; // 供应商看全部（单一供应商演示）
  if (role === 'channel') list = list; // 销售商看全店订单
  if (status && status !== 'all') list = list.filter(o => o.status === status);
  list.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  return list.map(o => orderView(db, o));
}

/** 下单：校验 → 扣余位 → 快照四种钱 */
function createOrder(db, opt) {
  const t = trip(db, opt.tripId);
  if (!t) return { error: 'TRIP_CLOSED', message: '团期不存在' };
  if (t.status !== 'open' || t.seats <= 0) return { error: 'TRIP_CLOSED', message: '该团期已满或已关闭' };
  if (opt.qty < 1 || opt.qty > 99) return { error: 'INVALID', message: '出行人数 1–99' };
  if (t.seats < opt.qty) return { error: 'SOLD_OUT', message: '余位不足，仅剩 ' + t.seats + ' 位' };

  const p = product(db, t.productId);
  if (!p || p.status !== 'on') return { error: 'PRODUCT_OFF', message: '产品已下架' };

  const sid0 = opt.staffId || 'st_1';
  // 归属优先：90 天内有归属的业务员拿这单；否则用下单人；带推广码则绑定归属
  if (opt.promoCode) bindAttribution(db, opt.contactPhone, opt.promoCode);
  const sid = attributionOwner(db, opt.contactPhone) || sid0;
  const monthGmv = monthGmvOf(db, sid) + 0;
  const rate = P.tierRate(monthGmv, db.commissionTiers);
  const m = P.orderMoney(p, t, opt.qty, db.priceOverrides[p.id], rate);
  if (m.sellUnit < p.settleCent) return { error: 'BELOW_SETTLE', message: '卖价不能低于同行结算价' };

  const now = new Date();
  const order = {
    id: 'o' + Date.now(),
    no: 'NB' + String(now.getMonth() + 1).padStart(2, '0') + String(now.getDate()).padStart(2, '0') + String(db.orders.length + 1).padStart(2, '0'),
    tripId: t.id,
    productId: p.id,
    supplierId: p.supplierId,
    staffId: sid,
    qty: opt.qty,
    sellUnitCent: m.sellUnit,
    settleUnitCent: m.settleUnit,
    commissionCent: m.commissionCent,
    commissionRate: m.rate,
    status: 'pending',
    shopKey:db.shopKey||'partner',channelName:db.channel.short,
    placedBy: opt.placedBy || 'staff',
    placedByName: opt.placedByName || '',
    contactName: opt.contactName,
    contactPhone: opt.contactPhone,
    tripDate: t.date,
    createdAt: now.toISOString(),
    confirmDeadline: new Date(now.getTime() + 2 * 3600 * 1000).toISOString(),
  };

  t.sold += opt.qty;
  t.seats -= opt.qty;
  if (t.seats <= 0) t.status = 'full';

  db.orders.unshift(order);
  if (opt.contactName) {
    const exist = db.clients.find(c => c.phone === opt.contactPhone);
    if (!exist) {
      db.clients.unshift({
        createdAt: new Date().toISOString(),
        id: 'c' + Date.now(), name: opt.contactName, phone: opt.contactPhone,
        tags: [], source: '代客下单', totalSpentCent: 0, tripCount: 0,
        nextFollowAt: null, ownerId: sid, note: '', owner: (staff(db, sid) || {}).name,
      });
    }
  }
  return { order: orderView(db, order) };
}

function confirmOrder(db, id) {
  const o = db.orders.find(x => x.id === id);
  if (!o) return { error: 'NOT_FOUND', message: '订单不存在' };
  if (o.status !== 'pending') return { error: 'TAKEN', message: '订单已处理' };
  o.status = 'booked';
  o.confirmedAt = new Date().toISOString();
  return { order: orderView(db, o) };
}

function rejectOrder(db, id, reason) {
  const o = db.orders.find(x => x.id === id);
  if (!o) return { error: 'NOT_FOUND', message: '订单不存在' };
  if (o.status !== 'pending') return { error: 'TAKEN', message: '订单已处理' };
  releaseSeats(db, o);
  o.status = 'cancelled';
  o.cancelReason = reason || 'rejected';
  o.cancelledAt = new Date().toISOString();
  return { order: orderView(db, o) };
}

function cancelOrder(db, id) {
  const o = db.orders.find(x => x.id === id);
  if (!o) return { error: 'NOT_FOUND', message: '订单不存在' };
  if (o.status !== 'pending') return { error: 'DEADLINE_PASSED', message: '已确认的订单需人工处理' };
  releaseSeats(db, o);
  o.status = 'cancelled';
  o.cancelReason = 'manual';
  o.cancelledAt = new Date().toISOString();
  return { order: orderView(db, o) };
}

function releaseSeats(db, o) {
  const t = trip(db, o.tripId);
  if (!t) return;
  t.sold = Math.max(0, t.sold - o.qty);
  t.seats += o.qty;
  if (t.status === 'full' && t.seats > 0) t.status = 'open';
}

/** 超时扫描：pending 且过确认期限 → 自动取消并回补余位 */
function tickTimeouts(db, nowMs) {
  const now = nowMs || Date.now();
  let n = 0;
  db.orders.forEach(o => {
    if (o.status === 'pending' && o.confirmDeadline && new Date(o.confirmDeadline).getTime() < now) {
      releaseSeats(db, o);
      o.status = 'cancelled';
      o.cancelReason = 'timeout';
      o.cancelledAt = new Date().toISOString();
      n++;
    }
  });
  return n;
}

function departTrip(db, tripId) {
  const t = trip(db, tripId);
  if (!t) return { error: 'NOT_FOUND' };
  t.status = 'departed';
  db.orders.forEach(o => { if (o.tripId === tripId && o.status === 'booked') o.status = 'done'; });
  return { ok: true };
}

/* ---------------- 提成 / 收益 ---------------- */

function countedThisMonth(o,staffId) {
  const now=new Date(), at=new Date(o.createdAt);
  return o.staffId===staffId && (o.status==='booked'||o.status==='done') && at.getFullYear()===now.getFullYear() && at.getMonth()===now.getMonth();
}
function monthGmvOf(db, staffId) {
  return db.orders
    .filter(o => countedThisMonth(o,staffId))
    .reduce((s, o) => s + o.sellUnitCent * o.qty, 0);
}

function commissionOf(db, staffId) {
  const gmv = monthGmvOf(db, staffId);
  const rate = P.tierRate(gmv, db.commissionTiers);
  const nt = P.nextTier(gmv, db.commissionTiers);
  // 只有「待出行 / 已完成」计入业绩与提成；待确认还没接单，不算
  const counted = db.orders.filter(o => countedThisMonth(o,staffId));
  const commission = Math.round(gmv * rate);
  return {
    gmvCent: gmv,
    gmvText: M.fmt(gmv),
    rate,
    rateText: M.pct(rate, 1),
    commissionCent: commission,
    commissionText: M.fmt(commission),
    orderCount: counted.length,
    avgTicketText: M.fmt(counted.length ? Math.round(gmv / counted.length) : 0),
    next: nt,
    nextText: nt ? M.fmt(nt.minGmvCent) : '',
    nextRateText: nt ? M.pct(nt.rate, 0) : '',
    progressPct: nt ? Math.round(nt.progress * 100) : 100,
    rows: counted.map(o => {
      const p = product(db, o.productId) || {};
      return {
        id: o.id, title: p.name, no: o.no, qty: o.qty, dateText: (o.tripDate || '').slice(5).replace('-', '/'),
        statusText: STATUS[o.status],
        status: o.status,
        amountText: M.fmt(Math.round(o.sellUnitCent * o.qty * rate)),
        rateText: M.pct(rate, 1),
        totalText: M.fmt(o.sellUnitCent * o.qty),
      };
    }),
  };
}

function incomeOf(db) {
  const active = db.orders.filter(o => o.status !== 'cancelled');
  const booked = active.filter(o => o.status === 'booked');
  const done = active.filter(o => o.status === 'done');
  const margin = list => list.reduce((s, o) => s + (o.sellUnitCent - o.settleUnitCent) * o.qty, 0);
  return {
    monthText: M.fmt(margin(active)),
    gmvText: M.fmt(active.reduce((s, o) => s + o.sellUnitCent * o.qty, 0)),
    pendingSettleText: M.fmt(margin(booked)),
    settledText: M.fmt(margin(done)),
    orderCount: active.length,
    rows: active.map(o => {
      const p = product(db, o.productId) || {};
      return {
        id: o.id, title: p.name, no: o.no, qty: o.qty,
        dateText: (o.tripDate || '').slice(5).replace('-', '/'),
        status: o.status, statusText: STATUS[o.status],
        amountText: M.fmt((o.sellUnitCent - o.settleUnitCent) * o.qty),
      };
    }),
  };
}

/* ---------------- 客户 ---------------- */

function clientList(db, opt) {
  const o = opt || {};
  let list = db.clients.slice();
  if (o.ownerId) list = list.filter(c => c.ownerId === o.ownerId);
  if (o.tag && o.tag !== '全部') list = list.filter(c => (c.tags || []).indexOf(o.tag) >= 0);
  if (o.q) list = list.filter(c => (c.name + c.phone).indexOf(String(o.q).trim()) >= 0);
  return list.map(c => ({
    id: c.id, name: c.name, phone: c.phone, tags: c.tags, source: c.source,
    spentText: M.fmt(c.totalSpentCent), tripCount: c.tripCount,
    nextFollowText: (c.nextFollowAt || '').slice(5).replace('-', '-'),
    due: c.nextFollowAt ? new Date(c.nextFollowAt) <= new Date() : false,
    owner: c.owner,
    initial: c.name.slice(0, 1),
  }));
}

function clientDetail(db, id) {
  const c = db.clients.find(x => x.id === id);
  if (!c) return null;
  const orders = db.orders.filter(o => o.contactPhone === c.phone);
  return {
    id: c.id, name: c.name, phone: c.phone, tags: c.tags, source: c.source,
    note: c.note, owner: c.owner,
    spentText: M.fmt(c.totalSpentCent), tripCount: c.tripCount,
    avgText: M.fmt(c.tripCount ? Math.round(c.totalSpentCent / c.tripCount) : 0),
    initial: c.name.slice(0, 1),
    timeline: (db.events || []).filter(e => e.clientId === c.id).slice(0, 6).map(e => ({
      note: e.note, channel: e.channel || '微信',
      at: (function (iso) {
        const d = new Date(iso);
        if (isNaN(d.getTime())) return '';
        const p2 = n => String(n).padStart(2, '0');
        return p2(d.getMonth() + 1) + '-' + p2(d.getDate()) + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes());
      })(e.at),
    })),
    orders: orders.map(o => ({ id: o.id, no: o.no, statusText: STATUS[o.status], status: o.status })),
  };
}

function addFollow(db, clientId, note, channel) {
  const c = db.clients.find(x => x.id === clientId);
  if (!c) return { error: 'NOT_FOUND' };
  db.events = db.events || [];
  db.events.unshift({ clientId, type: 'follow', channel: channel || '微信', note, at: new Date().toISOString() });
  c.nextFollowAt = null;
  return { ok: true };
}

/** 登记客户：手机号全局唯一，重复返回原归属 */
function createClient(db, opt) {
  const phone = String(opt.phone || '').replace(/[\s-]/g, '');
  if (!/^1\d{10}$/.test(phone)) return { error: 'INVALID', message: '请填写 11 位手机号' };
  const exist = db.clients.find(c => c.phone === phone);
  if (exist) return { error: 'CONFLICT', message: '该客户已登记', owner: exist.owner };
  const owner = opt.ownerId || 'st_1';
  const st = staff(db, owner);
  const client = {
    createdAt: new Date().toISOString(),
    id: 'c' + Date.now(),
    name: String(opt.name || '').trim() || '未命名客户',
    phone,
    tags: opt.tag ? [opt.tag] : [],
    source: opt.source || '门店转介',
    totalSpentCent: 0,
    tripCount: 0,
    nextFollowAt: null,
    ownerId: owner,
    owner: st ? st.name : '',
    note: opt.note || '',
  };
  db.clients.unshift(client);
  return { client };
}

module.exports = {
  selectShop, KEY, STATUS, load, save, fresh, clone,
  product, trip, staff, tripsOf, sellOf,
  marketList, detail, shelfList, guestView,
  ordersFor, orderView, createOrder, confirmOrder, rejectOrder, cancelOrder, departTrip, tickTimeouts, releaseSeats,
  monthGmvOf, commissionOf, incomeOf,
  clientList, clientDetail, addFollow, createClient,
  attributionOwner, bindAttribution,
  validateFile, fileMeta, MAX_FILE_BYTES,
  applyWithdraw, applyInvoice, applicationsOf, setCapacity, closeTrip,
};

},"index":function(module,require){
const S = require('../../lib/store');
const M = require('../../lib/money');
const P = require('../../lib/pricing');

const ROLES = {
  channel:{label:'门店负责人',tabs:[
    {key:'market',label:'采购选货',icon:'bag'},{key:'shelf',label:'本店货架',icon:'layers'},
    {key:'orders',label:'门店订单',icon:'doc'},{key:'me',label:'门店管理',icon:'user'}]},
  supplier:{label:'供应商',tabs:[
    {key:'orders',label:'接单',icon:'doc'},{key:'products',label:'供货',icon:'box'},
    {key:'trips',label:'团期余位',icon:'cal'}]},
  staff:{label:'业务员',tabs:[
    {key:'myclients',label:'跟客户',icon:'users'},{key:'market',label:'选线路',icon:'bag'},
    {key:'orders',label:'我的报单',icon:'doc'}]},
};
const PRIMARY_PARENT = {
  channel:{clients:'me',income:'me'},
  supplier:{work:'orders',statementSup:'orders'},
  staff:{commission:'orders',promo:'market',me:'orders'},
};

const TYPES = [
  { key: 'all', label: '全部' },
  { key: 'group', label: '跟团游' },
  { key: 'free', label: '自由行' },
  { key: 'outbound', label: '出境游' },
  { key: 'custom', label: '单团定制' },
  { key: 'ticket_hotel', label: '门票/酒店' },
];

const CLIENT_TAGS = ['全部', '亲子', '银发', '企业', '摄影', '闺蜜游'];

Page({
  data: {
    role: 'staff',
    page: 'myclients',
    tab: 'myclients',
    tabs: ROLES.staff.tabs,
    roleLabel: '业务员',
    types: TYPES,
    type: 'all',
    q: '',
    sort: 'commission',
    clientTags: CLIENT_TAGS,
    clientTag: '全部',
    covers: ['assets/lijiang.jpg', 'assets/yili.jpg', 'assets/sanya.jpg', 'assets/kyoto.jpg', 'assets/zjj.jpg', 'assets/dunhuang.jpg'],
    editProductId: '',
    pendingClient: null,
    channelOwner: '袁凌',
    offline: false,
    docKind: '',
    doc: null,
    entryGroups: [
      {shop:'direct',title:'自营销售团队',actions:[{role:'staff',label:'业务员 · 选品报单'},{role:'channel',label:'负责人 · 定价管店'}]},
      {shop:'partner',title:'合作旅行社',actions:[{role:'staff',label:'业务员 · 选品报单'},{role:'channel',label:'负责人 · 定价管店'}]},
      {shop:'shared',title:'上游供货',actions:[{role:'supplier',label:'供应商 · 发产品接单'}]},
    ],
    roleOptions: [
      { key: 'channel', label: '销售商', hint: '线路 · 在售 · 客户' },
      { key: 'supplier', label: '供应商', hint: '产品 · 行程与团期' },
      { key: 'staff', label: '业务员', hint: '客户 · 提成 · 推广' },
    ],
    form: '',
    // 各屏数据
    items: [],
    hero: null,
    stats: null,
    detail: null,
    productId: '',
    tripId: '',
    qty: 1,
    orderTotal: '0',
    orderMargin: '0',
    shelf: null,
    clients: [],
    client: null,
    clientId: '',
    income: null,
    me: null,
    sheet: '',
    sheetOffset: 0,
    sheetTitle: '',
    info: { title: '', rows: [] },
    toast: '',
    orderStatus: 'all',
    orders: [],
  },

  onLoad(query) {
    this.db = S.load();
    const key=query&&query.shop==='direct'?'direct':query&&query.shop==='partner'?'partner':'direct';
    S.selectShop(this.db,key,true);
    const fixed = S.tickTimeouts(this.db);
    S.selectShop(this.db,key);
    // 首次进入也落一次盘：否则 storage 为空，外部工具读不到基线
    S.save(this.db);
    if (fixed) console.log('[timeout] 自动取消 ' + fixed + ' 笔超时订单');

    // 分享链接落地：?p=<productId> 直接打开该产品
    const p = query && (query.p || query.productId);
    if (p && S.product(this.db, p)) {
      this.setData({ role: 'staff', page: 'guest', tab: 'market', productId: p,guest:S.guestView(this.db,p) });
    }

    // 断网提示
    wx.onNetworkStatusChange && wx.onNetworkStatusChange(res => {
      if (!res.isConnected) this.setData({ offline: true });
      else this.setData({ offline: false });
    });

    this.render();
  },

  /** 打开静态文档页（隐私政策 / 用户协议） */
  openDoc(e) {
    const kind = e.currentTarget.dataset.kind;
    this.setData({ page: 'doc', docKind: kind });
    this.render();
    wx.pageScrollTo({ scrollTop: 0, duration: 0 });
  },

  /** 清空演示数据，回到初始种子 */
  resetDemo() {
    wx.showModal({
      title: '恢复初始数据？',
      content: '订单、客户、调价与申请记录将恢复到初始状态。',
      success: r => {
        if (!r.confirm) return;
        try { wx.removeStorageSync(S.KEY); } catch (e) { /* 没数据就无所谓 */ }
        this.db = S.fresh();
        S.save(this.db);
        this.setData({ role: 'channel', page: 'market', tab: 'market', productId: '', clientId: '' });
        this.render();
        this.toast('数据已重置');
      },
    });
  },

  /* ---------- 渲染 ---------- */
  render() {
    const role = this.data.role;
    const p = this.data.page;
    const db = this.db;
    const d = {
      shopKey:db.shopKey, shopName:db.channel.short,staffName:db.staffs[0].name,channelOwner:db.channel.owner,shopMode:db.shopKey==='direct'?'自营':'同行批发',posterPrice:M.fmt(S.sellOf(db,S.product(db,'p3'))),
      role,
      page: p,
      tab: this.data.tab,
      tabs: ROLES[role].tabs,
      navParent: PRIMARY_PARENT[role][p] || p,
      parentLabel: (ROLES[role].tabs.find(t=>t.key===PRIMARY_PARENT[role][p])||{}).label || '',
      roleLabel: ROLES[role].label,
    };

    if (role === 'channel') {
      if (p === 'market') this.renderMarket(d);
      else if (p === 'product') d.detail = S.detail(db, this.data.productId, this.data.role);
      else if (p === 'shelf') d.shelf = S.shelfList(db);
      else if (p === 'clients') this.renderClients(d);
      else if (p === 'client') d.client = S.clientDetail(db, this.data.clientId);
      else if (p === 'income') d.income = S.incomeOf(db);
      else if (p === 'me') this.renderMe(d);
      else if (p === 'statement') d.statement = this.statementData(db, 'channel');
      else if (p === 'orders') {
        d.orders = S.ordersFor(db, 'channel', 'st_1', this.data.orderStatus);
        d.orderStatus = this.data.orderStatus;
      }
      else if (p === 'doc') { d.docKind = this.data.docKind; d.doc = this.docContent(this.data.docKind); }
    } else if (role === 'supplier') {
      if (p === 'work') this.renderWork(d);
      else if (p === 'products') this.renderSupplierProducts(d);
      else if (p === 'trips') this.renderSupplierTrips(d);
      else if (p === 'orders') {
        d.orders = S.ordersFor(db, 'supplier', 'st_1', this.data.orderStatus);
        const receipt=this.data.lastAccepted;
        if(receipt && this.data.orderStatus==='booked') {
          d.orders.sort((a,b)=>Number(b.id===receipt.id)-Number(a.id===receipt.id));
        }
        d.orderStatus = this.data.orderStatus;
      } else if (p === 'statementSup') d.statement = this.statementData(db, 'supplier');
    } else {
      if (p === 'myclients') this.renderMyClients(d);
      else if (p === 'orders') d.orders=S.ordersFor(db,'staff','st_1',this.data.orderStatus).map(o=>({id:o.id,no:o.no,status:o.status,statusText:o.statusText,title:o.title,cover:o.cover,qty:o.qty,dateText:o.dateText,totalText:o.totalText,commissionText:o.commissionText,contactName:o.contactName}));
      else if (p === 'market') this.renderMarket(d);
      else if (p === 'client') d.client = S.clientDetail(db, this.data.clientId);
      else if (p === 'product') d.detail = S.detail(db, this.data.productId, 'staff');
      else if (p === 'commission') { d.commission = S.commissionOf(db, 'st_1'); d.clientStats = this.clientStats(db, 'st_1'); }
      else if (p === 'promo') this.renderPromo(d);
      else if (p === 'me') {
        d.commission = S.commissionOf(db, 'st_1');
        d.clientStats = this.clientStats(db, 'st_1');
      }
    }

    this.setData(d);
  },

  /** 对账单：销售商看服务费，供应商看应付结算 */
  statementData(db, who) {
    const active = db.orders.filter(o => o.status !== 'cancelled');
    const done = active.filter(o => o.status === 'done');
    const booked = active.filter(o => o.status === 'booked');
    const sum = (list, f) => list.reduce((s, o) => s + f(o), 0);
    const sup = who === 'supplier';

    const rows = sup
      ? [
          { k: '本期成交', v: active.length + ' 笔 / ¥' + M.fmt(sum(active, o => o.sellUnitCent * o.qty)) },
          { k: '应付结算合计', v: '¥' + M.fmt(sum(active, o => o.settleUnitCent * o.qty)) },
          { k: '已完成（可结）', v: '¥' + M.fmt(sum(done, o => o.settleUnitCent * o.qty)) },
          { k: '待出行（未到期）', v: '¥' + M.fmt(sum(booked, o => o.settleUnitCent * o.qty)) },
          { k: '账期', v: '出行完成 + 15 天' },
        ]
      : [
          { k: '本期成交', v: active.length + ' 笔 / ¥' + M.fmt(sum(active, o => o.sellUnitCent * o.qty)) },
          { k: '服务费合计', v: '¥' + M.fmt(sum(active, o => (o.sellUnitCent - o.settleUnitCent) * o.qty)) },
          { k: '已结算', v: '¥' + M.fmt(sum(done, o => (o.sellUnitCent - o.settleUnitCent) * o.qty)) },
          { k: '待结算', v: '¥' + M.fmt(sum(booked, o => (o.sellUnitCent - o.settleUnitCent) * o.qty)) },
          { k: '结算日', v: '每月 15 日' },
        ];

    return {
      title: sup ? '结算对账单' : '服务费对账单',
      cycle: sup ? db.supplier.settleCycle : '每月 15 日',
      rows,
      canWithdraw: !sup,
      canInvoice: sup,
      apps: S.applicationsOf(db, sup ? 'invoice' : 'withdraw'),
      orders: active.map(o => {
        const p = S.product(db, o.productId) || {};
        const amount = sup ? o.settleUnitCent * o.qty : (o.sellUnitCent - o.settleUnitCent) * o.qty;
        return {
          id: o.id, no: o.no, title: p.name, qty: o.qty, status: o.status,
          statusText: S.STATUS[o.status],
          dateText: (o.tripDate || '').slice(5).replace('-', '/'),
          amountText: M.fmt(amount),
        };
      }),
    };
  },

  /** 静态文档（隐私 / 协议）—— 上线提审必须能在小程序内打开 */
  docContent(kind) {
    if (kind === 'privacy') {
      return {
        title: '隐私保护指引',
        updated: '更新日期：2026-12-10',
        sections: [
          { h: '一、我们收集哪些信息', p: '① 微信登录标识（openid）用于识别账号；② 手机号，用于订单联系人核对与客户建档；③ 客户姓名与手机号，由业务员在代客下单或登记客户时录入；④ 行程附件（PDF/Word），由供应商上传后供渠道查看。' },
          { h: '二、用途', p: '仅用于旅游产品的展示、下单、接单、结算与客户跟进。不用于广告投放，不向无关第三方提供。' },
          { h: '三、存储与保留', p: '数据保存在境内服务器，订单与服务费结算记录按财务要求保留。' },
          { h: '四、你的权利', p: '可要求查询、更正、删除你的个人信息。删除客户资料后，历史订单中的联系人信息按合规要求做脱敏保留。' },
          { h: '五、联系我们', p: '通过「我的 → 客服反馈」联系我们，我们将在 15 个工作日内答复。' },
        ],
      };
    }
    return {
      title: '用户服务协议',
      updated: '生效日期：2026-12-10',
      sections: [
        { h: '一、服务内容', p: '本小程序为旅游线路的供应与销售协作工具，提供线路展示、团期余位、代客预订、订单确认与服务费结算等功能。' },
        { h: '二、账号与角色', p: '账号由平台邀请开通，分销售商、供应商、业务员三类；角色与可见数据由平台分配，用户不得转让账号。' },
        { h: '三、价格与结算', p: '供应商发布结算价与建议销售价；销售商可在不低于结算价的前提下自行定价；业务员提成按月度成交额分档计算，随订单结算。' },
        { h: '四、订单与退改', p: '订单提交后需供应商在 2 小时内确认，超时自动取消并释放余位；已确认订单的退改按供应商规则人工处理。' },
        { h: '五、禁止行为', p: '不得发布虚假线路、不得低价倾销扰乱市场、不得将客户资料用于本平台以外用途。' },
        { h: '六、争议处理', p: '因行程质量产生的争议，由平台协调供应商与销售商处理；协商不成按服务提供地法律解决。' },
      ],
    };
  },

  clientStats(db, ownerId) {
    const now = new Date();
    const list = ownerId ? db.clients.filter(c => c.ownerId === ownerId) : db.clients;
    return {
      total: list.length,
      newThisMonth: list.filter(c => {
        // Older registered clients used their creation time as the ID suffix.
        const timestamp = c.createdAt || (/^c\d{13}$/.test(c.id) ? Number(c.id.slice(1)) : NaN);
        const at = new Date(timestamp);
        return at.getFullYear() === now.getFullYear() && at.getMonth() === now.getMonth();
      }).length,
      due: list.filter(c => c.nextFollowAt && new Date(c.nextFollowAt) <= new Date()).length,
    };
  },

  renderMarket(d) {
    const db = this.db;
    const list = S.marketList(db, { type: this.data.type, q: this.data.q, sort: this.data.sort, role: this.data.role });
    const active = db.products.filter(p => p.status === 'on');
    const openTrips = db.trips.filter(t => t.status === 'open');
    const avgRate = active.length ? active.reduce((s, p) => s + p.commissionRate, 0) / active.length : 0;
    d.items = list.map(item=>({...item,listed:db.shelf.includes(item.id)})).filter(item=>!this.data.pendingClient||item.listed);
    d.hero = list[0] || null;
    d.stats = {
      products: active.length,
      avgRateText: M.pct(avgRate, 1),
      tripCount: openTrips.length,
    };
    d.type = this.data.type;
    d.q = this.data.q;
  },

  renderClients(d) {
    const db = this.db;
    const list = S.clientList(db, { tag: this.data.clientTag, q: this.data.q });
    d.clients = list;
    d.clientTag = this.data.clientTag;
    d.clientStats = this.clientStats(db);
  },

  renderMe(d) {
    const db = this.db;
    const active = db.orders.filter(o => o.status !== 'cancelled');
    const margin = active.reduce((s, o) => s + (o.sellUnitCent - o.settleUnitCent) * o.qty, 0);
    d.me = {
      channel: db.channel,
      stats: {
        products: db.shelf.length,
        clients: db.clients.length,
        commissionText: M.fmt(margin),
      },
      staffs: db.staffs.map(s => {
        const c = S.commissionOf(db, s.id);
        return { id: s.id, name: s.name, initial: s.name.slice(0, 1), gmvText: c.gmvText, orderCount: c.orderCount, commissionText: c.commissionText };
      }),
    };
  },

  renderMyClients(d) {
    const db = this.db;
    const mine = S.clientList(db, { ownerId: 'st_1' });
    d.clients = mine;
    d.clientStats = this.clientStats(db, 'st_1');
    d.dueList = mine.filter(c => c.due);
    d.clientTag = '全部';
    d.clientTags = CLIENT_TAGS;
  },

  renderCommission(d) {
    d.commission = S.commissionOf(this.db, 'st_1');
  },

  renderPromo(d) {
    const db = this.db;
    d.promo = {
      rows: db.promotions.map(pr => {
        const p = S.product(db, pr.productId) || {};
        return { id: pr.id, code: pr.code, title: p.name, cover: p.cover, visits: pr.visits, leads: pr.leads, orders: pr.orders };
      }),
      visits: db.promotions.reduce((s, p) => s + p.visits, 0),
      leads: db.promotions.reduce((s, p) => s + p.leads, 0),
      orders: db.promotions.reduce((s, p) => s + p.orders, 0),
    };
  },

  renderWork(d) {
    const db = this.db;
    const active = db.orders.filter(o => o.status !== 'cancelled');
    const booked = active.filter(o => o.status === 'booked');
    d.work = {
      supplier: db.supplier,
      gmvText: M.fmt(active.reduce((s, o) => s + o.sellUnitCent * o.qty, 0)),
      pendingCommissionText: M.fmt(booked.reduce((s, o) => s + (o.sellUnitCent - o.settleUnitCent) * o.qty, 0)),
      monthOrders: active.length,
      pendingConfirm: db.orders.filter(o => o.status === 'pending').length,
      onSale: db.products.filter(p => p.status === 'on').length,
      todos: [
        { key: 'pending', title: db.orders.filter(o => o.status === 'pending').length + ' 笔新订单待确认', desc: '超过 2 小时未接单会自动取消' },
        { key: 'seats', title: '1 个团期余位不足', desc: '京都赏枫 12/05 仅剩 4 位，需补位或关闭渠道售卖' },
        { key: 'notrip', title: '2 条线路本周无团期', desc: '建议补充 12 月下旬团期，否则渠道货架将显示缺货' },
      ],
      recent: S.ordersFor(db, 'supplier', 'st_1', 'all').slice(0, 3),
    };
  },

  renderSupplierProducts(d) {
    const db = this.db;
    d.supProducts = db.products.map(p => {
      const ts = S.tripsOf(db, p.id);
      return {
        id: p.id, name: p.name, cover: p.cover, dest: p.dest, days: p.days, nights: p.nights,
        settleText: M.fmt(p.settleCent), retailText: M.fmt(p.retailCent),
        soldTotal: p.soldTotal, rateText: M.pct(p.commissionRate),
        tripCount: ts.length, stock: ts.reduce((s, t) => s + Math.max(0, t.seats), 0),
        on: p.status === 'on',
      };
    });
    d.supStats = {
      onSale: db.products.filter(p => p.status === 'on').length,
      trips: db.trips.filter(t => t.status === 'open').length,
      views: 1284,
    };
  },

  renderSupplierTrips(d) {
    const db = this.db;
    d.supTrips = db.trips.map(t => {
      const p = S.product(db, t.productId) || {};
      return {
        id: t.id, productId: t.productId, title: p.name, dest: p.dest,
        dateText: t.date.slice(5).replace('-', '/'), year: t.date.slice(0, 4),
        capacity: t.capacity, sold: t.sold, seats: t.seats, guide: t.guide || '待定',
        pct: t.capacity ? Math.round((t.sold / t.capacity) * 100) : 0,
        status: t.status,
        statusText: t.status === 'open' ? '可售' : t.status === 'full' ? '余位不足' : t.status === 'departed' ? '已发团' : '已关闭',
        canDepart: t.status === 'open' || t.status === 'full',
      };
    });
  },

  /* ---------- 交互 ---------- */
  enterWorkspace(e) {
    const {role,shop}=e.currentTarget.dataset;
    if(role!=='supplier' && ['direct','partner'].includes(shop)) S.selectShop(this.db,shop);
    this.switchRole(e);
  },
  switchShop(e) {
    const key=e.currentTarget.dataset.shop;
    if(!['direct','partner'].includes(key))return;
    S.selectShop(this.db,key);
    this.switchRole({currentTarget:{dataset:{role:this.data.role==='supplier'?'channel':this.data.role}}});
  },
  switchRole(e) {
    const role = e.currentTarget.dataset.role;
    if (!role || !ROLES[role]) return;
    S.selectShop(this.db,this.db.shopKey,role==='supplier');
    S.save(this.db);
    const first = ROLES[role].tabs[0].key;
    this.productSource=null;
    this.setData({ role, lastAccepted:null,guestFromProduct:false,orderStatus:role==='supplier'?'pending':'all',expandedTools:false,sheet:'',pendingClient:null,contactName:'',contactPhone:'',detail:null,tripId:'',promoInput:'', page: first, tab: first, productId: '', clientId: '', q: '', type: 'all', clientTag: '全部' }, () => this.render());
    wx.pageScrollTo({ scrollTop: 0, duration: 0 });
    this.toast('已切换为' + ROLES[role].label);
  },

  /** 角色守卫：前端先挡一道，正式版由服务端挡 */
  canAllow(roles) {
    if (roles.indexOf(this.data.role) >= 0) return true;
    this.toast('当前身份不能做这个操作');
    return false;
  },

  /** 常驻入口：任何角色的首页都能切身份 */
  openRoleSheet() { this.setData({ sheet: 'role' }); },
  pickRole(e) {
    this.setData({ sheet: '' });
    this.switchRole(e);
  },

  toggleTools() {this.setData({expandedTools:!this.data.expandedTools});},
  tapTab(e) {
    const key = e.currentTarget.dataset.key;
    this.setData({ pendingClient:null,expandedTools:false,page: key, tab: key, productId: '', clientId: '' }, () => this.render());
    wx.pageScrollTo({ scrollTop: 0, duration: 0 });
  },

  tapItem(e) {
    this.productSource=this.data.page;
    const id = e.currentTarget.dataset.id;
    this.setData({ page: 'product', productId: id, tripId: '', qty: 1 }, () => this.render());
    wx.pageScrollTo({ scrollTop: 0, duration: 0 });
  },

  tapType(e) {
    this.setData({ type: e.currentTarget.dataset.key });
    this.render();
  },

  tapSort() {
    if (this.data.role === 'staff') return this.toast('按上线时间排列');
    this.setData({ sort: this.data.sort === 'commission' ? 'new' : 'commission' });
    this.render();
    this.toast(this.data.sort === 'commission' ? '按价差排序' : '按上线时间');
  },

  tapTag(e) {
    this.setData({ clientTag: e.currentTarget.dataset.key });
    this.render();
  },

  onSearch(e) {
    this.setData({ q: e.detail.value });
    this.render();
  },

  back() {
    const map = { product: this.productSource || (this.data.role==='supplier'?'products':'market'), client: this.data.role === 'staff' ? 'myclients' : 'clients' };
    const page = map[this.data.page] || this.data.tab;
    this.setData({ page, tab: page },()=>this.render());
    wx.pageScrollTo({ scrollTop: 0, duration: 0 });
  },

  pickTrip(e) {
    const id = e.currentTarget.dataset.id;
    this.setData({ tripId: this.data.tripId === id ? '' : id });
    this.render();
  },

  changeQty(e) {
    const d = Number(e.currentTarget.dataset.d);
    const q = Math.min(99, Math.max(1, this.data.qty + d));
    this.setData({ qty: q });
    this.renderOrderMoney();
  },

  renderOrderMoney() {
    const db = this.db;
    const p = S.product(db, this.data.productId);
    const t = S.trip(db, this.data.tripId);
    if (!p || !t) return;
    const sell = S.sellOf(db, p);
    const rate = P.tierRate(S.monthGmvOf(db, 'st_1'), db.commissionTiers);
    this.setData({
      orderTotal: M.fmt(sell * this.data.qty),
      orderMargin: this.data.role === 'staff' ? '' : M.fmt((sell - p.settleCent) * this.data.qty),
      orderCommission: M.fmtExact(P.commissionCent(sell * this.data.qty, rate)),
    });
  },

  startOrder() {
    if (!this.canAllow(['staff', 'channel'])) return;
    if (!this.data.tripId) {
      wx.pageScrollTo({selector:'#available-trips',duration:180});
      return this.toast('请选择还有余位的出发日期');
    }
    const pc = this.data.pendingClient;
    if(!this.db.shelf.includes(this.data.productId))return this.toast('请从本店货架选品');
    if(this.data.role==='channel'&&!pc)return this.toast('请从客户档案发起代录');
    this.setData({
      sheet: 'order',
      name: pc ? pc.name : '',
      phone: pc ? pc.phone : '',
      promoInput: '',
    });
    this.renderOrderMoney();
  },

  closeSheet() { this.setData({ sheet: '', sheetOffset: 0 }); },

  /* 弹层手势：下滑关闭，点遮罩关闭 */
  sheetTouchStart(e) {
    this._sy = e.touches[0].clientY;
    this._moved = 0;
  },
  sheetTouchMove(e) {
    if (this._sy == null) return;
    const dy = Math.max(0, e.touches[0].clientY - this._sy);
    this._moved = dy;
    if (dy > 2) this.setData({ sheetOffset: dy });
  },
  sheetTouchEnd() {
    const dy = this._moved || 0;
    this._sy = null;
    this._moved = 0;
    this.setData({ sheetOffset: 0 });
    if (dy > 90) this.closeSheet();
  },

  onName(e) { this.setData({ name: e.detail.value }); },
  onPhone(e) { this.setData({ phone: e.detail.value }); },
  onPromo(e) { this.setData({ promoInput: e.detail.value }); },

  submitOrder() {
    if (!this.canAllow(['staff', 'channel'])) return;
    if(!this.db.shelf.includes(this.data.productId))return this.toast('产品不在本店货架');
    if(this.data.role==='channel'&&!this.data.pendingClient)return this.toast('请先选择代录客户');
    const name = (this.data.name || '').trim();
    const phone = (this.data.phone || '').replace(/[\s-]/g, '');
    if (!name) return this.toast('请填写联系人姓名');
    if (!/^1\d{10}$/.test(phone)) return this.toast('请填写 11 位手机号');
    const res = S.createOrder(this.db, {
      tripId: this.data.tripId, qty: this.data.qty, contactName: name, contactPhone: phone,
      staffId: this.data.pendingClient?.ownerId || 'st_1', promoCode: (this.data.promoInput || '').trim(),
      placedBy: this.data.role === 'channel' ? 'channel' : 'staff',
      placedByName: this.data.role === 'channel' ? this.data.channelOwner : '',
    });
    if (res.error) return this.toast(res.message);
    S.save(this.db);
    this.setData({ page:'orders',tab:'orders',orderStatus:'pending',sheet: '', qty: 1, promoInput: '', pendingClient: null },()=>this.render());
    this.toast('已提交，等待供应商确认');
    this.render();
  },

  /** 销售商从客户档案发起代录：记住客户，跳到线路库选品 */
  bookForClient(e) {
    if (!this.canAllow(['staff','channel'])) return;
    const c = this.data.client;
    if (!c) return;
    this.setData({ pendingClient: { name: c.name, phone: c.phone, ownerId:(this.db.clients.find(row=>row.id===c.id)||{}).ownerId }, page: 'market', tab: 'market' });
    this.render();
    this.toast('请选择线路，为 ' + c.name + ' 下单');
  },

  openClient(e) {
    this.setData({ page: 'client', clientId: e.currentTarget.dataset.id });
    this.render();
    wx.pageScrollTo({ scrollTop: 0, duration: 0 });
  },

  followSheet() { this.setData({ sheet: 'follow', followNote: '' }); },

  /* ---------- 对客行程（脱敏） ---------- */
  openGuest() {
    const g = S.guestView(this.db, this.data.productId);
    if (!g) return this.toast('产品不存在');
    this.setData({ page:'guest', guest:g, guestFromProduct:true });
    this.render();
    wx.pageScrollTo({ scrollTop: 0, duration: 0 });
  },

  returnFromGuest() {
    if(!this.data.guestFromProduct)return;
    this.setData({page:'product',guestFromProduct:false},()=>this.render());
  },

  copyGuest() {
    const g = this.data.guest;
    if (!g) return;
    const lines = [
      g.title,
      g.departCity + ' 出发 · ' + g.days + '天' + g.nights + '晚',
      '售价 ¥' + g.priceText + '/' + g.unit,
      '',
      ...g.plan.map(d => d.day + ' ' + d.title + (d.desc ? '：' + d.desc : '')),
      '',
      '费用包含：' + (g.includes || []).join('；'),
      '费用不含：' + (g.excludes || []).join('；'),
      '',
      g.contactLine,
    ];
    wx.setClipboardData({
      data: lines.join('\n'),
      success: () => this.toast('行程已复制'),
      fail: () => this.toast('复制失败'),
    });
  },

  /* ---------- 对账单 / 提现 / 开票 ---------- */
  openStatement() {
    const page = this.data.role === 'supplier' ? 'statementSup' : 'statement';
    this.setData({ page });
    this.render();
    wx.pageScrollTo({ scrollTop: 0, duration: 0 });
  },

  withdraw() {
    if (!this.canAllow(['channel'])) return;
    const r = S.applyWithdraw(this.db);
    if (r.error) return this.toast(r.message);
    S.save(this.db);
    this.render();
    this.toast('结算申请已提交：¥' + M.fmt(r.application.amountCent));
  },

  invoice() {
    if (!this.canAllow(['supplier'])) return;
    const r = S.applyInvoice(this.db);
    if (r.error) return this.toast(r.message);
    S.save(this.db);
    this.render();
    this.toast('开票申请已提交：¥' + M.fmt(r.application.amountCent));
  },

  /* ---------- 提现 / 开票记录 ---------- */
  openApplications(e) {
    const type = e.currentTarget.dataset.type || '';
    const list = S.applicationsOf(this.db, type);
    this.setData({
      sheet: 'apps',
      apps: list.length ? list : [{ id: 'none', typeText: '暂无记录', amountText: '', statusText: '', at: '', extra: '' }],
    });
  },

  /* ---------- 供应商：改余��� / 关团期 ---------- */
  openCapacity(e) {
    if (!this.canAllow(['supplier'])) return;
    const id = e.currentTarget.dataset.id;
    const t = S.trip(this.db, id);
    if (!t) return;
    this.setData({ sheet: 'cap', capTrip: id, capText: String(t.capacity), capSold: t.sold });
  },
  onCap(e) { this.setData({ capText: e.detail.value }); },
  saveCap() {
    if (!this.canAllow(['supplier'])) return;
    const r = S.setCapacity(this.db, this.data.capTrip, this.data.capText);
    if (r.error) return this.toast(r.message);
    S.save(this.db);
    this.setData({ sheet: '' });
    this.render();
    this.toast('余位已更新：剩 ' + r.seats + ' 位');
  },
  closeTripBtn(e) {
    if (!this.canAllow(['supplier'])) return;
    const r = S.closeTrip(this.db, e.currentTarget.dataset.id);
    if (r.error) return this.toast('操作失败');
    S.save(this.db);
    this.render();
    this.toast('该团期已关闭售卖');
  },

  /* ---------- 导出 CSV ---------- */
  exportOrders() {
    if (!this.canAllow(['supplier', 'channel'])) return;
    const db = this.db;
    const rows = [['单号', '产品', '人数', '成交单价(元)', '合计(元)', '状态', '出发日', '联系人', '手机号']];
    db.orders.forEach(o => {
      const p = S.product(db, o.productId) || {};
      rows.push([
        o.no, p.name || '', o.qty, (o.sellUnitCent / 100).toFixed(2), ((o.sellUnitCent * o.qty) / 100).toFixed(2),
        S.STATUS[o.status] || o.status, o.tripDate || '', o.contactName || '', o.contactPhone || '',
      ]);
    });
    this.writeCsv('orders', rows);
  },

  exportClients() {
    if (!this.canAllow(['channel', 'staff'])) return;
    const db = this.db;
    const rows = [['姓名', '手机号', '标签', '来源', '归属', '累计消费(元)', '出行次数', '下次跟进']];
    db.clients.forEach(c => {
      rows.push([
        c.name, c.phone, (c.tags || []).join('/'), c.source || '', c.owner || '',
        ((c.totalSpentCent || 0) / 100).toFixed(2), c.tripCount || 0, c.nextFollowAt || '',
      ]);
    });
    this.writeCsv('clients', rows);
  },

  writeCsv(name, rows) {
    const csv = rows.map(r => r.map(v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"').join(',')).join('\r\n');
    const path = wx.env.USER_DATA_PATH + '/' + name + '-' + Date.now() + '.csv';
    wx.getFileSystemManager().writeFile({
      filePath: path,
      data: '\ufeff' + csv,
      encoding: 'utf8',
      success: () => {
        this.setData({ lastExport: path });
        this.toast('已导出：' + name + '.csv（' + (rows.length - 1) + ' 行）');
        wx.showModal({ title: '导出完成', content: path, showCancel: false });
      },
      fail: () => this.toast('导出失败'),
    });
  },

  /* ---------- 分享 ---------- */
  onShareAppMessage() {
    const p = this.data.detail;
    const id = this.data.productId || (p && p.id) || 'p1';
    return {
      title: p ? p.name + ' · ¥' + p.sellText : '旅批 · 旅游线路服务',
      path: '/?p=' + id + '&shop=' + this.db.shopKey,
    };
  },

  /* ---------- 推广海报（canvas 合成） ---------- */
  makePoster() {
    if (!this.canAllow(['staff'])) return;
    let done = false;
    this.toast('正在生成…');
    // 模拟器里 2d canvas 有时拿不到节点，1.2s 后兜底提示，避免"点了没反应"
    const fallback = setTimeout(() => {
      if (!done) this.toast('海报画布未就绪（模拟器限制，真机可生成）');
    }, 1200);
    const q = wx.createSelectorQuery();
    q.select('#poster').fields({ node: true, size: true }).exec(res => {
      done = true;
      clearTimeout(fallback);
      if (!res || !res[0] || !res[0].node) return this.toast('海报画布未就绪');
      const canvas = res[0].node;
      const ctx = canvas.getContext('2d');
      const W = 300, H = 400;
      const dpr = (wx.getWindowInfo && wx.getWindowInfo().pixelRatio) || 2;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      // 背景
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, '#12564B');
      grad.addColorStop(1, '#0B3F36');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = '#F6E3C4';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText(this.db.staffs[0].name+' · 专属推荐', 24, 40);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText('三亚亚龙湾', 24, 78);
      ctx.fillText('5 日亲子度假', 24, 108);

      ctx.fillStyle = '#E4B872';
      ctx.font = '14px sans-serif';
      ctx.fillText('销售价 ¥'+this.data.posterPrice+'/人', 24, 142);

      // 二维码：优先用真码图（/assets/qr-demo.png），加载失败退回图案占位
      const finish = () => {
        wx.canvasToTempFilePath({
          canvas,
          success: r => this.savePoster(r.tempFilePath),
          fail: () => this.toast('海报生成失败'),
        });
      };
      const drawPlaceholderQr = () => {
        const n = 21, cell = 7, qx = 24, qy = 190;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(qx - 8, qy - 8, n * cell + 16, n * cell + 16);
        ctx.fillStyle = '#0B3F36';
        for (let y = 0; y < n; y++) {
          for (let x = 0; x < n; x++) {
            const corner = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
            const on = corner ? (x % 6 === 0 || y % 6 === 0 || (x > 1 && x < 5 && y > 1 && y < 5)) : ((x * 7 + y * 13 + x * y) % 3 === 0);
            if (on) ctx.fillRect(qx + x * cell, qy + y * cell, cell, cell);
          }
        }
      };

      ctx.fillStyle = 'rgba(255,255,255,.78)';
      ctx.font = '11px sans-serif';
      

      const img = canvas.createImage ? canvas.createImage() : null;
      if (img) {
        img.onload = () => {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(16, 182, 170, 170);
          ctx.drawImage(img, 22, 188, 158, 158);
          finish();
        };
        img.onerror = () => { drawPlaceholderQr(); finish(); };
        img.src = 'assets/qr-demo.png';
      } else {
        drawPlaceholderQr();
        finish();
      }
    });
  },

  savePoster(path) {
    wx.saveImageToPhotosAlbum({
      filePath: path,
      success: () => this.toast('海报已存到相册'),
      fail: () => {
        this.setData({ posterPath: path });
        this.toast('已生成海报，授权相册后可保存');
      },
    });
  },

  openNewClient() {
    this.setData({ sheet: 'newclient', nc: { name: '', phone: '', note: '' }, ncTag: '亲子' });
  },
  onNc(e) {
    const k = e.currentTarget.dataset.k;
    this.setData({ ['nc.' + k]: e.detail.value });
  },
  pickNcTag(e) {
    this.setData({ ncTag: e.currentTarget.dataset.key });
  },
  saveClient() {
    const nc = this.data.nc || {};
    const res = S.createClient(this.db, {
      name: nc.name, phone: nc.phone, note: nc.note, tag: this.data.ncTag,
      ownerId: 'st_1', source: '门店转介',
    });
    if (res.error) return this.toast(res.message);
    S.save(this.db);
    this.setData({ sheet: '' });
    this.render();
    this.toast('已登记客户');
  },

  /* ---------- 推广 ---------- */
  copyLink() {
    if (!this.canAllow(['staff'])) return;
    const promo=this.db.promotions.find(pr=>pr.staffId==='st_1');
    if(!promo)return this.toast('暂无推广产品');
    wx.setClipboardData({
      data: new URL('?'+new URLSearchParams({p:promo.productId,shop:this.db.shopKey,promo:promo.code}),location.href).href,
      showToast: false,
      success: () => this.toast('链接已复制'),
      fail: () => this.toast('复制失败'),
    });
  },
  posterNote() {
    this.toast('海报生成待接入（正式版用画布合成二维码）');
  },
  onFollow(e) { this.setData({ followNote: e.detail.value }); },
  saveFollow() {
    const note = (this.data.followNote || '').trim();
    if (!note) return this.toast('写一句跟进内容');
    S.addFollow(this.db, this.data.clientId, note, '微信');
    S.save(this.db);
    this.setData({ sheet: '' });
    this.render();
    this.toast('跟进已记录');
  },

  priceSheet() {
    if (!this.canAllow(['channel'])) return;
    const d = this.data.detail;
    this.setData({ sheet: 'price', priceText: d ? String(Number(d.sellCent) / 100) : '' });
  },
  onPrice(e) { this.setData({ priceText: e.detail.value }); },
  savePrice() {
    if (!this.canAllow(['channel'])) return;
    const cent = M.toCent(this.data.priceText);
    if(!/^\d+(?:\.\d{1,2})?$/.test(String(this.data.priceText).trim()))return this.toast('请输入有效售价');
    const db = this.db;
    const p = S.product(db, this.data.productId);
    if (!p) return;
    if (cent < p.settleCent) return this.toast('卖价不能低于同行结算价 ¥' + M.fmt(p.settleCent));
    if(p.status!=='on')return this.toast('供应商已下架');
    db.priceOverrides[p.id] = cent;
    if(!db.shelf.includes(p.id))db.shelf.push(p.id);
    S.save(db);
    this.setData({ sheet: '' });
    this.render();
    this.setData({page:'shelf',tab:'shelf'},()=>this.render());
    this.toast('售价已保存，本店在售');
  },

  viewAccepted() {
    const receipt=this.data.lastAccepted;
    if(!receipt || !this.canAllow(['supplier']))return;
    this.setData({orderStatus:'booked'},()=>this.render());
    wx.pageScrollTo({scrollTop:0,duration:0});
  },
  orderStatusPick(e) {
    this.setData({ orderStatus: e.currentTarget.dataset.key });
    this.render();
  },

  /** 我的 / 工作台里的二级入口：统一用弹层给结果，不留死按钮 */
  openInfo(e) {
    const key = e.currentTarget.dataset.key;
    const db = this.db;
    const staffId = e.currentTarget.dataset.id;
    let title = '';
    let rows = [];

    if (key === 'goal') {
      const c = S.commissionOf(db, 'st_1');
      const gap = Math.max(0, db.profile.monthTargetCent - c.gmvCent);
      title = '业绩目标';
      rows = [
        { k: '本月目标', v: '¥' + M.fmt(db.profile.monthTargetCent) },
        { k: '已完成', v: '¥' + c.gmvText + '（' + Math.round((c.gmvCent / db.profile.monthTargetCent) * 100) + '%）' },
        { k: '还差', v: '¥' + M.fmt(gap) },
        { k: '当前提成档', v: c.rateText },
      ];
    } else if (key === 'rule') {
      title = '提成规则';
      rows = db.commissionTiers.map((t, i) => {
        const next = db.commissionTiers[i + 1];
        const range = next
          ? '¥' + M.fmt(t.minGmvCent) + ' – ¥' + M.fmt(next.minGmvCent)
          : '¥' + M.fmt(t.minGmvCent) + ' 以上';
        return { k: '当月业绩 ' + range, v: M.pct(t.rate, 1) };
      });
    } else if (key === 'supplierApply') {
      title = '供应商合作申请';
      rows = [
        { k: '当前合作', v: '1 家（' + db.supplier.name + '）' },
        { k: '申请方式', v: '提交营业执照与旅行社业务资质，审核 1–3 个工作日' },
        
      ];
    } else if (key === 'account') {
      title = '结算账户';
      rows = [
        { k: '收款账户', v: db.channel.settleAccount },
        { k: '结算周期', v: '每月 15 日 / ' + db.supplier.settleCycle },
        { k: '开户名', v: db.channel.name },
        { k: '变更方式', v: '需对公账户打款验证后生效' },
      ];
    } else if (key === 'invoice') {
      title = '发票管理';
      rows = [
        { k: '可开票种', v: db.channel.invoice },
        { k: '税率', v: '6%（旅游服务）' },
        { k: '开票周期', v: '结算后 5 个工作日' },
        { k: '抬头', v: db.channel.name },
      ];
    } else if (key === 'rules') {
      title = '平台规则与协议';
      rows = [
        { k: '销售规则', v: '销售商定价不得低于结算价' },
        { k: '归属规则', v: '推广链接与海报带归属，90 天内复购计入原业务员' },
        { k: '退改规则', v: '待出行前可申请，供应商确认后回补余位' },
        { k: '服务条款 / 隐私政策', v: '已在「我的」中提供' },
      ];
    } else if (key === 'manager') {
      title = '联系店长';
      rows = [
        { k: '姓名', v: db.channel.owner },
        { k: '门店', v: db.channel.name },
        { k: '电话', v: '0571-8xxx xxxx' },
        
      ];
    } else if (key === 'statement') {
      const active = db.orders.filter(o => o.status !== 'cancelled');
      const payable = active.reduce((s, o) => s + o.settleUnitCent * o.qty, 0);
      const booked = active.filter(o => o.status === 'booked');
      title = '对账单（' + db.supplier.settleCycle + '）';
      rows = [
        { k: '本期成交', v: '¥' + M.fmt(active.reduce((s, o) => s + o.sellUnitCent * o.qty, 0)) },
        { k: '应付结算', v: '¥' + M.fmt(payable) },
        { k: '待出行（未到期）', v: '¥' + M.fmt(booked.reduce((s, o) => s + o.settleUnitCent * o.qty, 0)) },
        { k: '账期', v: '出行完成 + 15 天' },
      ];
    } else if (key === 'member') {
      const st = db.staffs.find(x => x.id === staffId);
      const c = S.commissionOf(db, staffId);
      const clients = db.clients.filter(x => x.ownerId === staffId);
      title = st ? st.name + ' · 本月' : '成员';
      rows = [
        { k: '本月业绩', v: '¥' + c.gmvText },
        { k: '成交订单', v: c.orderCount + ' 单' },
        { k: '提成（' + c.rateText + '）', v: '¥' + c.commissionText },
        { k: '名下客户', v: clients.length + ' 位' },
      ];
    } else if (key === 'notice') {
      const pending = db.orders.filter(o => o.status === 'pending').length;
      title = '消息通知';
      rows = [
        { k: '待确认订单', v: pending + ' 笔（2 小时内未处理自动取消）' },
        { k: '本周上新团期', v: db.trips.filter(t => t.status === 'open').length + ' 个' },
        { k: '待跟进客户', v: db.clients.filter(c => c.nextFollowAt && new Date(c.nextFollowAt) <= new Date()).length + ' 位' },
      ];
    } else if (key === 'invite') {
      title = '添加业务员';
      rows = [
        { k: '邀请码', v: 'CX-' + String(1001 + db.staffs.length) },
        { k: '开通方式', v: '业务员微信扫码登录后自动绑定门店' },
        { k: '权限', v: '只看自己名下客户与自己成交的订单' },
        
      ];
    } else if (key === 'withdraw') {
      const booked = db.orders.filter(o => o.status === 'booked');
      const payable = booked.reduce((s, o) => s + (o.sellUnitCent - o.settleUnitCent) * o.qty, 0);
      title = '申请结算';
      rows = [
        { k: '可结算（待结算）', v: '¥' + M.fmt(payable) },
        { k: '收款账户', v: db.channel.settleAccount },
        { k: '处理时效', v: '1 个工作日' },
        
      ];
    } else if (key === 'statementCh') {
      const active = db.orders.filter(o => o.status !== 'cancelled');
      const done = active.filter(o => o.status === 'done');
      title = '服务费对账单';
      rows = [
        { k: '本期成交', v: active.length + ' 笔 / ¥' + M.fmt(active.reduce((s, o) => s + o.sellUnitCent * o.qty, 0)) },
        { k: '已结算服务费', v: '¥' + M.fmt(done.reduce((s, o) => s + (o.sellUnitCent - o.settleUnitCent) * o.qty, 0)) },
        { k: '待结算服务费', v: '¥' + M.fmt(active.filter(o => o.status === 'booked').reduce((s, o) => s + (o.sellUnitCent - o.settleUnitCent) * o.qty, 0)) },
        { k: '结算日', v: '每月 15 日' },
      ];
    } else {
      return;
    }

    this.setData({ sheet: 'info', info: { title, rows } });
  },

  confirmOrder(e) {
    if (!this.canAllow(['supplier'])) return;
    const res = S.confirmOrder(this.db, e.currentTarget.dataset.id);
    if (res.error) return this.toast(res.message);
    S.save(this.db);
    this.setData({lastAccepted:{id:res.order.id,no:res.order.no}},()=>this.render());
    this.toast('已接单');

  },

  rejectOrder(e) {
    if (!this.canAllow(['supplier'])) return;
    const res = S.rejectOrder(this.db, e.currentTarget.dataset.id, 'rejected');
    if (res.error) return this.toast(res.message);
    S.save(this.db);
    this.render();
    this.toast('已拒单，余位已回补');
  },

  toggleProduct(e) {
    if (!this.canAllow(['supplier'])) return;
    const id = e.currentTarget.dataset.id;
    const db = this.db;
    const p = S.product(db, id);
    p.status = p.status === 'on' ? 'off' : 'on';
    S.save(db);
    this.render();
    this.toast(p.status === 'on' ? '已上架' : '已下架');
  },

  departTrip(e) {
    if (!this.canAllow(['supplier'])) return;
    const res = S.departTrip(this.db, e.currentTarget.dataset.id);
    if (res.error) return this.toast('操作失败');
    S.save(this.db);
    this.render();
    this.toast('已确认发团');
  },

  /* ---------- 供应商：发布 / 编辑产品 ---------- */
  openPublish(e) {
    if (!this.canAllow(['supplier'])) return;
    const id = e && e.currentTarget && e.currentTarget.dataset ? e.currentTarget.dataset.id : '';
    const p = id ? S.product(this.db, id) : null;
    this.setData({
      page: 'publish',
      tab: 'products',
      editProductId: p ? p.id : '',
      form: p ? {
        name: p.name, dest: p.dest, from: p.departCity,
        type: p.type, typeLabel: p.typeLabel,
        days: String(p.days), nights: String(p.nights), cover: p.cover,
        settle: String(p.settleCent / 100), retail: String(p.retailCent / 100),
        date: (S.tripsOf(this.db, p.id)[0] || {}).date || '2027-01-15',
        seats: String((S.tripsOf(this.db, p.id)[0] || {}).capacity || 24),
        file: p.file || null,
      } : {
        name: '', dest: '', from: '杭州', type: 'group', typeLabel: '跟团游',
        days: '5', nights: '4', cover: 'assets/sanya.jpg',
        settle: '', retail: '', date: '2027-01-15', seats: '24', file: null,
      },
      formErr: '',
    });
    this.render();
    wx.pageScrollTo({ scrollTop: 0, duration: 0 });
  },

  setForm(e) {
    const k = e.currentTarget.dataset.k;
    this.setData({ ['form.' + k]: e.detail.value, formErr: '' });
  },

  pickFormType(e) {
    const key = e.currentTarget.dataset.key;
    const label = { group: '跟团游', free: '自由行', outbound: '出境游', custom: '单团定制', ticket_hotel: '门票/酒店' }[key] || key;
    this.setData({ 'form.type': key, 'form.typeLabel': label });
  },

  pickCover(e) {
    this.setData({ 'form.cover': e.currentTarget.dataset.src });
  },

  /** 校验单个文件（页面与方法共用；返回 {ok} 或 {error,message}） */
  checkFile(e) {
    const d = (e && e.detail) || {};
    const r = S.validateFile(d.name, d.size);
    this.toast(r.ok ? '文件可用' : r.message);
    return r;
  },

  attachFile() {
    const origin = this.data.page;
    wx.chooseMessageFile({
      count: 1,
      type: 'file',
      extension: ['pdf', 'doc', 'docx'],
      success: res => {
        const f = (res.tempFiles || [])[0];
        if (!f) return;
        const v = S.validateFile(f.name, f.size);
        if (!v.ok) return this.toast(v.message);
        wx.getFileSystemManager().readFile({
          filePath: f.path,
          encoding: 'base64',
          success: r2 => {
            // 期间可能已经离开页面，不写回
            if (this.data.page !== origin) return;
            this.setData({ 'form.file': { name: f.name, size: f.size, data: r2.data } });
            this.toast('已添加行程附件');
          },
          fail: () => this.toast('文件读取失败'),
        });
      },
    });
  },

  removeFile() {
    this.setData({ 'form.file': null });
    this.toast('已移除附件');
  },

  openFile() {
    const p = this.db.products.find(x => x.id === this.data.productId);
    const f = p && p.file;
    if (!f || !f.data) return this.toast('没有可打开的行程文件');
    const ext = (String(f.name).split('.').pop() || 'pdf').toLowerCase();
    const path = wx.env.USER_DATA_PATH + '/itinerary.' + ext;
    wx.getFileSystemManager().writeFile({
      filePath: path,
      data: f.data,
      encoding: 'base64',
      success: () => {
        wx.openDocument({
          filePath: path,
          fileType: ext,
          showMenu: true,
          fail: () => this.toast('当前环境无法预览该文件'),
        });
      },
      fail: () => this.toast('文件打开失败'),
    });
  },

  submitProduct() {
    if (!this.canAllow(['supplier'])) return;
    const f = this.data.form || {};
    const name = (f.name || '').trim();
    const dest = (f.dest || '').trim();
    const settle = M.toCent(f.settle);
    const retail = M.toCent(f.retail);
    const days = Number(f.days);
    const nights = Number(f.nights);
    const seats = Number(f.seats);
    if (!name) return this.toast('请填写产品名称');
    if (!dest) return this.toast('请填写目的地');
    if (!(settle > 0)) return this.toast('请填写同行结算价');
    if (!(retail >= settle)) return this.toast('建议零售价不能低于结算价');
    if (!(days >= 1 && days <= 90)) return this.toast('行程天数 1–90');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(f.date || '')) return this.toast('请填写出发日期 YYYY-MM-DD');
    if (!(seats >= 1 && seats <= 200)) return this.toast('余位 1–200');

    const db = this.db;
    const editId = this.data.editProductId || '';

    // 编辑既有产品：保留 id / 已售，只更新字段与首个团期
    if (editId) {
      const old = S.product(db, editId);
      if (!old) return this.toast('产品不存在');
      old.name = name;
      old.dest = dest;
      old.departCity = f.from || '杭州';
      old.days = days;
      old.nights = nights;
      old.settleCent = settle;
      old.retailCent = retail;
      old.commissionRate = retail > 0 ? Math.round(((retail - settle) / retail) * 100) / 100 : 0;
      old.cover = f.cover;
      old.type = f.type;
      old.typeLabel = f.typeLabel;
      old.file = f.file || null;
      const tr = S.tripsOf(db, editId)[0];
      const cap = S.setCapacity(db, tr ? tr.id : '', seats);
      if (tr) {
        tr.date = f.date;
        if (cap.error) { /* 总位小于已售时保持原值，下面统一提示 */ }
      }
      S.save(db);
      this.setData({ page: 'products', tab: 'products', editProductId: '' });
      this.render();
      return this.toast(cap && cap.error ? '已更新；余位未改（' + cap.message + '）' : '已更新产品');
    }

    const id = 'p' + Date.now();
    db.products.unshift({
      id,
      supplierId: db.supplier.id,
      name, dest, departCity: f.from || '杭州',
      days, nights,
      settleCent: settle,
      retailCent: retail,
      commissionRate: retail > 0 ? Math.round(((retail - settle) / retail) * 100) / 100 : 0,
      cover: f.cover,
      type: f.type,
      typeLabel: f.typeLabel,
      tags: [],
      resource: db.supplier.name,
      rating: '—',
      soldTotal: 0,
      plan: [{ day: 'D1', title: '待补充行程', desc: '发布后在「行程与团期」里补充每日安排' }],
      includes: ['待补充'],
      excludes: ['待补充'],
      file: (this.data.form && this.data.form.file) || null,
      status: 'on',
    });
    db.trips.unshift({
      id: 't_' + id + '_1',
      productId: id,
      date: f.date,
      capacity: seats,
      sold: 0,
      seats,
      guide: '',
      status: 'open',
    });
    S.save(db);
    this.setData({ page: 'products', tab: 'products' });
    this.render();
    this.toast('供货线路已发布，门店可选货');
  },

  toast(msg) {
    this.setData({ toast: msg });
    clearTimeout(this._t);
    this._t = setTimeout(() => this.setData({ toast: '' }), 2000);
  },

  noop() {},
});

}};
const cache={},expr=new Map(),templates={},root=document.querySelector('#root')
function req(n){n=n.split('/').pop();if(!cache[n]){let m=cache[n]={exports:{}};modules[n](m,req)}return cache[n].exports}
function val(s,c){if(!expr.has(s))expr.set(s,new Function('c','with(c){return ('+s+')}'));try{return expr.get(s)(c)}catch{return undefined}}
function interpolate(s,c){return s.replace(/{{(.*?)}}/g,(_,v)=>val(v,c)??'')}
function cond(s,c){return val(s.slice(2,-2),c)}
function renderNode(n,c,parent,loop=false){
 const [tag,a,txt,children]=n
 if(a.bindtap==="openRoleSheet" || (a.class||"").includes("sheet==='role'"))return
 if(a['wx-for']&&!loop){(cond(a['wx-for'],c)||[]).forEach((it,i)=>{const scope=Object.create(c);scope[a['wx-for-item']||'item']=it;scope[a['wx-for-index']||'index']=i;renderNode(n,scope,parent,true)});return}
 if(a['wx-if']&&!cond(a['wx-if'],c))return
 if(tag==='template'&&a.name){templates[a.name]=children;return}
 const el=tag==='block'||tag==='template'?document.createDocumentFragment():document.createElement(({view:'div',text:'span',image:'img','scroll-view':'div'})[tag]||tag)
 if(el.setAttribute)for(const [k,s] of Object.entries(a)){if(k.startsWith('wx-'))continue;const v=interpolate(s,c)
 if(k==='value'){el.value=v;continue}if(k==='src'){if(v)el.src=v.replace(/^\/assets\//,'assets/');continue}
 if(k==='type'&&tag==='input'&&['number','digit'].includes(v)){el.inputMode='decimal';continue}
 if(k==='disabled'){el.disabled=v==='true';continue}
 if(k==='mode'){el.style.objectFit=v==='aspectFit'?'contain':'cover';continue}
 if(k.startsWith('bind')||k==='catchtap'){el.setAttribute('data-'+k.replace(/^(bind|catch)/,''),v);continue}
 if(['class','style','id','type','maxlength','placeholder','open-type'].includes(k)||k.startsWith('data-'))el.setAttribute(k,v)}
 if(txt)el.append(document.createTextNode(interpolate(txt,c)))
 let prev=false
 for(const [child,tail] of (a.is?templates[a.is]||[]:children)){
 const b=child[1];let show=true
 if('wx-else'in b)show=!prev
 else if(b['wx-elif'])show=!prev&&cond(b['wx-elif'],c)
 if(b['wx-if'])prev=!!cond(b['wx-if'],c);else if(b['wx-elif'])prev=prev||show;else prev=false
 if(show)renderNode(child,c,el);if(tail)el.append(document.createTextNode(interpolate(tail,c)))}
 parent.append(el)
}
let page,queued=false,ime=false
function paint(){queued=false;if(ime)return;syncIdentity();const f=document.activeElement;const fields=[...root.querySelectorAll('input,textarea')],idx=fields.indexOf(f);const start=idx>=0?f.selectionStart:null,end=idx>=0?f.selectionEnd:null;let frag=document.createDocumentFragment();renderNode(layout,page.data,frag);root.replaceChildren(frag);if(idx>=0){let next=root.querySelectorAll('input,textarea')[idx];if(next&&next.dataset.input===f.dataset.input){next.focus({preventScroll:true});if(start!=null&&next.type!=='number')next.setSelectionRange(start,end)}}}
function Page(obj){page=obj;page.setData=(patch,cb)=>{for(let [k,v] of Object.entries(patch)){let parts=k.split('.'),o=page.data;for(let key of parts.slice(0,-1))o=o[key]||(o[key]={});o[parts.at(-1)]=v}if(!queued){queued=true;queueMicrotask(paint)}if(cb)queueMicrotask(cb)};page.onLoad(Object.fromEntries(new URLSearchParams(location.search)))}
function action(e,kind){let el=e.target.closest('[data-'+kind+']');if(!el)return;let method=el.dataset[kind];if(typeof page[method]==='function')page[method]({currentTarget:el,target:e.target,detail:{value:el.value},touches:e.touches,changedTouches:e.changedTouches})}
root.addEventListener('click',e=>{let op=e.target.closest('[open-type]')?.getAttribute('open-type');if(op==='contact')return page.toast('客服会话请在微信小程序中体验');if(op==='share'){let path=page.onShareAppMessage().path;return wx.setClipboardData({data:location.origin+location.pathname+path.slice(path.indexOf('?'))})}action(e,'tap')})
root.addEventListener('input',e=>action(e,'input'));root.addEventListener('compositionstart',()=>ime=true);root.addEventListener('compositionend',()=>{ime=false;queueMicrotask(paint)})
for(let k of ['touchstart','touchend','touchmove'])root.addEventListener(k,e=>action(e,k),{passive:true})
let file,blob;const local='tour-review:'
function download(url,name){let a=document.createElement('a');a.href=url;a.download=name;a.click()}
const wx={getStorageSync:k=>JSON.parse(localStorage.getItem(local+k)||'null'),setStorageSync:(k,v)=>localStorage.setItem(local+k,JSON.stringify(v)),removeStorageSync:k=>localStorage.removeItem(local+k),pageScrollTo:o=>o.selector?document.querySelector(o.selector)?.scrollIntoView({block:'center'}):scrollTo(0,o.scrollTop||0),onNetworkStatusChange:fn=>{for(const k of ['online','offline'])addEventListener(k,()=>fn({isConnected:navigator.onLine}))},showModal:o=>{let ok=o.showCancel===false?(alert(o.content),true):confirm(o.title+'\n'+o.content);o.success?.({confirm:ok,cancel:!ok})},setClipboardData:async o=>{try{await navigator.clipboard.writeText(o.data);o.success?.();if(!o.success)page.toast('已复制')}catch{prompt('复制内容',o.data)}},env:{USER_DATA_PATH:'演示文件'},chooseMessageFile:o=>{let i=document.createElement('input');i.type='file';i.accept='.pdf,.doc,.docx';i.onchange=()=>{file=i.files[0];if(file)o.success({tempFiles:[{name:file.name,size:file.size,path:'local'}]})};i.click()},getFileSystemManager:()=>({readFile:o=>{let r=new FileReader();r.onload=()=>o.success({data:r.result.split(',')[1]});r.onerror=o.fail;r.readAsDataURL(file)},writeFile:o=>{try{blob=new Blob([o.encoding==='base64'?Uint8Array.from(atob(o.data),c=>c.charCodeAt(0)):o.data]);if(o.filePath.endsWith('.csv'))download(URL.createObjectURL(blob),o.filePath.split('/').pop());o.success?.()}catch{ o.fail?.()}}}),openDocument:o=>download(URL.createObjectURL(blob),o.filePath.split('/').pop()),createSelectorQuery:()=>{let sel;let q={select:s=>(sel=s,q),fields:()=>q,exec:cb=>{let canvas=root.querySelector(sel);if(canvas)canvas.createImage=()=>new Image();cb([{node:canvas}])}};return q},getWindowInfo:()=>({pixelRatio:devicePixelRatio}),canvasToTempFilePath:o=>o.success({tempFilePath:o.canvas.toDataURL()}),saveImageToPhotosAlbum:o=>{download(o.filePath,'线路海报.png');o.success?.()}}
const identity=document.querySelector('#identity'),toggle=document.querySelector('#identity-toggle'),list=document.querySelector('#identity-list'),identityLabel=document.querySelector('#identity-label')
function closeIdentity(){list.hidden=true;toggle.setAttribute('aria-expanded','false')}
function syncIdentity(){
 const d=page.data
 identity.hidden=d.page==='guest'
 if(identity.hidden)closeIdentity()
 identityLabel.textContent=d.role==='supplier'?'供应商':(d.shopKey==='direct'?'自营团队':'合作旅行社')+' · '+(d.role==='channel'?'负责人':'业务员')
 for(const b of list.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.role===d.role&&(d.role==='supplier'||b.dataset.shop===d.shopKey)))
}
toggle.onclick=()=>{list.hidden=!list.hidden;toggle.setAttribute('aria-expanded',String(!list.hidden))}
list.onclick=e=>{const b=e.target.closest('button');if(!b)return;closeIdentity();page.enterWorkspace({currentTarget:b});toggle.focus({preventScroll:true})}
document.addEventListener('pointerdown',e=>{if(!identity.contains(e.target))closeIdentity()})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!list.hidden){closeIdentity();toggle.focus()}})
req('index')
for(const g of page.data.entryGroups){const section=document.createElement('section'),title=document.createElement('h3');title.textContent=g.title;section.append(title);for(const a of g.actions){const b=document.createElement('button');b.type='button';b.dataset.role=a.role;b.dataset.shop=g.shop;b.textContent=a.label;section.append(b)}list.append(section)}
syncIdentity()

