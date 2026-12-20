// 価格はすべて税込（円）。出典: 公式サイト katsusato.com のメニュー画像（2026年3月版・季節フェアは2026年10月/11月版）
// [id, 日本語名, 英語名, 税込価格, 写真, 日本語の説明, 英語の説明]
const I = (id, ja, en, price, img, dja = '', den = '') => ({ id, name: { ja, en }, price, img, desc: { ja: dja, en: den } });

export const groups = {
  don: [
    I('dera', 'でらかつ丼', 'Dera Katsudon', 990, 'dera', 'ロースかつに、から揚げまでのせて', 'Pork loin cutlet plus fried chicken'),
    I('kimchi-don', 'キムチかつ丼', 'Kimchi Katsudon', 960, 'kimchi', 'ピリ辛キムチがクセになる', 'With spicy kimchi'),
    I('dera-chicken', 'でらチキンかつ丼', 'Dera Chicken Katsudon', 930, 'dera-chicken', 'チキンかつ＋から揚げ', 'Chicken cutlet plus fried chicken'),
    I('negimayo', 'ねぎマヨソースかつ丼', 'Green Onion & Mayo Sauce Katsudon', 880, 'negimayo', 'ねぎとマヨの相性が抜群', 'Sauce cutlet, green onion and mayo'),
    I('hire-don', 'ひれかつ丼', 'Fillet Katsudon', 850, 'hire-don', 'やわらかいひれかつが2個', 'Two tender pork fillet cutlets'),
    I('katsudon-curry', 'かつ丼カレー', 'Katsudon Curry', 850, 'katsudon-curry', 'ハーフロースかつ＋カレー', 'Half cutlet and egg over curry'),
    I('chickenhan', 'チキン飯', 'Chicken-han (spiced chicken bowl)', 830, 'chickenhan', 'スパイスを効かせたチキンが主役', 'Peppery glazed chicken over soft egg'),
    I('ebi-don', '海老フライ丼', 'Fried Prawn Bowl', 830, 'ebi-don', 'ぷりぷりの海老フライ', 'Plump fried prawns with egg'),
    I('katsudon', 'かつ丼', 'Katsudon', 800, 'katsudon', 'かつさとに来たら、まずはこれ', 'The signature: cutlet simmered with egg'),
    I('miso', '味噌かつ丼', 'Miso Katsudon', 800, 'miso', '甘辛く濃い八丁味噌が名古屋流', 'Nagoya style, with rich Hatcho miso'),
    I('sauce', 'ソースかつ丼', 'Sauce Katsudon', 800, 'sauce', '甘めのソースと相性抜群', 'Cutlet with a sweet, dark sauce'),
    I('shoga-don', '生姜焼き丼', 'Ginger Pork Bowl', 800, 'shoga-don', '生姜の香りが食欲をそそる', 'Pork sautéed with ginger'),
    I('chicken', 'チキンかつ丼', 'Chicken Katsudon', 750, 'chicken', 'しっとりジューシーな鶏肉', 'Juicy chicken cutlet with egg'),
    I('oyako', '親子丼', 'Oyakodon (chicken & egg)', 730, 'oyako', 'とろ〜り半熟玉子と鶏肉', 'Chicken in soft-set egg'),
    I('tamago', 'たまご丼', 'Egg Bowl', 600, 'tamago', '出汁のきいた玉子が絶品', 'Egg simmered in dashi'),
  ],
  jumbo: [
    I('jumbo-ebi', '海老かつ丼', 'Jumbo Prawn & Pork Katsudon', 1380, 'jumbo-ebi', '海老フライもとんかつも', 'Fried prawn and pork cutlet'),
    I('jumbo-katsudon', 'ジャンボかつ丼', 'Jumbo Katsudon', 1280, 'jumbo-katsudon'),
    I('jumbo-miso', 'ジャンボ味噌かつ丼', 'Jumbo Miso Katsudon', 1280, 'jumbo-miso'),
    I('jumbo-sauce', 'ジャンボソースかつ丼', 'Jumbo Sauce Katsudon', 1280, 'jumbo-sauce'),
    I('big-curry', 'ビッグかつ丼カレー', 'Big Katsudon Curry', 1280, 'big-curry', 'ロースかつ＋カレー', 'Full loin cutlet over curry'),
  ],
  half: [
    I('half-hire', 'ハーフひれかつ丼', 'Half Fillet Katsudon', 600, 'half-hire', 'やわらかいひれかつが1個', 'One tender fillet cutlet'),
    I('half-katsudon', 'ハーフかつ丼', 'Half Katsudon', 580, 'half-katsudon'),
    I('half-miso', 'ハーフ味噌かつ丼', 'Half Miso Katsudon', 580, 'half-miso'),
    I('half-sauce', 'ハーフソースかつ丼', 'Half Sauce Katsudon', 580, 'half-sauce'),
    I('half-shoga', 'ハーフ生姜焼き丼', 'Half Ginger Pork Bowl', 580, 'half-shoga'),
    I('half-chicken', 'ハーフチキンかつ丼', 'Half Chicken Katsudon', 530, 'half-chicken'),
  ],
  teishoku: [
    I('ebihire', '海老ひれかつ定食', 'Prawn & Fillet Cutlet Set', 1450, 'n-ebihire', '海老フライとひれかつで贅沢に', 'Fried prawns and pork fillet'),
    I('w-rosu', 'ダブルロースかつ定食', 'Double Loin Cutlet Set', 1430, 'w-rosu', '豚ロースかつ80g×2枚', 'Two 80 g pork loin cutlets'),
    I('negioroshi', 'ねぎおろしかつ定食', 'Cutlet with Grated Radish Set', 1400, 'negioroshi', '大根おろしでさっぱりと', 'Topped with daikon and green onion'),
    I('rosu-l', '熟成ロースかつ定食（大）', 'Aged Loin Cutlet Set, large', 1180, 'rosu', '豚ロースかつ130g', '130 g pork loin'),
    I('hire3', 'ひれかつ定食（3個）', 'Fillet Cutlet Set, 3 pieces', 1180, 'hire', 'さくさくの衣に、やわらかいひれ肉', 'Crisp crumb, tender fillet'),
    I('combi-rosu', 'コンビロースかつ定食', 'Loin Cutlet & Fried Chicken Set', 1150, null, '豚ロースかつ80g＋から揚げ', '80 g pork loin plus fried chicken'),
    I('n-misokatsu', '名古屋味噌かつ定食', 'Nagoya Miso Cutlet Set', 1100, 'n-misokatsu', '自慢の味噌をたっぷりと', 'Covered in our Hatcho miso sauce'),
    I('n-spice', '名古屋風甘辛スパイスから揚げ定食', 'Nagoya Sweet-Spicy Fried Chicken Set', 1100, 'n-spice', '甘辛だれにスパイスをきかせて', 'Sweet, savoury and peppery'),
    I('katsunabe', 'かつ鍋定食', 'Cutlet Hot Pot Set', 1100, 'katsunabe', 'とろ〜り玉子が食欲をそそる', 'Sizzling cutlet in soft egg'),
    I('shogayaki', '生姜焼き定食', 'Ginger Pork Set', 1100, 'shogayaki', '生姜の香りがごはんを呼ぶ', 'Pork sautéed with ginger'),
    I('combi-c3', 'コンビチキンかつ定食（3個）', 'Chicken Cutlet & Fried Chicken Set, 3 pcs', 1100, 'combi', 'チキンかつ＋から揚げ', 'Chicken cutlets plus fried chicken'),
    I('aji', 'アジフライ定食', 'Fried Horse Mackerel Set', 1030, 'aji', 'サクサクのアジフライ', 'Crisp fried horse mackerel'),
    I('rosu-s', '熟成ロースかつ定食（小）', 'Aged Loin Cutlet Set, small', 980, 'rosu', '豚ロースかつ80g', '80 g pork loin'),
    I('combi-c2', 'コンビチキンかつ定食（2個）', 'Chicken Cutlet & Fried Chicken Set, 2 pcs', 980, 'combi', 'チキンかつ＋から揚げ', 'Chicken cutlets plus fried chicken'),
    I('ika-aji', 'イカ＆アジフライ定食', 'Squid & Horse Mackerel Set', 980, 'ika-aji', 'イカもアジも一度に', 'Two kinds of fried seafood'),
    I('hire2', 'ひれかつ定食（2個）', 'Fillet Cutlet Set, 2 pieces', 960, 'hire', 'さくさくの衣に、やわらかいひれ肉', 'Crisp crumb, tender fillet'),
    I('karaage', 'から揚げ定食', 'Fried Chicken Set', 950, 'karaage', '下味しっかりのから揚げ', 'Well-seasoned fried chicken'),
    I('chickenkatsu', 'チキンかつ定食', 'Chicken Cutlet Set', 930, null, 'しっとりジューシーな鶏肉', 'Juicy chicken cutlet'),
  ],
  curry: [
    I('hire-curry', 'ひれかつカレー', 'Fillet Cutlet Curry', 980, 'hire-curry', 'やわらかいひれ肉とカレー', 'Tender fillet with curry'),
    I('katsucurry', 'かつカレー', 'Cutlet Curry', 950, 'katsucurry', 'サクサクのかつに自慢のカレー', 'Crisp cutlet with our curry'),
    I('chicken-curry', 'チキンかつカレー', 'Chicken Cutlet Curry', 850, 'chicken-curry', 'ジューシーチキンとカレー', 'Juicy chicken with curry'),
  ],
  udon: [
    I('katsucurry-udon', 'かつカレーうどん', 'Cutlet Curry Udon', 900, 'katsucurry-udon'),
    I('curry-udon', 'カレーうどん', 'Curry Udon', 680, 'curry-udon'),
    I('tonjiru-udon', 'とん汁うどん', 'Pork Miso Soup Udon', 650, 'tonjiru-udon'),
    I('niku', '肉うどん', 'Meat Udon', 630, 'niku'),
    I('kitsune', 'きつねうどん', 'Kitsune Udon (fried tofu)', 600, 'kitsune'),
    I('tamagotoji', '玉子とじうどん', 'Egg Udon', 600, 'tamagotoji'),
    I('tanuki', 'たぬきうどん', 'Tanuki Udon (tempura bits)', 570, 'tanuki'),
    I('kake', 'かけうどん', 'Plain Udon in Broth', 540, 'kake'),
  ],
  kids: [
    I('kids-plate', 'おこさまプレート', "Kids' Plate", 660, null, '大きな海老フライ。おもちゃ付き', 'With a big fried prawn and a toy'),
    I('kids-curry', 'おこさまカレー', "Kids' Curry", 450, 'kids-curry', '野菜たっぷりの甘いカレー。おもちゃ付き', 'Mild vegetable curry with a toy'),
    I('kids-udon', 'おこさまうどん', "Kids' Udon", 340, 'kids-udon', 'かまぼことコーン入り。おもちゃ付き', 'Fish cake and corn, with a toy'),
  ],
};

export const sides = [
  I('motsu', 'もつ煮込み', 'Stewed Offal (Nagoya style)', 650), I('tonjiru-l', '大とん汁', 'Pork Miso Soup, large', 300),
  I('edamame', '枝豆', 'Edamame', 280), I('rice', 'ライス（並）', 'Rice', 280), I('tonjiru', 'とん汁', 'Pork Miso Soup', 180),
  I('cabbage', 'キャベツ', 'Cabbage', 150), I('kimchi', 'キムチ', 'Kimchi', 150),
  I('miniudon', '小かけうどん（丼に追加）', 'Small Udon (with a bowl)', 350),
];
export const toppings = [
  I('cheese', 'チーズ', 'Cheese', 200), I('ponzu', 'ねぎおろしポン酢だれ', 'Radish & Ponzu Sauce', 200), I('noodle-l', '麺大盛', 'Large Noodles', 190),
  I('rice-l', 'ライス大盛', 'Large Rice', 180), I('egg', '玉子増量', 'Extra Egg', 120), I('hatcho', '八丁味噌だれ', 'Hatcho Miso Sauce', 120), I('mayo', 'マヨネーズ', 'Mayonnaise', 80),
];

// 日替わりランチ（月〜土・とん汁付き）
export const dailyPrice = 790;
export const daily = [
  I('day1', 'なごや手羽だれチキン丼', 'Nagoya Wing-Sauce Chicken Bowl', 790, 'day1'), I('day2', 'ランチ親子丼', 'Lunch Oyakodon', 790, 'day2'),
  I('day3', '味噌＆ソースチキンかつ丼', 'Miso & Sauce Chicken Katsudon', 790, 'day3'), I('day4', 'ランチ親子丼', 'Lunch Oyakodon', 790, 'day4'),
  I('day5', 'てりマヨから揚げ丼', 'Teriyaki-Mayo Chicken Bowl', 790, 'day5'), I('day6', 'から揚げ南蛮丼', 'Chicken Nanban Bowl', 790, 'day6'),
];
// 丼・うどんランチ（小かけうどん付き）。base = 単品の id。「お得」は 単品 + 小かけうどん350円 との差を自動計算
export const lunchSets = [['l-a', 'katsudon', 1100], ['l-f', 'sauce', 1100], ['l-h', 'miso', 1100], ['l-e', 'chicken', 1050], ['l-d', 'oyako', 1000], ['l-c', 'tamago', 930], ['l-b', 'half-katsudon', 890], ['l-g', 'half-sauce', 890], ['l-i', 'half-miso', 890]];
export const lunchTeishoku = [
  I('l-tonkatsu', 'とんかつランチ', 'Pork Cutlet Lunch', 930, 'l-tonkatsu'), I('l-chicken', 'チキンかつランチ', 'Chicken Cutlet Lunch', 850, 'l-chicken'), I('l-curry', 'かつカレーランチ', 'Cutlet Curry Lunch', 770, 'l-curry'),
];
export const dinner = [
  I('gozen-c', 'とんかつ御膳', 'Tonkatsu Gozen', 1450, 'gozen-c', 'ロースかつ・ごはん・小かけうどん', 'Loin cutlet, rice, small udon'),
  I('gozen-a', 'かつ丼御膳', 'Katsudon Gozen', 1300, 'gozen-a', 'かつ丼・小かけうどん・キャベツ', 'Katsudon, small udon, cabbage'),
  I('gozen-b', 'ねぎおろしチキンかつ御膳', 'Chicken Cutlet Gozen with Grated Radish', 1300, 'gozen-b', 'ねぎおろしチキンかつ・ごはん・小かけうどん', 'Chicken cutlet with daikon, rice, small udon'),
];
export const fairKatsu = [
  I('kasane-cheese', '重ねチーズかつ丼', 'Double Cheese Katsudon', 1780, null, 'かつもチーズも2倍', 'Twice the cutlet, twice the cheese'),
  I('kasane', '重ねかつ丼', 'Double Katsudon', 1500, null, 'かつが2倍', 'Twice the cutlet'),
  I('cheese-don', 'チーズかつ丼', 'Cheese Katsudon', 1000, null, 'チーズがとろ〜り', 'Melted cheese over egg and cutlet'),
];
export const fairKaki = [
  I('kaki-hire', 'ひれかつ＆かきフライ定食', 'Fillet & Fried Oyster Set', 1450), I('kaki4', 'かきフライ定食（4個）', 'Fried Oyster Set, 4 pieces', 1420),
  I('kaki-kaisen', '海鮮かきフライ定食', 'Seafood & Oyster Set', 1350), I('kaki-nabe', 'かき味噌鍋定食', 'Oyster Miso Hot Pot Set', 1330),
  I('kaki3', 'かきフライ定食（3個）', 'Fried Oyster Set, 3 pieces', 1220), I('kaki-don', 'かきかつ丼', 'Oyster & Pork Katsudon', 1100), I('kaki-mini', 'ミニかきとじ丼', 'Mini Oyster & Egg Bowl', 730),
];
// 組み立て: [種類id, ハーフid, 並id, ジャンボid]
export const builder = [['half-katsudon', 'katsudon', 'jumbo-katsudon'], ['half-miso', 'miso', 'jumbo-miso'], ['half-sauce', 'sauce', 'jumbo-sauce'], ['half-hire', 'hire-don', null], ['half-chicken', 'chicken', null]];
export const builderAdd = ['tonjiru', 'miniudon', 'cabbage', 'egg', 'cheese'];

export const bento = [
  I('b-ebihire', '海老ひれかつ弁当', 'Prawn & Fillet Bento', 1450), I('b-w', 'ダブルロースかつ弁当', 'Double Loin Cutlet Bento', 1430), I('b-negi', 'ねぎおろしかつ弁当', 'Cutlet & Grated Radish Bento', 1400),
  I('b-rosu-l', '熟成ロースかつ弁当（大）', 'Aged Loin Bento, large', 1180), I('b-hire3', 'ひれかつ弁当（3個）', 'Fillet Bento, 3 pieces', 1180), I('b-combi-r', 'コンビロースかつ弁当', 'Loin & Fried Chicken Bento', 1150),
  I('b-miso', '名古屋味噌かつ弁当', 'Nagoya Miso Cutlet Bento', 1100), I('b-spice', '名古屋風甘辛スパイスから揚げ弁当', 'Nagoya Spicy Chicken Bento', 1100), I('b-shoga', '生姜焼き弁当', 'Ginger Pork Bento', 1100), I('b-combi3', 'コンビチキンかつ弁当（3個）', 'Chicken Combo Bento, 3 pcs', 1100),
  I('b-aji', 'アジフライ弁当', 'Horse Mackerel Bento', 1030), I('b-rosu-s', '熟成ロースかつ弁当（小）', 'Aged Loin Bento, small', 980), I('b-combi2', 'コンビチキンかつ弁当（2個）', 'Chicken Combo Bento, 2 pcs', 980), I('b-ika', 'イカ＆アジフライ弁当', 'Squid & Mackerel Bento', 980),
  I('b-hire2', 'ひれかつ弁当（2個）', 'Fillet Bento, 2 pieces', 960), I('b-kara', 'から揚げ弁当', 'Fried Chicken Bento', 950), I('b-chicken', 'チキンかつ弁当', 'Chicken Cutlet Bento', 930),
];
export const tanpin = [
  I('t-ebihire', '海老ひれかつ', 'Prawn & Fillet', 1230), I('t-w', 'ダブルロースかつ', 'Double Loin Cutlet', 1210), I('t-negi', 'ねぎおろしかつ', 'Cutlet with Radish', 1180), I('t-rosu-l', '熟成ロースかつ（大）', 'Aged Loin, large', 960), I('t-hire3', 'ひれかつ（3個）', 'Fillet, 3 pieces', 960),
  I('t-combi-r', 'コンビロースかつ', 'Loin & Fried Chicken', 930), I('t-miso', '名古屋味噌かつ', 'Nagoya Miso Cutlet', 880), I('t-spice', '名古屋風甘辛スパイスから揚げ', 'Nagoya Spicy Chicken', 880), I('t-combi3', 'コンビチキンかつ（3個）', 'Chicken Combo, 3 pcs', 880), I('t-shoga', '生姜焼き', 'Ginger Pork', 880),
  I('t-aji', 'アジフライ', 'Horse Mackerel', 810), I('t-ika', 'イカ＆アジフライ', 'Squid & Mackerel', 760), I('t-combi2', 'コンビチキンかつ（2個）', 'Chicken Combo, 2 pcs', 760), I('t-rosu-s', '熟成ロースかつ（小）', 'Aged Loin, small', 760), I('t-hire2', 'ひれかつ（2個）', 'Fillet, 2 pieces', 740), I('t-kara', 'から揚げ', 'Fried Chicken', 730), I('t-chicken', 'チキンかつ', 'Chicken Cutlet', 710),
];
