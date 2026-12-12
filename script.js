/* ============ 당산곶 — content & language switcher ============
   Menu and prices: public listing of 당산곶 (polle.com), checked Dec 2026.
   Photos: Unsplash stock images used as placeholders — replace with the
   restaurant's own photos (put files in /images and change the URLs below). */

const IMG = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=75`;
const P = {
  sashimi:  IMG("1789680161942-437096f9ae86"),
  sushi:    IMG("1693164816421-cbe9d5e172e3"),
  platter:  IMG("1736885978380-8d7d9f7d7880"),
  flatfish: IMG("1684095925141-dd56dfc4aff9"),
  clams:    IMG("1633960413118-d22d9be39641"),
  clams2:   IMG("1633960414108-aa45c121c4c4"),
  seapot:   IMG("1534482421-64566f976cfa"),
  seafood:  IMG("1655992829046-ae2d44d205f7"),
  shrimp:   IMG("1744360515494-8be4a761f9bb"),
  gambas:   IMG("1758972572427-fc3d4193bbd2"),
  octopus:  IMG("1753768842932-73e9991ca4f3"),
  octo2:    IMG("1702638372048-355b8193a01f"),
  tteok:    IMG("1747228469541-f0e7f56e7ec7"),
  noodles:  IMG("1674516585624-422828b423f1"),
  ramen:    IMG("1649013754416-6ea5d0be0b03"),
  stew:     IMG("1571167366136-b57e07761625"),
  ceviche:  IMG("1772285274027-21ddb73b23bc"),
  korean:   IMG("1744870132190-5c02d3f8d9f9"),
  rice:     IMG("1580651315530-69c8e0026377"),
};

/* category: sashimi | seafood | dishes | meal | season */
const MENU = [
  { ko:"제철 곶 숙성회", cat:"sashimi", price:52000, img:P.sashimi, sig:true,
    ja:["旬の熟成刺身","店名を冠した看板メニュー。旬の魚を低温でじっくり熟成させ、もっちりとした食感と深い甘みを引き出しました。"],
    zh:["當季熟成生魚片","店名招牌。依季節挑選鮮魚，低溫熟成後切片，口感更Q、鮮甜更深。"],
    en:["Seasonal Aged Sashimi","The house namesake — seasonal fish, slowly aged for a firmer bite and deeper sweetness."],
    ko2:"제철 생선을 저온 숙성해 쫀득함과 단맛을 살린 당산곶의 대표 메뉴." },
  { ko:"곶 조개술찜", cat:"seafood", price:28000, img:P.clams, sig:true,
    ja:["アサリの酒蒸し","たっぷりのアサリを清酒・にんにく・唐辛子で蒸し上げました。旨みあふれるスープはお酒が進む一品。"],
    zh:["酒蒸蛤蜊","大量新鮮蛤蜊以清酒、蒜與辣椒蒸煮，湯頭鮮甜，下酒首選。"],
    en:["Sake-Steamed Clams","A pot of fresh clams steamed with sake, garlic and chili — a broth made for drinking."],
    ko2:"청주와 마늘, 고추로 쪄낸 조개술찜. 시원한 국물이 일품." },
  { ko:"당산곶 스페셜", cat:"seafood", price:99000, img:P.seapot, sig:true,
    ja:["タンサンゴッ スペシャル","熟成刺身と多彩な海鮮を一度に楽しめる豪華盛り合わせ。大人数でのシェアにぴったり。"],
    zh:["당산곶 特選拼盤","一次嚐遍熟成生魚片與各式海鮮的豪華組合，適合多人分享。"],
    en:["Dangsangot Special","Our grand platter of aged sashimi and assorted seafood — made for sharing."],
    ko2:"숙성회와 다양한 해산물을 한 번에 즐기는 스페셜 구성." },
  { ko:"생새우회 · 새우머리튀김", cat:"sashimi", price:45000, img:P.shrimp,
    ja:["生エビ刺身＆エビ頭の唐揚げ","甘い生エビのお刺身に、頭はカラッと唐揚げで。一尾で二度おいしい。"],
    zh:["生蝦刺身＋炸蝦頭","鮮甜生蝦刺身，蝦頭另外酥炸，一蝦兩吃。"],
    en:["Raw Shrimp & Fried Heads","Sweet raw shrimp, with the heads fried crisp on the side."],
    ko2:"달큰한 생새우회와 바삭한 새우머리튀김." },
  { ko:"해물담음", cat:"seafood", price:52000, img:P.seafood,
    ja:["海鮮盛り合わせ","貝、ツブ貝、ホヤなど、その日の海の幸をたっぷり盛り込みました。"],
    zh:["海鮮滿盛","當日海鮮豐盛一盤，貝類、海螺、海鞘等綜合拼盤。"],
    en:["Haemul Dameum Platter","A generous plate of the day's seafood — shellfish, whelk, sea squirt and more."],
    ko2:"그날의 해산물을 푸짐하게 담은 모둠." },
  { ko:"숙성회 조개술찜 세트", cat:"seafood", price:78000, img:P.platter, tag:"SET",
    ja:["熟成刺身＋アサリ酒蒸しセット","人気の看板メニュー2品を一度に。"],
    zh:["熟成生魚片＋酒蒸蛤蜊套餐","招牌兩道一次滿足。"],
    en:["Aged Sashimi + Steamed Clams Set","Both signatures in one set."],
    ko2:"대표 메뉴 두 가지를 함께." },
  { ko:"해물담음 조개술찜 세트", cat:"seafood", price:78000, img:P.clams2, tag:"SET",
    ja:["海鮮盛り合わせ＋アサリ酒蒸しセット","海鮮盛り合わせに熱々のアサリ酒蒸しを添えて。"],
    zh:["海鮮滿盛＋酒蒸蛤蜊套餐","海鮮拼盤配上熱騰騰的酒蒸蛤蜊。"],
    en:["Seafood Platter + Steamed Clams Set","The seafood platter with a hot pot of clams."],
    ko2:"해물담음과 조개술찜을 한 번에." },
  { ko:"농어 사시미", cat:"sashimi", price:45000, img:P.sushi,
    ja:["スズキの刺身","淡白で上品なスズキを厚切りで。"],
    zh:["鱸魚刺身","肉質細緻清爽的鱸魚厚切。"],
    en:["Sea Bass Sashimi","Clean, delicate sea bass, thickly sliced."],
    ko2:"담백하고 쫄깃한 농어 사시미." },
  { ko:"붕장어 세꼬시", cat:"sashimi", price:45000, img:P.flatfish,
    ja:["アナゴの骨切り（セコシ）","骨ごと薄く切ったアナゴ。コリコリとした食感が楽しい韓国ならではの食べ方。"],
    zh:["星鰻帶骨薄切","連骨細切的星鰻，脆口有嚼勁，韓式經典吃法。"],
    en:["Conger Eel Sekkoshi","Conger eel sliced thin with the bone for a crunchy, Korean-style bite."],
    ko2:"뼈째 얇게 썰어 고소하고 꼬들한 식감." },
  { ko:"숙성 광어와 연어", cat:"sashimi", price:50000, img:P.platter,
    ja:["熟成ヒラメ＆サーモン","熟成ヒラメと脂ののったサーモンの組み合わせ。"],
    zh:["熟成比目魚＆鮭魚","熟成比目魚搭配油脂豐富的鮭魚。"],
    en:["Aged Flatfish & Salmon","Aged flatfish paired with rich salmon."],
    ko2:"숙성 광어와 고소한 연어의 조합." },
  { ko:"자연산 포항 골뱅이 숙회", cat:"dishes", price:32000, img:P.octo2,
    ja:["浦項産 天然ツブ貝","浦項産の天然ツブ貝をさっと湯がき、歯ごたえを残しました。"],
    zh:["浦項野生海螺","浦項產野生海螺，輕燙保留脆度。"],
    en:["Wild Pohang Whelk","Wild whelk from Pohang, lightly blanched to keep its snap."],
    ko2:"자연산 포항 골뱅이를 살짝 데쳐 쫄깃하게." },
  { ko:"제철 멍게 삼총사", cat:"dishes", price:29000, img:P.korean,
    ja:["旬のホヤ三種盛り","旬のホヤを三通りの食べ方で。磯の香りと甘みが広がります。"],
    zh:["當季海鞘三吃","當季海鞘三種吃法，獨特的海洋甘味。"],
    en:["Seasonal Sea Squirt Trio","Seasonal sea squirt three ways — briny, sweet and bold."],
    ko2:"향긋한 제철 멍게를 세 가지 방법으로." },
  { ko:"제철 쭈꾸미볶음", cat:"dishes", price:29000, img:P.octopus,
    ja:["旬のイイダコ辛炒め","ぷりぷりのイイダコを韓国の辛いヤンニョムで強火で炒めました。"],
    zh:["辣炒當季小章魚","Q彈小章魚以韓式辣醬大火快炒。"],
    en:["Spicy Stir-Fried Baby Octopus","Seasonal webfoot octopus wok-fried in Korean chili sauce."],
    ko2:"매콤한 양념에 볶아낸 제철 쭈꾸미." },
  { ko:"바다새우 감바스", cat:"dishes", price:24000, img:P.gambas,
    ja:["エビのアヒージョ","たっぷりのにんにくとオリーブオイルでエビを煮込みました。パン付き。"],
    zh:["蒜香橄欖油蝦","蝦子以大量蒜片與橄欖油慢煮，附麵包沾醬。"],
    en:["Sea Shrimp Gambas","Shrimp simmered in olive oil with plenty of garlic, bread for dipping."],
    ko2:"마늘 향 가득한 바다새우 감바스." },
  { ko:"미나리 조골탕과 어묵꼬치", cat:"dishes", price:28000, img:P.stew,
    ja:["セリ入り貝スープ＆おでん串","貝とツブ貝の澄んだスープに、たっぷりのセリとおでん串。"],
    zh:["水芹貝螺湯＋魚板串","貝類與海螺熬成的清湯，加入大把水芹與魚板串。"],
    en:["Minari Shellfish Soup & Fish Cake Skewers","Clam-and-whelk broth with fresh water parsley and fish cake skewers."],
    ko2:"미나리 듬뿍 넣은 시원한 조골탕과 어묵꼬치." },
  { ko:"미나리전과 낙지 한 마리", cat:"dishes", price:23000, img:P.korean,
    ja:["セリのチヂミ＋テナガダコ丸ごと","サクサクのセリのチヂミに、テナガダコを一匹まるごとのせました。"],
    zh:["水芹煎餅＋整隻章魚","酥脆水芹煎餅上放一整隻章魚。"],
    en:["Minari Pancake with Whole Octopus","Crisp water-parsley pancake topped with a whole small octopus."],
    ko2:"바삭한 미나리전에 낙지 한 마리를 통째로." },
  { ko:"해물 치즈 떡볶이", cat:"dishes", price:20000, img:P.tteok,
    ja:["海鮮チーズトッポッキ","ピリ辛トッポッキに海鮮ととろけるチーズをたっぷりと。"],
    zh:["海鮮起司辣炒年糕","辣炒年糕加入海鮮與牽絲起司。"],
    en:["Seafood Cheese Tteokbokki","Spicy rice cakes with seafood under melted cheese."],
    ko2:"해물과 치즈를 듬뿍 올린 떡볶이." },
  { ko:"우삼겹 야끼소바", cat:"meal", price:22000, img:P.noodles,
    ja:["牛バラ焼きそば","薄切りの牛バラ肉と野菜を強火で炒めた焼きそば。"],
    zh:["牛五花日式炒麵","薄切牛五花與蔬菜大火炒麵。"],
    en:["Beef Brisket Yakisoba","Wok-fried noodles with thin-sliced beef brisket."],
    ko2:"우삼겹을 듬뿍 넣은 야끼소바." },
  { ko:"홍합 라면", cat:"meal", price:8000, img:P.ramen,
    ja:["ムール貝ラーメン","ムール貝たっぷりの韓国ラーメン。〆にどうぞ。"],
    zh:["淡菜拉麵","滿滿淡菜的韓式泡麵，收尾必點。"],
    en:["Mussel Ramyeon","Korean ramyeon loaded with mussels — the perfect finish."],
    ko2:"홍합 듬뿍, 마무리 라면." },
  { ko:"초대리밥과 곱창김", cat:"meal", price:4000, img:P.rice,
    ja:["酢飯＆コプチャン海苔","酢飯と香ばしいコプチャン海苔。お刺身を包んで召し上がれ。"],
    zh:["醋飯＋韓國海苔","醋飯配上香脆的곱창海苔，包生魚片一起吃。"],
    en:["Seasoned Rice & Laver","Vinegared rice with premium gopchang laver, for wrapping sashimi."],
    ko2:"회와 함께 싸 먹는 초대리밥과 곱창김." },
  { ko:"명란 계란 후라이", cat:"meal", price:7000, img:P.rice,
    ja:["明太子目玉焼き","塩気の効いた明太子に半熟の目玉焼きを合わせて。"],
    zh:["明太子荷包蛋","鹹香明太子配上半熟荷包蛋。"],
    en:["Pollock Roe Fried Egg","Fried eggs with savoury pollock roe."],
    ko2:"짭조름한 명란과 반숙 계란 후라이." },
  { ko:"자연산 민어회", cat:"season", price:69000, img:P.sashimi, tag:"SEASON",
    ja:["天然ニベの刺身","旬の高級白身魚。きめ細かい脂ととろける食感。"],
    zh:["野生鮸魚生魚片","夏季限定的高級白身魚，油脂細膩。"],
    en:["Wild Croaker Sashimi","Prized seasonal croaker, rich and silky."],
    ko2:"제철 자연산 민어회." },
  { ko:"숭어 세비체", cat:"season", price:49000, img:P.ceviche, tag:"SEASON",
    ja:["ボラのセビーチェ","ボラを柑橘とハーブでマリネ。さっぱり爽やかな前菜。"],
    zh:["烏魚檸檬醃生魚","烏魚以柑橘與香草醃漬，清爽開胃。"],
    en:["Mullet Ceviche","Mullet cured in citrus with herbs — bright and fresh."],
    ko2:"상큼하게 즐기는 숭어 세비체." },
  { ko:"커플 숙성회 세트", cat:"season", price:59000, img:P.flatfish, tag:"SEASON",
    ja:["ペア熟成刺身セット","お二人にちょうどいい量の熟成刺身セット。"],
    zh:["雙人熟成生魚片套餐","兩人份量的熟成生魚片組合。"],
    en:["Couple's Aged Sashimi Set","A set of aged sashimi sized for two."],
    ko2:"둘이 즐기기 좋은 숙성회 세트." },
];

const GALLERY = [
  { img:P.sashimi, large:true, label:{zh:"熟成生魚片",en:"AGED SASHIMI",ko:"숙성회",ja:"熟成刺身"} },
  { img:P.clams, label:{zh:"酒蒸蛤蜊",en:"STEAMED CLAMS",ko:"조개술찜",ja:"アサリ酒蒸し"} },
  { img:P.shrimp, label:{zh:"生蝦",en:"RAW SHRIMP",ko:"생새우",ja:"生エビ"} },
  { img:P.octopus, label:{zh:"小章魚",en:"BABY OCTOPUS",ko:"쭈꾸미",ja:"イイダコ"} },
  { img:P.gambas, label:{zh:"蒜香蝦",en:"GAMBAS",ko:"감바스",ja:"アヒージョ"} },
  { img:P.seapot, label:{zh:"海鮮拼盤",en:"SEAFOOD",ko:"해물",ja:"海鮮"} },
  { img:P.ceviche, label:{zh:"季節限定",en:"SEASONAL",ko:"시즌 메뉴",ja:"季節限定"} },
];

const T = {
  zh: {
    "nav.home":"首頁","nav.about":"關於","nav.menu":"菜單","nav.gallery":"美食相簿","nav.contact":"交通","nav.cta":"看菜單",
    "hero.eyebrow":"熟成生魚片 & 海鮮酒館 • 首爾 堂山",
    "hero.sub":"熟成生魚片 · 酒蒸蛤蜊 · 當季海鮮",
    "hero.desc":"堂山站旁的海鮮小酒館。每天挑選新鮮漁獲，熟成、清蒸、快炒，配一杯燒酒，就是最好的夜晚。",
    "hero.btnMenu":"探索菜單","hero.btnFind":"交通資訊","hero.scroll":"往下滑 ↓",
    "about.label":"我們的故事","about.small":"DANGSANGOT",
    "about.title":"一盤好魚，<em>值得再來一次。</em>",
    "about.p1":"「곶」在韓文是海岬的意思——陸地伸進大海的地方。당산곶 想做的，就是把海的味道帶進堂山的巷子裡。",
    "about.p2":"招牌的熟成生魚片經過低溫熟成，口感更Q、甜味更深；熱騰騰的酒蒸蛤蜊、當季海鞘與小章魚，都是配酒的好朋友。",
    "about.link":"查看菜單 →",
    "sig.small":"招牌推薦","sig.title":"人氣<em>必點。</em>",
    "divider.small":"每日新鮮漁獲","divider.title":"來自海岬的<em>鮮味。</em>",
    "menu.label":"菜單","menu.small":"FROM THE SEA","menu.title":"新鮮好魚，<em>不偷工。</em>",
    "cat.all":"全部","cat.sashimi":"生魚片","cat.seafood":"海鮮·套餐","cat.dishes":"下酒菜","cat.meal":"飯麵·小點","cat.season":"季節限定",
    "order.small":"想來吃嗎？","order.title":"先訂位，再來乾杯。",
    "order.naver":"NAVER 訂位","order.call":"電話訂位",
    "order.note":"價格單位為韓元（₩），以店內公告為準 · 可透過 Naver 或 CatchTable 訂位",
    "story.small":"酒蒸蛤蜊","story.title":"一鍋熱湯，<em>一杯燒酒。</em>",
    "story.desc":"大量蛤蜊以清酒、蒜片和辣椒蒸煮，鮮甜湯頭讓人一口接一口。",
    "story.btn":"查看菜單",
    "gallery.small":"美食相簿","gallery.title":"看得見的<em>鮮。</em>",
    "contact.label":"交通資訊","contact.small":"歡迎光臨","contact.title":"今晚，<em>堂山見。</em>",
    "contact.address":"地址","contact.addressLocal":"首爾特別市 永登浦區 堂山路51街 1號 1樓（近堂山站）",
    "contact.call":"電話","contact.reserve":"訂位","contact.reserveText":"可透過 Naver 預約或 CatchTable 訂位，無停車位",
    "contact.hours":"營業時間","contact.hoursText":"週一至週六 17:00 – 24:00（最後點餐 23:00）· 每週日公休",
    "contact.btnCall":"立即來電","contact.btnMap":"Naver 地圖",
    "footer.text":"週一至週六 17:00 – 24:00 · 週日公休","footer.photo":"網站照片為示意圖",
    "bar.menu":"菜單","bar.call":"電話","bar.reserve":"訂位","bar.map":"地圖",
  },
  en: {
    "nav.home":"Home","nav.about":"About","nav.menu":"Menu","nav.gallery":"Gallery","nav.contact":"Contact","nav.cta":"VIEW MENU",
    "hero.eyebrow":"Aged Sashimi & Seafood Pub • Dangsan, Seoul",
    "hero.sub":"Aged Sashimi · Steamed Clams · Seasonal Seafood",
    "hero.desc":"A seafood pub by Dangsan Station. The day's catch — aged, steamed or wok-fried — with a glass of soju. That's the evening sorted.",
    "hero.btnMenu":"Explore Menu","hero.btnFind":"Find Us","hero.scroll":"Scroll to explore ↓",
    "about.label":"Our Story","about.small":"DANGSANGOT",
    "about.title":"Fish worth <em>coming back for.</em>",
    "about.p1":"In Korean, \"got\" (곶) means a cape — where the land reaches into the sea. Dangsangot brings that sea into a side street of Dangsan.",
    "about.p2":"Our signature sashimi is slowly aged for a firmer bite and deeper sweetness. Steaming clams, seasonal sea squirt and spicy baby octopus keep the drinks company.",
    "about.link":"Discover the menu →",
    "sig.small":"Our Picks","sig.title":"Signature <em>favourites.</em>",
    "divider.small":"Fresh catch, every day","divider.title":"Straight from <em>the cape.</em>",
    "menu.label":"The Menu","menu.small":"FROM THE SEA","menu.title":"Good fish. <em>No shortcuts.</em>",
    "cat.all":"All","cat.sashimi":"Sashimi","cat.seafood":"Seafood & Sets","cat.dishes":"Bar Dishes","cat.meal":"Rice & Noodles","cat.season":"Seasonal",
    "order.small":"Coming by?","order.title":"Book a table, then cheers.",
    "order.naver":"BOOK ON NAVER","order.call":"CALL TO BOOK",
    "order.note":"Prices in Korean won (₩), subject to change in store · Reservations via Naver or CatchTable",
    "story.small":"Sake-Steamed Clams","story.title":"Hot broth. <em>Cold soju.</em>",
    "story.desc":"A heap of clams steamed with sake, garlic and chili — the kind of broth you keep coming back to.",
    "story.btn":"View Menu",
    "gallery.small":"Visual Flavours","gallery.title":"See the <em>freshness.</em>",
    "contact.label":"Find Us","contact.small":"Come hungry","contact.title":"See you tonight <em>in Dangsan.</em>",
    "contact.address":"Address","contact.addressLocal":"1F, 1 Dangsan-ro 51-gil, Yeongdeungpo-gu, Seoul (near Dangsan Station)",
    "contact.call":"Call","contact.reserve":"Reservations","contact.reserveText":"Naver Booking or CatchTable · No parking",
    "contact.hours":"Hours","contact.hoursText":"Mon – Sat 17:00 – 24:00 (last order 23:00) · Closed every Sunday",
    "contact.btnCall":"Call Now","contact.btnMap":"Naver Map",
    "footer.text":"Mon – Sat 17:00 – 24:00 · Closed Sundays","footer.photo":"Photos are for illustration",
    "bar.menu":"MENU","bar.call":"CALL","bar.reserve":"BOOK","bar.map":"MAP",
  },
  ko: {
    "nav.home":"홈","nav.about":"소개","nav.menu":"메뉴","nav.gallery":"갤러리","nav.contact":"오시는 길","nav.cta":"메뉴 보기",
    "hero.eyebrow":"숙성회 & 해물주점 • 서울 당산",
    "hero.sub":"숙성회 · 조개술찜 · 제철 해산물",
    "hero.desc":"당산역 앞 해물주점. 매일 고른 신선한 해산물을 숙성하고, 찌고, 볶아 소주 한 잔과 함께.",
    "hero.btnMenu":"메뉴 보기","hero.btnFind":"오시는 길","hero.scroll":"아래로 스크롤 ↓",
    "about.label":"우리 이야기","about.small":"DANGSANGOT",
    "about.title":"다시 찾게 되는 <em>한 접시.</em>",
    "about.p1":"'곶'은 바다 쪽으로 뻗어 나온 땅을 뜻합니다. 당산곶은 그 바다의 맛을 당산 골목으로 가져왔습니다.",
    "about.p2":"대표 메뉴인 숙성회는 저온 숙성으로 쫀득함과 단맛을 끌어올렸고, 조개술찜과 제철 멍게, 쭈꾸미볶음은 술을 부르는 안주입니다.",
    "about.link":"메뉴 보기 →",
    "sig.small":"대표 메뉴","sig.title":"당산곶의 <em>시그니처.</em>",
    "divider.small":"매일 들어오는 신선한 해산물","divider.title":"곶에서 온 <em>바다의 맛.</em>",
    "menu.label":"메뉴","menu.small":"FROM THE SEA","menu.title":"좋은 생선, <em>정직한 맛.</em>",
    "cat.all":"전체","cat.sashimi":"회·사시미","cat.seafood":"해물·세트","cat.dishes":"안주","cat.meal":"식사·사이드","cat.season":"시즌 메뉴",
    "order.small":"방문 예정이신가요?","order.title":"예약하고, 건배하세요.",
    "order.naver":"네이버 예약","order.call":"전화 예약",
    "order.note":"가격 단위: 원(₩), 매장 사정에 따라 변동될 수 있습니다 · 네이버 예약 / 캐치테이블 예약 가능",
    "story.small":"곶 조개술찜","story.title":"뜨끈한 국물에 <em>소주 한 잔.</em>",
    "story.desc":"청주와 마늘, 고추로 쪄낸 조개술찜. 시원한 국물에 자꾸 손이 갑니다.",
    "story.btn":"메뉴 보기",
    "gallery.small":"갤러리","gallery.title":"눈으로 먼저 <em>맛보기.</em>",
    "contact.label":"오시는 길","contact.small":"어서 오세요","contact.title":"오늘 밤, <em>당산에서.</em>",
    "contact.address":"주소","contact.addressLocal":"당산역 인근",
    "contact.call":"전화","contact.reserve":"예약","contact.reserveText":"네이버 예약 · 캐치테이블 이용 가능 / 주차 불가",
    "contact.hours":"영업시간","contact.hoursText":"월 – 토 17:00 – 24:00 (라스트오더 23:00) · 매주 일요일 정기휴무",
    "contact.btnCall":"전화하기","contact.btnMap":"네이버 지도",
    "footer.text":"월 – 토 17:00 – 24:00 · 일요일 휴무","footer.photo":"사이트 이미지는 연출 컷입니다",
    "bar.menu":"메뉴","bar.call":"전화","bar.reserve":"예약","bar.map":"지도",
  },
  ja: {
    "nav.home":"ホーム","nav.about":"私たちについて","nav.menu":"メニュー","nav.gallery":"ギャラリー","nav.contact":"アクセス","nav.cta":"メニューを見る",
    "hero.eyebrow":"熟成刺身 & 海鮮酒場 • ソウル・堂山",
    "hero.sub":"熟成刺身 · アサリの酒蒸し · 旬の海鮮",
    "hero.desc":"堂山駅すぐの海鮮酒場。毎日仕入れる新鮮な魚介を熟成させ、蒸して、炒めて。焼酎を片手に、最高の夜をどうぞ。",
    "hero.btnMenu":"メニューを見る","hero.btnFind":"アクセス","hero.scroll":"スクロール ↓",
    "about.label":"私たちのこと","about.small":"DANGSANGOT",
    "about.title":"また食べたくなる、<em>ひと皿を。</em>",
    "about.p1":"「곶（ゴッ）」は韓国語で岬——陸地が海へ突き出した場所のこと。タンサンゴッは、その海の味を堂山の路地裏へ届けたいと考えています。",
    "about.p2":"看板の熟成刺身は低温でじっくり熟成させ、もっちりとした食感と深い甘みに。熱々のアサリの酒蒸し、旬のホヤやイイダコも、お酒によく合います。",
    "about.link":"メニューを見る →",
    "sig.small":"おすすめ","sig.title":"人気の<em>看板メニュー。</em>",
    "divider.small":"毎日届く新鮮な魚介","divider.title":"岬から届く<em>海の味。</em>",
    "menu.label":"メニュー","menu.small":"FROM THE SEA","menu.title":"いい魚を、<em>まっすぐに。</em>",
    "cat.all":"すべて","cat.sashimi":"刺身","cat.seafood":"海鮮・セット","cat.dishes":"おつまみ","cat.meal":"ご飯・麺・サイド","cat.season":"季節限定",
    "order.small":"ご来店予定ですか？","order.title":"ご予約のうえ、乾杯を。",
    "order.naver":"NAVERで予約","order.call":"電話で予約",
    "order.note":"価格は韓国ウォン（₩）、店内表示が優先されます · Naver・CatchTableでご予約いただけます",
    "story.small":"アサリの酒蒸し","story.title":"熱々のスープに、<em>焼酎を一杯。</em>",
    "story.desc":"たっぷりのアサリを清酒・にんにく・唐辛子で蒸し上げました。旨みたっぷりのスープに、つい手が伸びます。",
    "story.btn":"メニューを見る",
    "gallery.small":"ギャラリー","gallery.title":"目で味わう<em>鮮度。</em>",
    "contact.label":"アクセス","contact.small":"ようこそ","contact.title":"今夜、<em>堂山で。</em>",
    "contact.address":"住所","contact.addressLocal":"ソウル特別市 永登浦区 堂山路51ギル 1 1階（堂山駅近く）",
    "contact.call":"電話","contact.reserve":"ご予約","contact.reserveText":"Naver予約・CatchTableでご予約可能 · 駐車場なし",
    "contact.hours":"営業時間","contact.hoursText":"月〜土 17:00〜24:00（ラストオーダー 23:00）・毎週日曜定休",
    "contact.btnCall":"電話する","contact.btnMap":"Naver地図",
    "footer.text":"月〜土 17:00〜24:00 · 日曜定休","footer.photo":"写真はイメージです",
    "bar.menu":"メニュー","bar.call":"電話","bar.reserve":"予約","bar.map":"地図",
  },
};

const CATS = ["all","sashimi","seafood","dishes","meal","season"];
let lang = "zh";
let currentCat = "all";
const won = (n) => "₩" + n.toLocaleString("en-US");
const dishName = (d) => lang === "ko" ? d.ko : (d[lang] || d.en)[0];
const dishDesc = (d) => lang === "ko" ? d.ko2 : (d[lang] || d.en)[1];

function renderSignature() {
  document.getElementById("signatureGrid").innerHTML = MENU.filter(d => d.sig).map((d, i) => `
    <article class="signature-card reveal show">
      <div class="signature-image"><img src="${d.img}" alt="${d.ko}" loading="lazy"></div>
      <div class="signature-info">
        <span>0${i + 1}</span>
        <h3>${dishName(d)}</h3>
        <p>${dishDesc(d)}</p>
        <strong>${won(d.price)}</strong>
      </div>
    </article>`).join("");
}

function renderTabs() {
  document.getElementById("menuTabs").innerHTML = CATS.map(c =>
    `<button data-cat="${c}" class="${c === currentCat ? "active" : ""}">${T[lang]["cat." + c]}</button>`).join("");
}

function renderMenu() {
  const items = MENU.filter(d => currentCat === "all" || d.cat === currentCat);
  document.getElementById("menuGrid").innerHTML = items.map(d => `
    <article class="menu-item">
      <div class="menu-image"><img src="${d.img}" alt="${d.ko}" loading="lazy"></div>
      <div class="menu-info">
        ${d.tag ? `<em class="tag">${d.tag}</em>` : ""}
        <h3>${dishName(d)}</h3>
        ${lang !== "ko" ? `<div class="ko-name">${d.ko}</div>` : ""}
        <p>${dishDesc(d)}</p>
        <strong>${won(d.price)}</strong>
      </div>
    </article>`).join("");
}

function renderGallery() {
  document.getElementById("galleryGrid").innerHTML = GALLERY.map(g => `
    <div class="gallery-item ${g.large ? "large" : ""}">
      <img src="${g.img}" alt="${g.label.ko}" loading="lazy"><span>${g.label[lang]}</span>
    </div>`).join("");
}

function setLang(l) {
  if (!T[l]) l = "zh";
  lang = l;
  const html = document.documentElement;
  html.dataset.lang = l;
  html.lang = l === "zh" ? "zh-Hant" : l;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = T[l][el.dataset.i18n] ?? ""; });
  document.querySelectorAll("[data-i18n-html]").forEach(el => { el.innerHTML = T[l][el.dataset.i18nHtml] ?? ""; });
  document.querySelectorAll(".lang-switch button").forEach(b => b.classList.toggle("active", b.dataset.lang === l));
  renderSignature(); renderTabs(); renderMenu(); renderGallery();
  try { localStorage.setItem("dsg-lang", l); } catch (e) {}
}

document.addEventListener("click", (e) => {
  const langBtn = e.target.closest(".lang-switch button");
  if (langBtn) setLang(langBtn.dataset.lang);
  const tab = e.target.closest("#menuTabs button");
  if (tab) { currentCat = tab.dataset.cat; renderTabs(); renderMenu(); }
  if (e.target.closest("#menuToggle")) document.getElementById("navbar").classList.toggle("mobile-open");
  if (e.target.closest(".nav-links a")) document.getElementById("navbar").classList.remove("mobile-open");
});

window.addEventListener("scroll", () => {
  document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 60);
});

const io = new IntersectionObserver((entries) => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("show"); io.unobserve(en.target); } });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

window.addEventListener("load", () => setTimeout(() => document.getElementById("preloader").classList.add("hide"), 400));

// initial language: ?lang= → saved choice → browser language → Chinese
(function init() {
  const q = new URLSearchParams(location.search).get("lang");
  let saved = null; try { saved = localStorage.getItem("dsg-lang"); } catch (e) {}
  const langs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ""];
  let guess = "zh";
  for (const l of langs) {
    const n = (l || "").toLowerCase();
    if (n.startsWith("ko")) { guess = "ko"; break; }
    if (n.startsWith("en")) { guess = "en"; break; }
    if (n.startsWith("ja")) { guess = "ja"; break; }
    if (n.startsWith("zh")) { guess = "zh"; break; }
  }
  setLang(q || saved || guess);
})();
