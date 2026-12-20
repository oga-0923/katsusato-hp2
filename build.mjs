// 使い方: node build.mjs → docs/ に 4ページ×11言語 ＋ 採用・FCページ（日本語）を書き出す。外部パッケージ不要
import fs from 'node:fs';
import path from 'node:path';
import { langs, T } from './data/i18n.mjs';
import { site, hoursOverride, prefEn } from './data/site.mjs';
import * as M from './data/menu.mjs';

const ROOT = new URL('./', import.meta.url).pathname, OUT = ROOT + 'docs/';
const shops = JSON.parse(fs.readFileSync(ROOT + 'data/shops.json', 'utf8'));
const PAGES = ['index', 'menu', 'takeout', 'shops'];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ver = Date.now().toString(36);

// 価格表の索引（注文メモ・組み立てで使う）
const cat = {};
for (const i of [...Object.values(M.groups).flat(), ...M.sides, ...M.toppings, ...M.daily, ...M.lunchTeishoku, ...M.dinner, ...M.fairKatsu, ...M.fairKaki, ...M.bento, ...M.tanpin]) {
  if (cat[i.id]) throw new Error('idが重複: ' + i.id);
  if (i.img && !fs.existsSync(`${ROOT}assets/img/${i.img}.jpg`)) throw new Error('写真なし: ' + i.img);
  cat[i.id] = i;
}
const UDON = cat.miniudon.price;
const lunchSets = M.lunchSets.map(([id, base, price]) => {
  const b = cat[base], save = b.price + UDON - price;
  if (save <= 0) throw new Error('お得になっていません: ' + id);
  return (cat[id] = { id, name: { ja: `${b.name.ja}＋小かけうどん`, en: `${b.name.en} + small udon` }, price, img: b.img, desc: { ja: '', en: '' }, save });
});

// 営業時間の文字列 → 曜日ごとの [開店, 閉店]
const DAYS = '日月火水木金土';
function week(s) {
  if (hoursOverride[s.name]) return hoursOverride[s.name];
  if (!s.hours || s.pref === 'マカオ') return Array(7).fill(null);
  const iv = [...s.hours.replace(/[(（]LO.*?[)）]/g, '').matchAll(/(\d+:\d\d)〜(\d+:\d\d)/g)].map(m => [m[1], m[2]]);
  const off = s.closed ? DAYS.indexOf(s.closed.match(/毎週(.)/)?.[1]) : -1;
  return Array.from({ length: 7 }, (_, d) => (d === off ? [] : iv));
}

function makeSite(lang, li) {
  const R = lang === 'ja' ? '' : '../', ja = lang === 'ja';
  const raw = k => { if (!T[k]) throw new Error('文言なし: ' + k); return T[k][li]; };
  const t = k => esc(raw(k));
  const br = k => raw(k).split('|').map(x => `<span>${esc(x)}</span>`).join(/[ぁ-ん一-龠]/.test(raw(k)) ? '' : ' ');
  const nm = o => esc(ja ? o.ja : o.en);
  const dl = ja || lang === 'en' ? '' : ' lang="en" dir="ltr"';
  const jl = ja ? '' : ' lang="ja" dir="ltr"';
  const n = v => v.toLocaleString('en-US');
  const yt = v => (ja ? `${n(v)}円` : `¥${n(v)}`);
  const yen = v => `<bdi class="yen">${ja ? `<b>${n(v)}</b>円` : `¥<b>${n(v)}</b>`}</bdi>`;
  const plus = v => `<bdi>+${yt(v)}</bdi>`;
  const img = (f, alt = '', cls = '', eager) => `<img src="${R}img/${f}.jpg" alt="${alt}"${cls ? ` class="${cls}"` : ''}${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
  const add = i => `<button class="add" type="button" data-add="${i.id}" aria-label="${t('addm')}: ${nm(i.name)}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12"/></svg></button>`;
  const badge = i => (i.save ? `<em class="save">${esc(raw('save').replace('{n}', yt(i.save)))}</em>` : '');
  const card = i => `<li class="dish" data-s="${esc((i.name.ja + i.name.en + i.desc.ja + i.desc.en).toLowerCase())}">${i.img ? img(i.img) : ''}<div class="dt"><h3${dl}>${nm(i.name)}</h3>${i.desc.ja ? `<p${dl}>${nm(i.desc)}</p>` : ''}${badge(i)}</div><p class="pr">${yen(i.price)}${add(i)}</p></li>`;
  const row = i => `<li data-s="${esc((i.name.ja + i.name.en).toLowerCase())}"><span${dl}>${nm(i.name)}${i.desc.ja ? `<small>${nm(i.desc)}</small>` : ''}</span>${yen(i.price)}${add(i)}</li>`;
  const cards = l => `<ul class="dishes">${l.map(card).join('')}</ul>`;
  const rows = l => `<ul class="rows">${l.map(row).join('')}</ul>`;
  const dow = d => esc(new Intl.DateTimeFormat(lang, { weekday: ja || lang === 'zh' ? 'narrow' : 'short', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, 1, 1 + d))));
  const pref = p => (ja ? p : prefEn[p]);
  const search = () => `<form class="search" action="shops.html"><input type="search" name="q" placeholder="${t('ph')}" aria-label="${t('shops')}"><button>${t('find')}</button></form>`;
  const prefs = [...new Set(shops.map(s => s.pref))];
  const prefLinks = () => `<p class="prefs">${prefs.map(p => `<a href="shops.html?p=${encodeURIComponent(p)}">${esc(pref(p))}<small>${shops.filter(s => s.pref === p).length}</small></a>`).join('')}</p>`;

  const body = {
    index: () => `
<section class="hero"><div class="heroimg">${img('hero', nm(cat.katsudon.name), '', true)}</div>
 <div class="herotx"><h1>${br('h1')}</h1><p>${t('hsub')}</p>
  <p class="heropr"><span${dl}>${nm(cat.katsudon.name)}</span>${yen(800)}</p>
  <p class="btns"><a class="btn" href="#build">${t('pick')}</a><a class="btn line" href="shops.html">${t('shops')}</a></p></div></section>

<section class="now wrap" id="now"><h2>${t('nowt')}</h2>
 <div class="tabs" role="tablist"><button role="tab" id="tb-l" aria-controls="p-l" aria-selected="true">${t('lunch')} <bdi>11:00–16:30</bdi></button><button role="tab" id="tb-d" aria-controls="p-d" aria-selected="false">${t('dinner')} <bdi>16:30–</bdi></button></div>
 <div id="p-l" role="tabpanel" aria-labelledby="tb-l">
  <div class="sub"><h3>${t('daily')} ${yen(M.dailyPrice)}</h3><p>${t('dailyd')}</p></div>
  <ul class="week">${M.daily.map((i, k) => `<li data-day="${k + 1}">${img(i.img)}<span class="dw">${dow(k + 1)}</span><h4${dl}>${nm(i.name)}</h4><strong class="td">${t('today')}</strong>${add(i)}</li>`).join('')}</ul>
  <div class="two"><div><h3>${t('setl')}</h3><ul class="rows pic">${lunchSets.map(i => `<li>${img(i.img)}<span${dl}>${nm(i.name)}${badge(i)}</span>${yen(i.price)}${add(i)}</li>`).join('')}</ul></div>
  <div><h3>${t('tlunch')}</h3><ul class="dishes one">${M.lunchTeishoku.map(card).join('')}</ul></div></div></div>
 <div id="p-d" role="tabpanel" aria-labelledby="tb-d"><div class="sub"><h3>${t('dint')}</h3></div><ul class="dishes gozen">${M.dinner.map(card).join('')}</ul></div>
 <p class="note">${t('some')}</p></section>

<section class="fair"><div class="wrap"><a class="poster" href="${R}img/fair-katsu.jpg" aria-label="${t('poster')}">${img('fair-katsu', ja ? '季節のかつ丼フェア ポスター' : '')}</a>
 <div><h2>${br('fairt')}</h2>${rows(M.fairKatsu)}
 <details><summary>${t('kakit')}</summary><div class="kaki"><a class="poster" href="${R}img/fair-kaki.jpg" aria-label="${t('poster')}">${img('fair-kaki', ja ? 'かきフライフェア ポスター' : '')}</a>${rows(M.fairKaki)}</div></details>
 <p class="note">${t('fairn')}</p></div></div></section>

<section class="rank wrap"><h2>${t('rankt')}</h2><ol>${[cat.katsudon, cat.chickenhan, cat['rosu-l']].map(i => `<li>${img(i.img)}<div><h3${dl}>${nm(i.name)}</h3><p${dl}>${nm(i.desc)}</p><p class="pr">${yen(i.price)}${add(i)}</p></div></li>`).join('')}</ol><p class="note">${t('rankn')}</p></section>

<section class="build" id="build"><form class="wrap" data-build><h2>${t('bt')}</h2>
 <div class="bimg">${img('katsudon', '', 'bpic')}</div>
 <div class="bopt"><fieldset><legend>${t('bk')}</legend><div class="opts">${M.builder.map((b, k) => `<label><input type="radio" name="k" value="${k}"${k ? '' : ' checked'}><span${dl}>${nm(cat[b[1]].name)}</span></label>`).join('')}</div></fieldset>
 <fieldset><legend>${t('bs')}</legend><div class="opts sizes">${['half', 'reg', 'jumbo'].map((s, k) => `<label><input type="radio" name="s" value="${k}"${k === 1 ? ' checked' : ''}><span>${t(s)}<bdi data-sz="${k}">${M.builder[0][k] ? yt(cat[M.builder[0][k]].price) : ''}</bdi></span></label>`).join('')}</div></fieldset>
 <fieldset><legend>${t('ba')}</legend><div class="opts">${M.builderAdd.map(a => `<label><input type="checkbox" name="a" value="${a}"><span><i${dl}>${nm(cat[a].name)}</i>${plus(cat[a].price)}</span></label>`).join('')}</div></fieldset>
 <p class="btotal"><span>${t('total')}</span><output>${yen(800)}</output></p><button class="btn red" type="submit">${t('addm')}</button></div></form></section>

<section class="nagoya wrap"><div class="ntx"><h2>${t('nagt')}</h2><p>${t('nagd')}</p><a class="btn red" href="menu.html">${t('allmenu')}</a></div>
 ${[['miso', 'n-misodon'], ['n-misokatsu', 'n-misokatsu'], ['n-spice', 'n-spice'], ['ebihire', 'n-ebihire']].map(([id, f], k) => `<figure class="f${k}">${img(f)}<figcaption><span${dl}>${nm(cat[id].name)}</span>${yen(cat[id].price)}${add(cat[id])}</figcaption></figure>`).join('')}</section>

<section class="about" id="about"><div class="amg">${img('miso-macro')}</div><div class="atx"><h2>${t('abt')}</h2><dl>${[1, 2, 3, 4].map(k => `<div><dt>${t(`a${k}t`)}</dt><dd>${t(`a${k}d`)}</dd></div>`).join('')}</dl></div></section>

<section class="champ"><div class="wrap">${img('champion')}<div><h2>${t('champt')}</h2><p>${esc(raw('champd').replace('{n}', yt(4000)))}</p><a class="btn" href="${R}img/poster-champion.jpg">${t('poster')}</a></div></div></section>

<section class="find wrap"><h2>${t('shopt')}</h2>${search()}${prefLinks()}</section>`,

    menu: () => {
      const g = ['don', 'jumbo', 'half', 'teishoku', 'curry', 'udon', 'kids'], key = { jumbo: 'jumboc', half: 'halfc' };
      return `<header class="ph wrap"><h1>${t('menu')}</h1><p class="allergy">${t('allergy')}</p></header>
<div class="jump"><div class="wrap"><nav aria-label="${t('menu')}">${[...g, 'side', 'top'].map(k => `<a href="#${k}">${esc(raw(key[k] || k).replace(/[（(].*$/, ''))}</a>`).join('')}</nav><input type="search" id="mq" placeholder="${t('mph')}" aria-label="${t('mph')}"></div></div>
<div class="wrap">${g.map(k => `<section class="grp" id="${k}"><h2>${t(key[k] || k)}</h2>${cards(M.groups[k])}</section>`).join('')}
<div class="two"><section class="grp" id="side"><h2>${t('side')}</h2>${rows(M.sides)}</section><section class="grp" id="top"><h2>${t('top')}</h2>${rows(M.toppings)}</section></div>
<p class="none" id="none" role="status" hidden>${t('none')}</p><p class="note">${t('pnote')}</p></div>`;
    },

    takeout: () => `<section class="tk"><div class="wrap"><div><h1>${t('taket')}</h1><p>${t('taked')}</p><p class="btns"><a class="btn" href="#order">${t('ordt')}</a></p></div>${img('t-don', '', '', true)}${img('t-bento', '', '', true)}</div></section>
<section class="wrap" id="order"><h2>${t('ordt')}</h2><ul class="orders">${shops.filter(s => s.order).map(s => `<li><span${jl}>${esc(s.name)}</span><small${jl}>${esc(s.addr)}</small><a class="btn red" href="${esc(s.order)}" target="_blank" rel="noopener">${t('order')}</a>${s.tel ? `<a class="tl" href="tel:${s.tel}"><bdi>${s.tel}</bdi></a>` : ''}</li>`).join('')}</ul></section>
<div class="wrap"><div class="two"><section class="grp"><h2>${t('bento')}</h2>${rows(M.bento)}</section><section class="grp"><h2>${t('tanpin')}</h2>${rows(M.tanpin)}</section>
<section class="grp"><h2>${t('don')}</h2>${rows([...M.groups.jumbo, ...M.groups.don])}</section><section class="grp"><h2>${t('halfc')}</h2>${rows(M.groups.half)}<h2>${t('curry')}</h2>${rows(M.groups.curry)}<h2>${t('udon')}</h2>${rows(M.groups.udon)}<h2>${t('side')}</h2>${rows(M.sides.filter(i => i.id !== 'miniudon'))}</section></div>
<p class="allergy">${t('allergy')}</p><p class="note">${t('pnote')} ${t('cont')}</p></div>`,

    shops: () => `<header class="ph wrap"><h1>${t('shopt')}</h1><p>${t('confirm')}</p></header>
<div class="sf"><div class="wrap"><input type="search" id="sq" placeholder="${t('ph')}" aria-label="${t('shops')}"><select id="sp" aria-label="${t('all')}"><option value="">${t('all')}</option>${prefs.map(p => `<option value="${p}">${esc(pref(p))}</option>`).join('')}</select><label class="ck"><input type="checkbox" id="so">${t('openf')}</label></div></div>
<div class="wrap">${prefs.map(p => `<section class="pg" data-p="${p}"><h2>${esc(pref(p))}</h2><ul class="shops">${shops.filter(s => s.pref === p).map(s => `<li data-s="${esc((s.name + s.addr).toLowerCase())}" data-h='${JSON.stringify(week(s))}'>${s.photo ? `<img src="${R}shops/${s.photo}" alt="" loading="lazy" decoding="async">` : ''}<div><h3${jl}>${esc(s.name)}</h3><p class="st" hidden></p><p${jl}>${esc(s.addr)}</p>${s.hours ? `<p${jl}>${esc(s.hours)}</p>` : ''}${s.closed ? `<p>${t('hol')} <span${jl}>${esc(s.closed)}</span></p>` : ''}
<p class="act">${s.order ? `<a class="o" href="${esc(s.order)}" target="_blank" rel="noopener">${t('order')}</a>` : ''}${s.tel ? `<a href="tel:${s.tel}">${t('tel')} <bdi>${s.tel}</bdi></a>` : ''}<a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent((p === 'マカオ' ? '' : 'かつさと ') + s.name + ' ' + s.addr)}" target="_blank" rel="noopener">${t('map')}</a></p></div></li>`).join('')}</ul></section>`).join('')}<p class="none" id="none" role="status" hidden>${t('none')}</p></div>`,

    join: () => `<header class="ph wrap"><h1>採用・FC加盟</h1><p>かつさとで働きたい方、お店を開きたい方へ。</p></header>
<div class="wrap two join"><section><h2>スタッフ募集</h2><p>お客様に満足と感動を届けるレストランチェーンを、一緒に育てる仲間を募集しています。</p>
<dl><div><dt>雇用形態</dt><dd>正社員（中途採用）</dd></div><div><dt>職種</dt><dd>店舗運営業務スタッフ</dd></div><div><dt>給与</dt><dd>月給18万〜40万円（経験・実績・能力などを考慮）</dd></div><div><dt>昇給・賞与</dt><dd>昇給 年1回／賞与 年2回（職務による）</dd></div><div><dt>勤務地</dt><dd>直営店舗（かつさと各店、みかわの郷、なごみの郷、じゅうじゅう家）</dd></div><div><dt>勤務時間</dt><dd>9時〜22時（店舗により異なる）、営業時間内ローテーション制</dd></div><div><dt>休日休暇</dt><dd>月6日、有給、慶弔</dd></div><div><dt>保険</dt><dd>雇用・労災・健康・厚生年金</dd></div><div><dt>福利厚生</dt><dd>交通費支給（月5万円まで）、食事補助、制服貸与</dd></div></dl>
<h3>応募方法</h3><p>お電話のうえ、写真を貼った履歴書を郵送してください。<br>〒441-3403 愛知県田原市浦町川向136-1<br>ヴィレッジフーズ株式会社 総務部 宛</p><p class="btns"><a class="btn red" href="tel:0531-22-7769">0531-22-7769</a><a class="btn line2" href="${site.official}recruit/">公式の募集ページ</a></p></section>
<section><h2>FC加盟店募集</h2><p>秋田から沖縄、マカオまで出店しています。加盟のご相談、資料請求はお電話か公式サイトのフォームで受け付けています。</p><dl><div><dt>窓口</dt><dd>株式会社ケイ・アライアンスシステム</dd></div><div><dt>受付時間</dt><dd>10:00〜17:00</dd></div><div><dt>ご用件</dt><dd>「加盟相談について」「加盟資料請求」とお伝えください</dd></div></dl><p class="btns"><a class="btn red" href="tel:0531-37-5662">0531-37-5662</a><a class="btn line2" href="${site.official}fc">公式のFCページ・フォーム</a></p></section></div>`,
  };

  const pages = ja ? [...PAGES, 'join'] : PAGES;
  for (const p of pages) {
    const url = (l, q = p) => (l === 'ja' ? R : `${R}${l}/`) + (q === 'join' && l !== 'ja' ? 'index' : q) + '.html';
    const links = [['menu', 'menu'], ['takeout', 'take'], ['shops', 'shops']];
    const alts = p === 'join' ? '' : langs.map(([l]) => `<link rel="alternate" hreflang="${l}" href="${site.baseUrl ? site.baseUrl + (l === 'ja' ? '' : l + '/') + p + '.html' : url(l)}">`).join('');
    const titleKey = { index: '', menu: raw('menu'), takeout: raw('take'), shops: raw('shops'), join: '採用・FC加盟' }[p];
    const K = { i: Object.fromEntries(Object.values(cat).map(i => [i.id, [ja ? i.name.ja : i.name.en, i.price]])), ja, b: p === 'index' ? M.builder : undefined, bi: p === 'index' ? Object.fromEntries(M.builder.flat().filter(Boolean).map(x => [x, cat[x].img])) : undefined, r: R, up: ['don', 'jumbo', 'half'].flatMap(g => M.groups[g].map(i => i.id)), t: Object.fromEntries(['open', 'shut', 'added', 'up', 'addb', 'less', 'addm', 'empty'].map(k => [k, raw(k)])) };
    const html = `<!DOCTYPE html>
<html lang="${lang}"${lang === 'ar' ? ' dir="rtl"' : ''}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${titleKey ? esc(titleKey) + ' | ' : ''}${t('title')}</title><meta name="description" content="${t('hsub')}">${site.noindex ? '<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#8f1d14"><link rel="icon" href="${R}favicon.svg">${alts}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Shippori+Antique+B1&amp;family=Zen+Kaku+Gothic+New:wght@400;500;700;900&amp;display=swap">
<link rel="stylesheet" href="${R}style.css?v=${ver}"><script>document.documentElement.classList.add('js')</script></head>
<body class="p-${p}"><a class="skip" href="#main">${t('skip')}</a>
<header class="hd"><div class="wrap"><a class="logo" href="index.html"><img src="${R}img/logo.png" alt="${ja ? '名物かつ丼 かつさと' : 'Katsusato'}" width="260" height="93"></a>
<nav class="gn" aria-label="${t('menu')}">${links.map(([h, k]) => `<a href="${h}.html"${h === p ? ' aria-current="page"' : ''}>${t(k)}</a>`).join('')}</nav>
<label class="lg"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.5"/><path d="M2.5 10h15M10 2.5c5 5 5 10 0 15M10 2.5c-5 5-5 10 0 15"/></svg><select id="lang" aria-label="${t('lang')}">${langs.map(([l, name]) => `<option value="${url(l)}"${l === lang ? ' selected' : ''}>${name}</option>`).join('')}</select></label></div></header>
<main id="main">${body[p]()}</main>
<footer class="ft"><div class="wrap"><nav>${links.map(([h, k]) => `<a href="${h}.html">${t(k)}</a>`).join('')}<a href="index.html#about">${t('about')}</a><a href="${R}join.html">${t('join')}</a><a href="${site.official}">${t('off')}</a></nav><p>${p === 'index' ? t('pnote') + ' ' + t('allergy') : t('draft')}</p>${p === 'index' ? `<p>${t('draft')}</p>` : ''}<p${jl}>かつさと（ヴィレッジフーズ株式会社）</p></div></footer>
<button class="mbtn" id="mbtn" type="button" hidden><span>${t('memo')}</span><b id="mcount"></b><span id="msum"></span></button>
<dialog id="memo" aria-labelledby="mh"><h2 id="mh">${t('memo')}</h2><p class="note">${t('memon')}</p><ul id="mlist"></ul><p id="mup" hidden></p><p class="btotal"><span>${t('total')}</span><output id="mtotal"></output></p><p class="btns"><a class="btn red" href="shops.html">${t('shops')}</a><button type="button" class="btn line2" id="mclose">${t('close')}</button><button type="button" class="tx" id="mclear">${t('clear')}</button></p></dialog>
<div id="toast" role="status"></div>
<script>window.K=${JSON.stringify(K).replace(/</g, '\\u003c')}</script><script src="${R}app.js?v=${ver}" defer></script></body></html>`;
    const f = OUT + (ja ? '' : lang + '/') + p + '.html';
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, html);
  }
}
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT);
for (const d of ['img', 'shops']) fs.cpSync(`${ROOT}assets/${d}`, OUT + d, { recursive: true });
for (const f of ['style.css', 'app.js', 'favicon.svg']) fs.copyFileSync(ROOT + 'src/' + f, OUT + f);
fs.writeFileSync(OUT + '.nojekyll', '');
langs.forEach(([l], i) => makeSite(l, i));
console.log(`OK: ${langs.length}言語 / 店舗 ${shops.length} / 品目 ${Object.keys(cat).length}`);
