export const site = {
  baseUrl: '',            // 正式公開のURL（末尾は / ）。空のあいだは hreflang を相対パスで出力
  noindex: true,          // 正式公開のときに false へ
  official: 'http://www.katsusato.com/',
};
// 曜日などで営業時間が変わる店だけの指定（日〜土）。null = 判定せず「お店へ確認」
const all = v => Array(7).fill(v);
const wk = (base, day, v) => all(base).map((x, i) => (i === day ? v : x));
export const hoursOverride = {
  '岡崎店': wk([['11:00', '24:00']], 2, [['11:00', '15:00']]),
  '神辺店': wk([['11:00', '15:00'], ['17:00', '21:00']], 3, [['11:00', '15:00']]),
  '浦添バークレーズコート店': all(null),   // 祝日で変わる
  '広小路店': all(null),                   // 季節・曜日で変わる
  '犬山店': wk([['11:00', '21:00']], 3, null), // 第2・第4水曜定休
};
export const prefEn = { 秋田県: 'Akita', 茨城県: 'Ibaraki', 栃木県: 'Tochigi', 群馬県: 'Gunma', 東京都: 'Tokyo', 神奈川県: 'Kanagawa', 静岡県: 'Shizuoka', 岐阜県: 'Gifu', 愛知県: 'Aichi', 滋賀県: 'Shiga', 兵庫県: 'Hyogo', 岡山県: 'Okayama', 広島県: 'Hiroshima', 香川県: 'Kagawa', 沖縄県: 'Okinawa', マカオ: 'Macau' };
