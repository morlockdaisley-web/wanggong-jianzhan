/* 晨集超市演示站 · 全站数据
   前台各页和后台都从这里读。后台的改动存进浏览器 localStorage（键 chenji-demo-v1），
   前台读取时用存下来的内容盖掉这里的同名字段；“恢复演示数据”就是删掉那个键。
   企业、门店、人名、数字都是虚构的。 */
window.CHENJI = {
  images: ["cangku", "caomei", "dami", "doufu", "fanqie", "feiniujuan", "guamian", "hongbeifang", "huoguo", "jianhuo", "jidan", "jidi", "jidi-caomei", "jidi-guoyuan", "jidi-jichang", "jidi-jungu", "jidi-yutang", "jinzhengu", "jitui", "juanzeng", "kaiye", "kuaijian", "laodian", "lei-hongbei", "lei-liangyou", "lei-rouqin", "lei-rupin", "lei-shuguo", "lei-shuichan", "lengche", "lihe", "luyu", "mendian", "mendian-lan", "niunai", "peisong", "peixun", "pingguo", "qicheng", "rejiu", "shanghaiqing", "shengxianqu", "shiyongyou", "shouyin", "songdao", "suannai", "tusi", "wawacai", "wuhua", "xianggu", "xianxia", "xindian", "yedian", "yuangong", "yuangong-lan", "yumi", "zhunong"],
  sampleInbox: [
  {
    "id": "sample-1",
    "type": "会员登记",
    "time": "2026-12-11T10:15:00+08:00",
    "fields": {
      "姓名": "周女士",
      "常去的门店": "滨河店",
      "生日月份": "5 月"
    },
    "done": false
  },
  {
    "id": "sample-2",
    "type": "合作意向",
    "time": "2026-12-11T09:15:00+08:00",
    "fields": {
      "公司名称": "岫汀青禾农业合作社",
      "合作类型": "供应商入驻",
      "供应品类": "叶菜"
    },
    "done": false
  },
  {
    "id": "sample-3",
    "type": "岗位投递",
    "time": "2026-12-10T08:15:00+08:00",
    "fields": {
      "姓名": "陈先生",
      "想做的岗位": "到家配送员",
      "想在哪个区上班": "滨河新区"
    },
    "done": false
  },
  {
    "id": "sample-4",
    "type": "配送清单",
    "time": "2026-12-10T07:15:00+08:00",
    "fields": {
      "配送门店": "滨河店",
      "收货地址": "滨河花园 6 栋",
      "商品": "精选肥牛卷、娃娃菜、冬草莓",
      "合计": "55.76 元"
    },
    "done": true
  },
  {
    "id": "sample-5",
    "type": "意见建议",
    "time": "2026-12-09T06:15:00+08:00",
    "fields": {
      "哪家门店": "人民路店",
      "具体情况": "周末收银排队时间长"
    },
    "done": true
  }
],
  brand: { name: "晨集超市", city: "岫汀", since: 2009, hq: "岫汀市滨河新区汀洲路 8 号", slogan: "今天的菜，今早到的。" },

  /* 本周特惠（DM 海报） */
  flyer: { issue: 50, title: "冬日暖锅节", from: "2026-12-12", to: "2026-12-18", note: "火锅食材全场特价", off: "7" },
  dealCats: [
    { id: "hotpot", name: "火锅专区" }, { id: "veg", name: "蔬菜水果" }, { id: "meat", name: "肉禽蛋" },
    { id: "fish", name: "水产" }, { id: "dairy", name: "乳品烘焙" }, { id: "grain", name: "粮油调味" }
  ],
  /* flag 的颜色：member 蓝，time 红，limit 深蓝，farm 绿。tint 是商品图的浅色底。 */
  deals: [
    { id: "feiniujuan", name: "精选肥牛卷", spec: "500g/盒", price: 29.9, was: 39.9, flag: "会员价", flagType: "member", cats: ["hotpot", "meat"], tint: "#FFE4DE" },
    { id: "wawacai", name: "娃娃菜", spec: "约 500g/颗", price: 2.98, was: 4.5, flag: "基地直采", flagType: "farm", cats: ["hotpot", "veg"], tint: "#DFF5E3" },
    { id: "jinzhengu", name: "金针菇", spec: "200g×2 袋", price: 4.9, was: 6.8, flag: "第 2 件半价", flagType: "limit", cats: ["hotpot", "veg"], tint: "#FFF0D2" },
    { id: "jidan", name: "鲜鸡蛋", spec: "15 枚/盒", price: 9.9, was: 13.8, flag: "会员价", flagType: "member", cats: ["meat"], tint: "#FFF2CC" },
    { id: "caomei", name: "冬草莓", spec: "500g/盒", price: 19.9, was: 26.8, flag: "限时", flagType: "time", cats: ["veg"], tint: "#FFE0E6" },
    { id: "qicheng", name: "脐橙", spec: "2.5kg/箱", price: 24.9, was: 32.9, flag: "产地直采", flagType: "farm", cats: ["veg"], tint: "#FFEACB" },
    { id: "niunai", name: "纯牛奶", spec: "250ml×12 盒", price: 39.9, was: 49.9, flag: "会员价", flagType: "member", cats: ["dairy"], tint: "#E1EDFF" },
    { id: "dami", name: "东北大米", spec: "5kg/袋", price: 29.9, was: 36.9, flag: "每人限 2 袋", flagType: "limit", cats: ["grain"], tint: "#F1ECDF" },
    { id: "shanghaiqing", name: "上海青", spec: "约 400g/把", price: 2.58, was: 3.98, flag: "基地直采", flagType: "farm", cats: ["hotpot", "veg"], tint: "#DCF5E2" },
    { id: "fanqie", name: "番茄", spec: "约 500g/份", price: 3.98, was: 5.8, flag: "基地直采", flagType: "farm", cats: ["veg"], tint: "#FFE4DE" },
    { id: "luyu", name: "鲜活鲈鱼", spec: "约 500g/条", price: 19.8, was: 25.8, flag: "限时", flagType: "time", cats: ["fish"], tint: "#DCEBFF" },
    { id: "tusi", name: "全麦吐司", spec: "400g/袋", price: 8.9, was: 11.9, flag: "店内现烤", flagType: "farm", cats: ["dairy"], tint: "#FFEFC2" },
    { id: "wuhua", name: "猪五花", spec: "500g/盒", price: 16.8, was: 21.8, flag: "会员价", flagType: "member", cats: ["hotpot", "meat"], tint: "#FFE3DB" },
    { id: "doufu", name: "嫩豆腐", spec: "400g/盒", price: 2.5, was: 3.5, flag: "第 2 件半价", flagType: "limit", cats: ["hotpot", "veg"], tint: "#F4EBDB" },
    { id: "xianxia", name: "鲜活基围虾", spec: "400g/盒", price: 32.8, was: 42.8, flag: "限时", flagType: "time", cats: ["hotpot", "fish"], tint: "#FFE8D4" },
    { id: "jitui", name: "琵琶鸡腿", spec: "4 只/盒", price: 13.9, was: 17.9, flag: "会员价", flagType: "member", cats: ["meat"], tint: "#FFE9D6" },
    { id: "xianggu", name: "鲜香菇", spec: "300g/盒", price: 5.9, was: 7.9, flag: "基地直采", flagType: "farm", cats: ["hotpot", "veg"], tint: "#F4EBDB" },
    { id: "yumi", name: "甜玉米", spec: "2 根/份", price: 4.5, was: 6, flag: "基地直采", flagType: "farm", cats: ["veg"], tint: "#FFF2CC" },
    { id: "pingguo", name: "红富士苹果", spec: "4 个/份", price: 9.9, was: 12.9, flag: "会员价", flagType: "member", cats: ["veg"], tint: "#FFE0E0" },
    { id: "suannai", name: "原味酸奶", spec: "100g×8 杯", price: 12.9, was: 16.9, flag: "第 2 件半价", flagType: "limit", cats: ["dairy"], tint: "#E9E7FF" },
    { id: "shiyongyou", name: "压榨花生油", spec: "5L/桶", price: 79.9, was: 99, flag: "每人限 2 桶", flagType: "limit", cats: ["grain"], tint: "#FFF1BF" },
    { id: "guamian", name: "鸡蛋挂面", spec: "1kg/把", price: 6.9, was: 8.9, flag: "会员价", flagType: "member", cats: ["grain"], tint: "#F4EBDB" }
  ],
  dealRules: [
    { q: "特惠价到哪天？", a: "12 月 12 日到 12 月 18 日，每天营业时间内有效，卖完为止。" },
    { q: "会员价怎么享受？", a: "结账时报手机号就行。还不是会员的，当场登记手机号马上就能用。" },
    { q: "限购是怎么算的？", a: "标了“每人限 2 袋”的商品，每位顾客每天最多买 2 袋，超出部分按原价。" },
    { q: "特惠商品能送到家吗？", a: "能。把要买的加进清单，提交给门店，满 39 元免运费。" }
  ],

  /* 今晨到店（滨河店） */
  arrivals: {
    store: "滨河店", date: "12 月 11 日 周五", doneAt: "07:10", total: 38,
    rows: [
      { time: "05:40", name: "上海青", from: "城郊蔬菜基地", price: 2.58, unit: "斤", img: "shanghaiqing" },
      { time: "05:40", name: "娃娃菜", from: "城郊蔬菜基地", price: 2.98, unit: "颗", img: "wawacai" },
      { time: "05:55", name: "番茄", from: "城郊蔬菜基地", price: 3.98, unit: "斤", img: "fanqie" },
      { time: "06:05", name: "鲜活鲈鱼", from: "汀河水产", price: 19.8, unit: "条", img: "luyu" },
      { time: "06:05", name: "鲜活基围虾", from: "汀河水产", price: 32.8, unit: "盒", img: "xianxia" },
      { time: "06:20", name: "冬草莓", from: "汀南草莓园", price: 19.9, unit: "盒", img: "caomei" },
      { time: "06:20", name: "脐橙", from: "岫南果园", price: 24.9, unit: "箱", img: "qicheng" },
      { time: "06:30", name: "猪五花", from: "岫汀肉联厂", price: 16.8, unit: "盒", img: "wuhua" },
      { time: "06:30", name: "鲜鸡蛋", from: "青岭养鸡场", price: 9.9, unit: "盒", img: "jidan" },
      { time: "06:40", name: "嫩豆腐", from: "老城豆制品坊", price: 2.5, unit: "盒", img: "doufu" },
      { time: "06:50", name: "全麦吐司", from: "店内烘焙房现烤", price: 8.9, unit: "袋", img: "tusi" },
      { time: "06:55", name: "金针菇", from: "城郊菌菇棚", price: 4.9, unit: "份", img: "jinzhengu" },
      {"time": "06:55", "name": "嫩叶上海青", "from": "城郊蔬菜基地", "price": 3.2, "unit": "把", "img": "shanghaiqing"},
      {"time": "06:55", "name": "迷你娃娃菜", "from": "城郊蔬菜基地", "price": 4.8, "unit": "袋", "img": "wawacai"},
      {"time": "06:55", "name": "沙瓤番茄", "from": "城郊蔬菜基地", "price": 5.5, "unit": "斤", "img": "fanqie"},
      {"time": "06:55", "name": "大果脐橙", "from": "岫南果园", "price": 6.8, "unit": "斤", "img": "qicheng"},
      {"time": "06:55", "name": "精选草莓", "from": "汀南草莓园", "price": 28.8, "unit": "盒", "img": "caomei"},
      {"time": "06:55", "name": "甜玉米", "from": "城郊蔬菜基地", "price": 4.5, "unit": "份", "img": "yumi"},
      {"time": "06:55", "name": "鲜香菇", "from": "城郊菌菇棚", "price": 5.9, "unit": "盒", "img": "xianggu"},
      {"time": "06:55", "name": "红富士苹果", "from": "岫南果园", "price": 9.9, "unit": "份", "img": "pingguo"},
      {"time": "06:55", "name": "鲜鸡腿", "from": "岫汀肉联厂", "price": 13.9, "unit": "盒", "img": "jitui"},
      {"time": "07:00", "name": "肥牛卷", "from": "岫汀肉联厂", "price": 29.9, "unit": "盒", "img": "feiniujuan"},
      {"time": "07:00", "name": "山林土鸡蛋", "from": "青岭养鸡场", "price": 16.8, "unit": "盒", "img": "jidan"},
      {"time": "07:00", "name": "老豆腐", "from": "老城豆制品坊", "price": 3.5, "unit": "块", "img": "doufu"},
      {"time": "07:00", "name": "厚切五花肉", "from": "岫汀肉联厂", "price": 19.8, "unit": "盒", "img": "wuhua"},
      {"time": "07:00", "name": "鲜虾家庭装", "from": "汀河水产", "price": 55.8, "unit": "盒", "img": "xianxia"},
      {"time": "07:00", "name": "大条鲈鱼", "from": "汀河水产", "price": 32.8, "unit": "条", "img": "luyu"},
      {"time": "07:00", "name": "白吐司", "from": "店内烘焙房", "price": 7.9, "unit": "袋", "img": "tusi"},
      {"time": "07:00", "name": "鲜牛奶", "from": "岫汀乳品厂", "price": 8.9, "unit": "瓶", "img": "niunai"},
      {"time": "07:00", "name": "原味酸奶", "from": "岫汀乳品厂", "price": 12.9, "unit": "组", "img": "suannai"},
      {"time": "07:05", "name": "东北大米", "from": "岫汀粮油仓", "price": 29.9, "unit": "袋", "img": "dami"},
      {"time": "07:05", "name": "鸡蛋挂面", "from": "岫汀粮油仓", "price": 6.9, "unit": "把", "img": "guamian"},
      {"time": "07:05", "name": "压榨花生油", "from": "岫汀粮油仓", "price": 79.9, "unit": "桶", "img": "shiyongyou"},
      {"time": "07:05", "name": "当季小苹果", "from": "岫南果园", "price": 5.8, "unit": "斤", "img": "pingguo"},
      {"time": "07:05", "name": "鲜切鸡腿块", "from": "岫汀肉联厂", "price": 12.9, "unit": "盒", "img": "jitui"},
      {"time": "07:05", "name": "火锅金针菇", "from": "城郊菌菇棚", "price": 7.5, "unit": "袋", "img": "jinzhengu"},
      {"time": "07:05", "name": "嫩玉米双支装", "from": "城郊蔬菜基地", "price": 4.9, "unit": "份", "img": "yumi"},
      {"time": "07:05", "name": "香菇家庭装", "from": "城郊菌菇棚", "price": 9.8, "unit": "袋", "img": "xianggu"}
    ],
    home: ["上海青", "鲜活鲈鱼", "冬草莓", "全麦吐司"]
  },

  /* 门店。id 就是离“我的位置”由近到远的名次；x、y 是示意地图（600×420）上的位置。 */
  me: { x: 330, y: 268 },
  districts: ["老城区", "城东区", "滨河新区", "高新区", "汀南区"],
  stores: [
    {"name": "滨河店", "district": "滨河新区", "addr": "滨河新区滨河大道 188 号，汀河公园东门旁", "hours": "07:00–22:00", "x": 372, "y": 238, "km": 1.2, "tags": ["生鲜", "现烤面包", "熟食档口", "活鱼现杀", "到家配送"], "parking": "地下车库，购物免费停 2 小时", "delivery": "5 公里内", "status": "open", "img": "mendian-lan", "id": 1, "walk": "步行约 15 分钟"},
    {"name": "河西店", "district": "滨河新区", "addr": "滨河新区河西路 18 号", "hours": "07:00–22:00", "x": 318, "y": 196, "km": 1.7, "tags": ["生鲜", "现烤面包", "到家配送"], "parking": "地面停车场，购物免费停 2 小时", "delivery": "5 公里内", "status": "open", "img": "mendian-lan", "id": 2},
    {"name": "钟楼店", "district": "老城区", "addr": "老城区钟楼广场西侧", "hours": "07:00–22:00", "x": 262, "y": 238, "km": 1.7, "tags": ["生鲜", "现烤面包", "到家配送"], "parking": "钟楼广场地下车库", "delivery": "3 公里内", "status": "open", "img": "mendian-lan", "id": 3},
    {"name": "汀洲路店", "district": "滨河新区", "addr": "滨河新区汀洲路 8 号，晨集总部楼下", "hours": "06:30–22:30", "x": 402, "y": 300, "km": 1.8, "tags": ["生鲜", "现烤面包", "熟食档口", "活鱼现杀", "到家配送"], "parking": "地下车库，购物免费停 2 小时", "delivery": "5 公里内", "status": "open", "img": "mendian-lan", "id": 4},
    {"name": "汀南店", "district": "汀南区", "addr": "汀南区汀南大道 77 号", "hours": "07:00–22:00", "x": 300, "y": 344, "km": 1.9, "tags": ["生鲜", "现烤面包", "到家配送"], "parking": "地面停车场，购物免费停 2 小时", "delivery": "3 公里内", "status": "open", "img": "mendian-lan", "id": 5},
    {"name": "莲花店", "district": "汀南区", "addr": "汀南区莲花街 58 号", "hours": "07:00–22:00", "x": 236, "y": 286, "km": 2.2, "tags": ["生鲜", "熟食档口", "到家配送"], "parking": "门口路边车位", "delivery": "3 公里内", "status": "open", "img": "mendian-lan", "id": 6},
    {"name": "体育场店", "district": "城东区", "addr": "城东区体育场北路 6 号", "hours": "07:00–22:00", "x": 420, "y": 210, "km": 2.5, "tags": ["生鲜", "熟食档口", "到家配送"], "parking": "体育场停车场", "delivery": "3 公里内", "status": "open", "img": "mendian-lan", "id": 7},
    {"name": "大学城店", "district": "城东区", "addr": "城东区大学城商业街 A12", "hours": "07:00–23:00", "x": 360, "y": 150, "km": 2.8, "tags": ["生鲜", "熟食档口", "到家配送"], "parking": "商业街地下车库", "delivery": "3 公里内", "status": "open", "img": "mendian-lan", "id": 8},
    {"name": "人民路店", "district": "老城区", "addr": "老城区人民路 56 号", "hours": "07:00–22:00", "x": 236, "y": 176, "km": 3.1, "tags": ["生鲜", "熟食档口", "到家配送"], "parking": "门口路边车位", "delivery": "3 公里内", "status": "open", "img": "mendian-lan", "note": "2009 年开的第一家店", "id": 9},
    {"name": "西关店", "district": "老城区", "addr": "老城区西关街 21 号", "hours": "07:00–21:30", "x": 196, "y": 252, "km": 3.1, "tags": ["生鲜", "到家配送"], "parking": "没有专用车位，建议步行或骑车", "delivery": "3 公里内", "status": "open", "img": "mendian-lan", "id": 10},
    {"name": "科技路店", "district": "高新区", "addr": "高新区科技路 66 号", "hours": "07:30–22:00", "x": 270, "y": 120, "km": 3.7, "tags": ["生鲜", "熟食档口", "到家配送"], "parking": "地面停车场，购物免费停 1 小时", "delivery": "5 公里内", "status": "open", "img": "mendian-lan", "id": 11},
    {"name": "学府店", "district": "城东区", "addr": "城东区学府路 101 号，岫汀大学南门对面", "hours": "24 小时", "x": 452, "y": 160, "km": 3.8, "tags": ["生鲜", "熟食档口", "到家配送", "24 小时"], "parking": "门口路边车位", "delivery": "3 公里内", "status": "open", "img": "yedian", "id": 12},
    {"name": "码头店", "district": "滨河新区", "addr": "滨河新区老码头路 3 号", "hours": "07:00–21:30", "x": 470, "y": 352, "km": 3.8, "tags": ["生鲜", "活鱼现杀", "到家配送"], "parking": "门口路边车位", "delivery": "5 公里内", "status": "open", "img": "mendian-lan", "id": 13},
    {"name": "东苑店", "district": "城东区", "addr": "城东区东苑路 88 号", "hours": "07:00–22:00", "x": 498, "y": 262, "km": 3.9, "tags": ["生鲜", "到家配送"], "parking": "门口路边车位", "delivery": "3 公里内", "status": "open", "img": "mendian-lan", "id": 14},
    {"name": "南湖店", "district": "汀南区", "addr": "汀南区南湖路 205 号", "hours": "07:00–21:30", "x": 168, "y": 318, "km": 4.0, "tags": ["生鲜", "到家配送"], "parking": "门口路边车位", "delivery": "3 公里内", "status": "open", "img": "mendian-lan", "id": 15},
    {"name": "软件园店", "district": "高新区", "addr": "高新区软件园二期 B 座一层", "hours": "07:30–21:00", "x": 330, "y": 92, "km": 4.1, "tags": ["生鲜", "熟食档口", "到家配送"], "parking": "园区地下车库", "delivery": "5 公里内", "status": "open", "img": "mendian-lan", "id": 16},
    {"name": "星河店", "district": "高新区", "addr": "高新区星河路 12 号", "hours": "07:00–22:00", "x": 420, "y": 100, "km": 4.4, "tags": ["生鲜", "现烤面包", "到家配送"], "parking": "地面停车场，购物免费停 2 小时", "delivery": "5 公里内", "status": "open", "img": "mendian-lan", "id": 17},
    {"name": "文庙店", "district": "老城区", "addr": "老城区文庙巷 15 号", "hours": "07:00–21:30", "x": 206, "y": 120, "km": 4.5, "tags": ["生鲜", "到家配送"], "parking": "没有专用车位，建议步行或骑车", "delivery": "3 公里内", "status": "open", "img": "mendian-lan", "id": 18},
    {"name": "东湖店", "district": "城东区", "addr": "城东区东湖路 40 号", "hours": "07:00–22:00", "x": 520, "y": 214, "km": 4.6, "tags": ["生鲜", "熟食档口", "到家配送"], "parking": "地面停车场，购物免费停 2 小时", "delivery": "3 公里内", "status": "open", "img": "mendian-lan", "id": 19},
    {"name": "北门店", "district": "老城区", "addr": "老城区北门大街 132 号", "hours": "07:00–21:30", "x": 150, "y": 150, "km": 5.0, "tags": ["生鲜", "到家配送"], "parking": "门口路边车位", "delivery": "3 公里内", "status": "open", "img": "mendian-lan", "id": 20},
    {"name": "西苑店", "district": "老城区", "addr": "老城区西苑小区南门", "hours": "07:00–21:30", "x": 110, "y": 236, "km": 5.2, "tags": ["生鲜", "到家配送"], "parking": "没有专用车位，建议步行或骑车", "delivery": "3 公里内", "status": "open", "img": "mendian-lan", "id": 21},
    {"name": "滨江店", "district": "滨河新区", "addr": "滨河新区滨江路 233 号", "hours": "07:00–22:00", "x": 560, "y": 290, "km": 5.4, "tags": ["生鲜", "活鱼现杀", "到家配送"], "parking": "地面停车场，购物免费停 2 小时", "delivery": "5 公里内", "status": "open", "img": "mendian-lan", "id": 22},
    {"name": "高新店", "district": "高新区", "addr": "高新区创业大道 9 号", "hours": "07:00–22:00", "x": 512, "y": 108, "km": 5.6, "tags": ["生鲜", "现烤面包", "熟食档口", "到家配送"], "parking": "地下车库，购物免费停 2 小时", "delivery": "5 公里内", "status": "soon", "img": "xindian", "openDate": "12 月 20 日开业", "id": 23},
    {"name": "柳林店", "district": "汀南区", "addr": "汀南区柳林路 120 号", "hours": "07:00–21:30", "x": 88, "y": 330, "km": 5.8, "tags": ["生鲜", "到家配送"], "parking": "地面停车场，购物免费停 2 小时", "delivery": "3 公里内", "status": "open", "img": "mendian-lan", "id": 24},
    {"name": "东站店", "district": "城东区", "addr": "城东区火车东站南广场", "hours": "06:00–23:00", "x": 556, "y": 150, "km": 5.9, "tags": ["生鲜", "熟食档口"], "parking": "车站停车场", "delivery": "3 公里内", "status": "open", "img": "mendian-lan", "id": 25},
    {"name": "城隍庙店", "district": "老城区", "addr": "老城区城隍庙街 9 号", "hours": "07:00–21:30", "x": 128, "y": 92, "km": 6.2, "tags": ["生鲜", "到家配送"], "parking": "没有专用车位，建议步行或骑车", "delivery": "3 公里内", "status": "open", "img": "mendian-lan", "id": 26}
  ],

  /* 品质生鲜 */
  morning: [
    { time: "04:30", title: "基地采收", text: "城郊蔬菜基地凌晨采收，带露水装筐。", img: "jidi" },
    { time: "05:10", title: "预冷分拣", text: "进冷库预冷到 4℃，挑掉黄叶再装箱。", img: "cangku" },
    { time: "05:40", title: "冷链到店", text: "冷藏车直送门店，路上不落地。", img: "lengche" },
    { time: "07:10", title: "快检后上架", text: "抽检合格才上架，结果贴在货架旁。", img: "kuaijian" }
  ],
  bases: [
    { name: "城郊蔬菜基地", text: "大棚 320 亩，全年供应上海青、菠菜、生菜等叶菜。", km: 18, years: 9, kind: "叶菜", img: "jidi" },
    { name: "汀南草莓园", text: "冬季大棚草莓，每天早上现摘，中午前到店。", km: 26, years: 5, kind: "草莓", img: "jidi-caomei" },
    { name: "汀河水产合作社", text: "鲈鱼、草鱼、河虾活水运输，到店进活鱼缸。", km: 40, years: 7, kind: "淡水鱼虾", img: "jidi-yutang" },
    { name: "青岭养鸡场", text: "林下散养，鸡蛋下蛋后 24 小时内到店。", km: 35, years: 6, kind: "鸡蛋", img: "jidi-jichang" },
    { name: "岫南果园", text: "山地脐橙和红富士苹果，按成熟度分批采摘。", km: 120, years: 4, kind: "水果", img: "jidi-guoyuan" },
    { name: "城郊菌菇棚", text: "金针菇、香菇恒温种植，采后两小时内装车。", km: 15, years: 8, kind: "菌菇", img: "jidi-jungu" }
  ],
  promises: [
    { icon: "leaf", title: "叶菜不过夜", text: "当天卖不完的叶菜晚 8 点后打折清货，第二天全部换新。", tint: "#DCF5E2" },
    { icon: "clock", title: "鲜肉当日分割", text: "猪肉、牛肉每天凌晨到店分割，晚 9 点后不再卖鲜肉。", tint: "#FFE3DB" },
    { icon: "shield", title: "不新鲜就退", text: "买回家发现不新鲜，48 小时内凭小票到任意门店退换。", tint: "#FFF1BF" }
  ],
  qc: {
    store: "滨河店", date: "12 月 11 日", time: "07:10",
    rows: [
      { name: "上海青", from: "城郊蔬菜基地", item: "农药残留", value: "8.2% 抑制率" },
      { name: "娃娃菜", from: "城郊蔬菜基地", item: "农药残留", value: "6.9% 抑制率" },
      { name: "番茄", from: "城郊蔬菜基地", item: "农药残留", value: "5.6% 抑制率" },
      { name: "菠菜", from: "城郊蔬菜基地", item: "农药残留", value: "12.1% 抑制率" },
      { name: "生菜", from: "城郊蔬菜基地", item: "农药残留", value: "7.4% 抑制率" },
      { name: "黄瓜", from: "城郊蔬菜基地", item: "农药残留", value: "9.8% 抑制率" },
      { name: "金针菇", from: "城郊菌菇棚", item: "农药残留", value: "3.2% 抑制率" },
      { name: "冬草莓", from: "汀南草莓园", item: "农药残留", value: "11.4% 抑制率" },
      { name: "脐橙", from: "岫南果园", item: "农药残留", value: "6.1% 抑制率" },
      { name: "红富士苹果", from: "岫南果园", item: "农药残留", value: "4.8% 抑制率" },
      { name: "猪五花", from: "岫汀肉联厂", item: "瘦肉精", value: "阴性" },
      { name: "猪里脊", from: "岫汀肉联厂", item: "瘦肉精", value: "阴性" },
      { name: "鲜活鲈鱼", from: "汀河水产合作社", item: "孔雀石绿", value: "阴性" },
      { name: "鲜活基围虾", from: "汀河水产合作社", item: "孔雀石绿", value: "阴性" },
      { name: "鲜鸡蛋", from: "青岭养鸡场", item: "兽药残留", value: "阴性" },
      { name: "嫩豆腐", from: "老城豆制品坊", item: "甲醛", value: "阴性" }
    ],
    note: "蔬果农药残留用速测卡法，抑制率低于 50% 为合格。"
  },

  /* 会员 */
  perks: [
    { big: "9.5", unit: "折", text: "每周三会员日，全场再打折" },
    { big: "100", unit: "分", text: "抵 1 元，消费 1 元积 1 分" },
    { big: "20", unit: "元", text: "生日当月领生日礼券" },
    { big: "4", unit: "张", text: "每月到家配送免运费券" }
  ],
  tiers: [
    { name: "普通会员", cond: "登记手机号就是", items: ["消费 1 元积 1 分", "会员价商品", "周三会员日 9.5 折"] },
    { name: "金卡会员", cond: "一年内消费满 6000 元", hot: "多数老顾客在这档", items: ["消费 1 元积 2 分", "周三会员日 9 折", "每月 4 张到家免运费券", "生日月 20 元礼券"] },
    { name: "钻石会员", cond: "一年内消费满 20000 元", items: ["消费 1 元积 3 分", "周三会员日 8.8 折", "到家配送全年免运费", "新品试吃优先"] }
  ],
  pointSteps: [
    { title: "结账时报手机号", text: "不用带卡，也不用带手机。" },
    { title: "积分马上到账", text: "小票最下面一行能看到本次积分和总积分。" },
    { title: "下次结账直接抵", text: "100 分抵 1 元，跟收银员说一声就行。" }
  ],
  memberFaq: [
    { q: "积分多久到账？会过期吗？", a: "结账后马上到账。积分从到账那天起一年内有效，过期前一个月门店会在小票上提醒。" },
    { q: "没带手机能积分吗？", a: "可以，结账时报手机号就行。" },
    { q: "换了手机号怎么办？", a: "带身份证到任意门店服务台，当场就能改，积分不受影响。" },
    { q: "一家人能共用一个会员吗？", a: "能。家里人结账时都报同一个手机号，积分记在一起。" },
    { q: "会员价和周三会员日能一起用吗？", a: "能。会员价商品在周三结账时再打一次会员日折扣。" }
  ],

  /* 到家配送 */
  delivery: {
    facts: [{ big: "39", unit: "元", text: "满额免运费" }, { big: "1", unit: "小时", text: "最快送到" }, { big: "5", unit: "公里", text: "最远配送范围" }],
    steps: [
      { title: "把要买的加进清单", text: "在特惠页或商品旁边点加号。" },
      { title: "提交清单，留下地址", text: "选一家离你近的门店，填好楼栋和手机号。" },
      { title: "门店拣货，电话确认", text: "缺货或者要换货，店员会先打电话问你。" },
      { title: "送到家，当面验货", text: "不满意的当场退，送到后再付款。" }
    ],
    hours: "每天 08:00–21:00 配送。晚上 8 点前提交的当天送，8 点以后的第二天上午送。",
    faq: [
      { q: "到家配送几点前下单当天能送？", a: "晚上 8 点前提交清单，当天送到；8 点以后的第二天上午送。" },
      { q: "送来的菜不新鲜怎么办？", a: "当面验货，不满意当场退，不收运费。" },
      { q: "家里没人能放门口吗？", a: "可以，提交时在备注里写清楚。生鲜放门口超过半小时容易坏，建议约好时间。" },
      { q: "运费怎么算？", a: "满 39 元免运费，不满 39 元每单收 4 元。金卡会员每月有 4 张免运费券。" }
    ]
  },

  /* 招商合作 */
  partners: {
    types: [
      { title: "供应商入驻", text: "本地农产品基地、食品工厂、品牌代理都可以谈。不收进场费。", img: "cangku", meta: ["7 个工作日内答复", "账期 30 天"] },
      { title: "商铺招租", text: "店内铺位适合面点、熟食、花店；门口外摆位适合早餐和小吃。", img: "hongbeifang", meta: ["8 家门店有空铺", "租期 1 年起"] },
      { title: "团购合作", text: "单位福利、节日礼盒、食堂食材，统一报价，送货上门。", img: "lihe", meta: ["50 份起订", "可以开票"] }
    ],
    wanted: ["本地叶菜基地", "冷冻面点", "烘焙原料", "低温乳品", "预制菜", "日用清洁"],
    steps: [
      { title: "提交资料", text: "在本页登记公司和供应品类。" },
      { title: "资质审核", text: "招商部 7 个工作日内回电，核对证照和检测报告。" },
      { title: "样品评审", text: "送样到总部，采购和品控一起试。" },
      { title: "签约进场", text: "签合同，约定价格和账期，排期上架。" }
    ],
    faq: [
      { q: "要收进场费、条码费吗？", a: "不收。新品先在 3 家门店试卖 4 周，卖得动再铺开。" },
      { q: "需要准备哪些资质？", a: "营业执照、食品生产或经营许可证、近半年的第三方检测报告。农户合作社另有简化流程。" },
      { q: "小农户、合作社能合作吗？", a: "能。晨集有助农专柜，量不大也可以先从一两家门店开始。" },
      { q: "账期多久？", a: "默认月结 30 天。生鲜类可以谈周结。" }
    ]
  },

  /* 人才招聘 */
  benefits: [
    { icon: "shield", title: "入职就交五险", text: "不压工资，每月 10 号发薪。" },
    { icon: "gift", title: "管工作餐", text: "门店员工每天一顿工作餐，夜班两顿。" },
    { icon: "user", title: "带薪培训", text: "新人先跟老师傅学 3 天，培训期照常算工资。" },
    { icon: "tag", title: "员工价买菜", text: "全场 9 折，生鲜晚间折扣可以叠加。" },
    { icon: "chart", title: "店长从店里提", text: "现在 26 位店长里，21 位是从营业员做上来的。" },
    { icon: "calendar", title: "排班可以商量", text: "早班、晚班、半天班都有，接送孩子的可以排固定班。" }
  ],
  jobCats: ["门店", "生鲜", "配送", "职能"],
  jobs: [
    { title: "生鲜部主管", where: "滨河店", pay: "6000–8000", cat: "生鲜", urgent: true, need: "3 年以上超市生鲜管理经验", detail: "负责蔬果、肉品、水产三个柜组的订货、陈列和损耗控制，带 8 个人的班组。会看销售数据排订货量的优先。" },
    { title: "收银员", where: "多家门店", pay: "3800–4800", cat: "门店", need: "可排早晚班", detail: "收银、装袋、办会员。会用收银机更好，不会的入职后带薪培训 3 天。" },
    { title: "到家配送员", where: "配送中心", pay: "4500–6500", cat: "配送", need: "自带电动车", detail: "负责滨河新区或高新区的到家配送，底薪加每单提成，多劳多得。要熟悉片区的小区和楼栋。" },
    { title: "理货员", where: "高新店（新店）", pay: "3800–4500", cat: "门店", urgent: true, need: "12 月 15 日前到岗", detail: "新店开业筹备，负责上货、补货、看效期。开业前两周有开业补贴。" },
    { title: "烘焙师", where: "汀洲路店", pay: "5500–7500", cat: "生鲜", need: "2 年以上面包房经验", detail: "负责店内现烤面包和吐司，早上 5 点到岗。会做欧包、软欧的优先。" },
    { title: "水产档口师傅", where: "滨河店", pay: "5000–6500", cat: "生鲜", need: "会杀鱼、会养护活鱼缸", detail: "负责活鱼缸的日常养护和现杀服务，周末客流大时有补贴。" },
    { title: "肉品分割工", where: "配送中心", pay: "5500–7000", cat: "生鲜", need: "凌晨班 03:00–11:00", detail: "按门店订单分割、称重、包装，要求持健康证，有肉联厂或超市肉柜经验。" },
    { title: "店长助理", where: "高新店（新店）", pay: "5500–7000", cat: "门店", need: "1 年以上门店管理经验", detail: "协助店长排班、盘点、处理顾客问题。做满一年考核合格可以竞聘店长。" },
    { title: "夜班营业员", where: "学府店", pay: "4200–5000", cat: "门店", need: "22:00–06:00", detail: "24 小时门店的夜班，负责收银和补货，两人一班，管两顿工作餐。" },
    { title: "蔬果采购专员", where: "总部", pay: "7000–10000", cat: "职能", need: "2 年以上生鲜采购经验", detail: "跑基地、谈价格、定标准，每周至少两天在基地。会开手动挡车。" },
    { title: "品控员", where: "总部，需要跑门店", pay: "5000–6500", cat: "职能", need: "食品相关专业优先", detail: "负责门店快检的抽查和培训，每天巡 3 到 4 家门店，整理快检公示。" },
    { title: "仓库分拣员", where: "配送中心", pay: "4200–5200", cat: "配送", need: "能适应早班", detail: "按门店订单分拣常温商品，早上 4 点到中午 12 点，计件加底薪。" }
  ],
  jobSteps: [
    { title: "在线投递", text: "留下姓名、手机号和想做的岗位。" },
    { title: "电话沟通", text: "人事 3 个工作日内回电。" },
    { title: "到店面谈", text: "去想去的门店，跟店长当面聊，顺便看看环境。" },
    { title: "办入职", text: "带身份证和健康证，没有健康证的门店带你去办。" }
  ],

  /* 关于晨集 */
  about: {
    photo: "laodian", photoCap: "2009 年，人民路上的第一家店",
    intro: [
      "晨集超市 2009 年从岫汀人民路的一家社区小店做起，现在有 26 家门店、1200 名员工，每天接待大约 9 万位顾客。",
      "我们只在岫汀开店。门店开在小区边上，多数顾客走路 10 分钟就能到；蔬菜直接从城郊基地拉过来，早上 7 点前上架。"
    ],
    facts: [{ big: "26", unit: "家", text: "社区门店" }, { big: "38", unit: "万", text: "注册会员" }, { big: "1200", unit: "人", text: "在岗员工" }, { big: "42", unit: "个", text: "直采基地" }],
    history: [
      { year: "2009", title: "第一家店开在人民路", text: "180 平方米的社区小店，只卖蔬菜水果和粮油。" },
      { year: "2014", title: "建起自己的配送中心", text: "门店到 8 家，开始跟城郊基地直接签约。" },
      { year: "2019", title: "每家店都做快检", text: "蔬果、肉品每天开门前抽检，结果当天公示。" },
      { year: "2023", title: "开通到家配送", text: "满 39 元免运费，最快 1 小时送到。" },
      { year: "2026", title: "第 26 家店：高新店", text: "12 月 20 日开业，带现烤面包房和熟食档口。" }
    ],
    values: [
      { icon: "sun", title: "新鲜", text: "当天的菜当天卖。卖不完的晚上打折，不留到第二天。", tint: "#FFF1BF" },
      { icon: "tag", title: "实在", text: "少一道批发，把差价让出来。价签写多少就是多少。", tint: "#E3EEFF" },
      { icon: "pin", title: "就近", text: "店开在小区边上，不开在商场里。买菜不该是件要专门出门的事。", tint: "#DCF5E2" }
    ],
    duty: [
      { title: "暖冬热饮站", img: "rejiu", text: "每年 11 月到次年 2 月，26 家门店早上 6 点到 9 点为环卫工人备好热水和姜茶。" },
      { title: "助农专柜", img: "zhunong", text: "岫汀山区的板栗、红薯、土鸡蛋进店销售，不收进场费，已经帮 130 多户农户卖出去 400 多吨。" },
      { title: "临期食品捐赠", img: "juanzeng", text: "保质期内但临近到期的食品，每周两次送到社区食物银行。" }
    ]
  },

  /* 新闻。cover 是 img/ 下的图片名；body 每一项是一段，以“## ”开头的是小标题。 */
  newsCats: ["门店动态", "品质生鲜", "会员服务", "公益"],
  news: [
    { id: "gaoxin-open", date: "2026-12-08", cat: "门店动态", cover: "xindian", title: ["高新店 12 月 20 日开业，", "开业三天满 100 减 20"], sum: "营业面积 2600 平方米，设现烤面包房和熟食档口。",
      body: ["晨集超市第 26 家门店高新店将在 12 月 20 日上午 9 点开业。门店在高新区创业大道 9 号，营业面积 2600 平方米，是晨集在高新区的第 4 家店。", "## 店里有什么", "高新店设了现烤面包房和熟食档口，生鲜区比老店大三成。地下车库购物免费停 2 小时，5 公里内满 39 元免运费送到家。", "## 开业活动", "12 月 20 日到 22 日，全场满 100 减 20，每天前 200 位顾客送一袋当天现烤的全麦吐司。会员价和周三会员日照常。"] },
    { id: "new-bases", date: "2026-12-03", cat: "品质生鲜", cover: "jidi", title: ["入冬新增 6 家大棚基地，", "叶菜每天两次到店"], sum: "直采基地增加到 42 家，上海青、菠菜价格稳中有降。",
      body: ["入冬以后露天蔬菜减少，晨集今年新签了 6 家城郊大棚基地，直采基地增加到 42 家。", "从 12 月 1 日起，上海青、菠菜、生菜这几样叶菜改成每天到店两次：早上 6 点一车，下午 3 点一车。下午到的那一车，赶得上下班买菜的时间。", "## 价格", "因为少了一道批发，这几样叶菜比去年同期便宜了一成左右。上海青今天的价格是每斤 2.58 元。"] },
    { id: "delivery-5km", date: "2026-11-26", cat: "会员服务", cover: "peisong", title: ["到家配送扩大到 5 公里，", "满 39 元免运费"], sum: "覆盖滨河新区和高新区全部小区，最快 1 小时送到。",
      body: ["从 11 月 26 日起，滨河新区和高新区门店的到家配送范围从 3 公里扩大到 5 公里，两个区的小区全部覆盖。", "运费规则不变：满 39 元免运费，不满 39 元每单收 4 元。金卡会员每月有 4 张免运费券。", "其余三个区暂时还是 3 公里，明年春天再扩。"] },
    { id: "warm-winter", date: "2026-11-18", cat: "公益", cover: "rejiu", title: ["“暖冬热饮站”开张，", "26 家门店为环卫工人备好热水"], sum: "每天早上 6 点到 9 点，在门店服务台领取。",
      body: ["今年的“暖冬热饮站”11 月 18 日开张，这是晨集连续第 6 年做这件事。", "每天早上 6 点到 9 点，环卫工人、外卖骑手、送奶工可以到任意一家晨集门店的服务台，免费领热水、姜茶和一个热包子。", "活动持续到明年 2 月底。"] },
    { id: "strawberry", date: "2026-11-05", cat: "品质生鲜", cover: "jidi-caomei", title: ["冬草莓上市，", "汀南草莓园每天早上现摘"], sum: "早上摘、中午前到店，当天卖不完的晚上打折。",
      body: ["汀南草莓园的第一茬冬草莓 11 月 5 日上市。草莓园离市区 26 公里，每天早上 5 点开始摘，6 点 20 分前送到门店。", "草莓不耐放。晨集的做法是当天到货当天卖，晚上 8 点以后还没卖完的打 7 折，第二天不再上架。"] },
    { id: "member-day", date: "2026-10-22", cat: "会员服务", cover: "shouyin", title: ["周三会员日升级，", "金卡会员全场 9 折"], sum: "普通会员 9.5 折，金卡 9 折，钻石 8.8 折。",
      body: ["从 10 月 22 日起，每周三会员日的折扣按会员等级分三档：普通会员 9.5 折，金卡会员 9 折，钻石会员 8.8 折。", "会员价商品可以再打会员日折扣。烟酒和充值卡不参加。"] },
    { id: "xuefu-24h", date: "2026-10-10", cat: "门店动态", cover: "yedian", title: ["学府店改为 24 小时营业"], sum: "夜间保留生鲜、熟食和日用品，方便晚归的学生和上夜班的人。",
      body: ["学府店从 10 月 10 日起改为 24 小时营业，是晨集第一家通宵营业的门店。", "夜里 10 点到早上 6 点，店里保留生鲜、熟食、速食和日用品区，其余区域关灯。夜班两人一班，收银和补货都能照常。"] },
    { id: "farm-shelf", date: "2026-09-28", cat: "公益", cover: "zhunong", title: ["助农专柜上线，", "山区的板栗和红薯进了 26 家店"], sum: "不收进场费，卖多少结多少。",
      body: ["9 月 28 日起，晨集 26 家门店都设了助农专柜，卖岫汀山区农户自己种的板栗、红薯和土鸡蛋。", "专柜不收进场费，按周结算，卖多少结多少。头一个月已经有 130 多户农户参加。"] }
  ],

  /* 各内页头图（img/ 下的图片名） */
  heroes: { fresh: "shengxianqu", delivery: "songdao", partners: "cangku", jobs: "yuangong-lan", about: "mendian-lan" },
  photos: { range: "jianhuo", join: "shouyin", apply: "peixun" },

  /* 表单里的下拉选项 */
  formOptions: { partnerType: ["供应商入驻", "商铺招租", "团购合作"], birthMonth: ["1 月", "2 月", "3 月", "4 月", "5 月", "6 月", "7 月", "8 月", "9 月", "10 月", "11 月", "12 月"], feedbackType: ["商品质量", "门店服务", "到家配送", "其他"] }
};
