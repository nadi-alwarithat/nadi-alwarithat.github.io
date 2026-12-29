// نصوص الموقع تخاطب المؤنث. مدير النظام ومدير المؤسسة وحدهما يُخاطَبان بالمذكر، فتُبدَّل صيغ المخاطبة على شاشتيهما
const M = new Map("أدخلي=أدخل أضيفي=أضف أعلني=أعلن أكملي=أكمل أكّدي=أكّد أنتِ=أنت أنشئي=أنشئ أنقصي=أنقص ابحثي=ابحث ابدئي=ابدأ اتركي=اترك اجعليه=اجعله احذفيها=احذفها احفظيه=احفظه اختاري=اختر ارفضيه=ارفضه اضغطي=اضغط اطلبي=اطلب افتحي=افتح افتحيه=افتحه اقبليه=اقبله اكتبي=اكتب انتظري=انتظر انسخي=انسخ انشري=انشر انضمي=انضم تأكدي=تأكد تابعي=تابع تتابعين=تتابع تتصفحين=تتصفح تجدين=تجد تحتاجين=تحتاج تحددي=تحدد تحفظين=تحفظ تحفظينها=تحفظها تختارينه=تختاره تخرجين=تخرج تريدين=تريد تسجّلينه=تسجّله تشاركينها=تشاركها تضعين=تضع تضيفينها=تضيفها تعلنينها=تعلنها تعلنيها=تعلنها تعيّنين=تعيّن تغيّري=تغيّر تقيّميه=تقيّمه تنشرين=تنشر تنشرينها=تنشرها تنشريها=تنشرها تواصلي=تواصل ثبّتي=ثبّت جهّزي=جهّز حاولي=حاول حددي=حدد حدّدي=حدّد راجعي=راجع رتّبي=رتّب زيدي=زد سجّلي=سجّل ضعي=ضع ضعيه=ضعه عبّئي=عبّئ عدّليه=عدّله عدّليها=عدّلها عيّني=عيّن غيّري=غيّر فعّلي=فعّل فعّليه=فعّله".split(" ").map(x => x.split("=")));
const A = "ء-غف-ي\\u064b-\\u0652", RX = new RegExp(`(?<![${A}])([وف]?)(${[...M.keys()].sort((a, b) => b.length - a.length).join("|")})(?![${A}])`, "g");
const to = t => t.replace(RX, (_, p, w) => p + M.get(w));
const fix = n => {
  if (n.nodeType === 3) { const t = to(n.data); if (t !== n.data) n.data = t; return; }
  if (n.nodeType !== 1 || n.matches("script,style,textarea,svg")) return;
  for (const k of ["placeholder", "aria-label"]) { const v = n.getAttribute(k); if (v && to(v) !== v) n.setAttribute(k, to(v)); }
  n.childNodes.forEach(fix);
};
let on = false;
export function him() {
  if (on) return; on = true; fix(document.body);
  new MutationObserver(l => l.forEach(m => (m.type === "characterData" ? fix(m.target) : m.addedNodes.forEach(fix)))).observe(document.body, { childList: true, subtree: true, characterData: true });
}
