/* Claude, panel v10.17, 2027-01-02 */
(function () {
  "use strict";
  var BR = window.PanelBridge;
  if (!BR) return;
  var INS = window.INS || { base: function () { return ""; }, detail: function () { return ""; }, get: function () { return null; }, lines: function () {}, draw: function () {}, csv: function () {}, reset: function () {} };
  var H = 3600000, $ = function (id) { return document.getElementById(id); }, fa = BR.FA, esc = BR.esc;
  var fin = function (x) { return typeof x === "number" && isFinite(x); };
  var V = null, Vstate = "none", DEMO = null, demo = false, page = 0, PAGE = 15, hits = [], SES = 0, more = false, LABH = null, LIVE_RUN = null, TICK = {}, TICKT = {}, TICKA = {}, GOLD = "squeeze-h24-xau";
  var F0 = function () { return { book: "", q: "", dir: "", dec: "taken", src: "", res: "", from: "", to: "", sort: "new" }; }, F = F0(), XF0 = function () { return { q: "", dec: "", book: "", dir: "", from: "", to: "" }; }, XF = XF0(), xhits = [];
  var clock = function () { return window.X9_NOW || Date.now(); }, OPEN = {};
  var SQ = "squeeze-h24-v1", LABOF = { "squeeze-h24-v1": "squeeze-atr1.5-v1", "squeeze-manual-h24-v1": "squeeze-manual-v1", "pat-donchian-h24-v1": "pat-donchian-v1", "pat-macd-h24-v1": "pat-macd-v1", "drv-funding-h24-v1": "drv-funding-v1" }, HUE = { "pat-donchian-sel-h24-v1": "#6fae4e", "squeeze-h24-v1": "#5b8def", "squeeze-manual-h24-v1": "#2fa8a0", "pat-donchian-h24-v1": "#d08a2e", "pat-macd-h24-v1": "#a97be0", "drv-funding-h24-v1": "#d8629a", "squeeze-h24-xau": "#c9b037", "squeeze-atr1.5-v1": "#5b8def", "squeeze-manual-v1": "#2fa8a0", "pat-donchian-v1": "#d08a2e", "pat-macd-v1": "#a97be0", "drv-funding-v1": "#d8629a", "squeeze-c10-v1": "#5b8def", "squeeze-manual-c10-v1": "#2fa8a0", "pat-donchian-c10-v1": "#d08a2e", "pat-macd-c10-v1": "#a97be0", "drv-funding-c10-v1": "#d8629a", "squeeze-atr1.5-v2-xau": "#c9b037" };

  var DEC = { taken: "گرفته شد", taken_later: "تکرارش گرفته شد", none10: "پیش از شروع این دفتر", nodata: "داده ناموجود", day_cap: "سقف روزانه", max_open: "سقف پوزیشن باز", same_coin_open: "همین ارز باز است", halted: "دفتر متوقف", liquidation_before_stop: "لیکویید قبل از استاپ", insufficient_margin: "مارجین ناکافی",
    below_min_size: "کمتر از حداقل حجم", missing_input: "دادهٔ ورودی ناقص", input_incomplete: "ساعت ناقص", expired: "مهلت ۴۵ دقیقه گذشت", quote_missing: "قیمت نرسید", quote_invalid: "قیمت نامعتبر", quote_stale: "قیمت کهنه",
    quote_before_candidate: "قیمت قدیمی‌تر از سیگنال", quote_error: "خطای دریافت قیمت", data_incomplete: "کندل ناقص", spec_unavailable: "مشخصات قرارداد نرسید", instrument_not_live: "قرارداد غیرفعال" };
  var RETRY = { quote_missing: 1, quote_invalid: 1, quote_stale: 1, quote_before_candidate: 1, quote_error: 1, data_incomplete: 1, spec_unavailable: 1 };
  var WHY = { max_open: "همهٔ جاهای این دفتر پر بود. قاعده درست بود، ولی جایی برای ورود تازه نمانده بود.", day_cap: "ورودهای مجاز آن روز (به وقت UTC) قبلاً مصرف شده بود.", same_coin_open: "روی همین ارز از قبل پوزیشن باز بود.",
    taken: "همهٔ شرط‌ها و سقف‌های دفتر برقرار بود.", expired: "تا تصمیم، بیش از ۴۵ دقیقه از بسته‌شدن کندل گذشته بود. این ورود در عمل دیر بود." };
  WHY.incomplete = "این ردیف «گرفته شد» ثبت شده، ولی رکورد ورودش در دفتر پیدا نشد. نتیجه‌ای نشان داده نمی‌شود.";
  var RSN = { stop: "استاپ", time: "مهلت ۷۲ ساعت", cap: "سقف ۷۲۰ ساعت", nodata: "بدون داده" };
  var KU = { ok: "معتبر", time_gap: "فاصلهٔ زمانی زیاد", symbol_missing: "در کوکوین نیست", symbol_ambiguous: "نماد مبهم", unit_or_asset_mismatch: "واحد یا دارایی متفاوت" };

  var css = document.createElement("style");
  css.textContent = [
    ":root{--r:10px;--gold:var(--warn)}",
    ".wrap{max-width:1440px}.card{border-radius:var(--r);padding:18px}h2{font-size:16px}.pane{gap:16px}",
    ".tabs{position:sticky;top:8px;z-index:20;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}.tabs button{white-space:nowrap;flex:none}",
    ".tile{border-radius:11px;padding:13px 14px;border:1px solid var(--line)}.tile .v{font-size:23px;line-height:1.5}.tbl{border-radius:10px}.card{scroll-margin-top:70px}#x9rows{scroll-margin-top:80px}",
    ".x9k{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.x9k .card{display:grid;gap:3px;padding:15px 16px;align-content:start}.x9k .k{font-size:12.5px;color:var(--ink2)}.x9k .v{font-size:27px;font-weight:800;line-height:1.45}.x9k .s{font-size:12px;color:var(--muted)}",
    ".x9f{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;align-items:end}.x9f label{display:grid;gap:4px;font-size:12px;color:var(--ink2);min-width:0}.x9f input,.x9f select{inline-size:100%;min-inline-size:0;font:inherit;font-size:13px;block-size:40px;padding:6px 10px;border-radius:9px;border:1px solid var(--line2);background:var(--surface2);color:var(--ink)}",
    ".x9h{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:space-between;margin-bottom:12px}.x9h h2{margin:0}.x9n{background:var(--accent-soft);border-radius:10px;padding:10px 13px;font-size:13px;color:var(--ink2)}.x9n.w{background:var(--warn-soft);color:var(--warn)}",
    ".sym{font:inherit;font-weight:700;direction:ltr;color:var(--accent);background:transparent;border:1px solid var(--line2);border-radius:8px;padding:3px 10px;min-inline-size:66px}.sym:hover{background:var(--accent-soft)}.x9t tbody tr{cursor:pointer}.x9t td{padding:8px 10px}",
    ".x9s{display:grid;grid-template-columns:repeat(24,minmax(0,1fr));gap:3px;direction:ltr}.x9s i{block-size:26px;border-radius:4px;background:var(--chip)}.x9s i.g{background:var(--pos)}.x9s i.l{background:var(--gold)}.x9s i.m{background:repeating-linear-gradient(45deg,var(--neg-soft) 0 4px,var(--neg) 4px 6px)}",
    ".x9l{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:12px;color:var(--ink2);margin-top:8px}.x9l i{display:inline-block;inline-size:11px;block-size:11px;border-radius:3px;margin-inline-end:5px;vertical-align:-1px}",
    ".x9p{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:12px}.x9w{position:relative;direction:ltr}.x9w canvas{display:block;inline-size:100%;block-size:clamp(300px,46vh,470px);touch-action:none;cursor:crosshair;border-radius:10px;background:var(--surface2)}.x9o{direction:ltr;text-align:left;font-size:12px;color:var(--ink2);min-block-size:1.8em;font-variant-numeric:tabular-nums}",
    "#x9d{color:var(--ink);background:var(--surface);border:1px solid var(--line2);border-radius:18px;padding:0;inline-size:min(1080px,96vw);max-block-size:94vh;overscroll-behavior:contain}#x9d::backdrop{background:rgba(3,8,16,.72)}#x9d .dh{position:sticky;top:0;z-index:3;background:var(--surface2);border-bottom:1px solid var(--line);padding:13px 18px;display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:space-between}#x9d .dc{padding:16px 18px;display:grid;gap:14px}",
    ".x9g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1px;background:var(--line);border:1px solid var(--line);border-radius:11px;overflow:hidden}.x9g>div{background:var(--surface);padding:10px 12px;display:grid;gap:2px;overflow-wrap:anywhere}.x9g small{font-size:11.5px;color:var(--muted)}.x9g b{font-size:14px;font-weight:700}",
    ".x9b{display:flex;flex-wrap:wrap;gap:7px;align-items:center}.x9b .ghost{padding:5px 11px}.x9b .ghost[aria-pressed=true]{background:var(--sel);color:var(--ink);border-color:var(--sel2)}body:has(dialog[open]){overflow:hidden}",
    ".x9q{border:1px solid var(--line);border-radius:var(--r);background:var(--surface);padding:0 18px}.x9q>summary{list-style:none;display:flex;align-items:center;gap:10px;padding:13px 0;font-size:14px;font-weight:600;color:var(--ink2)}.x9q>summary::-webkit-details-marker{display:none}.x9q>summary::before{content:\"+\";font-weight:700;color:var(--muted);inline-size:14px;text-align:center}.x9q[open]>summary::before{content:\"−\"}.x9q>div{padding-bottom:16px}.x9q .card{padding:0;border:0;background:none}.x9q .x9k .card{padding:12px 14px;border:1px solid var(--line);background:var(--surface2)}",
    "#tabPaper.x9wait>:not(#pscore):not(:first-child){display:none}.sbar.ok{display:none}.x9s i.n{background:transparent;border:1px dashed var(--line2)}.x9h h2{font-size:16px}tr.x9back{background:var(--accent-soft)!important}.x9at{font-size:11.5px;color:var(--muted)}.x9sub td{padding-block:5px}.x9sub .sym{opacity:.7}.x9sep td{font-size:12px;color:var(--ink2);background:var(--surface2);cursor:default}.x9e{display:inline-block;inline-size:9px;block-size:9px;border-radius:50%;margin-inline-end:6px}",
    "#x9d.x9big{inline-size:min(1320px,96vw)}#x9list .x9t td,#x9list .x9t th{padding-inline:7px}.x9lnk{all:unset;cursor:pointer;text-decoration:underline;text-underline-offset:3px}.x9lnk:focus-visible{outline:2px solid var(--accent,currentColor);outline-offset:2px}@media(max-width:820px){#x9d,#x9d.x9big{inline-size:100vw;max-inline-size:100vw;block-size:100dvh;max-block-size:100dvh;border-radius:0;margin:0}}.pane,#x9d .dc,.x9q>div{grid-template-columns:minmax(0,1fr)}.x9q,.x9q>div,#x9d .dc>*{min-width:0}",
    "@media(max-width:820px){.x9q{padding:0 13px}.x9t td,.x9t th{padding:8px 7px}.x9tb{flex-wrap:nowrap;overflow-x:auto;padding-bottom:5px}.x9tb .ghost{flex:none;padding:5px 9px;font-size:13px}.x9k,.x9f,.x9g{grid-template-columns:repeat(2,minmax(0,1fr))}.x9k .v{font-size:21px}.card{padding:13px}#x9d .dc{padding:12px}.x9s{grid-template-columns:repeat(12,minmax(0,1fr))}.x9f .x9b{grid-column:1/-1}}"
  ].join("\n");
  document.head.appendChild(css);

  var N = function (v, d) { return fin(v) ? '<span class="n">' + fa(v.toLocaleString("en-US", { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 })) + "</span>" : null; };
  var no = function (h) { return h === null || h === undefined ? '<span class="mut">داده نیست</span>' : h; };
  var sgn = function (v, d, u) { return fin(v) ? '<span class="n ' + (v > 0 ? "pos" : v < 0 ? "neg" : "") + '">' + fa((v > 0 ? "+" : "") + v.toFixed(d)) + (u || "") + "</span>" : null; };
  var R = function (v, d) { return sgn(v, d === undefined ? 2 : d, "R"); }, P = function (v, d) { return sgn(v, d === undefined ? 1 : d, "٪"); };
  var digits = function (v) { var a = Math.abs(v); return a >= 1000 ? 1 : a >= 100 ? 2 : a >= 1 ? 4 : Math.min(10, 4 - Math.floor(Math.log10(a || 1))); };
  var raw = function (v) { return v.toLocaleString("en-US", { maximumFractionDigits: digits(v) }); };
  var U = function (v, d, u) { return fin(v) ? '<span class="n">' + fa(v.toFixed(d)) + u + "</span>" : null; };
  var px = function (v) { return fin(v) ? '<span class="n">' + fa(raw(v)) + "</span>" : null; };
  var FMT = {}, fmtT = function () { var z = window.PTZ.tz; return FMT[z] = FMT[z] || new Intl.DateTimeFormat("en-GB", { timeZone: z, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }); };
  var parts = function (t) { var o = {}; fmtT().formatToParts(new Date(t)).forEach(function (p) { o[p.type] = p.value; }); return o; };
  var dayT = function (t) { var o = parts(t); return o.year + "-" + o.month + "-" + o.day; };
  var plainT = function (t) { var o = parts(t); return o.month + "/" + o.day + " " + o.hour + ":" + o.minute; };
  var T = function (t) { return fin(t) ? '<span class="n" title="' + new Date(t).toISOString().slice(0, 16).replace("T", " ") + ' UTC">' + fa(plainT(t)) + "</span>" : null; };
  var side = function (d) { return d === 1 ? '<span class="dirL">لانگ</span>' : '<span class="dirS">شورت</span>'; };
  var pill = function (t, c) { return '<span class="pill ' + (c || "") + '">' + t + "</span>"; };
  var dur = function (h) { return !fin(h) ? null : h <= 96 ? N(Math.round(h)) + " ساعت" : N(h / 24, 1) + " روز"; };
  var mean = function (a) { return a.length ? a.reduce(function (s, v) { return s + v; }, 0) / a.length : null; };
  var med = function (a) { if (!a.length) return null; var s = a.slice().sort(function (x, y) { return x - y; }), k = s.length >> 1; return s.length % 2 ? s[k] : (s[k - 1] + s[k]) / 2; };
  var few = function (n) { return n < 30 ? " " + pill("نمونهٔ کم", "warn") : ""; };
  var kpi = function (k, v, s) { return '<div class="card"><span class="k">' + k + '</span><span class="v">' + no(v) + '</span><span class="s">' + s + "</span></div>"; };
  var opt = function (list, cur) { return list.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(cur) ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join(""); };
  var csvCell = function (v) { if (v === null || v === undefined) return ""; if (typeof v === "number") return String(v); var s = String(v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  function saveCsv(name, head, rows) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + [head].concat(rows).map(function (r) { return r.map(csvCell).join(","); }).join("\r\n")], { type: "text/csv" }));
    a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 30000);
  }

  INS.csv(saveCsv);
  var CB = { src: null, bars: {}, get: {} };
  async function base() {
    var st = BR.live && BR.live();
    if (st && CB.src !== st) { CB.src = st; CB.bars = {}; }
    if (!st) { var seed = await BR.seed(); if (!seed || !window.Live) throw new Error("no candles"); if (CB.src !== seed) { CB.src = seed; CB.bars = {}; CB.st = window.Live.prepare(seed); } return CB.st; }
    return st;
  }
  async function seedBars(sym) {
    var st = await base();
    if (CB.bars[sym]) return CB.bars[sym];
    var q = st.S[sym], m = new Map(), prev = NaN;
    if (q) for (var i = 0; i < st.n; i++) {
      var c = q.c[i], h = q.h[i], l = q.l[i];
      if (fin(c) && fin(h) && fin(l)) { var o = fin(prev) ? Math.min(h, Math.max(l, prev)) : c; m.set(st.t0 + i * H, [o, h, l, c, fin(q.vq[i]) ? q.vq[i] : 0]); }
      prev = c;
    }
    return CB.bars[sym] = m;
  }
  async function okxBars(sym, from, to) {
    var out = new Map(), after = to + H;
    for (var i = 0; i < 12 && after > from; i++) {
      var ctl = new AbortController(), tm = setTimeout(function () { ctl.abort(); }, 9000);
      try {
        var r = await fetch("https://www.okx.com/api/v5/market/history-candles?instId=" + encodeURIComponent(sym) + "-USDT-SWAP&bar=1H&limit=100&after=" + after, { signal: ctl.signal, cache: "no-store" });
        var j = await r.json();
        if (j.code !== "0") throw new Error("okx " + j.code);
        if (!j.data.length) break;
        j.data.forEach(function (x) { if (x[8] === "1") out.set(+x[0], [+x[1], +x[2], +x[3], +x[4], +x[7]]); });
        after = +j.data[j.data.length - 1][0];
      } finally { clearTimeout(tm); }
    }
    return out;
  }
  /* the newest price known for a coin by the exchange's own time of that price, not by when it reached this page; older than five minutes is not live */
  var GOLDS = /-xau$/, GUIDE = true; try { GUIDE = localStorage.getItem("panel_guide_v1") !== "0"; } catch (e) {}
  var LIVE_MS = 5 * 60000, newer = function (a, b) { return a && (!b || a.at >= b.at) ? a : b; }, priceOf = function (sym, bar, barAt) {
    var c = BR.coins().filter(function (x) { return x.sym === sym && x.chg24live !== undefined && fin(x.px) && fin(x.px_ts); })[0], now = BR.exNow();
    var a = newer(fin(TICK[sym]) ? { p: TICK[sym], at: TICKA[sym] } : null, c ? { p: c.px, at: c.px_ts } : null);
    if (a && a.at - now > 60000) a = null;
    if (a && now - a.at <= LIVE_MS) return { p: a.p, at: a.at, live: true };
    a = newer(a, fin(bar) ? { p: bar, at: barAt } : null);
    return a ? { p: a.p, at: a.at, live: false } : { p: null, live: false };
  }, keep = function (sym, d) { var v = +d.last, t = +d.ts; if (v > 0 && t > 0 && t - BR.exNow() <= 60000 && !(TICKA[sym] > t)) { TICK[sym] = v; TICKA[sym] = t; if (BR.quote) BR.quote(sym, v, t); } };
  var priceCell = function (q) { return (px(q.p) || "–") + (fin(q.p) ? '<div class="x9at">' + (q.live ? "" : "زنده نیست، ") + T(q.at) + "</div>" : '<div class="x9at">قیمت نرسید</div>'); };
  async function ticker(sym) {
    if (TICKT[sym] && Date.now() - TICKT[sym] < 60000) { var k = priceOf(sym); return k.live ? k.p : undefined; }
    TICKT[sym] = Date.now();
    var ctl = new AbortController(), tm = setTimeout(function () { ctl.abort(); }, 13000);
    await BR.syncClock();
    try { var j = await (await fetch("https://www.okx.com/api/v5/market/ticker?instId=" + encodeURIComponent(sym) + "-USDT-SWAP", { signal: ctl.signal, cache: "no-store" })).json(); if (j.code === "0" && j.data[0]) keep(sym, j.data[0]); } catch (e) {} finally { clearTimeout(tm); }
    var q = priceOf(sym); return q.live ? q.p : undefined;
  }
  async function candles(sym, from, to) {
    var m = await seedBars(sym), miss = 0, want = 0, end = Math.min(to, Math.floor(Date.now() / H) * H - H);
    for (var t = Math.ceil(from / H) * H; t <= end; t += H) { want++; if (!m.has(t)) miss++; }
    if (miss <= Math.max(2, want * 0.02)) return { bars: m, note: "کندل‌های ساعتی OKX از بستهٔ پنل؛ قیمت بازشدن همان بستهٔ ساعت قبل است." };
    var k = sym + from + to;
    try { var got = CB.get[k] || (CB.get[k] = await okxBars(sym, from, to)); var all = new Map(m); got.forEach(function (v, t2) { all.set(t2, v); }); return { bars: all, note: "کندل‌های ساعتی، مستقیم از OKX." }; }
    catch (e) { delete CB.get[k]; return { bars: m, note: m.size ? "OKX در دسترس نبود؛ بخشی از کندل‌های این بازه نمایش داده نمی‌شود." : "OKX در دسترس نبود و بستهٔ پنل هم کندل این ارز را ندارد." }; }
  }
  async function btcAt(ts) {
    var m = await seedBars("BTC"), a = m.get(ts - H), b = m.get(ts - 169 * H);
    return a && b ? (a[3] / b[3] - 1) * 100 : null;
  }
  var btcState = function (v) { return !fin(v) ? null : v > 3 ? "up" : v < -3 ? "down" : "flat"; };
  var stateFa = function (s) { return s === "up" ? pill("صعودی", "pos") : s === "down" ? pill("نزولی", "neg") : s === "flat" ? pill("خنثی") : null; };

  /* swing highs and lows: the middle of seven candles, the rule used beside the signals. A line starts on its own candle, is solid from the moment it is confirmed, and ends when a close breaks it or a newer one of its kind is confirmed. */
  function swings(a) {
    var out = [], act = {}, prev = {};
    for (var i = 0; i < a.length; i++) {
      [1, -1].forEach(function (d) {
        var j = i - 3, v = function (b) { return d === 1 ? b.h : -b.l; }, q = act[d];
        if (q && d * (a[i].c - q.p) > 0) { q.end = a[i].t; act[d] = null; }
        if (j < 3) return;
        for (var k = j - 3; k <= j + 3; k++) if (k !== j && v(a[k]) >= v(a[j])) return;
        var p = d === 1 ? a[j].h : a[j].l, n = { t: a[j].t, d: d, p: p, conf: a[i].t, end: a[a.length - 1].t, name: fin(prev[d]) && prev[d] !== p ? (d === 1 ? (p > prev[d] ? "HH" : "LH") : p > prev[d] ? "HL" : "LL") : "" };
        if (act[d]) act[d].end = a[i].t;
        prev[d] = p; out.push(n); act[d] = n;
      });
    }
    return out;
  }
  function Chart(root, bars, o) {
    o = o || {};
    var cv = root.querySelector("canvas"), info = root.querySelector(".x9o"), tf = o.tf || 1, size = o.size || 96, mid = o.mid, ema = !!o.ema, lev = false, marks = [], guide = GUIDE && !!(o.trade || o.why), hover = null, ptr = new Map(), pinch = 0, axis = 74;
    var keys = Array.from(bars.keys()).sort(function (a, b) { return a - b; }), last = keys[keys.length - 1], agg = [], idx = new Map(), sw = [];
    function build() {
      var W = tf * H, cur = null; agg = []; idx = new Map();
      keys.forEach(function (t) {
        var b = bars.get(t), k = Math.floor(t / W) * W;
        if (!cur || cur.t !== k) { cur = { t: k, o: b[0], h: b[1], l: b[2], c: b[3], v: b[4], n: 1 }; agg.push(cur); }
        else { cur.h = Math.max(cur.h, b[1]); cur.l = Math.min(cur.l, b[2]); cur.c = b[3]; cur.v += b[4]; cur.n++; }
      });
      agg = agg.filter(function (b) { return b.n === tf; });
      var e = null, a = 2 / 51; sw = swings(agg);
      agg.forEach(function (b, i) {
        e = e === null ? b.c : e + a * (b.c - e); b.e = i >= 49 ? e : null;
      });
    }
    function col(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
    function draw() {
      if (!cv.isConnected) return;
      var w = cv.clientWidth, h = cv.clientHeight, dpr = Math.min(3, window.devicePixelRatio || 1);
      if (!w || !h) return;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      var g = cv.getContext("2d"), W = tf * H, C = { ink: col("--ink2"), mut: col("--muted"), line: col("--line"), pos: col("--pos"), neg: col("--neg"), acc: col("--accent"), gold: col("--gold"), bg: col("--surface2") };
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h); g.direction = "ltr"; g.font = "11px " + (getComputedStyle(document.body).fontFamily || "sans-serif"); g.textBaseline = "middle";
      axis = agg.length ? Math.ceil(Math.max(g.measureText(raw(agg[agg.length - 1].h)).width, g.measureText(raw(agg[0].h)).width)) + 20 : 74;
      if (!agg.length) { g.fillStyle = C.mut; g.textAlign = "center"; g.fillText("کندلی برای این بازه نیست", w / 2, h / 2); info.textContent = ""; return; }
      var pw = w - axis, top = 26, ph = h - top - 74, step = pw / size;
      var lastK = agg[agg.length - 1].t, half = size / 2 * W;
      mid = Math.min(Math.max(mid, agg[0].t + half * 0.4), lastK + half * 0.8);
      var tags = [];
      var t0 = mid - half, X = function (t) { return (t - t0) / W * step; };
      var vis = agg.filter(function (b) { return b.t >= t0 - W && b.t < t0 + size * W; });
      if (!vis.length) { info.textContent = "در این بازه کندلی نیست"; return; }
      var lo = Math.min.apply(null, vis.map(function (b) { return b.l; })), hi = Math.max.apply(null, vis.map(function (b) { return b.h; })), vm = Math.max.apply(null, vis.map(function (b) { return b.v; })) || 1, tr = o.trade;
      if (tr) [tr.entry, tr.exit, tr.stop0].forEach(function (p) { if (fin(p) && tr.t1 >= t0 && tr.t0 <= t0 + size * W) { lo = Math.min(lo, p); hi = Math.max(hi, p); } });
      var pad = (hi - lo) * 0.08 || hi * 0.01; lo -= pad; hi += pad;
      var Y = function (p) { return top + (hi - p) / (hi - lo) * ph; }, ln = function (x1, y1, x2, y2, c, d, lw) { g.strokeStyle = c; g.lineWidth = lw || 1; g.setLineDash(d || []); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.setLineDash([]); };
      g.textAlign = "left";
      for (var i = 0; i <= 5; i++) { var p = lo + (hi - lo) * i / 5; ln(0, Y(p), pw, Y(p), C.line); g.fillStyle = C.mut; g.fillText(raw(p), pw + 6, Y(p)); }
      g.save(); g.beginPath(); g.rect(0, 0, pw, h - 18); g.clip();
      if (tr) {
        var a = X(tr.t0), z = X(tr.t1), good = tr.good === null || tr.good === undefined ? C.acc : tr.good ? C.pos : C.neg;
        g.fillStyle = good; g.globalAlpha = 0.13; g.fillRect(a, top, Math.max(2, z - a), ph); g.globalAlpha = 1;
        ln(a, top - 8, a, top + ph, good, [], 1.5); ln(z, top - 8, z, top + ph, good, tr.open ? [4, 4] : [], 1.5); ln(a, top - 8, z, top - 8, good, [], 1.5);
        if (fin(tr.entry)) ln(a, Y(tr.entry), z, Y(tr.entry), C.acc, [6, 4], 1.4);
      }
      vis.forEach(function (b) {
        var x = X(b.t) + step / 2, c = b.c >= b.o ? C.pos : C.neg, bw = Math.max(1, step * 0.66);
        ln(x, Y(b.h), x, Y(b.l), c); g.fillStyle = c; g.fillRect(x - bw / 2, Math.min(Y(b.o), Y(b.c)), bw, Math.max(1, Math.abs(Y(b.o) - Y(b.c))));
        g.globalAlpha = 0.45; g.fillRect(x - bw / 2, h - 20, bw, -44 * b.v / vm); g.globalAlpha = 1;
      });
      if (lev) sw.forEach(function (q) {
        var x = X(q.t) + step / 2, z = Math.min(pw, X(q.end) + step / 2); if (z < 0 || x > pw || q.p < lo || q.p > hi) return;
        var c = q.d === 1 ? "#d9925f" : "#46a89a", y = Y(q.p), cf = Math.min(z, X(q.conf) + step / 2);
        ln(x, y, cf, y, c, [2, 4]); if (z > cf) ln(cf, y, z, y, c, [], 1.5);
        g.fillStyle = c; g.beginPath(); g.arc(x, y - q.d * 4, 2.6, 0, 7); g.fill();
        if (step >= 5 && q.name) { g.textAlign = "center"; g.fillText(q.name, x, y - q.d * 14); }
      });
      var near = null;
      marks.forEach(function (q) {
        var x = X(q.t), b = vis.find(function (z) { return z.t <= q.t - 1 && z.t + W > q.t - 1; }); if (!b || x < -8 || x > pw + 8) return;
        var y = q.d === 1 ? Math.min(top + ph - 6, Y(b.l) + 13) : Math.max(top + 6, Y(b.h) - 13), z = q.kind === "in" ? 6.5 : 5;
        g.beginPath(); if (q.kind === "bt") { g.moveTo(x, y - z); g.lineTo(x + z, y); g.lineTo(x, y + z); g.lineTo(x - z, y); } else { g.moveTo(x, y - q.d * z); g.lineTo(x + z, y + q.d * z); g.lineTo(x - z, y + q.d * z); } g.closePath();
        g.strokeStyle = q.color; g.fillStyle = q.color; g.lineWidth = 1.6; if (q.kind === "in") g.fill(); else { g.globalAlpha = 0.18; g.fill(); g.globalAlpha = 1; } g.stroke();
        if (hover && Math.abs(hover.x - x) < 9 && Math.abs(hover.y - y) < 16) near = q;
      });
      /* a level across the chart: from the last candle before the signal that touched it, to the right edge, with its name */
      var level = function (p, c, name, alpha, dash) {
        var at = tr ? tr.t0 : o.at, from = t0; for (var q = vis.length - 1; q >= 0; q--) if (vis[q].t < at && vis[q].l <= p && vis[q].h >= p) { from = vis[q].t; break; }
        g.globalAlpha = alpha; ln(Math.max(0, X(from)), Y(p), pw, Y(p), c, dash || [4, 5], 1); g.globalAlpha = 1; tags.push([Y(p), c, name]);
      };
      if (o.why) INS.lines(o.why, g, X, Y, pw, lo, hi, tr ? tr.t0 : o.at, guide ? level : null);
      if (guide && tr && !fin(tr.exit)) { var sp = tr.stops && tr.stops.length ? tr.stops[tr.stops.length - 1][1] : tr.stop0; if (fin(sp) && sp >= lo && sp <= hi) level(sp, C.neg, tr.d < 0 ? "حد ضرر (بالای قیمت)" : "حد ضرر (زیر قیمت)", 0.75, [5, 4]); }
      if (guide && tr && fin(tr.entry)) { g.globalAlpha = 0.5; ln(Math.max(0, z), Y(tr.entry), pw, Y(tr.entry), C.acc, [2, 5], 1); g.globalAlpha = 1; tags.push([Y(tr.entry), C.acc, "ورود"]); }
      if (tags.length) {
        g.font = "600 11px " + (getComputedStyle(document.body).fontFamily || "sans-serif"); g.textAlign = "right"; g.direction = "rtl"; var prev = -99;
        tags.sort(function (a, b) { return a[0] - b[0]; }).forEach(function (q) { var yy = Math.max(q[0] - 8, prev + 13); prev = yy; var tw = g.measureText(q[2]).width; g.globalAlpha = 0.82; g.fillStyle = C.bg; g.fillRect(pw - tw - 9, yy - 7, tw + 8, 14); g.globalAlpha = 1; g.fillStyle = q[1]; g.fillText(q[2], pw - 5, yy); });
        g.direction = "ltr"; g.textAlign = "left";
      }
      if (ema) { g.strokeStyle = C.gold; g.lineWidth = 1.6; g.beginPath(); var on = false; vis.forEach(function (b) { if (b.e === null) return; var x = X(b.t) + step / 2; if (on) g.lineTo(x, Y(b.e)); else g.moveTo(x, Y(b.e)); on = true; }); g.stroke(); }
      if (tr) {
        if (tr.stops && tr.stops.length) { g.strokeStyle = C.neg; g.lineWidth = 1.8; g.beginPath(); tr.stops.forEach(function (s, k) { var x1 = X(Math.max(s[0], tr.t0)), x2 = X(k + 1 < tr.stops.length ? tr.stops[k + 1][0] : tr.t1); if (k) g.lineTo(x1, Y(s[1])); else g.moveTo(x1, Y(s[1])); g.lineTo(x2, Y(s[1])); }); g.stroke(); }
        [[tr.t0, tr.entry, C.acc], [tr.t1, tr.exit, good]].forEach(function (q) { if (fin(q[1])) { g.fillStyle = q[2]; g.strokeStyle = C.bg; g.lineWidth = 2; g.beginPath(); g.arc(X(q[0]), Y(q[1]), 5.5, 0, 7); g.fill(); g.stroke(); } });
        if (tr.label) { g.font = "700 12px " + (getComputedStyle(document.body).fontFamily || "sans-serif"); var tw = g.measureText(tr.label).width + 16, cx = Math.min(Math.max((Math.max(a, 0) + Math.min(z, pw)) / 2, tw / 2 + 2), pw - tw / 2 - 2); if (z > 0 && a < pw) { g.fillStyle = good; g.beginPath(); g.roundRect(cx - tw / 2, 3, tw, 20, 6); g.fill(); g.fillStyle = C.bg; g.textAlign = "center"; g.direction = "rtl"; g.fillText(tr.label, cx, 13.5); g.direction = "ltr"; g.textAlign = "left"; } }
      }
      g.restore(); g.font = "11px " + (getComputedStyle(document.body).fontFamily || "sans-serif");
      if (tr) [[tr.entry, C.acc], [tr.exit, C.gold], [tr.stops && tr.stops.length ? tr.stops[tr.stops.length - 1][1] : tr.stop0, C.neg]].forEach(function (q) { if (fin(q[0]) && q[0] >= lo && q[0] <= hi) { g.fillStyle = q[1]; g.fillRect(pw + 2, Y(q[0]) - 9, axis - 2, 18); g.fillStyle = C.bg; g.fillText(raw(q[0]), pw + 6, Y(q[0])); } });
      g.fillStyle = C.mut; g.textAlign = "center";
      var every = Math.ceil(size / Math.max(2, Math.floor(pw / 105)));
      for (var k = Math.floor(every / 2); k < size; k += every) { var tt = Math.floor((t0 + k * W) / W) * W, xx = X(tt) + step / 2; if (xx > 38 && xx < pw - 38) g.fillText(tf === 24 ? dayT(tt).slice(5).replace("-", "/") : plainT(tt), xx, h - 8); }
      var b0 = vis[vis.length - 1];
      if (hover) { var hb = vis.find(function (b) { return hover.x >= X(b.t) && hover.x < X(b.t) + step; }); if (hb) { b0 = hb; var hx = X(hb.t) + step / 2; ln(hx, top, hx, h - 20, C.mut, [3, 4]); } if (hover.y > top && hover.y < top + ph) { ln(0, hover.y, pw, hover.y, C.mut, [3, 4]); g.fillStyle = C.acc; g.fillRect(pw + 2, hover.y - 9, axis - 2, 18); g.fillStyle = C.bg; g.textAlign = "left"; g.fillText(raw(hi - (hover.y - top) / ph * (hi - lo)), pw + 6, hover.y); } }
      info.textContent = plainT(b0.t) + "   O " + raw(b0.o) + "   H " + raw(b0.h) + "   L " + raw(b0.l) + "   C " + raw(b0.c) + "   Vol " + Math.round(b0.v).toLocaleString("en-US") + " USDT";
      if (near) { info.textContent = "\u200f" + near.text; }
    }
    function zoom(f, at) { var n = Math.round(Math.min(400, Math.max(16, size * f))); if (at !== undefined) mid += (at - 0.5) * (size - n) * tf * H; size = n; draw(); }
    cv.addEventListener("wheel", function (e) { e.preventDefault(); zoom(e.deltaY > 0 ? 1.18 : 0.85, e.offsetX / (cv.clientWidth - axis)); }, { passive: false });
    cv.addEventListener("pointerdown", function (e) { ptr.set(e.pointerId, e.clientX); try { cv.setPointerCapture(e.pointerId); } catch (x) {} pinch = 0; });
    cv.addEventListener("pointermove", function (e) {
      if (ptr.has(e.pointerId)) {
        var old = ptr.get(e.pointerId); ptr.set(e.pointerId, e.clientX);
        if (ptr.size === 1) mid -= (e.clientX - old) / ((cv.clientWidth - axis) / size) * tf * H;
        else { var v = Array.from(ptr.values()), d = Math.abs(v[0] - v[1]); if (pinch > 20 && d > 20) zoom(pinch / d); pinch = d; }
      }
      hover = { x: e.offsetX, y: e.offsetY }; draw();
    });
    ["pointerup", "pointercancel"].forEach(function (n) { cv.addEventListener(n, function (e) { ptr.delete(e.pointerId); pinch = 0; }); });
    cv.addEventListener("pointerleave", function () { hover = null; draw(); });
    var api = { draw: draw, zoom: zoom, tf: function (n) { var span = size * tf; tf = n; size = Math.max(40, Math.min(200, Math.round(span / n))); build(); draw(); }, marks: function (l) { marks = l; draw(); }, at: function (t) { mid = t; draw(); }, ema: function () { ema = !ema; draw(); return ema; }, levels: function () { lev = !lev; draw(); return lev; }, guides: function () { guide = !guide; GUIDE = guide; try { localStorage.setItem("panel_guide_v1", guide ? "1" : "0"); } catch (e) {} draw(); return guide; },
      reset: function () { tf = o.tf || 1; size = o.size || 96; mid = o.mid; build(); draw(); }, end: function () { mid = last - size * tf * H * 0.42; draw(); }, near: function (t) { tf = 1; size = 48; mid = t; build(); draw(); }, get now() { return tf; } };
    build(); draw();
    if (window.ResizeObserver) new ResizeObserver(draw).observe(cv);
    root.querySelectorAll("[data-c]").forEach(function (b) {
      if (!b.closest(".x9tb")) return;
      b.addEventListener("click", function () {
        var k = b.dataset.c;
        if (k === "+") api.zoom(0.75); else if (k === "-") api.zoom(1.33); else if (k === "r") api.reset(); else if (k === "e") api.end();
        else if (k === "in" || k === "out") api.near(k === "in" ? o.trade.t0 : o.trade.t1);
        else if (k === "g") b.setAttribute("aria-pressed", String(api.guides())); else if (k === "m") b.setAttribute("aria-pressed", String(api.ema())); else if (k === "s") { b.setAttribute("aria-pressed", String(api.levels())); root.querySelector(".x9sw").hidden = b.getAttribute("aria-pressed") !== "true"; } else api.tf(+k);
        root.querySelectorAll("[data-c]").forEach(function (q) { if (/^\d+$/.test(q.dataset.c)) q.setAttribute("aria-pressed", String(+q.dataset.c === api.now)); });
      });
    });
    return api;
  }
  async function labHistory() {
    if (LABH) return LABH;
    var j = await BR.fetchEnc("lab.enc.json"); if (!j) return null;
    return LABH = j;
  }
  var inGroup = function (b) { return GOLDS.test(b.id) || !V.replay.books.some(function (q) { return q.capacity_of; }) || !!b.capacity_of === !!(BR.bigOn && BR.bigOn()); }, bigOf = function (id) { var q = V.replay.books.filter(function (b) { return b.capacity_of === id; })[0]; return q ? q.id : id; };
  var rows = function () { var i = V.replay.cols.indexOf("ts"), s = BR.newPeriod && BR.newPeriod() && V.every && V.period ? V.every.start : -Infinity; var g = V.replay.books, k = V.replay.cols.indexOf("book"), big = BR.bigOn && BR.bigOn(), some = g.some(function (b) { return b.capacity_of; }); return V.replay.rows.filter(function (r) { var b = g[r[k]]; return r[i] >= s && (!some || GOLDS.test(b.id) || !!b.capacity_of === !!big); }); };
  async function marksOf(sym, sid, hist) {
    var out = [];
    rows().map(rowOf).forEach(function (x) {
      var b = V.replay.books[x.book]; if (x.sym !== sym || sid && b.id !== sid) return;
      out.push({ t: x.ts, d: x.dir, kind: x.decision === "taken" ? "in" : "rej", color: HUE[b.id] || "#7f8ea3", R: x.src === "book" ? x.R : null, name: b.name, dec: DEC[x.decision] || x.decision, row: x });
    });
    if (hist) { var h = await labHistory(); if (h) h.strategies.forEach(function (st) {
      if (!st.live || sid && st.id !== (LABOF[sid] || sid)) return; var g = st.grid[h.default_key], k = h.syms.indexOf(sym);
      g.s.forEach(function (v, i) { if (v === k) out.push({ t: (h.base_hour + g.x[i]) * H, d: g.d[i], kind: "bt", color: HUE[st.id] || "#7f8ea3", R: g.r[i] / 1000, name: st.name, dec: "آزمون گذشته" }); });
    }); }
    out.sort(function (a, b) { return b.t - a.t; });
    out.forEach(function (q) { q.text = plainT(q.t) + " · " + q.name + " · " + (q.d === 1 ? "لانگ" : "شورت") + " · " + q.dec + (fin(q.R) ? " · " + q.R.toFixed(2) + "R" : ""); });
    return out;
  }
  function pastSignals(box, api, sym) {
    if (Vstate !== "ok") return;
    var el = document.createElement("div"), on = false, sid = "", hist = false, list = [], ses = SES; el.style.marginTop = "10px"; box.appendChild(el);
    async function paint() {
      if (!on) { el.innerHTML = '<button type="button" class="ghost" data-k="on" aria-pressed="false">نمایش سیگنال‌های گذشتهٔ ' + "<bdi>" + esc(sym) + "</bdi></button>"; api.marks([]); return; }
      try { list = await marksOf(sym, sid, hist); } catch (e) { list = await marksOf(sym, sid, false); hist = false; }
      if (!el.isConnected || ses !== SES) return;
      api.marks(list);
      el.innerHTML = '<div class="x9b"><button type="button" class="ghost" data-k="on" aria-pressed="true">پنهان‌کردن سیگنال‌ها</button><select data-k="sid" aria-label="استراتژی">' + opt([["", "همهٔ استراتژی‌ها"]].concat(V.replay.books.filter(function (b) { return HUE[b.id] && inGroup(b); }).map(function (b) { return [b.id, b.name]; })), sid) + '</select><button type="button" class="ghost" data-k="hist" aria-pressed="' + hist + '">همراه آزمون گذشته</button></div>' +
        '<div class="x9l"><span>▲ ورود دفتر</span><span>△ سیگنال ردشده</span>' + (hist ? "<span>◇ معاملهٔ آزمون روی گذشته</span>" : "") + V.replay.books.filter(function (b) { return HUE[b.id] && inGroup(b) && (!sid || b.id === sid); }).map(function (b) { return '<span><i class="x9e" style="background:' + HUE[b.id] + '"></i>' + esc(b.name) + "</span>"; }).join("") + "</div>" +
        (list.length ? '<div class="tbl" style="max-block-size:260px;overflow:auto;margin-top:8px"><table class="x9t"><thead><tr><th>زمان</th><th>استراتژی</th><th>جهت</th><th>تصمیم</th><th class="num">نتیجهٔ دفتر یا آزمون</th></tr></thead><tbody>' + list.slice(0, 200).map(function (q, i) { return '<tr data-m="' + i + '"><td>' + T(q.t) + '</td><td><i class="x9e" style="background:' + q.color + '"></i>' + esc(q.name) + "</td><td>" + side(q.d) + "</td><td>" + esc(q.dec) + '</td><td class="num">' + (R(q.R) || "–") + "</td></tr>"; }).join("") + "</tbody></table></div>" : '<p class="empty">این استراتژی هنوز روی این ارز سیگنالی نداده است.</p>') +
        (hist ? '<p class="note">آزمون گذشته نتیجهٔ محاسبهٔ بعدی روی دادهٔ قدیمی است و معاملهٔ واقعی یا دفتر زنده نیست.</p>' : "");
    }
    el.addEventListener("click", function (e) { var k = e.target.closest("[data-k]"), m = e.target.closest("[data-m]"); if (k && k.dataset.k === "on") { on = !on; paint(); } else if (k && k.dataset.k === "hist") { hist = !hist; paint(); } else if (m) { api.at(list[+m.dataset.m].t); box.querySelector("canvas").scrollIntoView({ block: "nearest" }); } });
    el.addEventListener("change", function (e) { if (e.target.dataset.k === "sid") { sid = e.target.value; paint(); } });
    paint();
  }
  var chartHtml = function (tf, ema, tr) {
    var b = function (k, t, p) { return '<button type="button" class="ghost" data-c="' + k + '"' + (p === undefined ? "" : ' aria-pressed="' + p + '"') + ">" + t + "</button>"; };
    return '<div class="x9b x9tb">' + b(1, "۱ ساعته", tf === 1) + b(4, "۴ ساعته", tf === 4) + b(24, "روزانه", tf === 24) + '<span style="inline-size:6px"></span>' + b("+", "بزرگ‌تر") + b("-", "کوچک‌تر") + (tr ? b("r", "کل مسیر") + b("in", "نزدیک ورود") + b("out", tr.open ? "نزدیک الان" : "نزدیک خروج") : b("r", "بازنشانی")) + b("e", "آخرین کندل") + (tr ? b("g", "سطح‌ها", GUIDE) : "") + b("m", "EMA50", !!ema) + b("s", "نوسان‌ها", false) + '</div><div class="x9o"></div><div class="x9w"><canvas role="img" aria-label="نمودار کندلی"></canvas></div><p class="note x9sw" hidden style="margin:6px 0 0"><i class="i1k" style="color:#d9925f"></i>سقف نوسان <i class="i1k" style="color:#46a89a;margin-inline-start:10px"></i>کف نوسان. نقطه روی خود کندل سقف یا کف است. خط‌چین یعنی هنوز سه کندل بعدش بسته نشده بود، خط پر یعنی تأیید شده بود. HH سقف بالاتر، LH سقف پایین‌تر، HL کف بالاتر، LL کف پایین‌تر.</p>';
  };

  var BACK = null, LISTED = null, DSEQ = 0, dlg = document.createElement("dialog"); dlg.id = "x9d"; dlg.setAttribute("aria-labelledby", "x9dt"); document.body.appendChild(dlg);
  dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.closest("[data-x]")) dlg.close(); });
  dlg.addEventListener("close", function () { dlg.innerHTML = ""; LISTED = null; DSEQ++; if (BACK && BACK.isConnected) { BACK.classList.add("x9back"); BACK.scrollIntoView({ block: "nearest" }); var b = BACK; setTimeout(function () { b.classList.remove("x9back"); }, 2500); } BACK = null; });
  var cells = function (list) { return '<div class="x9g">' + list.map(function (c) { return "<div><small>" + c[0] + "</small><b>" + no(c[1]) + "</b></div>"; }).join("") + "</div>"; };
  async function openDialog(t, body, sym, trade, mid, hours, nav, why, at) {
    var ses = SES;
    if (LISTED) nav = '<button type="button" class="ghost" data-back="1">بازگشت به فهرست</button>' + (nav || "");
    dlg.innerHTML = '<div class="dh"><div class="x9b"><h2 id="x9dt" style="margin:0"><bdi>' + esc(sym) + "</bdi></h2>" + t + '</div><div class="x9b">' + (nav || "") + '<button type="button" class="ghost" data-x="1">بستن</button></div></div><div class="dc"><div id="x9cb"><p class="empty">در حال آماده‌کردن نمودار…</p></div>' + body + "</div>";
    dlg.className = ""; if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
    var box = $("x9cb"), end = trade ? trade.t1 : mid, tf = hours > 400 ? 4 : 1, size = Math.max(trade ? 130 : 60, Math.min(260, Math.round(hours * 1.55 / tf))), from, res;
    if (trade) mid = end - (size * 0.5 - Math.max(8, size * 0.16)) * tf * H;      /* the right gap is about a sixth of the chart */
    from = mid - Math.max(size * tf, 200) * H;
    try { res = await candles(sym, from, end + 48 * H); } catch (e) { res = { bars: new Map(), note: "کندلی در دسترس نیست." }; }
    if (!box.isConnected || ses !== SES) return;
    if (!res.bars.size) { box.innerHTML = '<p class="x9n w">' + res.note + "</p>"; return; }
    box.innerHTML = chartHtml(tf, false, trade) + '<p class="note" style="margin-top:6px">' + (trade ? "محدودهٔ رنگی فاصلهٔ ورود تا " + (trade.open ? "الان" : "خروج") + " است؛ خط آبی قیمت ورود و خط قرمز استاپ. " : "") + res.note + "</p>";
    pastSignals(box, Chart(box, res.bars, { tf: tf, size: size, mid: mid, trade: trade, why: why, at: at }), sym);
  }
  var rowOf = function (r) { var o = {}; V.replay.cols.forEach(function (c, i) { o[c] = r[i]; }); o.id = o.sym + "-" + o.ts + "-" + (o.dir === 1 ? "L" : "S"); return o; };
  async function openSignal(x, i) {
    var bk = V.replay.books[x.book], real = x.src === "book", path = real || x.src === "alone", open = x.status === "open", now = Math.floor(Date.now() / H) * H, end = open ? now : x.exit_ts, trade = null;
    var st0 = fin(x.stop_pct) ? x.entry * (1 - x.dir * x.stop_pct) : null, stops = real ? V.replay.stops[x.book + "|" + x.id] : null, hrs = path && fin(end) ? (end - x.ts) / H : 72;
    var sNow = open ? stopNow(x) : null, lastBar = V.engine_run_utc ? Math.floor(Date.parse(V.engine_run_utc.replace(" ", "T") + "Z") / H) * H : null;
    if (fin(sNow) && path) { stops = (stops || (st0 ? [[x.ts, st0]] : [])).slice(); if (!stops.length || Math.abs(stops[stops.length - 1][1] / sNow - 1) > 1e-9) stops.push([Math.max(x.ts, lastBar || x.ts), sNow]); }
    if (path && fin(end)) trade = { d: x.dir, t0: x.ts, t1: end, entry: x.entry, exit: x.exit_px, stop0: st0, stops: stops || (st0 ? [[x.ts, st0]] : []), open: open, good: fin(x.R) ? x.R > 0 : null, label: (hrs <= 96 ? fa(Math.round(hrs)) + " ساعت" : fa((hrs / 24).toFixed(1)) + " روز") + (fin(x.R) ? "  ·  \u200e" + fa((x.R > 0 ? "+" : "") + x.R.toFixed(2)) + "R" : open ? "  ·  باز" : "") };
    var b7 = null, ses = SES, seq = ++DSEQ; try { b7 = await btcAt(x.ts); } catch (e) {}
    if (ses !== SES || seq !== DSEQ) return;      /* closed, or another window was opened meanwhile */
    var body = INS.detail(V, x) + '<p class="x9n"><b>' + esc(DEC[x.decision] || x.decision) + ".</b> " + esc(x.src === "broken" ? WHY.incomplete : WHY[x.decision] || "") + "</p>" +
      (x.src === "alone" ? '<p class="x9n w">مسیر فرضی: این سیگنال وارد دفتر نشد. نمودار و نتیجه نشان می‌دهد همین سیگنال به‌تنهایی با همان قاعدهٔ خروج چه می‌شد. فقط استاپ اولیه رسم شده است.</p>' : "") +
      cells([["دفتر", esc(bk.name)], ["زمان سیگنال", T(x.ts)], ["قیمت مدل", px(x.entry)], ["استاپ اولیه", st0 ? px(st0) + ' <span class="note">فاصله ' + N(x.stop_pct * 100, 1) + "٪</span>" : null],
        open ? ["استاپ فعلی", px(sNow)] : null,
        ["تأخیر ثبت موتور", fin(x.lag_min) ? N(x.lag_min) + " دقیقه" : null], ["ATR روزانه", fin(x.atrp) ? N(x.atrp * 100, 1) + "٪" : null], ["بیت‌کوین، ۷ روز قبل از سیگنال", fin(b7) ? P(b7) + " " + stateFa(btcState(b7)) : null], ["فاصلهٔ قیمت ورود تا خروج", fin(x.exit_px) ? P((x.exit_px / x.entry - 1) * 100, 2) : null], ["مدت", path ? (open ? "باز، " : "") + (dur(hrs) || "") : null],
        ["خروج", open ? "هنوز باز" : path ? T(x.exit_ts) : null], ["دلیل خروج", x.reason ? esc(RSN[x.reason] || x.reason) : null], [real ? "نتیجه بدون فاندینگ" : "نتیجهٔ فرضی بدون فاندینگ", R(x.R)], ["نتیجهٔ خالص با فاندینگ", R(x.R_net)]].filter(Boolean)) +
      (bk.desc ? '<p class="note"><b>شرح قاعده:</b> ' + esc(bk.desc) + " این متن شرح کلی قاعده است، نه شاهد همان لحظه.</p>" : "");
    openDialog(side(x.dir) + pill(esc(DEC[x.decision] || x.decision), x.decision === "taken" ? "pos" : "warn"), body, x.sym, trade, trade ? (x.ts + end) / 2 : x.ts, Math.max(48, hrs), fin(i) ? '<button type="button" class="ghost" data-go9="' + (i - 1) + '"' + (i > 0 ? "" : " disabled") + '>قبلی</button><button type="button" class="ghost" data-go9="' + (i + 1) + '"' + (i + 1 < hits.length ? "" : " disabled") + ">بعدی</button>" : "", INS.get(V, x) ? Object.assign({}, INS.get(V, x), /^pat-macd/.test(bk.id) ? { level_name: "میانگین ۸۰۰ ساعته" } : {}) : null, x.ts);
  }
  async function openLive(i) {
    var L = BR.sqRow && BR.sqRow(i); if (!L) return;
    var c = L.c, X = L.X, ses = SES, bk = L.book, lim = bk.limits || {}, open = bk.open || [], used = (bk.day_n || {})[new Date(X).toISOString().slice(0, 10)] || 0, bars = null, r = null;
    try { bars = await okxBars(c.sym, X - 60 * H, X); r = INS.liveReason(c, L.q, bars); } catch (e) {}
    try { var m = new Map(await seedBars(c.sym)); if (bars) bars.forEach(function (v, t) { m.set(t, v); }); var p = INS.structure(m, X); if (p) r = Object.assign(r || {}, p); } catch (e) {}
    if (ses !== SES) return;
    var no2 = bk.halted ? "دفتر متوقف است." : open.some(function (o) { return o.sym === c.sym; }) ? "همین ارز در دفتر باز است." : fin(lim.max_open) && open.length >= lim.max_open ? "ظرفیت دفتر پر است: " + fa(open.length) + " معاملهٔ باز از " + fa(lim.max_open) + "." : fin(lim.max_new_per_day) && used >= lim.max_new_per_day ? "ورودهای امروز پر شده است: " + fa(used) + " از " + fa(lim.max_new_per_day) + "." : "";
    var now = Math.max(X + H, Math.floor(Date.now() / H) * H), trade = { d: c.dir, t0: X, t1: now, entry: c.entry, exit: null, stop0: c.stop, stops: [[X, c.stop]], open: true, good: null, label: "سیگنال لحظه‌ای" };
    var body = INS.detail(V, { sym: c.sym, dir: c.dir, ts: X, book: -1 }, r, true) + '<p class="x9n"><b>هنوز در دفتر نیست.</b> ' + (no2 ? no2 + " با این وضعیت، موتور این سیگنال را نمی‌گیرد." : "تصمیم نهایی با اجرای بعدی موتور است.") + "</p>" +
      cells([["دفتر", "فشردگی"], ["زمان سیگنال", T(X)], ["قیمت ورود", px(c.entry)], ["استاپ اولیه", px(c.stop) + ' <span class="note">فاصله ' + N(c.sd * 100, 1) + "٪</span>"], ["قیمت الان (موقت)", px(L.px)], ["در جهت سیگنال", fin(L.px) ? P(c.dir * (L.px / c.entry - 1) * 100, 2) : null], ["ATR روزانه", N(c.atrp * 100, 1) + "٪"], ["لغزش فرضی هر طرف", fin(c.slip) ? N(c.slip * 100, 3) + "٪" : null]]);
    openDialog(side(c.dir) + pill("سیگنال لحظه‌ای", "pos"), body, c.sym, trade, (X + now) / 2, 60, "", r, X);
  }
  function openExec(id) {
    var E = ledger(), s = E.signals.filter(function (r) { return r.signal_id === id; })[0]; if (!s) return;
    var t = E.trades.filter(function (r) { return r.trade_id === id; })[0], o = E.open.filter(function (r) { return r.trade_id === id; })[0], k = E.kucoin.filter(function (r) { return r.trade_id === id && r.kind === "entry" && r.run_id === s.run_id; })[0], dif = k && (s.dir === 1 ? k.buy_diff_bps : k.sell_diff_bps);
    var now = Date.now(), trade = null, sz = s.size || {}, t0 = t ? t.entry_ts : o ? o.entry_ts : null, t1 = t ? t.exit_ts : now;
    if (t0) trade = { d: s.dir, t0: t0, t1: t1, entry: s.observed_px, exit: t ? t.exit_px : null, stops: o ? o.stops : [], open: !t, good: t && fin(t.R_observed_ex_funding) ? t.R_observed_ex_funding > 0 : null, label: fa(Math.round((t1 - t0) / H)) + " ساعت" + (t && fin(t.R_observed_ex_funding) ? "  ·  \u200e" + fa(t.R_observed_ex_funding.toFixed(2)) + "R" : "") };
    var body = (demo ? '<p class="x9n w">دادهٔ ساختگی است؛ قیمت‌ها با نمودار واقعی بازار هم‌خوان نیستند.</p>' : "") + (WHY[s.decision] ? '<p class="x9n">' + esc(WHY[s.decision]) + "</p>" : "") +
      cells([["قیمت مدل (بستهٔ کندل)", px(s.model_entry_px)], ["قیمت مشاهده‌شده در OKX", px(s.observed_px)], ["اثر نامطلوب روی ورود", fin(s.adverse_R) ? U(s.adverse_R, 3, "R") : null], ["خرید / فروش OKX", fin(s.bid) ? px(s.bid) + " / " + px(s.ask) : null],
        ["بسته‌شدن کندل", T(s.candle_close_ts)], ["زمان تصمیم", T(s.decision_ts)], ["تأخیر تصمیم", fin(s.decision_ts) ? N((s.decision_ts - s.candle_close_ts) / 60000, 1) + " دقیقه" : null], ["عمر قیمت", fin(s.quote_age_s) ? N(s.quote_age_s, 1) + " ثانیه" : null],
        ["ارزش معامله", fin(sz.notional) ? N(sz.notional, 1) + " USDT" : null], ["مارجین", fin(sz.margin) ? N(sz.margin, 1) + " USDT" : null], ["اهرم", fin(sz.leverage) ? U(sz.leverage, 1, "x") : null], ["وضعیت بیت‌کوین", fin(s.btc7) ? P(s.btc7 * 100) + " " + stateFa(s.btc_state) : stateFa(s.btc_state)],
        ["کوکوین نسبت به OKX، سمت " + (s.dir === 1 ? "خرید" : "فروش"), k && k.status === "ok" ? U(dif, 1, " bps") : k ? esc(KU[k.status] || k.status) : null], ["فاصلهٔ زمانی دو صرافی", k && fin(k.time_gap_s) ? N(k.time_gap_s, 1) + " ثانیه" : null], ["خروج", t ? T(t.exit_ts) + " · " + esc(RSN[t.kind] || t.kind || "") : o ? (o.exit_pending ? "منتظر قیمت خروج" : "باز") : null], ["نتیجهٔ خالص", t ? (t.funding_status === "complete" ? R(t.R_net) : "منتظر فاندینگ") : null], ["تلاش برای قیمت", fin(s.quote_tries) ? N(s.quote_tries) + (s.quote_problems && s.quote_problems.length ? " · " + s.quote_problems.map(function (q) { return esc(DEC[q] || q); }).join("، ") : "") : null]]) +
      (t ? '<p class="note">مسیر استاپ متحرک برای معاملهٔ بستهٔ این دفتر ذخیره نشده و روی نمودار نیست.</p>' : "") + (k ? '<p class="note">مقایسهٔ کوکوین جداگانه و کمی بعد از قیمت تصمیم گرفته شده است.</p>' : "");
    openDialog(side(s.dir) + pill(esc(DEC[s.decision] || s.decision), s.decision === "taken" ? "pos" : "warn"), body, s.inst, demo ? null : trade, trade && !demo ? (t0 + t1) / 2 : s.candle_close_ts, trade ? Math.max(48, (t1 - t0) / H) : 72);
  }

  var ledger = function () { return demo && DEMO ? DEMO : V.exec; };
  function strip(hours, good, from) {
    var m = new Map(hours.map(function (h) { return [h[0], h]; })), end = Math.floor((clock() - 45 * 60000) / H) * H, out = "", ok = 0, n = 0;
    for (var t = end - 23 * H; t <= end; t += H) {
      if (t < from) { out += '<i class="n" title="پیش از شروع"></i>'; continue; }
      var h = m.get(t), lag = h ? h[1] : null, on = h && good(h); n++; if (on) ok++;
      out += '<i class="' + (on ? "g" : fin(lag) ? "l" : "m") + '" title="' + plainT(t) + " · " + (fin(lag) ? lag + " دقیقه" : "ارزیابی نشده یا ناقص") + '"></i>';
    }
    return { html: '<div class="x9s" role="img" aria-label="ارزیابی به‌موقع، ' + ok + " از " + n + '">' + out + "</div>", ok: ok, n: n };
  }
  function filtered() {
    var c = {}; V.replay.cols.forEach(function (k, i) { c[k] = i; });
    var q = F.q.trim().toUpperCase(), out = rows().filter(function (r) {
      if (F.book !== "" && r[c.book] !== +F.book) return false;
      if (q && r[c.sym].indexOf(q) < 0) return false;
      if (F.dir && r[c.dir] !== +F.dir) return false;
      if (F.src && r[c.src] !== F.src) return false;
      if (F.dec === "rej" ? r[c.decision] === "taken" : F.dec && r[c.decision] !== F.dec) return false;
      if (F.res === "win" && !(r[c.R] > 0)) return false;
      if (F.res === "loss" && !(fin(r[c.R]) && r[c.R] <= 0)) return false;
      if (F.res === "open" && r[c.status] !== "open") return false;
      if (F.res === "none" && r[c.status] !== null) return false;
      if (F.from || F.to) { var d = dayT(r[c.ts]); if (F.from && d < F.from || F.to && d > F.to) return false; }
      return true;
    });
    var by = function (i, s) { out.sort(function (a, b) { return fin(a[i]) && fin(b[i]) ? s * (a[i] - b[i]) : fin(b[i]) - fin(a[i]); }); };
    if (F.sort === "old") by(c.ts, 1); else if (F.sort === "best") by(c.R, -1); else if (F.sort === "worst") by(c.R, 1);
    return out.map(rowOf);
  }
  function hubTable() {
    hits = filtered();
    var tk = hits.filter(function (x) { return x.src === "book"; }), cl = tk.filter(function (x) { return x.status === "closed" && fin(x.R); }), rs = cl.map(function (x) { return x.R; }), lag = hits.map(function (x) { return x.lag_min; }).filter(fin);
    var pages = Math.max(1, Math.ceil(hits.length / PAGE)); page = Math.min(page, pages - 1);
    $("x9kpi").innerHTML = kpi("سیگنال‌های این فیلتر", N(hits.length), (tk.length ? N(tk.length) : "بدون") + " ورود · " + N(hits.length - tk.length) + " رد") +
      kpi("میانگین هر معاملهٔ دفتر", R(mean(rs), 3), rs.length ? N(rs.length) + " معاملهٔ بسته · برد " + N(100 * rs.filter(function (v) { return v > 0; }).length / rs.length) + "٪" + few(rs.length) : "معاملهٔ بسته‌ای نیست") +
      kpi("جمع معاملات بستهٔ دفتر", rs.length ? R(rs.reduce(function (a, b) { return a + b; }, 0)) : null, N(tk.filter(function (x) { return x.status === "open"; }).length) + " پوزیشن باز، بیرون از این جمع") +
      kpi("میانهٔ تأخیر ثبت", lag.length ? N(med(lag)) + ' <span style="font-size:14px">دقیقه</span>' : null, "از ساعت سیگنال تا ثبت موتور · " + N(lag.length) + " نمونه");
    $("x9rows").innerHTML = !hits.length ? '<p class="empty">با این فیلتر سیگنالی نیست.</p>' : '<table class="x9t"><thead><tr><th>ارز</th><th>زمان</th><th>استراتژی</th><th>جهت</th>' + (F.dec === "taken" ? "" : "<th>تصمیم</th>") + '<th class="num">قیمت ورود</th>' + (F.dec === "taken" ? "" : "<th>مسیر</th>") + '<th>مدت</th><th>خروج</th><th class="num">نتیجه</th></tr></thead><tbody>' +
      hits.slice(page * PAGE, page * PAGE + PAGE).map(function (x, i) {
        var h = x.status === "closed" && fin(x.exit_ts) ? (x.exit_ts - x.ts) / H : null;
        return '<tr data-i="' + (page * PAGE + i) + '"><td><button type="button" class="sym">' + esc(x.sym) + "</button></td><td>" + T(x.ts) + "</td><td>" + esc(V.replay.books[x.book].name) + INS.base(V, x) + "</td><td>" + side(x.dir) + (F.dec === "taken" ? "" : "</td><td>" + pill(esc(DEC[x.decision] || x.decision), x.decision === "taken" ? "pos" : "")) + '</td><td class="num">' + no(px(x.entry)) + (F.dec === "taken" && x.src !== "broken" ? "" : "</td><td>" + (x.src === "book" ? "دفتر" : x.src === "broken" ? pill("رکورد ناقص", "neg") : x.src === "alone" ? '<span class="mut">فرضی</span>' : '<span class="mut">محاسبه نشده</span>')) + "</td><td>" + (dur(h) || (x.status === "open" ? "باز" : "–")) + "</td><td>" + (x.reason ? esc(RSN[x.reason] || x.reason) : "–") + '</td><td class="num">' + (R(x.R) || "–") + "</td></tr>";
      }).join("") + "</tbody></table>";
    $("x9pg").innerHTML = '<button type="button" class="ghost" data-p="-1"' + (page ? "" : " disabled") + ">قبلی</button><span class=\"note\">صفحهٔ " + fa(page + 1) + " از " + fa(pages) + '</span><button type="button" class="ghost" data-p="1"' + (page + 1 < pages ? "" : " disabled") + ">بعدی</button>";
  }
  function execHtml() {
    var E = ledger(), head = DEMO ? '<p style="margin-bottom:12px"><button type="button" class="ghost" id="x9demo" aria-pressed="' + demo + '">' + (demo ? "بستن نمونهٔ ساختگی" : "دیدن با نمونهٔ ساختگی") + "</button></p>" : "";
    if (demo) head += '<p class="x9n w" style="margin-bottom:12px"><b>نمونهٔ ساختگی.</b> این ردیف‌ها خروجی موتور واقعی با قیمت‌های جعلی آزمون‌اند.</p>';
    if (!E.available) return head + '<p class="x9n">در این بسته هنوز خروجی دفتر اجرایی نیست. بعد از وصل‌شدن این صفحه به مخزن، قیمت مشاهده‌شده و مقایسهٔ کوکوین اینجا می‌آید.</p>';
    var shown = {}; V.replay.books.forEach(function (b) { if (inGroup(b)) shown[b.id] = 1; });
    if (!demo && XF.book && !shown[XF.book]) XF.book = "";
    var s = E.signals.filter(function (x) { return demo || shown[x.book]; }), q = XF.q.trim().toUpperCase(), now = demo ? Infinity : clock();
    xhits = s.filter(function (x) { var d = dayT(x.candle_close_ts); return (!q || x.inst.indexOf(q) >= 0) && (!XF.book || x.book === XF.book) && (!XF.dir || x.dir === +XF.dir) && (!XF.from || d >= XF.from) && (!XF.to || d <= XF.to) && (!XF.dec || (XF.dec === "final" ? x.decision !== "taken" && x.decision !== "expired" && !RETRY[x.decision] : XF.dec === "retry" ? !!RETRY[x.decision] : x.decision === XF.dec)); });
    var tk = s.filter(function (x) { return x.decision === "taken"; }), adv = tk.map(function (x) { return x.adverse_R; }).filter(fin), due = s.filter(function (x) { return x.quote_needed && (!RETRY[x.decision] || now > x.expiry_ts); }), wait = s.filter(function (x) { return x.quote_needed && RETRY[x.decision] && now <= x.expiry_ts; }), bad = due.filter(function (x) { return x.quote_unresolved; });
    var ku = E.kucoin.filter(function (k) { return k.kind === "reference" && k.status === "ok" && fin(k.buy_diff_bps); }), names = {}; V.replay.books.forEach(function (b) { names[b.id] = b.name; });
    var ids = Object.keys(s.reduce(function (o, x) { o[x.book] = 1; return o; }, {})), f = function (k, t, b) { return "<label>" + t + b.replace("<", "<").replace(/^<(\w+)/, '<$1 data-xf="' + k + '"') + "</label>"; };
    return head + '<div class="tiles" style="margin-bottom:14px">' + [["فرصت‌ها", N(s.length), N(tk.length) + " ورود · " + N(s.filter(function (x) { return x.decision === "expired"; }).length) + " منقضی"], ["اثر نامطلوب قیمت، میانه", adv.length ? U(med(adv), 3, "R") : null, N(adv.length) + " ورود" + few(adv.length)],
        ["قیمت حل‌نشده", due.length ? N(100 * bad.length / due.length, 1) + "٪" : "ارزیابی‌نشده", N(bad.length) + " از " + N(due.length) + " سیگنال با مهلت تمام‌شده" + (wait.length ? " · " + N(wait.length) + " در انتظار" : "")], ["کوکوین نسبت به OKX، میانه", ku.length ? N(med(ku.map(function (k) { return k.buy_diff_bps; })), 1) + " bps" : null, "بیت‌کوین، سمت خرید · " + N(ku.length) + " نمونه" + few(ku.length)]
      ].map(function (t) { return '<div class="tile"><span class="k">' + t[0] + '</span><span class="v">' + no(t[1]) + '</span><span class="s">' + t[2] + "</span></div>"; }).join("") + "</div>" +
      '<div class="x9f" style="margin-bottom:12px">' + f("q", "ارز", '<input type="search" dir="ltr" placeholder="BTC" value="' + esc(XF.q) + '">') + f("book", "دفتر", "<select>" + opt([["", "همه"]].concat(ids.map(function (b) { return [b, names[b] || b]; })), XF.book) + "</select>") + f("dir", "جهت", "<select>" + opt([["", "هر دو"], ["1", "لانگ"], ["-1", "شورت"]], XF.dir) + "</select>") + f("dec", "تصمیم", "<select>" + opt([["", "همه"], ["taken", "ورود"], ["final", "رد قطعی"], ["retry", "موقت، در انتظار تکرار"], ["expired", "منقضی"]], XF.dec) + "</select>") + f("from", "از روز", '<input type="date" value="' + XF.from + '">') + f("to", "تا روز", '<input type="date" value="' + XF.to + '">') + '<div class="x9b"><button type="button" class="ghost" id="x9xcsv">خروجی CSV</button></div></div>' +
      (xhits.length ? '<div class="tbl" style="max-block-size:520px;overflow:auto"><table class="x9t"><thead><tr><th>ارز</th><th>دفتر</th><th>کندل</th><th>جهت</th><th>تصمیم</th><th class="num">تأخیر</th><th class="num">قیمت مدل</th><th class="num">قیمت مشاهده‌شده</th><th class="num">اثر نامطلوب</th></tr></thead><tbody>' + xhits.slice(0, 300).map(function (x) {
        return '<tr data-x="' + esc(x.signal_id) + '"><td><button type="button" class="sym">' + esc(x.inst) + "</button></td><td>" + esc(names[x.book] || x.book) + "</td><td>" + no(T(x.candle_close_ts)) + "</td><td>" + side(x.dir) + "</td><td>" + pill(esc(DEC[x.decision] || x.decision), x.decision === "taken" ? "pos" : RETRY[x.decision] ? "warn" : "") + '</td><td class="num">' + (fin(x.decision_ts) ? N((x.decision_ts - x.candle_close_ts) / 60000) + " د" : "–") + '</td><td class="num">' + no(px(x.model_entry_px)) + '</td><td class="num">' + (px(x.observed_px) || "–") + '</td><td class="num">' + (U(x.adverse_R, 3, "R") || "–") + "</td></tr>";
      }).join("") + "</tbody></table></div>" + (xhits.length > 300 ? '<p class="note">۳۰۰ ردیف تازه‌تر از ' + N(xhits.length) + " ردیف نشان داده شده است؛ CSV همه را دارد.</p>" : "") : '<p class="empty">' + (s.length ? "با این فیلتر ردیفی نیست." : "دفتر سالم است، ولی هنوز سیگنالی ثبت نشده است.") + "</p>");
  }
  var startOf = function (id) { var b = V.replay.books.filter(function (x) { return x.id === id; })[0]; return b ? b.start_ts : null; };
  function abilityHtml() {
    var A = V.ability, nm = {}; if (!A) return "";
    V.replay.books.forEach(function (b) { nm[b.id] = b.name; });
    if (!A.ok) return '<p class="x9n w" style="margin-top:12px">بررسی توان سیگنال این بار اجرا نشد، پس وضعیتش نامعلوم است. ' + '<bdi dir="ltr">' + esc(A.error || "") + "</bdi></p>";
    return '<h3 style="margin-top:16px">توان تولید سیگنال</h3><div class="tbl"><table><thead><tr><th>استراتژی</th><th>وضعیت</th><th class="num">ارزهای توانا</th><th>آخرین سیگنال ثبت‌شده</th></tr></thead><tbody>' + A.books.filter(function (b) { var q = bookById(b.id); return !q || inGroup(q); }).map(function (b) {
      return "<tr><td>" + esc(nm[b.id] || b.id) + "</td><td>" + (b.why.length ? pill(b.why.map(esc).join("؛ "), "neg") : pill("سالم", "pos") + (b.started ? "" : ' <span class="note">شروع ' + T(b.start_ts) + "</span>")) + '</td><td class="num">' + N(b.coins_able) + " از " + N(b.coins) + "</td><td>" + (T(b.last_real_ts) || '<span class="mut">' + (b.started ? "در ۴۵ روز اخیر نبود" : "–") + "</span>") + "</td></tr>";
    }).join("") + '</tbody></table></div><p class="note" style="margin-top:8px">در هر اجرا، یک بازار ساختگی که باید سیگنال بدهد روی ساعت‌های دارای دادهٔ واقعی گذاشته و کد خود استراتژی اجرا می‌شود. «سالم» یعنی توان سیگنال دارد، نه اینکه سودده است.</p>';
  }
  function sysStatus() {
    if (!window.SYS) return;
    var A = V && V.ability, E = V && V.exec, nm = {}, it = [];
    if (Vstate === "ok") {
      V.replay.books.forEach(function (b) { nm[b.id] = b.name; });
      if (A && !A.ok) it.push({ l: "bad", t: "بررسی توان سیگنال این بار اجرا نشد", d: '<bdi dir="ltr">' + esc(A.error || "") + "</bdi>" });
      if (A && A.ok) A.books.forEach(function (b) { if (b.why.length) it.push({ l: "bad", t: esc(nm[b.id] || b.id) + ": توان تولید سیگنال مشکل دارد", d: b.why.map(esc).join("؛ ") }); });
      if (V.period === null || V.every === null) it.push({ l: "bad", t: "عددهای دورهٔ جدید این بار ساخته نشد", d: "فعلاً کل تاریخچه نشان داده می‌شود. " + '<bdi dir="ltr">' + esc(V.period_error || V.every_error || "") + "</bdi>" });
      if (E && E.available && E.problems.length) it.push({ l: "bad", t: "دفتر ورود واقعی مشکل دارد", d: E.problems.map(esc).join("<br>") });
      if (LIVE_RUN && V.engine_run_utc && LIVE_RUN > V.engine_run_utc) it.push({ l: "info", t: "فهرست سیگنال‌ها از اجرای قبلی موتور است", d: "چند دقیقهٔ دیگر «به‌روزرسانی» را بزن." });
      var Z = V.insights, gen = Date.parse(String(V.generated_utc).replace(" ", "T") + "Z") || Date.now();
      if (V.insights_error) it.push({ l: "bad", t: "بخش خبر و دلیل سیگنال خوانده نشد", d: "بقیهٔ پنل اثری نگرفته است." });
      if (Z && Z.run_reasons && gen - Z.run_reasons > 6 * H) it.push({ l: "bad", t: "بخش خبر و دلیل سیگنال اجرا نمی‌شود", d: "آخرین اجرا: " + T(Z.run_reasons) });
      else if (Z) Z.health.forEach(function (h) { if (h.status !== "ok") it.push({ l: gen - (h.last_ok || h.last_try) > 24 * H ? "bad" : "info", t: esc(h.name) + ": آخرین دریافت ناموفق بود", d: "آخرین دریافت سالم: " + (T(h.last_ok) || "هنوز نداشته") + ". در اجرای بعدی دوباره امتحان می‌شود." }); });
    } else if (Vstate !== "loading" && Vstate !== "none") it.push({ l: "bad", t: "فایل سیگنال‌ها باز نشد", d: "اتصال را بررسی کن یا «به‌روزرسانی» را بزن." });
    window.SYS.set("signals", it);
  }
  function healthHtml() {
    var E = V.exec, hs = V.replay.hours, leg = function (a, sp, t) { return sp.html + '<div class="x9l"><span><i style="background:var(--pos)"></i>' + a + '</span><span><i style="background:var(--gold)"></i>دیرتر</span><span><i style="background:var(--neg)"></i>ارزیابی نشده یا ناقص</span><span>' + N(sp.ok) + " از " + N(sp.n) + " ساعت سررسیدشده · سمت راست تازه‌ترین</span></div>"; }, out = '<p class="note" style="margin-bottom:10px">آخرین اجرا: ' + (V.engine_run_utc ? T(Date.parse(V.engine_run_utc.replace(" ", "T") + "Z")) : "نامعلوم") + "</p>", warn = false, sp;
    if (E.available && E.hours.length) { sp = strip(E.hours, function (h) { return h[2]; }, E.hours[0][0]); out += leg("هر دفتر لازم تا دقیقهٔ ۴۵", sp); warn = sp.ok < sp.n * 0.9 || E.problems.length > 0; if (E.problems.length) out += '<p class="x9n w" style="margin-top:10px">' + E.problems.map(esc).join("<br>") + "</p>"; }
    else if (hs.length) { sp = strip(hs, function (h) { return h[1] <= 45; }, -Infinity); out += leg("تا دقیقهٔ ۴۵", sp); warn = sp.ok < sp.n * 0.9; }
    if (V.ability && (!V.ability.ok || V.ability.books.some(function (b) { return b.why.length; }))) warn = true;
    return { html: out + '<p class="note" style="margin-top:8px">این نوار زمان ارزیابی موتور را نشان می‌دهد، نه زمان رسیدن داده به پنل.</p>' + abilityHtml(), warn: warn };
  }
  function drawExec() {
    var el = $("x9exec"); if (!el) return;
    el.innerHTML = execHtml();
    if ($("x9demo")) $("x9demo").onclick = function () { demo = !demo; XF = XF0(); drawExec(); };
    el.querySelectorAll("[data-xf]").forEach(function (q) { q.addEventListener(q.type === "search" ? "input" : "change", function () { var k = q.dataset.xf, p = q.type === "search" ? q.selectionStart : null; XF[k] = q.value; drawExec(); if (p !== null) { var n = $("x9exec").querySelector('[data-xf="' + k + '"]'); n.focus(); try { n.setSelectionRange(p, p); } catch (e) {} } }); });
    if ($("x9xcsv")) $("x9xcsv").onclick = function () { saveCsv("Claude_exec_" + (demo ? "FAKE_" : "") + dayT(Date.now()) + ".csv", ["book", "symbol", "direction", "candle_close_utc", "decision_utc", "decision", "model_price", "observed_price", "bid", "ask", "adverse_R", "quote_tries", "quote_problems", "run_id"], xhits.map(function (x) { return [x.book, x.inst, x.dir === 1 ? "long" : "short", new Date(x.candle_close_ts).toISOString(), fin(x.decision_ts) ? new Date(x.decision_ts).toISOString() : null, x.decision, x.model_entry_px, x.observed_px, x.bid, x.ask, x.adverse_R, x.quote_tries, (x.quote_problems || []).join(" "), x.run_id]; })); };
  }
  var fold = function (id, title, body, tag) { return '<details class="x9q" data-fold="' + id + '"' + (OPEN[id] ? " open" : "") + "><summary>" + title + (tag || "") + "</summary><div>" + body + "</div></details>"; };
  /* the stop in force for the next hour, as the engine holds it. replay.stops is the history of the stops tested, so its last step is one bar behind. */
  function stopNow(x) {
    var id = V.replay.books[x.book].id, P = BR.paired() ? BR.paper() : null, b = ((P && P.books) || []).filter(function (b) { return b.strategy_id === id && b.kind !== "account"; })[0];
    var o = b && (b.open || []).filter(function (p) { return p.sym === x.sym && p.dir === x.dir && Date.parse(p.entry_utc.replace(" ", "T") + "Z") === x.ts; })[0];
    if (o && fin(o.stop_now)) return o.stop_now;
    return null;
  }
  function openHtml() {
    var c = V.replay.cols;
    var o = rows().filter(function (r) { return r[c.indexOf("src")] === "book" && r[c.indexOf("status")] === "open"; }).map(rowOf);
    if (!o.length) return '<p class="empty">الان هیچ معاملهٔ بازی در دفترها نیست.</p>';
    var known = {}, ses = SES; BR.coins().forEach(function (x) { known[x.sym] = 1; });
    o.forEach(function (x) { if (!known[x.sym] && !(TICKT[x.sym] && Date.now() - TICKT[x.sym] < 60000)) ticker(x.sym).then(function (v) { if (v && ses === SES && $("x9open") && Vstate === "ok") $("x9open").innerHTML = openHtml(); }); });
    return '<div class="tbl"><table class="x9t"><thead><tr><th>ارز</th><th>جهت</th><th class="num">ورود</th><th class="num">استاپ فعلی</th><th class="num">قیمت الان</th><th class="num">نتیجه تا الان</th><th>استراتژی</th><th>زمان سیگنال</th></tr></thead><tbody>' + o.map(function (x) {
      var stop = stopNow(x), q = priceOf(x.sym), p = q.live ? q.p : null;
      return '<tr data-x9trade="' + esc(V.replay.books[x.book].id + "|" + x.sym + "|" + x.ts + "|" + x.dir) + '"><td><button type="button" class="sym">' + esc(x.sym) + "</button></td><td>" + side(x.dir) + '</td><td class="num">' + no(px(x.entry)) + '</td><td class="num">' + no(px(stop)) + '</td><td class="num">' + priceCell(q) + '</td><td class="num">' + (!fin(p) || !fin(x.stop_pct) || !fin(stop) ? "–" : x.dir * (p - stop) <= 0 ? pill("از استاپ گذشته", "warn") : R(x.dir * (p / x.entry - 1) / x.stop_pct)) + "</td><td>" + esc(V.replay.books[x.book].name) + INS.base(V, x) + "</td><td>" + T(x.ts) + "</td></tr>";
    }).join("") + '</tbody></table></div><p class="note" style="margin-top:8px">وضعیت باز بودن مربوط به آخرین اجرای موتور است: ' + (V.engine_run_utc ? T(Date.parse(V.engine_run_utc.replace(" ", "T") + "Z")) : "نامعلوم") + ". نتیجه بدون کارمزد و فاندینگ است.</p>";
  }
  var SHORT = { "pat-donchian-sel-h24-v1": "منتخب ۱۰", "squeeze-h24-v1": "فشردگی", "squeeze-manual-h24-v1": "فشردگی دستی", "pat-donchian-h24-v1": "شکست ۲۰ روزه", "pat-macd-h24-v1": "MACD", "drv-funding-h24-v1": "فاندینگ", "squeeze-h24-xau": "طلا", "squeeze-atr1.5-v1": "فشردگی", "squeeze-manual-v1": "فشردگی دستی", "pat-donchian-v1": "شکست ۲۰ روزه", "pat-macd-v1": "MACD", "drv-funding-v1": "فاندینگ", "squeeze-atr1.5-v2-xau": "طلا", "squeeze-c10-v1": "فشردگی", "squeeze-manual-c10-v1": "فشردگی دستی", "pat-donchian-c10-v1": "شکست ۲۰ روزه", "pat-macd-c10-v1": "MACD", "drv-funding-c10-v1": "فاندینگ" };
  var LF = { q: "", book: "", dir: "" }, listed = function () {
    var c = {}, q = LF.q.trim().toUpperCase(); V.every.cols.forEach(function (k, i) { c[k] = i; });
    return V.every.active.map(function (a) { return Object.assign({}, a, { i: a.i.filter(function (n) { var r = V.every.rows[n]; return (!q || r[c.sym].indexOf(q) >= 0) && (!LF.book || r[c.book] === LF.book) && (!LF.dir || r[c.dir] === +LF.dir); }) }); }).filter(function (a) { return a.i.length; });
  };
  var ALL = false, everyRow = function (i) { var o = {}; V.every.cols.forEach(function (c, k) { o[c] = V.every.rows[i][k]; }); return o; };
  /* every decision, click and count belongs to one ledger of the chosen capacity group; the other group is never a substitute. */
  var ledgerOf = function (id) { return BR.bigOn && BR.bigOn() && !GOLDS.test(id) ? bigOf(id) : id; }, bookById = function (id) { return V.replay.books.filter(function (b) { return b.id === id; })[0] || null; };
  var decided = function (x) {
    var ten = ledgerOf(x.book) !== x.book, big = ten ? bookById(ledgerOf(x.book)) : null, d = ten ? x.decision10 : x.decision;
    if (d === null || d === undefined) d = big && fin(big.start_ts) && x.ts < big.start_ts ? "none10" : "nodata";
    return { book: ledgerOf(x.book), dec: d, ts: ten ? x.took10_ts : x.took_ts, entry: ten ? x.took10_entry : x.took_entry, stop: ten ? x.took10_stop : x.took_stop };
  };
  var TALL = 0;
  async function tickers() {
    if (Date.now() - TALL < 50000) return; TALL = Date.now();
    var ses = SES, ctl = new AbortController(), tm = setTimeout(function () { ctl.abort(); }, 15000);
    await BR.syncClock();
    try { var j = await (await fetch("https://www.okx.com/api/v5/market/tickers?instType=SWAP", { signal: ctl.signal, cache: "no-store" })).json(); if (ses !== SES || j.code !== "0") return; j.data.forEach(function (d) { var m = /^(.+)-USDT-SWAP$/.exec(d.instId); if (m) { keep(m[1], d); var bp = +d.bidPx, ap = +d.askPx; if (bp > 0 && ap >= bp) LIQ[m[1]] = { sp: (ap - bp) / (ap + bp) * 2, v: d.volCcy24h * d.last, at: Date.now() }; if (BR.open24) BR.open24(m[1], Number(d.open24h)); TICKT[m[1]] = Date.now(); } }); } catch (e) {} finally { clearTimeout(tm); }
    if (ses === SES && Vstate === "ok") window.V9.live();
  }
  setInterval(function () { if (V && Vstate === "ok" && !document.hidden && !$("tabSig").hidden) window.V9.live(); }, 60000);
  /* the newest open signal of the same coin in the other direction */
  function against(x) {
    var c = V.every.cols, s = c.indexOf("sym"), d = c.indexOf("dir"), a = V.every.active.filter(function (q) { var r = V.every.rows[q.i[0]]; return r[s] === x.sym && r[d] === -x.dir; })[0];
    if (!a) return "";
    var o = everyRow(a.i[0]);
    return '<div class="i1s" title="برای همین ارز سیگنال باز دیگری در جهت مخالف هست">' + (o.dir === 1 ? "لانگ" : "شورت") + " هم باز است: " + esc(SHORT[o.book] || o.book) + "، " + T(o.ts) + "</div>";
  }
  /* thin market: the gap between the best bid and ask, and the turnover of the last 24 hours, both from OKX. Display only; nothing is filtered. */
  var LIQ = {}, SPREAD = 0.0008, TURN = 2e6;
  function liq(sym) {
    var q = LIQ[sym]; if (!q || Date.now() - q.at > 15 * 60000) return "";
    var w = []; if (q.sp > SPREAD) w.push("اسپرد " + fa((q.sp * 100).toFixed(2)) + "٪"); if (q.v < TURN) w.push("حجم ۲۴ ساعت " + fa((q.v / 1e6).toFixed(1)) + " میلیون دلار");
    return w.length ? '<div>' + '<span class="pill warn" title="' + esc("بازار این ارز در OKX کم‌عمق است: " + w.join("، ") + ". ورود و خروج می‌تواند گران‌تر از قیمت سیگنال انجام شود.") + '">کم‌عمق</span></div>' : "";
  }
  function activeHtml() {
    var E = V.every, A = ALL ? listed() : E.active, nm = {}, shown = ALL ? A : A.slice(0, 5); V.replay.books.forEach(function (b, i) { nm[b.id] = { n: b.name, i: i }; });
    if (!A.length) return '<p class="empty">' + (ALL && E.active.length ? "با این فیلتر سیگنالی نیست." : (V.every.start > clock() ? "ثبت سیگنال‌ها از " + T(V.every.start) + " شروع می‌شود." : "سیگنال بازی نیست.")) + "</p>";
    var part = null;
    return '<div class="tbl"' + "" + '><table class="x9t"><thead><tr><th>ارز</th><th>جهت</th><th class="num">ورود</th><th class="num">آخرین قیمت</th><th class="num">فاصله از ورود</th><th class="num">استاپ فعلی</th><th>استراتژی</th><th class="num">حرکت قبلی</th><th class="num">نوسان روزانه</th><th>دفتر</th><th>زمان سیگنال</th></tr></thead><tbody>' + shown.map(function (a) {
      var head = "";
      if (ALL && part !== a.near) { part = a.near; head = '<tr class="x9sep"><td colspan="11">' + (a.near ? "نزدیک نقطهٔ ورود" : "دور از نقطهٔ ورود یا قدیمی‌تر از یک روز") + "</td></tr>"; }
      return head + a.i.map(function (n, m) {
        var x = everyRow(n), q = priceOf(x.sym, x.px, E.through + H), sub = m > 0, G = decided(x), dec = G.dec, none = dec === "none10" || dec === "nodata";
        return '<tr' + (sub ? ' class="x9sub"' : "") + ' data-x9trade="' + esc((none ? "signal:" + x.book : G.book) + "|" + x.sym + "|" + x.ts + "|" + x.dir) + '"><td>' + (sub ? '<button type="button" class="sym" aria-label="' + esc(x.sym) + '، سیگنال دیگر">↳ ' + esc(x.sym) + '</button>' : '<button type="button" class="sym">' + esc(x.sym) + "</button>") + "</td><td>" + side(x.dir) + (a.against && !sub ? against(x) : "") + '</td><td class="num">' + px(x.entry) + '</td><td class="num">' + (sub ? "" : priceCell(q) + liq(x.sym)) + '</td><td class="num">' + (!q.live ? "–" : x.dir * (q.p - x.stop_now) <= 0 ? pill("از استاپ گذشته", "warn") : P(x.dir * (q.p / x.entry - 1) * 100, 2) || "–") + '</td><td class="num">' + no(px(x.stop_now)) + "</td><td>" + esc(SHORT[x.book] || nm[x.book].n) + INS.base(V, Object.assign({}, x, { book: nm[x.book].i })) + '</td><td class="num">' + (U(x.move, 1, " ATR") || "–") + '</td><td class="num">' + N(x.atrp * 100, 1) + "٪</td><td>" + (dec === "taken" ? pill(DEC.taken, "pos") : esc(DEC[dec] || dec)) + (dec === "taken_later" ? '<div class="i1s">' + (fin(G.ts) ? '<button type="button" class="x9lnk" data-x9trade="' + esc(G.book + "|" + x.sym + "|" + G.ts + "|" + x.dir) + '">ورود دفتر: ' + T(G.ts) + "</button><br>" + (fin(G.entry) ? "قیمت " + px(G.entry) + "<br>استاپ اولیه " + no(px(G.stop)) : "داده ناموجود") : "داده ناموجود") + "</div>" : "") + "</td><td>" + T(x.ts) + "</td></tr>";
      }).join("");
    }).join("") + "</tbody></table></div>" + (!ALL && A.length > 5 ? '<div class="x9b" style="margin-top:10px"><button type="button" class="ghost" id="x9all">نمایش همه (' + N(A.length) + ")</button></div>" : "") +
      '<p class="note" style="margin-top:8px">ترتیب: اول سیگنال‌های نزدیک نقطهٔ ورود (حداکثر ' + fa(E.near_h) + " ساعت و یک‌چهارم فاصلهٔ استاپ)، بعد هر کدام که قبل از سیگنال کمتر حرکت کرده و نوسان روزانه‌اش کمتر است. «کم‌عمق» یعنی اسپرد OKX بیشتر از ۰٫۰۸٪ یا حجم ۲۴ ساعت کمتر از ۲ میلیون دلار است. <b>این رتبه‌بندی آزمایشی است.</b> بعضی معیارهای آن در بررسی تاریخی دو خانوادهٔ استراتژی عملکرد بهتری داشته‌اند. برتری ترتیب نهایی در معاملات آینده هنوز اثبات نشده است. قیمتی که بیش از پنج دقیقه از دریافتش گذشته باشد «زنده نیست» و با آن فاصله و استاپ حساب نمی‌شود.</p>";
  }
  function paintActive() {
    var el = $("x9act"); if (!el || Vstate !== "ok" || !V.every) return;
    var sc = el.querySelector(".tbl"), y = sc ? sc.scrollTop : 0; el.innerHTML = activeHtml(); sc = el.querySelector(".tbl"); if (sc) sc.scrollTop = y;
    if ($("x9all")) $("x9all").onclick = function () { BACK = null; LF = { q: "", book: "", dir: "" }; openList(0); };
    paintList();
  }
  /* every open signal in one window; the chart of a row opens in the same window and «بازگشت» returns to the same place. */
  function listHtml() { ALL = true; try { return activeHtml(); } finally { ALL = false; } }
  function paintList() {
    var el = $("x9list"); if (!el || Vstate !== "ok" || !V.every) return;
    var a = document.activeElement, k = a && el.contains(a) && a.closest("[data-x9trade]"), key = k && k.dataset.x9trade, x = el.querySelector(".tbl"), left = x ? x.scrollLeft : 0;
    el.innerHTML = listHtml(); x = el.querySelector(".tbl"); if (x) x.scrollLeft = left;
    if (key) focusRow(el, key, false);
  }
  function focusRow(el, key, show) {
    var t = [].filter.call(el.querySelectorAll("tr[data-x9trade]"), function (q) { return q.dataset.x9trade === key; })[0]; if (!t) return;
    t.querySelector("button").focus({ preventScroll: true }); if (show) { t.classList.add("x9back"); setTimeout(function () { t.classList.remove("x9back"); }, 2500); }
  }
  function openList(top, key) {
    LISTED = null; DSEQ++;
    var ids = V.every.rows.reduce(function (o, r) { o[r[V.every.cols.indexOf("book")]] = 1; return o; }, {}), big = BR.bigOn && BR.bigOn();
    dlg.innerHTML = '<div class="dh"><div class="x9b"><h2 id="x9dt" style="margin:0">همهٔ سیگنال‌های باز</h2>' + '</div><button type="button" class="ghost" data-x="1">بستن</button><div class="x9f" id="x9lf" style="flex:1 0 100%"><label>ارز<input data-l="q" type="search" dir="ltr" placeholder="BTC" value="' + esc(LF.q) + '"></label><label>استراتژی<select data-l="book">' + opt([["", "همه"]].concat(V.replay.books.filter(function (b) { return ids[b.id]; }).map(function (b) { return [b.id, SHORT[b.id] || b.name]; })), LF.book) + '</select></label><label>جهت<select data-l="dir">' + opt([["", "هر دو"], ["1", "لانگ"], ["-1", "شورت"]], LF.dir) + '</select></label></div></div><div class="dc"><div id="x9list"></div></div>';
    dlg.className = "x9big"; if (!dlg.open) dlg.showModal();
    $("x9lf").addEventListener("input", function (e) { var k = e.target.dataset.l; if (k) { LF[k] = e.target.value; paintList(); } });
    paintList(); dlg.scrollTop = top; if (key) focusRow($("x9list"), key, true);
  }
  function everyStat() {
    var E = V.every, c = {}; E.cols.forEach(function (k, i) { c[k] = i; });
    var row = function (n, L) { var K = L.filter(function (r) { return r[c.status] === "closed" && fin(r[c.R]); }), r = K.map(function (q) { return q[c.R]; }), s = r.reduce(function (a, b) { return a + b; }, 0); return "<tr><td>" + n + '</td><td class="num">' + N(L.length) + '</td><td class="num">' + N(L.length - K.length) + '</td><td class="num">' + N(K.length) + '</td><td class="num">' + (K.length ? N(100 * r.filter(function (v) { return v > 0; }).length / K.length) + "٪" : "–") + '</td><td class="num">' + (R(mean(r), 3) || "–") + '</td><td class="num">' + (K.length ? R(s) : "–") + '</td><td class="num">' + (K.length ? R(s - Math.max.apply(null, r)) : "–") + "</td></tr>"; };
    return '<div class="tbl"><table><thead><tr><th>استراتژی</th><th class="num">سیگنال</th><th class="num">باز</th><th class="num">بسته</th><th class="num">برد</th><th class="num">میانگین</th><th class="num">جمع</th><th class="num">جمع بدون بهترین</th></tr></thead><tbody>' + V.replay.books.map(function (b) { var L = E.rows.filter(function (r) { return r[c.book] === b.id; }); return L.length ? row(esc(b.name), L) : ""; }).join("") + '</tbody></table></div><p class="note" style="margin-top:8px">هر سیگنال جداگانه و بدون سقف تعداد دنبال می‌شود، با همان قاعدهٔ خروج موتور، بعد از کارمزد و لغزش و بدون فاندینگ. تا وقتی یک سیگنال باز است، تکرارش دوباره شمرده نمی‌شود. فشردگی و فشردگی دستی از یک سیگنال‌اند و «منتخب ۱۰» بخشی از شکست ۲۰ روزه است، پس جمع کل نوشته نشده است.</p>';
  }
  /* if every signal had been entered, whatever the strategy: each with the same fixed risk */
  function everySum() {
    var E = V.every, c = {}, nm = {}, RISK = 10; E.cols.forEach(function (k, i) { c[k] = i; }); V.replay.books.forEach(function (b) { nm[b.id] = SHORT[b.id] || b.name; });
    var usd = function (v) { return sgn(v, 1, " USDT"); }, add = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); };
    var calc = function (L) {
      var K = L.filter(function (r) { return r[c.status] === "closed" && fin(r[c.R]); }).map(function (r) { return r[c.R]; }), O = L.filter(function (r) { return r[c.status] === "open" && fin(r[c.px]); }).map(function (r) { return r[c.dir] * (r[c.px] / r[c.entry] - 1) / r[c.stop_pct]; });
      return { n: L.length, k: K.length, w: K.filter(function (v) { return v > 0; }).length, ks: add(K), o: O.length, up: O.filter(function (v) { return v > 0; }).length, os: add(O) };
    };
    var row = function (n, s, b) { return "<tr" + (b ? ' style="font-weight:700"' : "") + "><td>" + n + '</td><td class="num">' + N(s.n) + '</td><td class="num">' + N(s.k) + '</td><td class="num">' + (s.k ? N(100 * s.w / s.k) + "٪" : "–") + '</td><td class="num">' + (s.k ? usd(s.ks * RISK) : "–") + '</td><td class="num">' + N(s.o) + '</td><td class="num">' + N(s.up) + '</td><td class="num">' + (s.o ? usd(s.os * RISK) : "–") + '</td><td class="num">' + (usd((s.ks + s.os) * RISK) || "–") + "</td></tr>"; };
    var all = E.rows.filter(function (r) { return !/^squeeze-manual|-sel-/.test(r[c.book]); }), S = calc(all);
    return '<h2>اگر همهٔ سیگنال‌ها را وارد می‌شدیم</h2><div class="tbl"><table><thead><tr><th>استراتژی</th><th class="num">سیگنال</th><th class="num">بسته</th><th class="num">برد بسته‌ها</th><th class="num">سود بسته‌ها</th><th class="num">باز</th><th class="num">باز در سود</th><th class="num">سود بازها تا الان</th><th class="num">جمع</th></tr></thead><tbody>' + V.replay.books.map(function (b) { var L = E.rows.filter(function (r) { return r[c.book] === b.id; }); return L.length ? row(esc(nm[b.id]) + (/^squeeze-manual|-sel-/.test(b.id) ? ' <span class="note">در جمع نیست</span>' : ""), calc(L)) : ""; }).join("") + row("جمع همه", S, true) + "</tbody></table></div>" +
      '<p class="note" style="margin-top:8px">فرضی است: هر سیگنال از ' + T(E.start) + ' با ' + fa(RISK) + " دلار ریسک و بدون سقف تعداد. الان " + N(S.o) + " معاملهٔ هم‌زمان باز می‌شد، یعنی " + N(S.o * RISK) + " دلار ریسک هم‌زمان؛ با یک حساب ۱۰۰۰ دلاری شدنی نیست. بسته‌ها بعد از کارمزد و لغزش و بدون فاندینگ‌اند؛ بازها قیمت آخرین ساعت موتور است و هزینهٔ خروج ندارد. فشردگی دستی همان سیگنال‌های فشردگی است و «منتخب ۱۰» بخشی از شکست ۲۰ روزه؛ این دو دوباره جمع نشده‌اند.</p>" +
      '<p class="note">در روزهای اول، بسته‌ها بیشتر ضررند: معاملهٔ بازنده تا ۷۲ ساعت بسته می‌شود ولی برنده باز می‌ماند. برای قضاوت ستون «جمع» را ببین، نه فقط برد بسته‌ها.</p>';
  }
  var SPL = "", CUTS = null;
  function groupsOf(x) {
    var b = (V.every.btc7_at || {})[x.ts], w = fin(b) ? b * x.dir : null, h = new Date(x.ts).getUTCHours();
    return { btc: w === null ? null : w > 0.03 ? 0 : w < -0.03 ? 2 : 1, vol: !fin(x.atrp) ? null : x.atrp < 0.05 ? 0 : x.atrp <= 0.08 ? 1 : 2, hour: h >= 8 && h <= 22 ? 0 : 1, dir: x.dir === 1 ? 0 : 1 };
  }
  var clockOf = function (h) { var d = new Date(); d.setUTCHours(h, 0, 0, 0); var o = parts(d.getTime()); return fa(o.hour + ":" + o.minute); };
  var resCell = function (L) { return '<td class="num">' + N(L.length) + '</td><td class="num">' + (L.length ? N(100 * L.filter(function (v) { return v > 0; }).length / L.length) + "٪" : "–") + '</td><td class="num">' + (R(mean(L), 3) || "–") + (L.length ? few(L.length) : "") + "</td>"; };
  var splPick = function () { return '<div class="x9f" style="margin-bottom:12px"><label>استراتژی<select data-spl="1">' + opt([["", "همه، بدون فشردگی دستی و منتخب"]].concat(V.replay.books.map(function (b) { return [b.id, SHORT[b.id] || b.name]; })), SPL) + "</select></label></div>"; };
  var splHas = function (id) { return SPL ? id === SPL : !/^squeeze-manual|-sel-/.test(id); };
  function splitHtml() {
    var E = V.every, taken = rows().map(rowOf).filter(function (x) { return x.src === "book" && x.status === "closed" && fin(x.R) && splHas(V.replay.books[x.book].id); }), all = E.rows.map(function (r, i) { return everyRow(i); }).filter(function (x) { return x.status === "closed" && fin(x.R) && splHas(x.book); });
    var G = [["btc", "حرکت ۷ روزهٔ بیت‌کوین نسبت به جهت سیگنال", ["هم‌جهت (بیش از ۳٪)", "خنثی", "خلاف جهت (بیش از ۳٪)"]], ["vol", "نوسان روزانهٔ ارز (ATR)", ["کمتر از ۵٪", "۵ تا ۸٪", "بیشتر از ۸٪"]], ["hour", "ساعت سیگنال", ["ساعت‌های قبلی، " + clockOf(8) + " تا " + clockOf(23), "ساعت‌های تازه، " + clockOf(23) + " تا " + clockOf(8)]], ["dir", "جهت", ["لانگ", "شورت"]]];
    var by = function (L, k, i) { return L.filter(function (x) { return groupsOf(x)[k] === i; }).map(function (x) { return x.R; }); };
    return splPick() + '<div class="tbl"><table><thead><tr><th rowspan="2">گروه</th><th colspan="3">ورودهای دفتر، بسته‌شده</th><th colspan="3">همهٔ سیگنال‌ها، بسته‌شده</th></tr><tr><th class="num">تعداد</th><th class="num">برد</th><th class="num">میانگین</th><th class="num">تعداد</th><th class="num">برد</th><th class="num">میانگین</th></tr></thead><tbody>' +
      G.map(function (g) { return '<tr class="x9sep"><td colspan="7">' + g[1] + "</td></tr>" + g[2].map(function (n, i) { return "<tr><td>" + n + "</td>" + resCell(by(taken, g[0], i)) + resCell(by(all, g[0], i)) + "</tr>"; }).join(""); }).join("") + "</tbody></table></div>" +
      '<p class="note" style="margin-top:8px">فقط توصیفی است و هیچ سیگنالی با آن فیلتر نمی‌شود. نتیجه‌ها بعد از کارمزد و لغزش و بدون فاندینگ‌اند. سیگنال‌های هم‌زمان به هم وابسته‌اند، پس با کمتر از ۳۰ معامله در هر گروه نتیجه‌ای نگیر. «همهٔ سیگنال‌ها» مسیر فرضی است، نه سود قابل‌تحقق.</p>';
  }
  function rejectHtml() {
    var g = {}, E = V.every; E.rows.forEach(function (r, i) { var x = everyRow(i); if (!splHas(x.book)) return; var d = decided(x).dec, k = d === "taken_later" ? "taken_later" : d; (g[k] = g[k] || []).push(x); });
    var row = function (n, L, b) { var K = L.filter(function (x) { return x.status === "closed" && fin(x.R); }).map(function (x) { return x.R; }), s = K.reduce(function (a, v) { return a + v; }, 0); return "<tr" + (b ? ' style="font-weight:700"' : "") + "><td>" + n + '</td><td class="num">' + N(L.length) + '</td><td class="num">' + N(L.length - K.length) + "</td>" + resCell(K) + '<td class="num">' + (K.length ? R(s) : "–") + "</td></tr>"; };
    var ks = Object.keys(g).filter(function (k) { return k !== "taken" && k !== "taken_later"; }).sort(function (a, b) { return g[b].length - g[a].length; }), rej = ks.reduce(function (a, k) { return a.concat(g[k]); }, []);
    return splPick() + '<div class="tbl"><table><thead><tr><th>تصمیم دفتر</th><th class="num">سیگنال</th><th class="num">باز</th><th class="num">بسته</th><th class="num">برد</th><th class="num">میانگین</th><th class="num">جمع</th></tr></thead><tbody>' + row("گرفته شد", g.taken || [], true) + (g.taken_later ? row(esc(DEC.taken_later), g.taken_later) : "") + ks.map(function (k) { return row(esc(DEC[k] || k), g[k]); }).join("") + row("همهٔ ردشده‌ها", rej, true) + "</tbody></table></div>" +
      '<p class="note" style="margin-top:8px">نشان می‌دهد اگر سیگنال ردشده به‌تنهایی و با همان قاعدهٔ خروج دنبال می‌شد چه نتیجه‌ای می‌داد. تکرار یک سیگنال باز دوباره شمرده نمی‌شود. جمع این ستون با یک حساب ۱۰۰۰ دلاری شدنی نیست، چون همه هم‌زمان جا نمی‌شوند.</p>';
  }
  document.addEventListener("change", function (e) { if (!e.target.dataset || !e.target.dataset.spl) return; SPL = e.target.value; if ($("x9split")) $("x9split").innerHTML = splitHtml(); if ($("x9rej")) $("x9rej").innerHTML = rejectHtml(); });
  function renderSignals() {
    var el = $("x9body"); if (!el || $("tabSig").hidden) return;
    if (Vstate === "none") { loadView(); return; }
    if (Vstate !== "ok") { el.innerHTML = '<section class="card"><h2>سیگنال‌ها</h2><p class="empty">' + (Vstate === "loading" ? "در حال خواندن سیگنال‌ها…" : Vstate === "missing" ? "فایل سیگنال‌ها هنوز منتشر نشده است." : "خواندن فایل سیگنال‌ها ناموفق بود. «به‌روزرسانی» را بزن.") + "</p></section>"; return; }
    var B = V.replay.books, decs = {}, he = healthHtml();
    rows().forEach(function (r) { decs[r[V.replay.cols.indexOf("decision")]] = 1; });
    var seg = function (v, t) { return '<button type="button" class="ghost" data-dec="' + v + '" aria-pressed="' + (F.dec === v) + '">' + t + "</button>"; };
    var oldBox = document.querySelector("#x9act .tbl"), oldTop = oldBox ? oldBox.scrollTop : 0;
    sysStatus();
    el.innerHTML = '<section class="card"><div class="x9h"><h2>سیگنال‌های باز' + (V.every ? ' <span class="note">' + N(V.every.active.length) + " ارز و جهت</span>" : "") + "</h2></div>" + (V.every ? '<div id="x9act"></div>' : '<div id="x9open">' + openHtml() + "</div>") + "</section>" + (V.every ? fold("open", "معاملات باز دفترها", '<div id="x9open">' + openHtml() + "</div>") + fold("every", "نتیجهٔ همهٔ سیگنال‌های دورهٔ جدید", everyStat()) + fold("split", "نتیجهٔ ورودها به تفکیک شرایط بازار", '<div id="x9split">' + splitHtml() + "</div>") + fold("rejres", "نتیجهٔ سیگنال‌های ردشده به تفکیک دلیل", '<div id="x9rej">' + rejectHtml() + "</div>") : "") + '<section class="card"><div class="x9h"><h2>سیگنال‌های اخیر</h2><div class="x9b">' + seg("taken", "ورودها") + seg("rej", "ردشده‌ها") + seg("", "همه") + '<button type="button" class="ghost" id="x9more" aria-pressed="' + more + '">فیلتر</button></div></div><div id="x9flt"' + (more ? "" : " hidden") + '><div class="x9f" style="margin-bottom:14px">' +
      "<label>استراتژی<select data-f=\"book\">" + opt([["", "همه"]].concat(B.map(function (b, i) { return [i, b.name + " (" + fa(b.signals) + ")"]; }).filter(function (o) { var b = B[o[0]]; return GOLDS.test(b.id) || !B.some(function (q) { return q.capacity_of; }) || !!b.capacity_of === !!(BR.bigOn && BR.bigOn()); })), F.book) + '</select></label><label>ارز<input data-f="q" type="search" dir="ltr" placeholder="BTC" value="' + esc(F.q) + '"></label><label>جهت<select data-f="dir">' + opt([["", "هر دو"], ["1", "لانگ"], ["-1", "شورت"]], F.dir) + '</select></label><label>تصمیم<select data-f="dec">' +
      opt([["", "همه"], ["rej", "همهٔ ردها"]].concat(Object.keys(decs).sort().map(function (d) { return [d, DEC[d] || d]; })), F.dec) + '</select></label><label>نتیجه<select data-f="res">' + opt([["", "همه"], ["win", "سود"], ["loss", "ضرر یا صفر"], ["open", "باز"], ["none", "بدون مسیر محاسبه‌شده"]], F.res) + '</select></label><label>منبع مسیر<select data-f="src">' + opt([["", "هر دو"], ["book", "فقط دفتر"], ["alone", "فقط فرضی"]], F.src) + '</select></label><label>از روز<input data-f="from" type="date" value="' + F.from + '"></label><label>تا روز<input data-f="to" type="date" value="' + F.to + '"></label><label>ترتیب<select data-f="sort">' +
      opt([["new", "جدیدترین"], ["old", "قدیمی‌ترین"], ["best", "بیشترین R"], ["worst", "کمترین R"]], F.sort) + '</select></label><div class="x9b"><button type="button" class="ghost" id="x9clr">پاک‌کردن</button><button type="button" class="ghost" id="x9csv">خروجی CSV</button></div></div></div><div class="tbl" id="x9rows"></div><div class="x9p" id="x9pg"></div></section>' +
      fold("stat", "آمار همین فهرست", '<div class="x9k" id="x9kpi"></div><p class="note" style="margin-top:10px">نتیجه‌ها بدون فاندینگ‌اند. مسیر «فرضی» یعنی سیگنال رد شده و جداگانه محاسبه شده است؛ در میانگین دفتر نیامده و جمعش سود قابل‌تحقق نیست.</p>') + fold("exec", "قیمت واقعی لحظهٔ تصمیم و مقایسهٔ کوکوین", '<div id="x9exec"></div>') + fold("health", "سلامت موتور", he.html, he.warn ? pill("نیاز به توجه", "warn") : "");
    hubTable(); drawExec(); paintActive(); if (oldTop && document.querySelector("#x9act .tbl")) document.querySelector("#x9act .tbl").scrollTop = oldTop; tickers();
    $("x9flt").addEventListener("input", function (e) { var k = e.target.dataset.f; if (k) { F[k] = e.target.value; page = 0; hubTable(); if (k === "dec") el.querySelectorAll("[data-dec]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.dec === F.dec)); }); } });
    el.querySelectorAll("[data-dec]").forEach(function (b) { b.onclick = function () { F.dec = b.dataset.dec; page = 0; renderSignals(); }; });
    $("x9more").onclick = function () { more = !more; $("x9flt").hidden = !more; this.setAttribute("aria-pressed", String(more)); };
    $("x9clr").onclick = function () { F = F0(); F.dec = ""; page = 0; renderSignals(); };
    $("x9csv").onclick = function () { saveCsv("Claude_signals_" + dayT(Date.now()) + ".csv", ["book", "symbol", "direction", "signal_utc", "decision", "model_price", "lag_min", "path", "status", "exit_utc", "exit_reason", "R_ex_funding", "R_net"], hits.map(function (x) { return [B[x.book].id, x.sym, x.dir === 1 ? "long" : "short", new Date(x.ts).toISOString(), x.decision, x.entry, x.lag_min, x.src === "alone" ? "hypothetical" : x.src, x.status, fin(x.exit_ts) ? new Date(x.exit_ts).toISOString() : null, x.reason, x.R, x.R_net]; })); };
  }
  document.addEventListener("toggle", function (e) { var k = e.target.dataset && e.target.dataset.fold; if (k) OPEN[k] = e.target.open; }, true);
  function fillPaths() {
    if (!V.every) return;
    var c = {}, e = {}, at = {}; V.replay.cols.forEach(function (k, i) { c[k] = i; }); V.every.cols.forEach(function (k, i) { e[k] = i; });
    V.every.rows.forEach(function (r) { at[[r[e.book], r[e.ts], r[e.sym], r[e.dir]].join("|")] = r; });
    V.replay.rows.forEach(function (r) { var q = r[c.src] === null && at[[V.replay.books[r[c.book]].capacity_of || V.replay.books[r[c.book]].id, r[c.ts], r[c.sym], r[c.dir]].join("|")]; if (q) { r[c.src] = "alone"; ["status", "exit_ts", "exit_px", "reason", "R", "stop_pct"].forEach(function (k) { r[c[k]] = q[e[k]]; }); } });
  }
  function loadView() { if (!V) { Vstate = "loading"; renderSignals(); } return BR.sync(); }
  async function accept(v, st, quiet) {
    var ses = SES;
    Vstate = v ? "ok" : st; V = v; if (V) fillPaths(); sysStatus();
    renderSignals(); if (!quiet || !$("x9btc") || $("x9btc").hidden) renderBtc(); renderGold(); renderNews();
    var lr = null; try { lr = await BR.fetchEnc("squeeze_live.enc.json"); } catch (e) {} if (ses !== SES || V !== v) return;
    LIVE_RUN = lr && typeof lr.engine_run_utc === "string" ? lr.engine_run_utc.slice(0, 16).replace("T", " ") : null; sysStatus();
    if (v && window.X9_DEMO && !DEMO) { try { var d = await window.X9_DEMO(); if (ses !== SES) return; DEMO = d; drawExec(); } catch (e) {} }
  }

  async function coinList(sym, box) {
    var ses = SES, l = await marksOf(sym, "", false), n = l.length; if (ses !== SES || !$(box)) return;
    l = l.slice(0, 8);
    $(box).innerHTML = l.length ? '<div class="tbl"><table class="x9t"><thead><tr><th>زمان</th><th>استراتژی</th><th>جهت</th><th>تصمیم</th><th class="num">نتیجهٔ دفتر</th></tr></thead><tbody>' + l.map(function (q) { var x = q.row; return '<tr data-x9trade="' + esc(V.replay.books[x.book].id + "|" + sym + "|" + x.ts + "|" + x.dir) + '"><td>' + T(q.t) + "</td><td>" + esc(q.name) + "</td><td>" + side(q.d) + "</td><td>" + pill(esc(q.dec), q.kind === "in" ? "pos" : "") + '</td><td class="num">' + (R(q.R) || "–") + "</td></tr>"; }).join("") + "</tbody></table></div>" : '<p class="empty">موتور هنوز روی این نماد سیگنالی نداده است.</p>';
  }
  var goldShut = function (t) { var d = new Date(t), w = d.getUTCDay(), h = d.getUTCHours(); return w === 5 && h >= 21 || w === 6 || w === 0 && h < 22; };
  async function renderGold() {
    var el = $("tabGold"); if (!el || el.hidden) return;
    if (Vstate === "none") loadView();
    if (Vstate !== "ok") { el.innerHTML = '<section class="card"><h2>طلا</h2><p class="empty">' + (Vstate === "loading" || Vstate === "none" ? "در حال آماده‌کردن…" : "فایل سیگنال‌ها در دسترس نیست.") + "</p></section>"; return; }
    if (el.querySelector("#x9gc canvas")) return;
    var A = V.ability && V.ability.ok ? V.ability.books.filter(function (b) { return b.id === GOLD; })[0] : null, s0 = startOf(GOLD), now = clock(), note = [];
    if (s0 && now < s0 + H) note.push('<p class="x9n">دفتر تازهٔ طلا از ' + T(s0) + " شروع به ثبت سیگنال می‌کند.</p>");
    if (goldShut(now)) note.push('<p class="x9n">بازار جهانی طلا بسته است (جمعه ۲۱ تا یکشنبه ۲۲ به وقت UTC). این ساعت‌ها وارد قاعده نمی‌شوند.</p>');
    el.innerHTML = '<section class="card"><div class="x9h"><h2>آخرین سیگنال‌های موتور روی طلا</h2><div class="x9b"><span class="note" id="x9gp"></span>' + (A ? (A.why.length ? pill("مشکل دارد", "neg") : pill("آمادهٔ سیگنال", "pos")) : pill("وضعیت نامعلوم", "warn")) + '<button type="button" class="ghost" id="x9gshow">نمایش نمودار</button></div></div>' + (note.length ? '<div style="display:grid;gap:8px;margin-bottom:12px">' + note.join("") + "</div>" : "") + '<div id="x9gc" hidden></div><div id="x9glist"></div>' +
      '<p class="note" style="margin-top:10px">نماد: XAU-USDT-SWAP در OKX. طلا کم‌سیگنال است؛ در آزمون گذشته حدود ۵۸ معامله در سال داشت و شاهد سوددهی‌اش هنوز ضعیف است.</p></section>';
    $("x9gshow").onclick = async function () {
      var c = $("x9gc"), on = c.hidden, ses = SES; c.hidden = !on; $("x9glist").hidden = on; this.textContent = on ? "بستن نمودار" : "نمایش نمودار"; if (!on) { c.innerHTML = ""; return; }
      c.innerHTML = '<p class="empty">در حال گرفتن کندل‌های طلا از OKX…</p>';
      var end = Math.floor(Date.now() / H) * H - H, r; try { r = await candles("XAU", end - 1150 * H, end); } catch (e) { r = { bars: new Map() }; }
      if (ses !== SES || !c.isConnected || c.hidden) return;
      if (!r.bars.size) { c.innerHTML = '<p class="x9n w">OKX در دسترس نبود. نمودار را ببند و دوباره باز کن.</p>'; return; }
      c.innerHTML = chartHtml(4, false); pastSignals(c, Chart(c, r.bars, { tf: 4, size: 130, mid: end - 240 * H }), "XAU");
    };
    coinList("XAU", "x9glist");
    var ses2 = SES, p = await ticker("XAU"); if (ses2 === SES && $("x9gp")) $("x9gp").innerHTML = p ? "قیمت " + px(p) : "";
  }

  function renderNews() { var el = $("tabNews"); if (!el || el.hidden) return; if (Vstate === "none") loadView(); INS.draw(el, V, Vstate); }
  var bToken = 0;
  async function renderBtc() {
    var el = $("tabBtc"); if (!el || el.hidden) return;
    if (Vstate === "none") loadView();
    var tk = ++bToken, st, m;
    if (!el.innerHTML) el.innerHTML = '<section class="card"><h2>بیت‌کوین</h2><p class="empty">در حال آماده‌کردن…</p></section>';
    try { st = await base(); m = await seedBars("BTC"); } catch (e) { el.innerHTML = '<section class="card"><h2>بیت‌کوین</h2><p class="empty">کندل‌ها در دسترس نیست. «به‌روزرسانی» را بزن.</p></section>'; return; }
    if (tk !== bToken) return;
    var ks = Array.from(m.keys()).sort(function (a, b) { return a - b; }), n = ks.length, last = ks[n - 1], at = function (h) { var b = m.get(last - h * H); return b ? b[3] : null; }, p0 = at(0), ch = function (h) { var a = at(h); return a ? (p0 / a - 1) * 100 : null; };
    var win = function (h) { return ks.filter(function (t) { return t > last - h * H; }).map(function (t) { return m.get(t); }); }, hl = function (h) { var w = win(h); return [Math.min.apply(null, w.map(function (b) { return b[2]; })), Math.max.apply(null, w.map(function (b) { return b[1]; }))]; };
    var vol = function (end) { var r = []; for (var i = 0; i < 168; i++) { var a = m.get(end - i * H), b = m.get(end - (i + 1) * H); if (a && b) r.push(Math.log(a[3] / b[3])); } if (r.length < 160) return null; var u = mean(r); return Math.sqrt(r.reduce(function (s, v) { return s + (v - u) * (v - u); }, 0) / (r.length - 1)) * Math.sqrt(24) * 100; };
    var v0 = vol(last), vh = []; for (var d = 1; d <= 90; d++) { var q = vol(last - d * 24 * H); if (q !== null) vh.push(q); }
    var rank = v0 !== null && vh.length >= 30 ? 100 * vh.filter(function (x) { return x < v0; }).length / vh.length : null, sum = function (h, off) { var s = 0; for (var i = 0; i < h; i++) { var b = m.get(last - (off + i) * H); if (!b) return null; s += b[4]; } return s; };
    var v24 = sum(24, 0), v30 = sum(720, 24), days = []; for (var i2 = 0; i2 < 50; i2++) days.push(at(i2 * 24));
    var ma = function (k) { var a = days.slice(0, k); return a.every(fin) ? mean(a) : null; }, m20 = ma(20), m50 = ma(50), w = hl(168), mo = hl(720), c7 = ch(168), state = btcState(c7);
    var trend = m20 && m50 ? (p0 > m20 && m20 > m50 ? ["صعودی", "pos", "قیمت بالای میانگین ۲۰ روزه و آن بالای ۵۰ روزه"] : p0 < m20 && m20 < m50 ? ["نزولی", "neg", "قیمت پایین میانگین ۲۰ روزه و آن پایین ۵۰ روزه"] : ["بدون روند روشن", "", "ترتیب قیمت و دو میانگین هم‌جهت نیست"]) : null;
    var same = 0, tot = 0, rel = []; st.syms.forEach(function (s) { if (s === "BTC") return; var c = st.S[s].c, i = st.n - 1, a = c[i], b = c[i - 24]; if (fin(a) && fin(b)) { var r = (a / b - 1) * 100; tot++; if (r * ch(24) > 0) same++; rel.push(r); } });
    var co = BR.coins().filter(function (c) { return c.sym === "BTC"; })[0], dv = co && co.d || {};
    var lv = function (name, p) { return "<tr><td>" + name + '</td><td class="num">' + px(p) + '</td><td class="num">' + P((p / p0 - 1) * 100) + "</td></tr>"; };
    if (el.querySelector("#x9btc canvas")) return;
    var top = '<div class="x9k" style="margin-bottom:14px">' + kpi("قیمت آخرین کندل", px(p0), "بسته‌شده در " + T(last + H)) + kpi("وضعیت ۷ روزه", state ? (state === "up" ? '<span class="pos">صعودی</span>' : state === "down" ? '<span class="neg">نزولی</span>' : "خنثی") : null, "تغییر " + (P(c7) || "") + " · مرز ±۳٪") +
      kpi("نوسان روزانه", v0 === null ? null : N(v0, 1) + "٪", rank === null ? "تاریخچهٔ کافی نیست" : "بالاتر از " + N(rank) + "٪ از ۹۰ روز گذشته") + kpi("روند", trend ? '<span class="' + trend[1] + '">' + trend[0] + "</span>" : null, trend ? trend[2] : "تاریخچهٔ کافی نیست") + "</div>";
    var W20 = win(480), up20 = W20.length >= 432 ? Math.max.apply(null, W20.map(function (b) { return b[1]; })) : null, dn20 = up20 === null ? null : Math.min.apply(null, W20.map(function (b) { return b[2]; })), d1 = hl(24), wide = (d1[1] - d1[0]) / p0, q20 = BR.sqQ ? BR.sqQ("BTC") : null, st4 = INS.structure ? INS.structure(m, last + H) : null;
    var say = [trend ? "روند روزانه " + (trend[1] === "pos" ? "صعودی" : trend[1] === "neg" ? "نزولی" : "بدون جهت روشن") + " است" : null, st4 ? "ساختار ۴ ساعته " + (st4.trend === 1 ? "صعودی" : st4.trend === -1 ? "نزولی" : "بدون جهت روشن") + " است" : null, tot ? N(100 * same / tot) + "٪ ارزها در ۲۴ ساعت هم‌جهت بیت‌کوین حرکت کرده‌اند" : null].filter(Boolean).join("؛ ");
    var far = function (p, d) { return px(p) + ' <span class="note">' + N(Math.max(0, d * (p / p0 - 1)) * 100, 1) + "٪ فاصله</span>"; };
    el.innerHTML = '<section class="card"><h2>بیت‌کوین الان</h2><p style="margin:0 0 12px">' + say + ".</p>" + top + '<div class="grid2"><section class="card"><h3>تغییر و سطح‌ها</h3><div class="tiles" style="margin-bottom:12px;grid-template-columns:repeat(auto-fit,minmax(118px,1fr))">' +
      [["۲۴ ساعت", 24], ["۷ روز", 168], ["۳۰ روز", 720], ["۹۰ روز", 2160]].map(function (x) { return '<div class="tile"><span class="k">' + x[0] + '</span><span class="v">' + no(P(ch(x[1]))) + "</span></div>"; }).join("") + '</div><table><thead><tr><th>سطح</th><th class="num">قیمت</th><th class="num">فاصله</th></tr></thead><tbody>' + lv("سقف ۳۰ روز", mo[1]) + lv("سقف ۷ روز", w[1]) + (m20 ? lv("میانگین ۲۰ روزه", m20) : "") + (m50 ? lv("میانگین ۵۰ روزه", m50) : "") + lv("کف ۷ روز", w[0]) + lv("کف ۳۰ روز", mo[0]) + '</tbody></table><p class="note" style="margin-top:8px">بیشترین و کمترین قیمت ثبت‌شده‌اند، نه حمایت و مقاومت تأییدشده.</p></section>' +
      '<section class="card"><h3>جریان بازار</h3>' + cells([["حجم ۲۴ ساعت", v24 === null ? null : N(v24 / 1e9, 2) + " میلیارد"], ["نسبت به میانگین ۳۰ روز", v24 && v30 ? N(v24 / (v30 / 30), 2) + " برابر" : null], ["ارزهای هم‌جهت در ۲۴ ساعت", tot ? N(100 * same / tot) + "٪ از " + N(tot) : null], ["میانهٔ تغییر بقیهٔ ارزها", P(med(rel))], ["فاندینگ", fin(dv.funding) ? sgn(dv.funding, 4, "٪") : null], ["پوزیشن باز", fin(dv.oi) ? N(dv.oi / 1e9, 2) + " میلیارد" : null], ["تغییر پوزیشن باز، ۲۴ ساعت", P(dv.oi_chg24)], ["نسبت لانگ به شورت حساب‌ها", fin(dv.ls_acct) ? N(dv.ls_acct, 2) : null]]) +
      '<p class="note" style="margin-top:8px">چهار عدد آخر از آخرین Collect Hourly است و لحظه‌ای نیست. فاندینگ مثبت یعنی لانگ‌ها به شورت‌ها پول می‌دهند. نسبت بالای ۱ یعنی حساب‌های لانگ بیشترند.</p></section></div><section class="card" style="margin-top:14px"><h3>موتور برای بیت‌کوین منتظر چیست</h3>' + cells([["شکست ۲۰ روزه، لانگ", up20 === null ? null : "بسته شدن بالای " + far(up20, 1)], ["شکست ۲۰ روزه، شورت", dn20 === null ? null : "بسته شدن زیر " + far(dn20, -1)], ["فشردگی", !fin(q20) ? null : wide <= q20 ? pill("محدوده فشرده است", "pos") + ' <span class="note">لبه‌ها ' + px(d1[0]) + " و " + px(d1[1]) + "</span>" : pill("فشرده نیست")], ["پهنای ۲۴ ساعت", N(100 * wide, 1) + "٪" + (fin(q20) ? ' <span class="note">حد فشردگی ' + N(100 * q20, 1) + "٪</span>" : "")], ["سقف مهم ۴ ساعته", st4 ? px(st4.high) : null], ["کف مهم ۴ ساعته", st4 ? px(st4.low) : null], ["آخرین رویداد ۴ ساعته", st4 ? (st4.event ? "شکست " + (st4.event.slice(-1) === "+" ? "سقف" : "کف") : "شکستی نبود") : null], ["ساعت ورود موتور", "همهٔ ساعت‌ها"]]) + '<p class="note" style="margin-top:8px">شرط شروع سیگنال است، نه پیش‌بینی و نه مجوز ورود. در شکست ۲۰ روزه فقط اولین کندلی که بیرون بسته شود سیگنال می‌سازد. دفتر هم باید جای خالی داشته باشد.</p></section><div id="x9bs" style="margin-top:14px"></div>' + '</section>' +
      '<section class="card" style="margin-top:14px"><div class="x9h"><h2>آخرین سیگنال‌های موتور روی بیت‌کوین</h2><div class="x9b"><span class="note">قیمت <span id="x9bp">' + px(p0) + "</span> · ۷ روز " + (P(c7) || "–") + '</span><button type="button" class="ghost" id="x9bshow">نمایش نمودار</button></div></div><div id="x9btc" hidden></div><div id="x9blist"></div></section>';
    $("x9bshow").onclick = function () {
      var c = $("x9btc"), on = c.hidden; c.hidden = !on; $("x9blist").hidden = on; this.textContent = on ? "بستن نمودار" : "نمایش نمودار"; if (!on) { c.innerHTML = ""; return; }
      c.innerHTML = chartHtml(4, false); pastSignals(c, Chart(c, m, { tf: 4, size: 130, mid: last - 240 * H }), "BTC");
    };
    if (Vstate === "ok") coinList("BTC", "x9blist");
    byState(m);
  }
  function byState(m) {
    var el = $("x9bs"); if (!el) return;
    if (Vstate !== "ok") { el.innerHTML = "<h3>سیگنال‌های فشردگی در هر وضعیت بیت‌کوین</h3><p class=\"empty\">" + (Vstate === "loading" ? "در حال خواندن…" : "فایل سیگنال‌ها در دسترس نیست.") + "</p>"; return; }
    var g = {}, skip = 0;
    V.replay.rows.map(rowOf).forEach(function (x) { if (V.replay.books[x.book].id !== SQ || x.src !== "book" && x.src !== "alone" || x.status !== "closed" || !fin(x.R)) return; var a = m.get(x.ts - H), b = m.get(x.ts - 169 * H); if (!a || !b) { skip++; return; } var k = btcState((a[3] / b[3] - 1) * 100) + "|" + x.dir; (g[k] = g[k] || { book: [], alone: [] })[x.src].push(x.R); });
    var cell = function (a) { return a.length ? R(mean(a), 3) + ' <span class="note">' + N(a.length) + "</span>" + few(a.length) : "–"; };
    el.innerHTML = '<h3>سیگنال‌های فشردگی در هر وضعیت بیت‌کوین</h3><div class="tbl"><table><thead><tr><th>بیت‌کوین در لحظهٔ سیگنال</th><th>جهت</th><th>میانگین معاملات دفتر · تعداد</th><th>میانگین مسیرهای فرضی · تعداد</th></tr></thead><tbody>' + ["up", "flat", "down"].map(function (s) { return [1, -1].map(function (d) { var x = g[s + "|" + d] || { book: [], alone: [] }; return "<tr><td>" + stateFa(s) + "</td><td>" + side(d) + "</td><td>" + cell(x.book) + "</td><td>" + cell(x.alone) + "</td></tr>"; }).join(""); }).join("") +
      '</tbody></table></div><p class="note" style="margin-top:8px">فقط توصیفی است و هیچ سیگنالی با آن فیلتر نمی‌شود. مسیرهای فرضی هم‌زمان و به هم وابسته‌اند، پس تعداد مؤثرشان بسیار کمتر است.' + (skip ? " " + N(skip) + " سیگنال به‌خاطر نبود کندل کنار گذاشته شد." : "") + "</p>";
  }

  document.addEventListener("click", function (e) {
    var t = e.target, a = t.closest("#x9rows tr[data-i]"), b = t.closest("#x9exec tr[data-x]"), p = t.closest("#x9pg [data-p]"), k = t.closest("[data-x9trade]"), q = t.closest("[data-x9live]"), c = t.closest("[data-x9coin]");
    var g = t.closest("[data-go9]");
    if (t.closest("[data-back]") && LISTED) { openList(LISTED.top, LISTED.key); return; }
    if (k && k.closest("#x9list")) LISTED = { top: dlg.scrollTop, key: k.closest("tr").dataset.x9trade };
    else if (a || b || k) BACK = a || b || k.closest("tr");
    if (g) openSignal(hits[+g.dataset.go9], +g.dataset.go9);
    else if (a) openSignal(hits[+a.dataset.i], +a.dataset.i);
    else if (b) openExec(b.dataset.x);
    else if (p) { page += +p.dataset.p; hubTable(); $("x9rows").scrollIntoView({ block: "start" }); }
    else if (k) openTrade(k.dataset.x9trade);
    else if (q) openLive(+q.dataset.x9live);
    else if (c) openDialog("", "", c.dataset.x9coin, null, Date.now() - 60 * H, 100);
  });
  async function openTrade(key) {
    if (Vstate === "none") await loadView();
    if (Vstate !== "ok") return;
    if (key.indexOf("signal:") === 0) { openPlain(key.slice(7)); return; }
    var p = key.split("|"), i = V.replay.books.findIndex(function (b) { return b.id === p[0]; }), c = V.replay.cols, r = V.replay.rows.filter(function (x) { return x[c.indexOf("book")] === i && x[c.indexOf("sym")] === p[1] && x[c.indexOf("ts")] === +p[2] && x[c.indexOf("dir")] === +p[3]; })[0];
    if (r) openSignal(rowOf(r));
    else openDialog("", '<p class="x9n w">این ردیف در دفتر انتخاب‌شده پیدا نشد. دادهٔ دفتر دیگر به‌جایش نشان داده نمی‌شود.</p>', p[1], null, +p[2], 72);
  }
  /* the signal itself, without any trade or decision: used when the chosen ledger holds no row for it. */
  function openPlain(key) {
    var p = key.split("|"), n = V.every ? V.every.rows.findIndex(function (r) { var c = V.every.cols; return r[c.indexOf("book")] === p[0] && r[c.indexOf("sym")] === p[1] && r[c.indexOf("ts")] === +p[2] && r[c.indexOf("dir")] === +p[3]; }) : -1;
    if (n < 0) return;
    var x = everyRow(n), G = decided(x);
    openDialog(side(x.dir) + pill(esc(DEC[G.dec]), "warn"), '<p class="x9n"><b>' + esc(DEC[G.dec]) + ".</b> این فقط خود سیگنال است. در دفتر انتخاب‌شده تصمیم یا معامله‌ای برای آن ثبت نشده است.</p>" + cells([["استراتژی", esc(SHORT[x.book] || x.book)], ["زمان سیگنال", T(x.ts)], ["قیمت سیگنال", px(x.entry)], ["ATR روزانه", fin(x.atrp) ? N(x.atrp * 100, 1) + "٪" : null]]), x.sym, null, x.ts, 72);
  }
  window.V9 = {
    portfolio: function (big) { return V && Vstate === "ok" ? (big ? V.portfolio10 : V.portfolio) || null : null; },
    tickers: tickers, liq: liq,
    priced: function (t) { var q; if (t === "s") { window.V9.live(); return; } if (t === "g" && $("x9gp")) { q = priceOf("XAU"); if (q.live) $("x9gp").innerHTML = "قیمت " + px(q.p); } if (t === "b" && $("x9bp")) { q = priceOf("BTC"); if (q.live) $("x9bp").innerHTML = px(q.p); } },
    period: function (repaint) { if (repaint === true) { page = 0; F.book = ""; XF.book = ""; renderSignals(); $("tabBtc").innerHTML = ""; $("tabGold").innerHTML = ""; renderBtc(); renderGold(); return null; } return Vstate === "none" || Vstate === "loading" ? { s: "wait" } : V && Vstate === "ok" && V.period && V.every ? { s: "ok", x: V.period } : { s: "no" }; },
    dump: function () { return V && Vstate === "ok" ? { period: V.period || null, every: V.every || null } : null; },
    live: function () { paintActive(); if ($("x9open") && Vstate === "ok") $("x9open").innerHTML = openHtml(); },
    stamp: function () { return V && V.engine_run_utc; },
    everySum: function () { return V && V.every ? everySum() : ""; },
    full: function () { return V && Vstate === "ok" ? V : null; },
    start: function (id) { return V && Vstate === "ok" ? startOf(id) : null; },
    show: function (t) { if (t === "s") renderSignals(); else if (t === "b") renderBtc(); else if (t === "g") renderGold(); else if (t === "n") renderNews(); else if (t === "p") { if (Vstate === "none") loadView(); else if (BR.repaint) BR.repaint(); } },
    refresh: function (run) { return BR.sync(run); }, accept: accept,
    reset: function () { SES++; bToken++; F = F0(); XF = XF0(); OPEN = {}; more = false; ALL = false; TALL = 0; LABH = null; SPL = ""; LIQ = {}; xhits = []; V = DEMO = null; Vstate = "none"; demo = false; LIVE_RUN = null; TICK = {}; TICKT = {}; TICKA = {}; hits = []; page = 0; CB = { src: null, bars: {}, get: {} }; if (dlg.open) dlg.close(); $("x9body").innerHTML = ""; $("tabBtc").innerHTML = ""; $("tabGold").innerHTML = ""; $("tabNews").innerHTML = ""; INS.reset(); }
  };
  var tab = document.querySelector('.tabs [aria-selected="true"]');
  if (tab && tab.id === "tabBtnS") window.V9.show("s"); else if (tab && tab.id === "tabBtnB") window.V9.show("b"); else if (tab && tab.id === "tabBtnG") window.V9.show("g"); else if (tab && tab.id === "tabBtnN") window.V9.show("n"); else if (tab && tab.id === "tabBtnP") window.V9.show("p");
})();
