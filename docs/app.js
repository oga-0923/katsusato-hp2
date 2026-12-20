(() => {
  const K = window.K, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const fmt = v => (K.ja ? v.toLocaleString('en-US') + '円' : '¥' + v.toLocaleString('en-US'));
  const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
  $('#lang').addEventListener('change', e => { location.href = e.target.value + location.search; });

  // ---- 日本時間
  const now = () => {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Tokyo', weekday: 'short', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
    return { d: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), m: +p.hour * 60 + +p.minute, md: +p.month * 100 + +p.day };
  };

  // ---- ランチ / 夜
  const tabs = $$('.tabs [role=tab]');
  if (tabs.length) {
    const sel = (i, focus) => tabs.forEach((b, k) => { const on = k === i; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; document.getElementById(b.getAttribute('aria-controls')).hidden = !on; if (on && focus) b.focus(); });
    const n = now();
    sel(n.m >= 990 ? 1 : 0);
    tabs.forEach((b, i) => { b.addEventListener('click', () => sel(i)); b.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') sel(1 - i, true); }); });
    const td = $(`.week [data-day="${n.d}"]`);
    if (td) { td.classList.add('today'); td.parentNode.prepend(td); }
    else { const w = $('.week'); $('#p-l').append(w.previousElementSibling, w); } // 日曜は日替わりがないので後ろへ
  }

  // ---- 注文メモ
  let memo = {};
  try { memo = JSON.parse(store.get('ks-memo')) || {}; } catch {}
  for (const id in memo) if (!K.i[id] || !(memo[id] > 0)) delete memo[id];
  const dlg = $('#memo'), el = (t, p = {}, ...c) => { const e = Object.assign(document.createElement(t), p); e.append(...c); return e; };
  let tm;
  const toast = s => { const t = $('#toast'); t.textContent = s; t.classList.add('on'); clearTimeout(tm); tm = setTimeout(() => t.classList.remove('on'), 1800); };
  function draw() {
    const ids = Object.keys(memo), cnt = ids.reduce((a, i) => a + memo[i], 0), sum = ids.reduce((a, i) => a + memo[i] * K.i[i][1], 0);
    $('#mbtn').hidden = !cnt; $('#mcount').textContent = cnt; $('#msum').textContent = fmt(sum); $('#mtotal').textContent = fmt(sum);
    document.body.classList.toggle('hasmemo', !!cnt);
    $('#mlist').replaceChildren(...(cnt ? ids.map(id => el('li', {}, el('span', { textContent: K.i[id][0] }), el('b', { textContent: fmt(K.i[id][1] * memo[id]) }),
      el('span', { className: 'qt' }, el('button', { type: 'button', textContent: '−', ariaLabel: K.t.less + ': ' + K.i[id][0], onclick: () => chg(id, -1) }), el('i', { textContent: memo[id] }), el('button', { type: 'button', textContent: '+', ariaLabel: K.t.addm + ': ' + K.i[id][0], onclick: () => chg(id, 1) })))) : [el('li', { textContent: K.t.empty })]));
    // 丼だけでとん汁がないときに、一度だけ控えめに提案
    const up = $('#mup'); up.hidden = !(ids.some(i => K.up.includes(i)) && !memo.tonjiru && !memo['tonjiru-l']);
    if (!up.hidden) up.replaceChildren(K.t.up.replace('{n}', '+' + fmt(K.i.tonjiru[1])) + ' ', el('button', { type: 'button', textContent: K.t.addb, onclick: () => chg('tonjiru', 1) }));
    store.set('ks-memo', JSON.stringify(memo));
  }
  function chg(id, d) { memo[id] = Math.min(99, (memo[id] || 0) + d); if (memo[id] <= 0) delete memo[id]; draw(); }
  document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) { chg(b.dataset.add, 1); toast(K.t.added); } });
  $('#mbtn').addEventListener('click', () => dlg.showModal());
  $('#mclose').addEventListener('click', () => dlg.close());
  $('#mclear').addEventListener('click', () => { memo = {}; draw(); });
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  draw();

  // ---- 組み立て
  const f = $('[data-build]');
  if (f) {
    const ids = () => { const b = K.b[+f.k.value]; return [b[+f.s.value], ...$$('[name=a]:checked').map(x => x.value)]; };
    const upd = () => {
      const b = K.b[+f.k.value];
      [...f.s].forEach((r, k) => { r.disabled = !b[k]; f.querySelector(`[data-sz="${k}"]`).textContent = b[k] ? fmt(K.i[b[k]][1]) : '—'; });
      if (!b[+f.s.value]) f.s[1].checked = true;
      const l = ids(), src = K.r + 'img/' + K.bi[l[0]] + '.jpg', im = $('.bpic');
      if (!im.src.endsWith(src.replace(/^\.\.\//, ''))) im.src = src;
      f.querySelector('output').textContent = fmt(l.reduce((a, i) => a + K.i[i][1], 0));
    };
    f.addEventListener('change', upd); upd();
    f.addEventListener('submit', e => { e.preventDefault(); ids().forEach(i => chg(i, 1)); toast(K.t.added); });
  }

  // ---- メニュー検索
  const norm = s => s.normalize('NFKC').toLowerCase().trim();
  const mq = $('#mq');
  if (mq) mq.addEventListener('input', () => {
    const q = norm(mq.value); let hit = 0;
    $$('.grp').forEach(g => { let c = 0; g.querySelectorAll('[data-s]').forEach(li => { const on = norm(li.dataset.s).includes(q); li.hidden = !on; c += on; }); g.hidden = !c; hit += c; });
    $('#none').hidden = !!hit;
  });

  // ---- 店舗検索と営業時間
  const sq = $('#sq');
  if (sq) {
    const sp = $('#sp'), so = $('#so'), u = new URLSearchParams(location.search);
    sq.value = u.get('q') || ''; sp.value = u.get('p') || ''; if (sp.selectedIndex < 0) sp.value = '';
    const min = s => { const [h, m] = s.split(':'); return h * 60 + +m; };
    const run = () => {
      const n = now(), q = norm(sq.value), nye = n.md >= 1230 || n.md <= 103; let hit = 0; // 年末年始は判定しない
      $$('.pg').forEach(g => {
        let c = 0;
        g.querySelectorAll('li').forEach(li => {
          const h = nye ? null : JSON.parse(li.dataset.h)[n.d], st = li.querySelector('.st');
          const open = h && h.some(([a, b]) => n.m >= min(a) && n.m < min(b));
          st.hidden = !h; if (h) { st.textContent = open ? K.t.open : K.t.shut; st.classList.toggle('on', open); }
          const on = norm(li.dataset.s).includes(q) && (!sp.value || g.dataset.p === sp.value) && (!so.checked || open);
          li.hidden = !on; c += on ? 1 : 0;
        });
        g.hidden = !c; hit += c;
      });
      $('#none').hidden = !!hit;
    };
    [sq, sp, so].forEach(x => x.addEventListener('input', run)); run(); setInterval(run, 60000);
  }
})();
