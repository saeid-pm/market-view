/* Claude v1.4, 2026-12-31. Reasons of signals, notices tab and the E2 paper book. Shows only what the decrypted panel file holds; asks nothing from the network. Layout of the three reasons and the tab follows ChatGPT's draft v2.0. */
window.INS = (function () {
  "use strict";
  var H = 3600000, esc = function (t) { return String(t === null || t === undefined ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var fa = function (s) { return String(s).replace(/[0-9]/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹"[d]; }).replace(/\./g, "٫"); }, fin = function (x) { return typeof x === "number" && isFinite(x); };
  var FMT = {}, fmt = function () { var z = window.PTZ.tz; return FMT[z] = FMT[z] || new Intl.DateTimeFormat("en-GB", { timeZone: z, hourCycle: "h23", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }); };
  var T = function (t) { if (!fin(t)) return "–"; var o = {}; fmt().formatToParts(new Date(t)).forEach(function (p) { o[p.type] = p.value; }); return '<span class="n">' + fa(o.month + "/" + o.day + " " + o.hour + ":" + o.minute) + "</span>"; };
  var px = function (v) { if (!fin(v)) return "–"; var a = Math.abs(v), d = a >= 1000 ? 1 : a >= 100 ? 2 : a >= 1 ? 4 : Math.min(10, 4 - Math.floor(Math.log10(a || 1))); return '<span class="n">' + fa(v.toLocaleString("en-US", { maximumFractionDigits: d })) + "</span>"; };
  var pc = function (v, d) { return fin(v) ? '<span class="n">' + fa(v.toFixed(d)) + "٪</span>" : "–"; };
  var css = document.createElement("style");
  css.textContent = ".i1g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.i1g>div{border:1px solid var(--line);border-radius:11px;background:var(--surface2);padding:11px 13px;display:grid;gap:4px;align-content:start;font-size:13px;overflow-wrap:anywhere}.i1g h3{margin:0;color:var(--ink)}.i1g .note{margin:0}" +
    ".i1s{display:block;font-size:11.5px;color:var(--muted);font-weight:400}.i1k{display:inline-block;inline-size:14px;block-size:0;border-top:2px dashed;margin-inline-end:5px;vertical-align:4px}.i1n td{vertical-align:top}.i1n .t{min-inline-size:230px;white-space:normal}.i1h{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px}.i1h>div{border:1px solid var(--line);border-radius:10px;padding:8px 11px;font-size:12.5px;display:grid;gap:1px}" +
    "#x9rows td,#x9open td{vertical-align:middle}tr.sqrow{cursor:pointer}tr.sqrow:hover{background:var(--surface2)}@media(max-width:820px){.i1g{grid-template-columns:minmax(0,1fr)}}";
  document.head.appendChild(css);
  var src = null, map = null, IX = {};
  function ready(v) {
    var z = v && v.insights; if (!z || z.v !== 2) return null;
    if (src !== z) { src = z; map = new Map(); z.rcols.forEach(function (c, i) { IX[c] = i; }); z.reasons.forEach(function (r) { map.set([r[IX.book], r[IX.sym], r[IX.ts], r[IX.dir]].join("|"), r); }); }
    return z;
  }
  function get(v, x) { if (!ready(v)) return null; var r = map.get([x.book, x.sym, x.ts, x.dir].join("|")); if (!r) return null; var o = {}; src.rcols.forEach(function (c, i) { o[c] = r[i]; }); return o; }
  function short(id, r, dir) {      /* one line for tables */
    if (!r || !fin(r.level)) return "";
    var up = dir === 1;
    return id.indexOf("squeeze") === 0 ? "شکست " + (up ? "بالای" : "زیر") + " محدودهٔ فشرده، لبه " + px(r.level) : id.indexOf("pat-donchian") === 0 ? "شکست " + (up ? "سقف" : "کف") + " ۲۰ روزهٔ " + px(r.level) : id === "pat-macd-v1" ? "تقاطع MACD " + (up ? "رو به بالا" : "رو به پایین") : id === "drv-funding-v1" ? "شکست " + (up ? "سقف" : "کف") + " ۲۴ ساعته با فاندینگ " + pc(100 * r.funding, 3) : "";
  }
  function base(v, x) { var r = get(v, x); return r ? '<span class="i1s">' + short(v.replay.books[x.book].id, r, x.dir) + "</span>" : '<span class="i1s">دلیل ثبت نشده</span>'; }
  var EV = { "BOS+": "سقف مهم قبلی در جهت روند شکسته شد", "BOS-": "کف مهم قبلی در جهت روند شکسته شد", "CHoCH+": "سقف مهم خلاف روند نزولی شکسته شد", "CHoCH-": "کف مهم خلاف روند صعودی شکسته شد", "BREAK+": "سقف مهم شکسته شد", "BREAK-": "کف مهم شکسته شد" };
  function paHtml(r, dir) {
    if (!r || !fin(r.trend)) return '<p class="note">کندل کافی برای ساختار ۴ ساعته نبود.</p>';
    var w = r.trend === 1 ? "صعودی (سقف و کف بالاتر)" : r.trend === -1 ? "نزولی (سقف و کف پایین‌تر)" : "بدون جهت روشن", fit = r.trend === 0 ? "" : r.trend === dir ? "، موافق سیگنال" : "، مخالف سیگنال";
    return "<div>ساختار ۴ ساعته " + w + fit + "." + (r.event && EV[r.event] ? " " + EV[r.event] + "." : "") + (r.sweep ? " در ۲۴ ساعت قبل، قیمت " + (r.sweep === "low" ? "زیر کف مهم رفت و برگشت." : "بالای سقف مهم رفت و برگشت.") : "") + '</div><p class="note"><i class="i1k" style="color:#d9925f"></i>سقف مهم ' + px(r.high) + ' <i class="i1k" style="color:#46a89a;margin-inline-start:10px"></i>کف مهم ' + px(r.low) + "</p>";
  }
  /* what was known at time ts: the last recorded state of every notice; Infinity = now */
  function known(z, ts) {
    var c = {}, m = new Map(); z.ncols.forEach(function (k, i) { c[k] = i; });
    var g = function (n, k) { return c[k] === undefined ? undefined : n[c[k]]; };
    z.news.forEach(function (n, i) { var at = fin(g(n, "recorded")) ? g(n, "recorded") : g(n, "seen"), id = g(n, "id") || "#" + i, o = m.get(id); if (!(at <= ts) || !(g(n, "seen") <= ts)) return; if (!o || at >= o.at) m.set(id, { at: at, n: n }); });
    return { c: c, list: Array.from(m.values()).map(function (o) { return o.n; }) };
  }
  function covered(z, a, b) {
    return ["feed", "tg"].every(function (name) {
      var f = (z.cover || {})[name];
      return !!f && fin(f.first) && f.first <= a && fin(f.ok) && f.ok >= b - 3 * H &&
        !(f.gaps || []).some(function (g) { return g[0] < b && g[1] > a; });
    });
  }
  function newsHtml(v, sym, ts) {
    var z = ready(v); if (!z || !((z.cover || {}).feed || z.news.length)) return '<p class="note">جمع‌آوری خبر هنوز شروع نشده است.</p>';
    var k = known(z, ts), c = k.c, full = covered(z, ts - 72 * H, ts), l = k.list.filter(function (n) { return n[c.sym] === sym && n[c.published] <= ts && n[c.published] >= ts - 72 * H; }).sort(function (a, b) { return b[c.published] - a[c.published]; }).slice(0, 3);
    var out = l.map(function (n) { return "<div>" + esc(n[c.summary]) + '<p class="note">انتشار ' + T(n[c.published]) + " · " + esc(n[c.status]) + "</p></div>"; }).join("");
    return out + (full ? (l.length ? "" : '<p class="note">در ۷۲ ساعت قبل از سیگنال، اطلاعیهٔ صرافی برای این ارز دیده نشد.</p>') : '<p class="note">' + (l.length ? "پوشش خبر در این بازه کامل نبود." : "برای این بازه دادهٔ خبر کافی نداریم.") + "</p>");
  }
  function detail(v, x, r, live) {
    r = r || get(v, x);
    var B = v && v.replay && v.replay.books && v.replay.books[x.book], name = B ? B.id : "";
    var a = r && r.technical_fa ? "<div>" + esc(r.technical_fa) + '.</div><p class="note"><i class="i1k" style="color:#a493d6"></i>' + (String(name).indexOf("pat-macd") === 0 ? "میانگین ۸۰۰ ساعته " : "سطح شکست ") + px(r.level) + (fin(r.source_ts) ? " · زمان سیگنال " + T(r.source_ts) : "") + (fin(r.funding_age_h) ? " · عمر نرخ فاندینگ " + fa(r.funding_age_h) + " ساعت" : "") + "</p>" : '<p class="note">' + (live ? "دلیل این سیگنال الان جداگانه تأیید نشد؛ کندل‌های لازم از OKX نرسید." : "دلیل این ردیف ثبت یا تأیید نشده است.") + "</p>";
    return '<section class="i1g"><div><h3>بر چه اساس <span class="pill pos">علت سیگنال</span></h3>' + a + '</div><div><h3>پرایس اکشن <span class="pill">فقط توضیح</span></h3>' + paHtml(r, x.dir) + '</div><div><h3>خبر <span class="pill">فقط توضیح</span></h3>' + newsHtml(v, x.sym, x.ts) + "</div></section>";
  }
  function lines(r, g, X, Y, pw, lo, hi, ts, full) {
    if (!r) return;
    if (full) {      /* v1.3: across the whole chart, thin and pale, with its name at the end; the stop is drawn by the chart itself */
      g.save(); g.textAlign = "right"; g.direction = "rtl"; g.font = "600 11px " + (getComputedStyle(document.body).fontFamily || "sans-serif");
      [[r.level, "#a493d6", r.level_name || "سطح شکست", .5], [r.high, "#d9925f", "سقف مهم", .42], [r.low, "#46a89a", "کف مهم", .42]].forEach(function (q) { if (!fin(q[0]) || q[0] < lo || q[0] > hi) return; full(q[0], q[1], q[2], q[3]); });
      g.restore(); return;
    }
    g.save(); g.lineWidth = 1.4; g.setLineDash([5, 4]);
    [[r.level, "#a493d6", fin(r.source_ts) ? r.source_ts : ts], [r.high, "#d9925f", Math.floor(ts / (4 * H)) * 4 * H], [r.low, "#46a89a", Math.floor(ts / (4 * H)) * 4 * H]].forEach(function (q) { if (!fin(q[0]) || q[0] < lo || q[0] > hi) return; var x = Math.max(0, X(q[2])); if (x >= pw) return; g.strokeStyle = q[1]; g.beginPath(); g.moveTo(x, Y(q[0])); g.lineTo(pw, Y(q[0])); g.stroke(); });
    g.restore();
  }
  /* same rule as structure() in claude_reasons_v1_0.py; bars: Map(ms -> [o,h,l,c,v]) */
  function structure(bars, ts) {
    var W = 4 * H, end = Math.floor(ts / W) * W, a = [];
    for (var t = end - W; a.length < 540; t -= W) { var b = [0, 1, 2, 3].map(function (i) { return bars.get(t + i * H); }); if (!b.every(Boolean)) break; a.push([b[0][0], Math.max(b[0][1], b[1][1], b[2][1], b[3][1]), Math.min(b[0][2], b[1][2], b[2][2], b[3][2]), b[3][3]]); }
    a.reverse(); if (a.length < 40) return null;
    var hi = [], lo = [], sw = null, out = null, n = a.length;
    a.forEach(function (v, i) {
      var j = i - 3;
      if (j >= 3) { var u = true, d = true; for (var k = j - 3; k <= j + 3; k++) if (k !== j) { if (a[k][1] >= a[j][1]) u = false; if (a[k][2] <= a[j][2]) d = false; } if (u) hi.push(a[j][1]); if (d) lo.push(a[j][2]); }
      if (hi.length < 2 || lo.length < 2) return;
      var x = hi[hi.length - 1], y = lo[lo.length - 1], x2 = hi[hi.length - 2], y2 = lo[lo.length - 2], tr = x > x2 && y > y2 ? 1 : x < x2 && y < y2 ? -1 : 0, r = v[1] - v[2];
      if (i >= n - 6 && r > 0) { if (v[2] < y && y < v[3] && Math.min(v[0], v[3]) - v[2] >= r / 2) sw = "low"; if (v[1] > x && x > v[3] && v[1] - Math.max(v[0], v[3]) >= r / 2) sw = "high"; }
      if (i === n - 1) { var p = a[i - 1][3], g = p <= x && x < v[3] ? 1 : p >= y && y > v[3] ? -1 : 0; out = { trend: tr, high: x, low: y, event: g ? (tr === g ? "BOS" : tr ? "CHoCH" : "BREAK") + (g > 0 ? "+" : "-") : null, sweep: sw }; }
    });
    return out;
  }
  /* box of the live squeeze signal, from closed hourly candles: decision hour X uses the 24 bars that end at X-2h */
  function liveReason(c, q, bars) {
    var X = c.bar_ts + H, hh = -Infinity, ll = Infinity, n = 0, c2 = bars.get(X - 2 * H), p1 = bars.get(X - H);
    for (var k = 2; k < 26; k++) { var b = bars.get(X - k * H); if (b) { hh = Math.max(hh, b[1]); ll = Math.min(ll, b[2]); n++; } }
    if (!c2 || !p1 || n < 20 || !fin(q) || Math.abs(p1[3] / c.entry - 1) > 1e-9) return null;
    var w = (hh - ll) / c2[3], lv = c.dir === 1 ? hh : ll;
    if (!(w <= q && c.dir * (p1[3] - lv) > 0)) return null;
    return { level: lv, width: w, threshold: q, source_ts: X, technical_fa: "قیمت ۲۴ ساعت در محدودهٔ باریک " + fa((100 * w).toFixed(1)) + "٪ بود (حد فشردگی همین ارز " + fa((100 * q).toFixed(1)) + "٪) و " + (c.dir === 1 ? "بالای" : "زیر") + " لبهٔ محدوده بسته شد" };
  }
  var WHY = { NO_CONTRACT: "در این صرافی قرارداد ندارد", MAPPING_UNVERIFIED: "هویت ارز ثابت نشد", NOT_TRADABLE: "قرارداد بسته است", QUOTE_INVALID_OR_STALE: "قیمت معتبر نرسید", NOT_ENOUGH_DEPTH: "عمق بازار کافی نبود", ALREADY_OPEN: "همین ارز باز بود", SOURCE_DOWN: "صرافی جواب نداد", SEEN_TOO_LATE: "خبر دیر دیده شد", NEEDS_REVIEW: "اطلاعیه نیازمند بررسی است", EXPIRED: "مهلت دو ساعت گذشت", PATH_NOT_PROVEN: "دادهٔ قیمت کامل نیست", STOP_IN_PARTIAL_MINUTE: "زمان برخورد به استاپ نامعلوم است", FUNDING_NOT_COMPLETE: "فاندینگ کامل نیست" };
  var ST = { OPEN: ["باز", ""], WAIT: ["در انتظار قیمت", "warn"], CLOSED: ["بسته", "pos"], PARTIAL: ["ناقص", "warn"], UNEXECUTABLE: ["اجرا نشد", ""], UNKNOWN: ["نامعلوم", "warn"] };
  var SURE = { NO_CONTRACT: 1, NOT_TRADABLE: 1, NOT_ENOUGH_DEPTH: 1, ALREADY_OPEN: 1 };
  var HOST = { binance: ["www.binance.com"], upbit: ["upbit.com"], kucoin: ["www.kucoin.com"], okx: ["www.okx.com"], bybit: ["announcements.bybit.com"], coinbase: ["www.coinbase.com"] };
  function safe(url, source) { try { var u = new URL(url); return u.protocol === "https:" && !u.username && !u.port && (HOST[source] || []).indexOf(u.hostname) >= 0 ? u.href : null; } catch (e) { return null; } }
  /* one entry per notice on KuCoin; done only when every coin has a final, known result */
  function score(z) {
    var e = {}, by = new Map(); z.ecols.forEach(function (k, i) { e[k] = i; });
    z.e2.forEach(function (r) { if (r[e.venue] !== "KuCoin") return; var k = r[e.cluster]; if (!by.has(k)) by.set(k, []); by.get(k).push(r); });
    return Array.from(by.values()).map(function (l) {
      var good = l.filter(function (r) { return r[e.status] === "CLOSED" && r[e.funding_state] === "complete" && fin(r[e.net_R]); }), zero = l.filter(function (r) { return r[e.status] === "UNEXECUTABLE" && SURE[r[e.reason]]; });
      return { phase: l[0][e.phase], open: l.some(function (r) { return r[e.status] === "OPEN" || r[e.status] === "WAIT"; }), traded: good.length, done: good.length + zero.length === l.length && l.length === l[0][e.members], R: good.reduce(function (a, r) { return a + r[e.net_R]; }, 0) };
    });
  }
  var F = { q: "", k: "", n: 25 };
  function draw(root, v, state) {
    if (!root) return;
    var z = ready(v);
    if (!z) { root.innerHTML = '<section class="card"><h2>خبرها</h2><p class="empty">' + (state === "loading" || state === "none" ? "در حال خواندن…" : "هنوز خبری جمع نشده است. بعد از نصب بخش خبر و اولین اجرای ساعتی پر می‌شود.") + "</p></section>"; return; }
    var e = {}, w = {}; z.ecols.forEach(function (k, i) { e[k] = i; }); (z.wcols || []).forEach(function (k, i) { w[k] = i; });
    var S = score(z), C = S.filter(function (s) { return s.phase === "count"; }), fit = C.filter(function (s) { return s.done && s.traded; }), avg = fit.length ? fit.reduce(function (a, s) { return a + s.R; }, 0) / fit.length : null, bad = C.filter(function (s) { return !s.open && !s.done; }).length, none = C.filter(function (s) { return s.done && !s.traded; }).length;
    var live = z.e2.filter(function (r) { return r[e.status] === "OPEN" && r[e.venue] === "KuCoin"; }).length, until = fin(z.started) && z.rule ? z.started + z.rule.health_days * 24 * H : null, on = z.book || z.e2.length > 0;
    var W = function (kind) { var l = (z.watch || []).filter(function (r) { return r[w.kind] === kind && r[w.phase] === "count"; }), d = l.filter(function (r) { return r[w.status] === "CLOSED" && fin(r[w.short_pct]); }); return { n: l.length, d: d.length, m: d.length ? d.reduce(function (a, r) { return a + r[w.short_pct]; }, 0) / d.length : null }; };
    var tile = function (k, val, s) { return '<div class="tile"><span class="k">' + k + '</span><span class="v">' + val + '</span><span class="s">' + s + "</span></div>"; }, side = function (k, o) { return "<div><b>" + k + "</b><span>" + fa(o.d) + " بسته از " + fa(o.n) + '</span><span class="note">' + (o.m === null ? "هنوز نتیجه‌ای ندارد" : "میانگین شورت " + pc(o.m, 2)) + "</span></div>"; };
    root.innerHTML = '<section class="card"><div class="x9h"><h2>دفتر کاغذی برچسب هشدار بایننس</h2><span class="pill">' + (z.book ? "فقط آزمایش" : "خاموش") + '</span></div><p class="note" style="margin-bottom:10px">' + (on ? "" : "این دفتر هنوز روشن نشده است و فقط اطلاعیه‌ها جمع می‌شوند. ") + "وقتی کانال رسمی بایننس به ارزی برچسب هشدار بدهد، یک شورت فرضی ۷۲ ساعته با استاپ ۲۵٪ ثبت می‌شود. داوری یک‌بار، بعد از ۲۵ اطلاعیه یا ۲۴ ماه." + (until && Date.now() < until ? " تا " + T(until) + " فقط سلامت سیستم سنجیده می‌شود و در آمار نمی‌آید." : "") + "</p>" + (on ? '<div class="tiles">' +
      tile("اطلاعیه‌های داوری", fa(fit.length) + " از ۲۵", fa(S.length - C.length) + " اطلاعیه در دورهٔ سلامت") + tile("باز در کوکوین", fa(live), "معاملهٔ فرضی") + tile("میانگین هر اطلاعیه", avg === null ? "–" : '<span class="n ' + (avg > 0 ? "pos" : "neg") + '">' + fa(avg.toFixed(2)) + "R</span>", fit.length ? fa(fit.length) + " اطلاعیهٔ بسته، خالص" : "هنوز اطلاعیهٔ کامل ندارد") + tile("خارج از میانگین", fa(bad + none), fa(bad) + " ناقص، " + fa(none) + " بدون اجرا") + "</div>" +
      (z.e2.length ? '<div class="tbl" style="margin-top:12px;max-block-size:380px;overflow:auto"><table class="x9t i1n"><thead><tr><th>ارز</th><th>صرافی</th><th>خبر</th><th>وضعیت</th><th class="num">ورود</th><th class="num">خروج</th><th class="num">نتیجهٔ خالص</th></tr></thead><tbody>' + z.e2.slice(0, 120).map(function (r) { var s = ST[r[e.status]] || [esc(r[e.status]), ""], q = r[e.status] === "PARTIAL" ? r[e.price_pct] : r[e.net_pct]; return "<tr><td><b>" + esc(r[e.sym]) + "</b></td><td>" + (r[e.venue] === "KuCoin" ? "کوکوین" : "OKX") + "</td><td>" + T(r[e.published]) + '</td><td><span class="pill ' + s[1] + '">' + s[0] + "</span>" + (r[e.phase] === "health" ? '<span class="i1s">دورهٔ سلامت</span>' : "") + (r[e.reason] ? '<span class="i1s">' + (WHY[r[e.reason]] || "منتظر دادهٔ صرافی") + "</span>" : "") + '</td><td class="num">' + px(r[e.entry]) + '</td><td class="num">' + px(r[e.exit]) + (r[e.how] ? '<span class="i1s">' + (r[e.how] === "STOP" ? "استاپ" : "۷۲ ساعت") + "</span>" : "") + '</td><td class="num">' + (fin(q) ? '<span class="' + (q > 0 ? "pos" : "neg") + '">' + pc(q, 2) + "</span>" + (r[e.status] === "PARTIAL" ? '<span class="i1s">بدون فاندینگ، در آمار نیست</span>' : "") : "–") + "</td></tr>"; }).join("") + "</tbody></table></div>" : '<p class="empty">هنوز اطلاعیهٔ تازه‌ای نیامده است. این نوع خبر حدود ماهی یک بار می‌آید.</p>') +
      '<h3 style="margin:14px 0 8px">ثبت‌های جداگانه</h3><div class="i1h">' + side("گروه مقایسه (۲۰ ارز بدون خبر)", W("control")) + side("هشدار آپ‌بیت", W("E4w")) + side("حذف از آپ‌بیت", W("E4d")) + "</div>" : "") + '</section><section class="card"><div class="x9h"><h2>اطلاعیه‌های صرافی‌ها</h2><div class="x9b"><input type="search" id="i1q" aria-label="جست‌وجوی ارز" placeholder="ارز، مثل BTC" value="' + esc(F.q) + '" style="inline-size:150px"><select id="i1k" aria-label="نوع خبر"><option value="">همه</option><option value="warning">هشدار</option><option value="delist">حذف</option><option value="list">لیست‌شدن</option></select><button type="button" class="ghost" id="i1c">خروجی CSV</button></div></div><p class="note" style="margin-bottom:8px">آخرین جمع‌آوری: ' + T(z.run) + '. خبر هر ساعت بعد از انتشار پنل جمع می‌شود، پس ممکن است تا دو ساعت بعد اینجا دیده شود.</p><div id="i1r"></div></section><details class="x9q"><summary>وضعیت منابع</summary><div class="i1h" style="padding-bottom:14px">' +
      (z.health.map(function (h) { return "<div><b>" + esc(h.name) + ' <span class="pill ' + (h.status === "ok" ? "pos" : "warn") + '">' + (h.status === "ok" ? "سالم" : "ناموفق") + "</span></b><span>آخرین دریافت سالم: " + T(h.last_ok) + "</span><span>آخرین تلاش: " + T(h.last_try) + '</span><span class="note">' + (h.status === "ok" ? esc(h.note) : "در اجرای بعدی دوباره امتحان می‌شود") + "</span></div>"; }).join("") || '<p class="empty">هنوز اجرا نشده است.</p>') + "</div>" + ((z.review || []).length ? '<p class="note">نیازمند بررسی دستی، بدون معامله: ' + z.review.map(function (x) { return "<bdi>" + esc(x.title) + "</bdi>"; }).join("؛ ") + "</p>" : "") + '<p class="note">فهرست اطلاعیه‌ها از <a href="https://newcoinlistings.com" target="_blank" rel="noopener noreferrer">New Coin Listings</a> با مجوز CC BY 4.0، خلاصه‌شده برای این پنل.</p></details>';
    var all = known(z, Infinity).list.sort(function (a, b) { return (b[z.ncols.indexOf("published")] || 0) - (a[z.ncols.indexOf("published")] || 0); }), wide = z.ncols;
    var c = {}, $ = function (id) { return root.querySelector("#" + id); }, hit = []; z.ncols.forEach(function (k, i) { c[k] = i; }); $("i1k").value = F.k;
    function paint() {
      hit = all.filter(function (n) { return (!F.k || (F.k === "list" ? n[c.kind] === "spot" || n[c.kind] === "futures" : n[c.kind] === F.k)) && (!F.q || n[c.sym].indexOf(F.q.trim().toUpperCase()) >= 0); });
      $("i1r").innerHTML = hit.length ? '<div class="tbl"><table class="x9t i1n"><thead><tr><th>ارز</th><th>خبر</th><th>انتشار</th><th>دیده شد</th><th>اعتبار</th></tr></thead><tbody>' + hit.slice(0, F.n).map(function (n) { var u = safe(n[c.url], n[c.source]); return "<tr><td><b>" + esc(n[c.sym]) + '</b></td><td class="t">' + esc(n[c.summary]) + '<span class="i1s"><bdi>' + (u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(n[c.title] || "متن اطلاعیه") + "</a>" : esc(n[c.title])) + "</bdi></span></td><td>" + T(n[c.published]) + "</td><td>" + T(n[c.seen]) + "</td><td>" + esc(n[c.status]) + "</td></tr>"; }).join("") + "</tbody></table></div>" + (hit.length > F.n ? '<button type="button" class="ghost" id="i1m" style="margin-top:10px">بیشتر</button>' : "") : '<p class="empty">خبری با این مشخصات نیست.</p>';
      if ($("i1m")) $("i1m").onclick = function () { F.n += 25; paint(); };
    }
    $("i1q").oninput = function () { F.q = this.value; F.n = 25; paint(); }; $("i1k").onchange = function () { F.k = this.value; F.n = 25; paint(); };
    $("i1c").onclick = function () { csv("Claude_news_v1.1.csv", wide, hit); };
    paint();
  }
  var csv = function () {};
  return { get: get, base: base, short: short, detail: detail, lines: lines, structure: structure, liveReason: liveReason, draw: draw, csv: function (f) { csv = f; }, reset: function () { src = map = null; F = { q: "", k: "", n: 25 }; } };
})();
