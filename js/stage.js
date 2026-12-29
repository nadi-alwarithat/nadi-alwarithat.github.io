// لقطة الفتح: تُكتب داخل index.html نفسه، فتبدأ الافتتاحية من أول لحظة قبل تنزيل بقية الموقع
import { B, ENG, ENG2, FLY, L, LOGO } from "./logo.js";
const $ = (q, r = document) => r.querySelector(q), G = () => $("#auth");
const HTML = `<div class="cur"><div class="fill">${ENG}${ENG2}</div><svg class="edge" viewBox="0 0 480 57" preserveAspectRatio="none"><path fill="#2b1029" opacity=".07" d="M0-9V17C50 56 200 42 240 66C280 42 430 56 480 17V-9Z"/><path fill="#cca083" d="M0-9V9C50 47 200 33 240 57C280 33 430 47 480 9V-9Z"/><path fill="#50184f" d="M0-9V0C44 38 200 26 240 50C280 26 436 38 480 0V-9Z"/></svg><div class="hd"><div><button class="bk" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button><h1><span></span><small></small></h1></div><div class="pr"><i></i><b></b>${FLY}</div></div>${LOGO}</div><div class="gm"><div class="dh"><button class="bk" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button><h1><span></span><small></small></h1></div><div class="gc"></div><div class="gx"><button class="btn soft" data-v="act">أول مرة تدخلين؟ فعّلي حسابك</button><p class="sp"><span>طالبة جديدة؟</span></p><div class="row"><button class="btn soft" data-v="app">تسجيل طالبة</button><button class="btn soft" data-v="st">متابعة الطلب</button></div></div></div>`;
// ---------- الافتتاحية: الكتاب ينفتح، فتنبت منه «الوارثات»، وتحط عليها الفراشة، ثم ترتفع الستارة ----------
export const calm = () => window.__notour || matchMedia("(prefers-reduced-motion:reduce)").matches;
const cl = x => Math.max(0, Math.min(1, x)), io = t => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2), out = t => 1 - (1 - t) ** 3, back = t => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2;
const T1 = 760, ST = 135, TF = T1 + ST * 4, FT = 1750, END = TF + FT + 800; // يثبت الشعار والاسم كاملين قبل أن ترتفع الستارة
let raf, qt, fin = null, hold = false, ended = false;
// الصفحات تنفتح حول كعب الكتاب
const book = t => $("#book").childNodes.forEach(p => { const k = +p.dataset.w, up = Math.abs(k) === 1, u = back(cl((t - (up ? 180 : 0)) / 820)), y = up ? 268.55 : 276.86; p.setAttribute("transform", `translate(249.68 ${y}) rotate(${-Math.sign(k) * 62 * (1 - u)}) scale(${0.12 + 0.88 * u} 1) translate(-249.68 ${-y})`); p.style.opacity = cl(t / 220); });
// كل حرف ينبت من الكتاب إلى الأعلى، ثم تتفتح أغصانه
const word = t => L.forEach((l, i) => { const h = (l.b - l.t) * out(cl((t - T1 - i * ST) / 620)), r = $("#c" + i); r.setAttribute("y", l.b - h); r.setAttribute("height", h); $("#o" + i).setAttribute("r", l.r * io(cl((t - T1 - i * ST - 380) / 900))); });
function done() {
  cancelAnimationFrame(raf);
  const q = $("#bf"), l = $("#logo"), op = G().classList.contains("op");
  if (fin) { fin(); fin = null; }
  if (!q) return;
  book(9999); word(9999); q.removeAttribute("transform"); q.style.opacity = q.style.fill = ""; l.classList.remove("wr1", "nam"); ended = true;
  if (hold) return G().classList.add("wait"); // انتهت الافتتاحية والموقع لم يجهز: تبقى الفراشة تتحرك
  if (!op) G().classList.remove("intro");
}
function quick() {
  if (calm()) return;
  G().classList.add("now", "intro"); void G().offsetWidth; G().classList.remove("now"); G().classList.add("quick");
  clearTimeout(qt); qt = setTimeout(() => { G().classList.remove("intro"); setTimeout(() => G().classList.remove("quick"), 500); }, 380);
}
function play() {
  cancelAnimationFrame(raf);
  if (calm()) return;
  const q = $("#bf"), lg = $("#logo"), P = [[250, 262], [455, 225], [330, 70], B], bz = (i, u) => (1 - u) ** 3 * P[0][i] + 3 * (1 - u) ** 2 * u * P[1][i] + 3 * (1 - u) * u * u * P[2][i] + u ** 3 * P[3][i];
  G().classList.add("intro"); lg.classList.remove("nam"); lg.classList.add("wr1"); q.style.opacity = 0; book(0); word(0);
  let t0;
  const f = n => {
    t0 ??= n; const t = n - t0;
    if (t >= END || !q.isConnected) return done();
    book(t); word(t);
    if (t > TF) {
      const u = io(cl((t - TF) / FT)), z = Math.sin(u * Math.PI), s = 1 + 1.5 * z;
      q.style.opacity = cl((t - TF) / 200); q.style.fill = u < 0.93 ? "#e3b797" : "";
      q.setAttribute("transform", `translate(${bz(0, u)} ${bz(1, u)}) rotate(${z * 26}) scale(${s * (u < 1 ? 0.62 + 0.38 * Math.cos(t / 38) : 1)} ${s}) translate(${-B[0]} ${-B[1]})`);
    }
    if (t > TF + FT - 650) lg.classList.add("nam");
    raf = requestAnimationFrame(f);
  };
  raf = requestAnimationFrame(f);
}

addEventListener("keydown", e => { if (["Escape", "Enter", " "].includes(e.key) && !G().hidden && G().classList.contains("intro") && (fin || !e.target.closest?.("form"))) { e.preventDefault(); done(); } });
const st = (window.__st = { ENG, ENG2, HTML, calm, play, done, quick, live: false,
  // يستلم الموقع اللقطة وهي تُكتب: من سجّلي دخوله تنتظره حتى تنتهي ثم ترتفع، وغيره تنكشف له صفحة الدخول
  take(inn) {
    st.live = hold = false; const c = G().classList; c.remove("wait"); $(".slow")?.remove(); c.toggle("op", inn);
    if (!inn && ended) requestAnimationFrame(() => requestAnimationFrame(() => c.remove("intro")));
    return st.run;
  } });
if (!calm() && !document.hidden) {
  let out = false; try { out = localStorage.getItem("wr_in") === "0"; } catch {}
  window.__op = st.live = hold = true; $("#boot")?.remove();
  G().hidden = false; G().innerHTML = HTML; G().className = out ? "" : "op";
  $(".cur").onclick = () => G().classList.contains("intro") && done();
  st.run = new Promise(r => { fin = r; play(); setTimeout(() => fin && done(), 6500); });
  setTimeout(() => { if (!hold) return; $(".cur").insertAdjacentHTML("beforeend", '<button class="slow">الاتصال بطيء. إعادة المحاولة</button>'); $(".slow").onclick = () => location.reload(); }, 15000);
}

// المكان خلف الساعة والبطارية بلون الشاشة نفسها: بنفسجي مع الافتتاحية وصفحة الدخول، ثم لون خلفية الموقع، وأغمق خلف النوافذ المنبثقة
const H = document.documentElement, dk = matchMedia("(prefers-color-scheme:dark)"), mix = (c, k) => "#" + c.map((v, i) => Math.round(v * (1 - k) + [24, 6, 24][i] * k).toString(16).padStart(2, "0")).join("");
const bar = () => {
  const g = !!$("#boot") || !G().hidden, d = (H.dataset.m || (dk.matches ? "dark" : "light")) === "dark", k = $("body > .tour, body > .cdm") ? 0.66 : $("body > .mdl") ? 0.5 : 0, c = g ? "#50184f" : mix(d ? [21, 11, 21] : [245, 237, 242], k), m = $('meta[name="theme-color"]');
  H.classList.toggle("grn", g);
  if (m.content !== c) m.content = c;
};
if (navigator.standalone) H.classList.add("ios"), document.body.insertAdjacentHTML("beforeend", '<div class="sbar" aria-hidden="true"></div>');
const ob = new MutationObserver(bar);
ob.observe(document.body, { childList: true }); ob.observe(G(), { attributes: true, attributeFilter: ["hidden"] }); ob.observe(H, { attributes: true, attributeFilter: ["data-m"] });
dk.addEventListener("change", bar); bar();
