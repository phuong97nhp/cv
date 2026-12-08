/* Website CV đa ngôn ngữ — logic hiển thị. Nội dung nằm trong lang/*.js, mặc định trong config.js */
{
const CFG = window.CV_CONFIG || {};
const I18N = (window.CV_I18N = window.CV_I18N || {});
const KEY = "cv-settings-v3";

/* Phông chữ có sẵn trong bảng cài đặt. Thêm phông Google: { name, q } với q là tham số family */
const FONTS = [
  { name: "Be Vietnam Pro", q: "Be+Vietnam+Pro:wght@400;500;600;700;800" },
  { name: "Inter", q: "Inter:wght@400;500;600;700;800" },
  { name: "Lexend", q: "Lexend:wght@400;500;600;700;800" },
  { name: "Montserrat", q: "Montserrat:wght@400;500;600;700;800" },
  { name: "Plus Jakarta Sans", q: "Plus+Jakarta+Sans:wght@400;500;600;700;800" },
  { name: "Nunito", q: "Nunito:wght@400;500;600;700;800" },
  { name: "Noto Serif", q: "Noto+Serif:wght@400;500;600;700;800" }
];
/* Bảng màu nhanh */
const PRESETS = ["#1b55e3", "#00a86b", "#1f4fe0", "#0f8b8d", "#e8553d", "#d6336c", "#d98a00", "#6d4aff", "#1c1c1c"];

const I = {
  pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  cake: '<path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1M2 21h20M7 8v3M12 8v3M17 8v3M7 4h.01M12 4h.01M17 4h.01"/>',
  fb: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
  server: '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01"/>',
  mobile: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="M8.2 13.8 7 22l5-3 5 3-1.2-8.2"/>',
  wh: '<path d="M3 21V9l9-5 9 5v12"/><path d="M7 21v-8h10v8M7 17h10"/>',
  book: '<path d="M2 4h7a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h8z"/>',
  truck: '<path d="M1 4h14v12H1zM15 9h4l3 3v4h-7"/><circle cx="5.5" cy="18.5" r="2"/><circle cx="18.5" cy="18.5" r="2"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M14.8 9a3 3 0 0 0-2.8-1.5c-1.7 0-3 .9-3 2.2 0 3 6 1.6 6 4.6 0 1.3-1.3 2.2-3 2.2A3 3 0 0 1 9.2 15M12 6v1.5M12 16.5V18"/>',
  pdf: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h2a1.5 1.5 0 0 1 0 3H8v-5M14 11v5"/>',
  xls: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>',
  cloud: '<path d="M17.5 19H7a5 5 0 1 1 .9-9.9A6 6 0 0 1 19.5 11a4 4 0 0 1-2 8z"/>',
  gauge: '<path d="M12 14l4-4"/><path d="M3.3 19a10 10 0 1 1 17.4 0z"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>'
};
const ico = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k] || I.box}</svg>`;
const PROJ_ICONS = ["wh", "book", "truck", "coin"];
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- trạng thái ---------- */
const clone = (o) => JSON.parse(JSON.stringify(o));
const merge = (a, b) => { for (const k in b) { if (b[k] && typeof b[k] === "object" && !Array.isArray(b[k]) && a[k] && typeof a[k] === "object") merge(a[k], b[k]); else a[k] = b[k]; } return a; };
const DEFAULTS = clone({
  language: null,
  theme: Object.assign({ mode: "auto", accent: "#1b55e3", highlight: "#e9a020", font: "Be Vietnam Pro" }, CFG.theme),
  effects: Object.assign({ reveal: true, typing: true, glow: true, tilt: true, background: true, progress: true, marquee: true }, CFG.effects),
  sections: Object.assign({ about: true, experience: true, projects: true, skills: true, education: true, contact: true }, CFG.sections),
  show: Object.assign({ phone: true, email: true, address: true, dob: true, facebook: true }, (CFG.contact || {}).show)
});
let S = clone(DEFAULTS);
try { const saved = JSON.parse(localStorage.getItem(KEY) || "null"); if (saved) merge(S, saved); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

let LANGS = [];
let L = null;
let typingRun = 0;

/* ---------- nạp ngôn ngữ ---------- */
const loadScript = (src) => new Promise((ok) => { const s = document.createElement("script"); s.src = src; s.onload = () => ok(true); s.onerror = () => ok(false); document.head.appendChild(s); });
async function loadLangs() {
  const codes = CFG.languages && CFG.languages.length ? CFG.languages : ["vi", "en", "zh"];
  await Promise.all(codes.filter((c) => !I18N[c]).map((c) => loadScript(`lang/${c}.js`)));
  LANGS = codes.filter((c) => I18N[c]);
}
function pickLang() {
  if (S.language && I18N[S.language]) return S.language;
  if (CFG.autoDetectLanguage !== false) {
    for (const n of navigator.languages || [navigator.language || ""]) {
      const p = String(n).toLowerCase().split("-")[0];
      if (LANGS.includes(p)) return p;
    }
  }
  return LANGS.includes(CFG.defaultLanguage) ? CFG.defaultLanguage : LANGS[0];
}
const curCode = () => LANGS.find((c) => I18N[c] === L) || LANGS[0];

/* ---------- màu ---------- */
const hex2rgb = (h) => { const m = h.replace("#", "").match(/.{2}/g) || ["0", "0", "0"]; return m.map((x) => parseInt(x, 16)); };
function lum(hex) {
  const [r, g, b] = hex2rgb(hex).map((x) => { const v = x / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function shiftHue(hex, deg) {
  let [r, g, b] = hex2rgb(hex).map((x) => x / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  let h = 0, l = (mx + mn) / 2, s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
  if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h = (h * 60 + deg + 360) % 360;
  if (s < 0.15) return hex;
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2;
  const [R, G, B] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return "#" + [R, G, B].map((v) => Math.round((v + m) * 255).toString(16).padStart(2, "0")).join("");
}
function applyTheme() {
  const root = document.documentElement, t = S.theme;
  root.style.setProperty("--ac", t.accent);
  root.style.setProperty("--ac2", shiftHue(t.accent, -30));
  root.style.setProperty("--hi", t.highlight || t.accent);
  root.style.setProperty("--on-hi", lum(t.highlight || t.accent) > 0.4 ? "#0b0f0d" : "#ffffff");
  root.style.setProperty("--on-ac", lum(t.accent) > 0.4 ? "#0b0f0d" : "#ffffff");
  if (applyTheme.v === undefined) applyTheme.v = root.getAttribute("data-theme");
  if (t.mode === "light" || t.mode === "dark") root.setAttribute("data-theme", t.mode);
  else if (applyTheme.v) root.setAttribute("data-theme", applyTheme.v);
  else root.removeAttribute("data-theme");
  const f = FONTS.find((x) => x.name === t.font) || FONTS[0];
  root.style.setProperty("--font", `"${f.name}"`);
  const link = $("#fontlink");
  const href = f.name === "Be Vietnam Pro" ? "" : `https://fonts.googleapis.com/css2?family=${f.q}&display=swap`;
  if (link.getAttribute("href") !== href) link.setAttribute("href", href);
  const b = document.body.classList;
  for (const k of ["reveal", "glow", "background", "progress", "marquee"]) b.toggle("fx-" + k, !!S.effects[k]);
}

const period = (from, to) => `${from} – ${to || L.ui.present}`;
const sec = (k) => S.sections[k] !== false;
const initials = (n) => n.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "D").split(/\s+/).filter(Boolean).map((w) => w[0]).join("").slice(-3).toUpperCase();
const contacts = () => {
  const u = L.ui, p = L.profile, C = CFG.contact || {};
  return [
    S.show.phone && C.phone && { k: "phone", i: "phone", l: u.phone, v: C.phone, href: "tel:" + C.phone.replace(/\s/g, "") },
    S.show.email && C.email && { k: "email", i: "mail", l: u.email, v: C.email, href: "mailto:" + C.email },
    S.show.facebook && C.facebook && { k: "facebook", i: "fb", l: u.facebook, v: C.facebook, href: C.facebookUrl || "https://" + C.facebook },
    S.show.address && p.address && { k: "address", i: "home", l: u.address, v: p.address },
    S.show.dob && C.dob && { k: "dob", i: "cake", l: u.dob, v: C.dob }
  ].filter(Boolean);
};
const avatar = () => CFG.photo ? `<img src="${esc(CFG.photo)}" alt="">` : `<span>${esc(initials(L.profile.name))}</span>`;

function render() {
  L = I18N[pickLang()];
  const u = L.ui, p = L.profile, x = u.x || {};
  document.documentElement.lang = L.meta.htmlLang || "en";
  document.title = `${p.name} · CV`;

  $("#nav").innerHTML = ["about", "experience", "projects", "skills", "education", "contact"].filter(sec)
    .map((k) => `<a href="#${k}" data-k="${k}">${esc(u.nav[k])}</a>`).join("");
  $("#langs").innerHTML = LANGS.map((c) => `<button data-lang="${esc(c)}" class="${I18N[c] === L ? "on" : ""}" aria-pressed="${I18N[c] === L}" title="${esc(I18N[c].meta.label)}">${esc(I18N[c].meta.short)}</button>`).join("");
  $("#gear").hidden = CFG.showSettingsButton === false;
  if (CFG.photo) { $(".logo").innerHTML = `<img src="${esc(CFG.photo)}" alt="">`; $("#favicon").setAttribute("href", CFG.photo); }
  $("#exp").hidden = CFG.showExportButton === false;
  $("#expLbl").textContent = x.export || "Export";
  $("#menu").innerHTML = `<button data-export="pdf" role="menuitem">${ico("pdf")}${esc(x.pdf || "PDF")}</button><button data-export="xlsx" role="menuitem">${ico("xls")}${esc(x.excel || "Excel")}</button>`;

  const cs = contacts();
  const quick = cs.filter((c) => c.k !== "address" && c.k !== "dob").slice(0, 3).sort((a, b) => (b.k === "email") - (a.k === "email"));
  const tech = [...new Set(L.projects.flatMap((pr) => pr.tech).concat(L.skills.flatMap((g) => g.items)))];
  const half = Math.ceil(tech.length / 2), rowA = tech.slice(0, half), rowB = tech.slice(half);
  const chips = (arr) => arr.concat(arr).map((t) => `<span class="chip">${esc(t)}</span>`).join("");

  let h = `<section class="band hero" id="top"><div class="wrap bento">
    <div class="tile id rv" id="about">
      <div class="id-top"><div class="ava">${avatar()}</div><div><p class="hello">${esc(u.hello)}</p><span class="pill">${esc(p.location)}</span></div></div>
      <h1 class="name">${esc(p.name)}</h1>
      <p class="role">${esc(p.title)}</p>
      ${sec("about") ? `<p class="summary">${esc(p.summary)}</p>` : ""}
      <div class="cta">
        ${sec("contact") ? `<a class="btn pri" href="#contact">${ico("mail")}${esc(u.contactMe)}</a>` : ""}
        ${sec("projects") ? `<a class="btn" href="#projects">${esc(u.seeProjects)}</a>` : ""}
      </div>
    </div>
    <div class="tile term-t rv" aria-label="terminal">
      <div class="term-bar"><i></i><i></i><i></i><span class="mono">~/phuong — zsh</span></div>
      <div class="term-body mono" id="term"></div>
    </div>
    ${(L.stats || []).map((s) => `<div class="tile stat rv"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("")}
    ${quick.length ? `<div class="tile quick rv">${quick.map((c) => `<a class="${c.k === "email" ? "wide" : ""}" href="${esc(c.href)}" target="_blank" rel="noopener">${ico(c.i)}<span><small>${esc(c.l)}</small><strong>${esc(c.v)}</strong></span></a>`).join("")}<div>${ico("pin")}<span><small>${esc(x.location || "")}</small><strong>${esc(p.location)}</strong></span></div></div>` : ""}
  </div></section>`;

  h += `<div class="ticker" aria-label="${esc(x.stack || "")}"><div class="row">${chips(rowA)}</div><div class="row rev">${chips(rowB)}</div></div>`;

  const head = (k, sub) => `<div class="sh rv"><div class="kick">${esc(sub || "")}</div><h2>${esc(u.nav[k])}</h2></div>`;

  if (sec("experience")) h += `<section class="band" id="experience"><div class="wrap">
    ${head("experience", L.experience[L.experience.length - 1].from.slice(-4) + " – " + u.present)}
    <ol class="tl">${L.experience.map((e) => `<li class="rv">
      <div class="node">${esc("’" + e.from.slice(-2))}</div>
      <div class="tile job"><div class="job-h"><div><h3>${esc(e.role)}</h3><p class="co">${esc(e.company)}</p></div><span class="when">${esc(period(e.from, e.to))}</span></div>
      <ul>${e.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul></div></li>`).join("")}</ol></div></section>`;

  if (sec("projects")) h += `<section class="band" id="projects"><div class="wrap">
    ${head("projects", L.projects.length + " · " + (x.project || ""))}
    <div class="pgrid">${L.projects.map((pr, i) => `<article class="tile card rv">
      <div class="art"><span class="big">${ico(pr.icon || PROJ_ICONS[i] || "box")}</span><span class="yr">${esc(pr.years)}</span></div>
      <div class="card-body"><h3>${esc(pr.name)}</h3><p class="client">${esc(pr.client)}</p><p>${esc(pr.desc)}</p>
        <div class="box"><b>${esc(u.contribution)}</b>${esc(pr.contribution)}</div>
        <div class="tags" aria-label="${esc(u.tech)}">${pr.tech.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      </div></article>`).join("")}</div></div></section>`;

  if (sec("skills")) h += `<section class="band" id="skills"><div class="wrap">
    ${head("skills", x.stack)}
    <div class="sgrid">${L.skills.map((g) => `<div class="tile sk rv${g.wide ? " wide" : ""}"><h3>${ico(g.icon === "phone" ? "mobile" : g.icon)}${esc(g.group)}</h3>
      <ul>${g.items.map((it) => `<li>${esc(it)}</li>`).join("")}</ul></div>`).join("")}</div></div></section>`;

  if (sec("education")) h += `<section class="band" id="education"><div class="wrap">
    ${head("education", u.certs)}
    <div class="egrid">
      ${L.education.map((e) => `<div class="tile ed rv">${ico("cap")}<div><h3>${esc(e.school)}</h3><p>${esc(e.detail)}</p><p class="mut nw">${esc(e.years)}</p>${e.note ? `<span class="badge">${esc(e.note)}</span>` : ""}</div></div>`).join("")}
      ${L.certs.map((c) => `<div class="tile ed rv">${ico("award")}<div><h3>${esc(c.name)}</h3><p>${esc(c.issuer)}</p><p class="mut">${esc(c.year)}</p></div></div>`).join("")}
    </div></div></section>`;

  if (sec("contact")) h += `<section class="band" id="contact"><div class="wrap"><div class="cpanel rv">
      <h2>${esc(u.contactTitle)}</h2><p class="lead">${esc(u.contactText)}</p>
      <div class="cgrid">${cs.map((c) => `<div class="ci">${ico(c.i)}<div><small>${esc(c.l)}</small>${c.href ? `<a href="${esc(c.href)}" target="_blank" rel="noopener">${esc(c.v)}</a>` : `<span>${esc(c.v)}</span>`}</div><button data-copy="${esc(c.v)}">${esc(u.copy)}</button></div>`).join("")}</div>
    </div></div></section>`;

  $("#app").innerHTML = h;
  $("#foot").textContent = `© ${new Date().getFullYear()} ${p.name} · ${u.footer}`;
  bindPage();
  renderDrawer();
}

/* ---------- bản in A4 / PDF ---------- */
function renderPrint() {
  const u = L.ui, p = L.profile, x = u.x || {};
  const cs = contacts();
  $("#print").innerHTML = `
  <aside class="ps">
    <div class="pava">${CFG.photo ? `<img src="${esc(CFG.photo)}" alt="">` : esc(initials(p.name))}</div>
    <h4>${esc(u.nav.contact)}</h4>
    ${cs.map((c) => `<p class="pc"><small>${esc(c.l)}</small>${esc(c.v)}</p>`).join("")}
    ${sec("skills") ? `<h4>${esc(u.nav.skills)}</h4>${L.skills.map((g) => `<div class="psk"><b>${esc(g.group)}</b>${g.items.map((i) => `<span>${esc(i)}</span>`).join("")}</div>`).join("")}` : ""}
    ${sec("education") ? `<h4>${esc(u.nav.education)}</h4>${L.education.map((e) => `<p class="pc"><b>${esc(e.school)}</b><br>${esc(e.detail)}<br>${esc(e.years)}${e.note ? " · " + esc(e.note) : ""}</p>`).join("")}
    <h4>${esc(u.certs)}</h4>${L.certs.map((c) => `<p class="pc"><b>${esc(c.name)}</b><br>${esc(c.issuer)} · ${esc(c.year)}</p>`).join("")}` : ""}
  </aside>
  <div class="pm">
    <h1>${esc(p.name)}</h1><p class="ptitle">${esc(p.title)}</p>
    ${sec("about") ? `<h4>${esc(x.summary || u.nav.about)}</h4><p class="psum">${esc(p.summary)}</p>` : ""}
    ${sec("experience") ? `<h4>${esc(u.nav.experience)}</h4>${L.experience.map((e) => `<div class="pe"><div class="pe-h"><strong>${esc(e.role)}</strong><em>${esc(period(e.from, e.to))}</em></div><p class="co">${esc(e.company)}</p><ul>${e.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul></div>`).join("")}` : ""}
    ${sec("projects") ? `<h4>${esc(u.nav.projects)}</h4>${L.projects.map((pr) => `<div class="pe"><div class="pe-h"><strong>${esc(pr.name)}</strong><em>${esc(pr.years)}</em></div><p class="co">${esc(pr.client)} · ${esc(pr.desc)}</p><ul><li>${esc(pr.contribution)}</li></ul><p class="tech"><b>${esc(u.tech)}:</b> ${esc(pr.tech.join(", "))}</p></div>`).join("")}` : ""}
  </div>`;
}
function exportPdf() {
  renderPrint();
  const old = document.title;
  document.title = CFG.exportFileName ? `${CFG.exportFileName}_${curCode().toUpperCase()}` : old;
  try { window.print(); } catch (e) { toast((L.ui.x || {}).fail); }
  setTimeout(() => { document.title = old; }, 500);
}

/* ---------- Excel ---------- */
async function exportXlsx() {
  const x = L.ui.x || {};
  toast(x.working, 1800);
  if (!window.ExcelJS) await loadScript("vendor/exceljs.min.js");
  if (!window.ExcelJS) return toast(x.fail, 5000);
  try {
    const u = L.ui, p = L.profile;
    const AC = "FF" + S.theme.accent.replace("#", "").toUpperCase();
    const HI = "FF" + (S.theme.highlight || S.theme.accent).replace("#", "").toUpperCase();
    const ONHI = lum(S.theme.highlight || S.theme.accent) > 0.4 ? "FF0B0F0D" : "FFFFFFFF";
    const ONAC = lum(S.theme.accent) > 0.4 ? "FF0B0F0D" : "FFFFFFFF";
    const SOFT = "FF" + hex2rgb(S.theme.accent).map((v) => Math.round(v * 0.12 + 255 * 0.88).toString(16).padStart(2, "0")).join("").toUpperCase();
    const INK = "FF0D1311", INK2 = "FF" + hex2rgb(S.theme.accent).map((v) => Math.round(v * 0.35 + 13 * 0.65).toString(16).padStart(2, "0")).join("").toUpperCase(), LINE = "FFDDE3E0", ZEBRA = "FFF7F9F8";
    const FONT = "Arial";
    const W = [20, 34, 34, 54];
    const wb = new ExcelJS.Workbook();
    wb.creator = p.name; wb.created = new Date();
    const ws = wb.addWorksheet("CV", {
      views: [{ showGridLines: false }],
      pageSetup: { paperSize: 9, orientation: "portrait", fitToPage: true, fitToWidth: 1, fitToHeight: 0, horizontalCentered: true, margins: { left: 0.4, right: 0.4, top: 0.5, bottom: 0.5, header: 0.2, footer: 0.2 } },
      headerFooter: { oddFooter: `&L${p.name}&R&P / &N` }
    });
    ws.columns = W.map((w) => ({ width: w }));
    const weight = (s) => [...String(s)].reduce((a, ch) => a + (/[⺀-鿿＀-￯]/.test(ch) ? 2 : 1), 0);
    const linesFor = (txt, width) => String(txt).split("\n").reduce((a, l) => a + Math.max(1, Math.ceil(weight(l) / (width * 1.2))), 0);
    const border = { top: { style: "thin", color: { argb: LINE } }, bottom: { style: "thin", color: { argb: LINE } }, left: { style: "thin", color: { argb: LINE } }, right: { style: "thin", color: { argb: LINE } } };
    let r = 0;
    const row = (vals, opt = {}) => {
      r++;
      const rw = ws.getRow(r);
      vals.forEach((v, i) => { if (v !== null && v !== undefined) rw.getCell(i + 1).value = v; });
      if (opt.merge) ws.mergeCells(r, opt.merge[0], r, opt.merge[1]);
      const spans = vals.map((_, i) => [i + 1, i + 1]).filter(([a]) => !opt.merge || a < opt.merge[0] || a > opt.merge[1]);
      if (opt.merge) spans.push([opt.merge[0], opt.merge[1]]);
      let lines = 1;
      for (const [a, b] of spans) {
        const txt = ws.getCell(r, a).value; if (txt == null) continue;
        const w = W.slice(a - 1, b).reduce((s, n) => s + n, 0);
        lines = Math.max(lines, linesFor(txt, w * (opt.size ? 10.5 / opt.size : 1)));
      }
      rw.height = opt.height || Math.max(20, lines * ((opt.size || 10.5) * 1.45) + 8);
      for (let c = 1; c <= 4; c++) {
        const cell = rw.getCell(c);
        cell.font = { name: FONT, size: opt.size || 10.5, bold: !!opt.bold || (opt.boldFirst && c === 1), color: { argb: opt.color || INK } };
        cell.alignment = { vertical: opt.valign || "top", horizontal: "left", wrapText: true, indent: opt.indent ?? 1 };
        if (opt.fill) cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: opt.fill } };
        if (opt.border) cell.border = border;
      }
      return rw;
    };
    const gap = (h = 8) => { r++; ws.getRow(r).height = h; };
    const section = (title) => { gap(10); row([title], { merge: [1, 4], bold: true, size: 12, fill: INK2, color: "FFFFFFFF", valign: "middle", height: 26 }); };
    const thead = (cols) => row(cols, { bold: true, fill: SOFT, color: INK, border: true, valign: "middle", size: 10 });
    let z = 0;
    const trow = (vals, merge) => row(vals, { border: true, fill: z++ % 2 ? ZEBRA : "FFFFFFFF", merge, boldFirst: true });

    /* tiêu đề */
    const hasPhoto = /^data:image\/(jpeg|png)/.test(CFG.photo || "");
    const hm = hasPhoto ? [1, 3] : [1, 4];
    row([p.name], { merge: hm, bold: true, size: 22, fill: AC, color: ONAC, valign: "middle", height: 44, indent: 1 });
    row([p.title], { merge: hm, bold: true, size: 12.5, fill: HI, color: ONHI, valign: "middle", height: 24 });
    if (hasPhoto) {
      ws.mergeCells(1, 4, 2, 4);
      ws.getCell(1, 4).fill = { type: "pattern", pattern: "solid", fgColor: { argb: AC } };
      const id = wb.addImage({ base64: CFG.photo, extension: CFG.photo.includes("png") ? "png" : "jpeg" });
      ws.addImage(id, { tl: { col: 3 + (W[3] * 7 + 5 - 100) / (W[3] * 7 + 5), row: 0.04 }, ext: { width: 86, height: 86 }, editAs: "oneCell" });
    }

    /* thông tin */
    section(x.info || u.nav.contact);
    z = 0;
    trow([x.fullname, p.name], [2, 4]);
    trow([x.position, p.title], [2, 4]);
    trow([x.location, p.location], [2, 4]);
    for (const c of contacts()) {
      const rw = trow([c.l, c.v], [2, 4]);
      if (c.href && (c.k === "email" || c.k === "facebook")) { rw.getCell(2).value = { text: c.v, hyperlink: c.href }; rw.getCell(2).font = { name: FONT, size: 10.5, color: { argb: AC }, underline: true }; }
    }
    if (sec("about")) { section(x.summary || u.nav.about); row([p.summary], { merge: [1, 4], border: true }); }

    if (sec("experience")) {
      section(u.nav.experience); thead([x.period, x.role, x.company, x.details]); z = 0;
      for (const e of L.experience) trow([period(e.from, e.to), e.role, e.company, e.points.map((pt) => "• " + pt).join("\n")]);
    }
    if (sec("projects")) {
      section(u.nav.projects); thead([x.period, x.project, x.desc, u.contribution + " / " + u.tech]); z = 0;
      for (const pr of L.projects) trow([pr.years, pr.name + "\n" + pr.client, pr.desc, pr.contribution + "\n" + u.tech + ": " + pr.tech.join(", ")]);
    }
    if (sec("skills")) {
      section(u.nav.skills); thead([x.group, x.skill, null, null]); ws.mergeCells(r, 2, r, 4); z = 0;
      for (const g of L.skills) trow([g.group, g.items.join("  ·  ")], [2, 4]);
    }
    if (sec("education")) {
      section(u.nav.education + " · " + u.certs); thead([x.period, x.school, x.desc, ""]); z = 0;
      for (const e of L.education) trow([e.years, e.school, e.detail, e.note || ""]);
      for (const c of L.certs) trow([c.year, c.name, c.issuer, ""]);
    }
    gap(10);
    row([`${p.name} · ${new Date().toLocaleDateString(L.meta.htmlLang || "vi")}`], { merge: [1, 4], size: 9, color: "FF8A9590", height: 18 });
    ws.pageSetup.printArea = `A1:D${r}`;

    const buf = await wb.xlsx.writeBuffer();
    const blob = new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${CFG.exportFileName || "CV"}_${curCode().toUpperCase()}.xlsx`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  } catch (err) { console.error(err); toast(x.fail, 5000); }
}

let toastT = 0;
function toast(msg, ms = 2600) { if (!msg) return; const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), ms); }

/* ---------- hiệu ứng ---------- */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function typeTerminal() {
  const el = $("#term"); if (!el) return;
  const run = ++typingRun, lines = L.terminal || [];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!S.effects.typing || reduced) {
    el.innerHTML = lines.map((l) => `<p><span class="pr">❯</span> ${esc(l.cmd)}</p><p class="out">${esc(l.out)}</p>`).join("") + `<p><span class="pr">❯</span> <span class="caret"></span></p>`;
    return;
  }
  el.innerHTML = "";
  for (const l of lines) {
    const p = document.createElement("p"); p.innerHTML = `<span class="pr">❯</span> <span class="t"></span><span class="caret"></span>`; el.appendChild(p);
    const t = $(".t", p);
    for (const ch of l.cmd) { if (run !== typingRun) return; t.textContent += ch; await sleep(55 + Math.random() * 50); }
    await sleep(260); if (run !== typingRun) return;
    $(".caret", p).remove();
    const o = document.createElement("p"); o.className = "out"; o.textContent = l.out; el.appendChild(o);
    await sleep(420);
  }
  if (run !== typingRun) return;
  const end = document.createElement("p"); end.innerHTML = `<span class="pr">❯</span> <span class="caret"></span>`; el.appendChild(end);
}

let revealObs = null, navObs = null;
function bindPage() {
  typeTerminal();
  if (revealObs) revealObs.disconnect();
  if (S.effects.reveal && "IntersectionObserver" in window) {
    revealObs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); revealObs.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
    $$(".rv").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + "ms"; revealObs.observe(el); });
  } else $$(".rv").forEach((el) => el.classList.add("in"));

  if (navObs) navObs.disconnect();
  if ("IntersectionObserver" in window) {
    navObs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) $$("#nav a").forEach((a) => a.classList.toggle("on", a.dataset.k === e.target.id || (e.target.id === "top" && a.dataset.k === "about"))); }), { rootMargin: "-45% 0px -50% 0px" });
    $$("#app section[id]").forEach((s) => navObs.observe(s));
  }

  $$(".card,.sk,.ed").forEach((c) => {
    c.addEventListener("mousemove", (ev) => {
      if (!S.effects.tilt) return;
      const r = c.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - 0.5, y = (ev.clientY - r.top) / r.height - 0.5;
      c.style.transform = `perspective(1000px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
    });
    c.addEventListener("mouseleave", () => { c.style.transform = ""; });
  });
}

/* ---------- bảng cài đặt ---------- */
function renderDrawer() {
  const t = L.ui.settings, nav = L.ui.nav;
  const tg = (grp, k, label) => `<label class="tg"><span>${esc(label)}</span><input type="checkbox" id="s-${grp}-${k}" data-grp="${grp}" data-k="${k}" ${S[grp][k] ? "checked" : ""}></label>`;
  const isPreset = PRESETS.includes(S.theme.accent.toLowerCase());
  $("#drawer").innerHTML = `
  <div class="dh"><h3>${esc(t.title)}</h3><button class="icon-btn" id="close" aria-label="${esc(t.close)}">${ico("x")}</button></div>
  <div class="db">
    <div class="grp"><b>${esc(t.language)}</b>
      <select class="sel" id="s-lang">${LANGS.map((c) => `<option value="${esc(c)}" ${I18N[c] === L ? "selected" : ""}>${esc(I18N[c].meta.label)}</option>`).join("")}</select></div>
    <div class="grp"><b>${esc(t.mode)}</b>
      <div class="seg" id="s-mode">${["auto", "light", "dark"].map((m) => `<button data-mode="${m}" class="${S.theme.mode === m ? "on" : ""}">${esc(t[m])}</button>`).join("")}</div></div>
    <div class="grp"><b>${esc(t.accent)}</b>
      <div class="sw">${PRESETS.map((c) => `<button data-ac="${c}" style="background:linear-gradient(135deg,${c},${shiftHue(c, -30)})" class="${S.theme.accent.toLowerCase() === c ? "on" : ""}" aria-label="${c}"></button>`).join("")}
      <label for="s-color">${esc(t.custom)} <input type="color" id="s-color" value="${esc(S.theme.accent)}" ${isPreset ? "" : 'style="outline:3px solid var(--ink)"'}></label></div>
      <label class="tg" for="s-hi" style="margin-top:10px"><span>${esc(t.highlight || "Highlight")}</span><input type="color" id="s-hi" value="${esc(S.theme.highlight || S.theme.accent)}" style="appearance:auto;-webkit-appearance:auto;width:46px;height:34px;background:none;border:1px solid var(--line);border-radius:8px"></label></div>
    <div class="grp"><b>${esc(t.font)}</b>
      <select class="sel" id="s-font">${FONTS.map((f) => `<option ${f.name === S.theme.font ? "selected" : ""}>${esc(f.name)}</option>`).join("")}</select></div>
    <div class="grp"><b>${esc(t.effects)}</b>${["reveal", "typing", "glow", "tilt", "background", "progress", "marquee"].map((k) => tg("effects", k, t[k] || k)).join("")}</div>
    <div class="grp"><b>${esc(t.sections)}</b>${Object.keys(S.sections).map((k) => tg("sections", k, nav[k] || k)).join("")}</div>
    <div class="grp"><b>${esc(t.privacy)}</b>${["phone", "email", "facebook", "address", "dob"].map((k) => tg("show", k, L.ui[k])).join("")}</div>
  </div>
  <div class="df">
    <textarea class="cfg" id="cfg" readonly aria-label="config"></textarea>
    <div class="row"><button class="btn" id="reset">${esc(t.reset)}</button><button class="btn pri" id="export">${esc(t.export)}</button></div>
    <small id="hint">${esc(t.saved)}</small>
  </div>`;
}

function openDrawer(v) {
  document.body.classList.toggle("open", v);
  $("#drawer").setAttribute("aria-hidden", String(!v));
  if (v) setTimeout(() => $("#close")?.focus(), 50); else $("#gear").focus();
}
function setMenu(v) { $("#menu").classList.toggle("show", v); $("#expBtn").setAttribute("aria-expanded", String(v)); }
function setLang(c) { if (!I18N[c]) return; S.language = c; save(); const o = document.body.classList.contains("open"); render(); if (o) $("#s-lang")?.focus(); }
function rerender() { save(); const o = document.body.classList.contains("open"); applyTheme(); render(); if (o) openDrawer(true); }

function exportConfig() {
  const out = clone(CFG);
  out.defaultLanguage = curCode();
  if (String(out.photo || "").startsWith("data:")) out.photo = "";
  out.theme = clone(S.theme); out.effects = clone(S.effects); out.sections = clone(S.sections);
  out.contact = Object.assign(clone(CFG.contact || {}), { show: clone(S.show) });
  return "window.CV_CONFIG = " + JSON.stringify(out, null, 2) + ";\n";
}

document.addEventListener("click", async (e) => {
  const b = e.target.closest("button,a");
  if (!e.target.closest("#exp")) setMenu(false);
  if (!b) return;
  if (b.id === "expBtn") return setMenu(!$("#menu").classList.contains("show"));
  if (b.dataset.export) { setMenu(false); return b.dataset.export === "pdf" ? exportPdf() : exportXlsx(); }
  if (b.id === "gear") return openDrawer(true);
  if (b.id === "close") return openDrawer(false);
  if (b.dataset.lang) return setLang(b.dataset.lang);
  if (b.dataset.mode) { S.theme.mode = b.dataset.mode; return rerender(); }
  if (b.dataset.ac) { S.theme.accent = b.dataset.ac; return rerender(); }
  if (b.id === "reset") { S = clone(DEFAULTS); try { localStorage.removeItem(KEY); } catch (er) {} return rerender(); }
  if (b.id === "export") {
    const ta = $("#cfg"), txt = exportConfig();
    ta.value = txt; ta.classList.add("show"); ta.select();
    $("#hint").textContent = L.ui.settings.exportHint;
    try { await navigator.clipboard.writeText(txt); b.textContent = L.ui.copied; } catch (er) {}
    return;
  }
  if (b.dataset.copy) {
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = L.ui.copied; setTimeout(() => (b.textContent = L.ui.copy), 1500); } catch (er) {}
  }
});
document.addEventListener("change", (e) => {
  const el = e.target;
  if (el.id === "s-lang") return setLang(el.value);
  if (el.id === "s-font") { S.theme.font = el.value; return rerender(); }
  if (el.id === "s-color") { S.theme.accent = el.value; return rerender(); }
  if (el.id === "s-hi") { S.theme.highlight = el.value; return rerender(); }
  if (el.dataset.grp) { S[el.dataset.grp][el.dataset.k] = el.checked; const id = el.id; rerender(); $("#" + id)?.focus(); }
});
document.addEventListener("input", (e) => { if (e.target.id === "s-color") { document.documentElement.style.setProperty("--ac", e.target.value); document.documentElement.style.setProperty("--ac2", shiftHue(e.target.value, -30)); }
  if (e.target.id === "s-hi") document.documentElement.style.setProperty("--hi", e.target.value); });
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (document.body.classList.contains("open")) openDrawer(false);
  setMenu(false);
});
$("#scrim").addEventListener("click", () => openDrawer(false));
window.addEventListener("beforeprint", () => { if (L) renderPrint(); });

const glow = $("#glow"), prog = $("#prog");
let raf = 0, raf2 = 0;
window.addEventListener("pointermove", (e) => {
  if (!S.effects.glow || e.pointerType !== "mouse") return;
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => { glow.style.transform = `translate(${e.clientX - 260}px,${e.clientY - 260}px)`; });
}, { passive: true });
window.addEventListener("scroll", () => {
  if (!S.effects.progress) return;
  cancelAnimationFrame(raf2);
  raf2 = requestAnimationFrame(() => { const d = document.documentElement, m = d.scrollHeight - d.clientHeight; prog.style.transform = `scaleX(${m > 0 ? d.scrollTop / m : 0})`; });
}, { passive: true });

(async () => {
  applyTheme();
  await loadLangs();
  if (!LANGS.length) return;
  render();
})();
}
