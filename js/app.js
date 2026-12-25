const ILETISIM_EPOSTA = "latifbuyukbayrak863@gmail.com";
const GITHUB_PROFIL = "https://github.com/latifbuyukbayrak863-max"; // footer bağlantısıyla aynı
const LEVELS = ["Başlangıç", "Orta", "İleri"];
const AREAS = ["HTML", "CSS", "JavaScript", "Tasarım"];
const TIME_OPTIONS = [["kisa", "1 saat ve altı"], ["orta", "1-3 saat"], ["uzun", "3 saatten uzun"]];
const PAGE_SIZE = 6;

const TASKS = [
  ["Kişisel Tanıtım Kartı", "Başlangıç", "HTML", 1, "Adın, fotoğrafın ve bağlantılarının olduğu bir kart yap."],
  ["Tarif Sayfası", "Başlangıç", "HTML", 1, "Semantik etiketlerle bir yemek tarifi sayfası yaz."],
  ["Fiyat Tablosu", "Başlangıç", "CSS", 2, "Flexbox ile üç planlı bir fiyat tablosu kur."],
  ["Responsive Galeri", "Orta", "CSS", 2, "Grid ile ekrana uyan bir görsel galerisi yap."],
  ["Yapılacaklar Listesi", "Orta", "JavaScript", 3, "Ekleme, silme ve localStorage kaydı olsun."],
  ["Form Doğrulama", "Orta", "JavaScript", 2, "Hataları alanın yanında gösteren bir kayıt formu yap."],
  ["Mobil Ekran Tasarımı", "Orta", "Tasarım", 3, "Figma'da bir uygulamanın ana ekranını tasarla."],
  ["Hava Durumu Paneli", "İleri", "JavaScript", 4, "Bir API'den veri çekip hata durumlarını yönet."],
  ["Tasarım Sistemi", "İleri", "Tasarım", 4, "Renk, yazı ve buton kurallarını tek sayfada topla."]
].map(([title, level, area, hours, goal], id) => ({ id, title, level, area, hours, goal }));

const AREA_TIPS = {
  "HTML": "Semantik etiketler (header, main, section, footer) kullan ve sayfanın başlık sıralamasına dikkat et.",
  "CSS": "Flexbox ve Grid'i birlikte dene; dar ekranda da taşma olmamasına özen göster.",
  "JavaScript": "Değişken adlarını anlaşılır seç ve hata ihtimallerini (boş alan, geçersiz veri) unutma.",
  "Tasarım": "Ekranı önce kağıtta çiz; boşlukları, yazı boyutlarını ve renkleri tutarlı kullan."
};

const app = document.querySelector("#app");
const load = () => {
  try { const d = JSON.parse(localStorage.getItem("mikrofolyo")); return d && typeof d === "object" ? d : {}; }
  catch { return {}; }
};
const state = Object.assign({ name: "", about: "", level: "", cards: [] }, load());
if (!Array.isArray(state.cards)) state.cards = [];
const save = () => { try { localStorage.setItem("mikrofolyo", JSON.stringify(state)); } catch { alert("Tarayıcı veriyi kaydedemedi."); } };
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const isUrl = s => {
  try {
    const u = new URL(String(s));
    return (u.protocol === "http:" || u.protocol === "https:") && u.hostname.includes(".") && !/[\s<>"']/.test(s);
  } catch { return false; }
};

const f = { q: "", level: [], area: [], time: "", page: 1 };
let flash = "";
let pfTab = "projeler";
const $ = s => app.querySelector(s);
const $$ = s => [...app.querySelectorAll(s)];

/* ---------- Görseller (inline SVG + figure/figcaption) ---------- */
const AREA_THEME = {
  "HTML": { a: "#e8590c", s: "#fff0e6", caption: "Kod düzenleyicide HTML etiketleri" },
  "CSS": { a: "#2448d8", s: "#e8edff", caption: "Renk paleti ve CSS stilleri" },
  "JavaScript": { a: "#8a6d00", s: "#fff8d6", caption: "Etkileşimli arayüz ve JavaScript kodu" },
  "Tasarım": { a: "#5b21b6", s: "#f1eafe", caption: "Mobil ekran taslağı" }
};
const dots = a => `<circle cx="46" cy="38" r="4" fill="${a}"/><circle cx="60" cy="38" r="4" fill="#ffd84d"/><circle cx="74" cy="38" r="4" fill="#cbd5ea"/>`;

function taskArt(area) {
  const { a, s } = AREA_THEME[area] || AREA_THEME.HTML;
  const win = `<rect x="28" y="22" width="264" height="96" rx="10" fill="#fff" stroke="#cbd5ea"/>${dots(a)}`;
  if (area === "CSS") {
    return `<rect width="320" height="140" fill="${s}"/>${win}
      <rect x="46" y="58" width="38" height="38" rx="8" fill="${a}"/><rect x="92" y="58" width="38" height="38" rx="8" fill="#ffd84d"/>
      <rect x="138" y="58" width="38" height="38" rx="8" fill="#17233f"/>
      <rect x="192" y="62" width="80" height="9" rx="4.5" fill="${a}"/><rect x="192" y="80" width="58" height="8" rx="4" fill="#cbd5ea"/>
      <rect x="46" y="106" width="226" height="6" rx="3" fill="#e2e8f5"/>`;
  }
  if (area === "JavaScript") {
    return `<rect width="320" height="140" fill="${s}"/>${win}
      <rect x="46" y="54" width="128" height="18" rx="9" fill="${a}"/><circle cx="164" cy="63" r="6" fill="#fff"/>
      <rect x="46" y="86" width="10" height="12" rx="2" fill="${a}"/><rect x="62" y="86" width="60" height="12" rx="4" fill="#cbd5ea"/>
      <text x="252" y="94" font-family="'Trebuchet MS',Arial,sans-serif" font-size="28" font-weight="800" fill="${a}" text-anchor="middle">JS</text>`;
  }
  if (area === "Tasarım") {
    return `<rect width="320" height="140" fill="${s}"/>
      <circle cx="66" cy="46" r="16" fill="#ffd84d"/><circle cx="250" cy="98" r="22" fill="${a}" opacity=".18"/>
      <rect x="118" y="16" width="84" height="108" rx="14" fill="#fff" stroke="#17233f" stroke-width="3"/>
      <rect x="136" y="38" width="48" height="8" rx="4" fill="${a}"/><rect x="136" y="54" width="48" height="28" rx="6" fill="#ffd84d"/>
      <rect x="136" y="90" width="34" height="6" rx="3" fill="#cbd5ea"/><rect x="136" y="102" width="24" height="6" rx="3" fill="#cbd5ea"/>`;
  }
  return `<rect width="320" height="140" fill="${s}"/>${win}
      <rect x="46" y="58" width="74" height="10" rx="5" fill="${a}"/>
      <rect x="46" y="78" width="138" height="8" rx="4" fill="#cbd5ea"/><rect x="46" y="94" width="104" height="8" rx="4" fill="#cbd5ea"/>
      <text x="240" y="96" font-family="Consolas,monospace" font-size="28" font-weight="700" fill="${a}" text-anchor="middle">&lt;/&gt;</text>`;
}

function techTheme(tech) {
  const t = String(tech || "").toLowerCase();
  if (t.includes("html")) return { a: "#e8590c", s: "#fff0e6" };
  if (t.includes("css")) return { a: "#2448d8", s: "#e8edff" };
  if (t.includes("tasar") || t.includes("figma")) return { a: "#5b21b6", s: "#f1eafe" };
  if (t.includes("java") || t.includes("js") || t.includes("react") || t.includes("node")) return { a: "#8a6d00", s: "#fff8d6" };
  return { a: "#2448d8", s: "#e8edff" };
}

function projectArt(tech) {
  const { a, s } = techTheme(tech);
  return `<rect width="320" height="140" fill="${s}"/>
    <rect x="28" y="20" width="264" height="100" rx="10" fill="#fff" stroke="#cbd5ea"/>
    <path d="M28 30a10 10 0 0 1 10-10h244a10 10 0 0 1 10 10v12H28z" fill="${a}"/>
    <circle cx="46" cy="31" r="3.5" fill="#fff" opacity=".9"/><circle cx="58" cy="31" r="3.5" fill="#fff" opacity=".65"/><circle cx="70" cy="31" r="3.5" fill="#fff" opacity=".4"/>
    <circle cx="62" cy="70" r="14" fill="${s}" stroke="${a}" stroke-width="3"/>
    <rect x="88" y="58" width="86" height="10" rx="5" fill="${a}"/><rect x="88" y="76" width="58" height="8" rx="4" fill="#cbd5ea"/>
    <rect x="44" y="98" width="70" height="12" rx="6" fill="${s}"/><rect x="122" y="98" width="70" height="12" rx="6" fill="${s}"/><rect x="200" y="98" width="70" height="12" rx="6" fill="${s}"/>`;
}

const taskThumb = t => {
  const th = AREA_THEME[t.area] || AREA_THEME.HTML;
  return `<figure class="thumb"><svg viewBox="0 0 320 140" aria-hidden="true" focusable="false">${taskArt(t.area)}</svg><figcaption>${th.caption}</figcaption></figure>`;
};

const projectThumb = c => {
  const tech = String(c.tech || "").split(/[,;/]/).map(x => x.trim()).filter(Boolean).join(", ");
  return `<figure class="thumb"><svg viewBox="0 0 320 140" aria-hidden="true" focusable="false">${projectArt(c.tech)}</svg><figcaption>${tech ? esc(tech) + " proje önizlemesi" : "Proje önizlemesi"}</figcaption></figure>`;
};

function heroArt() {
  return `<figure class="hero-art">
  <svg viewBox="0 0 440 320" aria-hidden="true" focusable="false">
    <rect x="26" y="20" width="388" height="280" rx="22" fill="#fff" stroke="#cbd5ea" stroke-width="2"/>
    <path d="M26 72V42a22 22 0 0 1 22-22h344a22 22 0 0 1 22 22v30z" fill="#2448d8"/>
    <circle cx="78" cy="52" r="22" fill="#ffd84d"/><circle cx="78" cy="46" r="7" fill="#17233f"/><path d="M64 66c2-7 8-11 14-11s12 4 14 11z" fill="#17233f"/>
    <rect x="114" y="36" width="150" height="13" rx="6.5" fill="#fff"/><rect x="114" y="57" width="96" height="9" rx="4.5" fill="#ffd84d"/>
    <circle cx="372" cy="52" r="17" fill="#fff"/><path d="M364 52l6 6 10-12" fill="none" stroke="#0f7b4a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="52" y="108" font-family="'Trebuchet MS',Arial,sans-serif" font-size="12" font-weight="700" fill="#17233f">İlerleme: 6 / 9 görev</text>
    <rect x="52" y="116" width="336" height="10" rx="5" fill="#e8edff"/><rect x="52" y="116" width="224" height="10" rx="5" fill="#2448d8"/>
    <rect x="52" y="150" width="100" height="104" rx="12" fill="#fff" stroke="#cbd5ea"/>
    <path d="M52 162a12 12 0 0 1 12-12h76a12 12 0 0 1 12 12v30H52z" fill="#fff0e6"/>
    <text x="102" y="181" font-family="Consolas,monospace" font-size="18" font-weight="700" fill="#e8590c" text-anchor="middle">&lt;/&gt;</text>
    <rect x="64" y="204" width="62" height="8" rx="4" fill="#17233f"/><rect x="64" y="221" width="42" height="12" rx="6" fill="#e7f7ef"/><rect x="64" y="241" width="52" height="5" rx="2.5" fill="#2448d8"/>
    <rect x="170" y="150" width="100" height="104" rx="12" fill="#fff" stroke="#cbd5ea"/>
    <path d="M170 162a12 12 0 0 1 12-12h76a12 12 0 0 1 12 12v30h-100z" fill="#e8edff"/>
    <rect x="184" y="160" width="16" height="16" rx="4" fill="#2448d8"/><rect x="205" y="160" width="16" height="16" rx="4" fill="#ffd84d"/><rect x="226" y="160" width="16" height="16" rx="4" fill="#17233f"/>
    <rect x="182" y="204" width="62" height="8" rx="4" fill="#17233f"/><rect x="182" y="221" width="42" height="12" rx="6" fill="#e8edff"/><rect x="182" y="241" width="52" height="5" rx="2.5" fill="#2448d8"/>
    <rect x="288" y="150" width="100" height="104" rx="12" fill="#fff" stroke="#cbd5ea"/>
    <path d="M288 162a12 12 0 0 1 12-12h76a12 12 0 0 1 12 12v30h-100z" fill="#fff8d6"/>
    <text x="338" y="181" font-family="'Trebuchet MS',Arial,sans-serif" font-size="16" font-weight="800" fill="#8a6d00" text-anchor="middle">JS</text>
    <rect x="300" y="204" width="62" height="8" rx="4" fill="#17233f"/><rect x="300" y="221" width="42" height="12" rx="6" fill="#fff8d6"/><rect x="300" y="241" width="52" height="5" rx="2.5" fill="#2448d8"/>
  </svg>
  <figcaption>Örnek portfolyo önizlemesi: ilerleme çubuğu ve proje kartları</figcaption>
</figure>`;
}

const ICONS = {
  target: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/></svg>`,
  card: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7.5 12.5l3 3 6-7"/></svg>`
};

const badgeIcon = earned => `<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle cx="20" cy="16" r="11" fill="${earned ? "#ffd84d" : "#e8edf6"}" stroke="${earned ? "#17233f" : "#9fb0d4"}" stroke-width="2.5"/><path d="M15 26l-2.5 10L20 32l7.5 4L25 26" fill="${earned ? "#2448d8" : "#cbd5ea"}" stroke="${earned ? "#17233f" : "#9fb0d4"}" stroke-width="2.5" stroke-linejoin="round"/><path d="M15.5 16.5l3 3 6-6.5" fill="none" stroke="${earned ? "#17233f" : "#8798b8"}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/* ---------- Kartlar ---------- */
const clean = v => String(v ?? "").trim();
const techTokens = tech => [...new Set(String(tech || "").split(/[,;/]/).map(x => x.trim()).filter(Boolean))];
const techTags = tech => {
  const t = techTokens(tech);
  return t.length ? `<p class="tags">${t.map(x => `<span class="tag">${esc(x)}</span>`).join("")}</p>` : "";
};
const skills = cards => {
  const seen = new Map();
  cards.flatMap(c => techTokens(c.tech)).forEach(t => { const k = t.toLocaleLowerCase("tr"); if (!seen.has(k)) seen.set(k, t); });
  return seen.size
    ? `<p class="tags">${[...seen.values()].map(s => `<span class="tag">${esc(s)}</span>`).join("")}</p>`
    : `<p class="muted">Henüz beceri yok. Bir görev tamamladığında kullandığın teknolojiler burada görünür.</p>`;
};

const taskCard = t => `<article class="card with-thumb task-card">${taskThumb(t)}<div class="card-body"><h3>${t.title}</h3><p class="tags"><span class="tag tag-level" data-level="${t.level}">${t.level}</span><span class="tag tag-area">${t.area}</span><span class="tag">${t.hours} saat</span></p><a class="btn" href="#gorev/${t.id}" aria-label="${t.title} görevini gör">Görevi Gör</a></div></article>`;

const projectCard = (c, i, owner = false) => {
  const fields = [["Problem", c.problem], ["Çözüm", c.solution], ["Öğrendiğim", c.learned]].filter(([, v]) => clean(v));
  const rawSummary = clean(c.solution) || clean(c.problem) || "Bu proje için henüz kısa bir açıklama yok.";
  const summary = rawSummary.length > 110 ? rawSummary.slice(0, 107).trimEnd() + "…" : rawSummary;
  const link = isUrl(c.link) ? clean(c.link) : "";
  const detail = fields.length || link
    ? `<details class="detail"><summary>Detay <span class="chev" aria-hidden="true">›</span></summary><div class="detail-body">${fields.map(([l, v]) => `<p><b>${l}:</b> ${esc(v)}</p>`).join("")}${link ? `<a class="btn small" href="${esc(link)}" target="_blank" rel="noopener noreferrer">Projeyi aç<span class="sr-only"> (yeni sekmede açılır)</span></a>` : ""}</div></details>`
    : "";
  const del = owner && i != null
    ? `<button type="button" class="btn-ghost" data-edit="${i}" aria-label="${esc(c.title)} kartını düzenle">Kartı düzenle</button><button type="button" class="btn-ghost" data-del="${i}" data-title="${esc(c.title)}" aria-label="${esc(c.title)} kartını sil">Kartı sil</button>`
    : "";
  return `<article class="card with-thumb project-card">${projectThumb(c)}<div class="card-body"><h3>${esc(c.title || "Adsız proje")}</h3><p class="summary">${esc(summary)}</p>${techTags(c.tech)}<div class="card-foot">${detail}${del}</div></div></article>`;
};

function openCardEditor(article, index) {
  const card = state.cards[index];
  if (!article || !card) return;
  const input = (label, name) => `<label>${label}<input name="${name}" value="${esc(card[name])}"></label>`;
  const area = (label, name) => `<label>${label}<textarea name="${name}">${esc(card[name])}</textarea></label>`;
  article.innerHTML = `<form id="edit" class="card-body" data-index="${index}" novalidate>
    ${input("Başlık", "title")}${input("Teknoloji", "tech")}${input("Bağlantı", "link")}
    ${area("Problem", "problem")}${area("Çözüm", "solution")}${area("Öğrendiğim", "learned")}
    <p class="msg error" role="alert"></p>
    <button type="submit" class="primary">Kaydet</button> <button type="button" data-cancel>Vazgeç</button></form>`;
  article.querySelector("input").focus();
}

/* ---------- Görev listesi ---------- */
const timeMatch = (h, t) => t === "kisa" ? h <= 1 : t === "orta" ? h > 1 && h <= 3 : h > 3;

function filteredTasks() {
  const q = f.q.toLocaleLowerCase("tr");
  let list = TASKS.filter(t =>
    (!q || `${t.title} ${t.goal} ${t.area} ${t.level}`.toLocaleLowerCase("tr").includes(q))
    && (!f.level.length || f.level.includes(t.level))
    && (!f.area.length || f.area.includes(t.area))
    && (!f.time || timeMatch(t.hours, f.time)));
  // Seviye filtresi seçili değilse kullanıcının kendi seviyesindeki görevler önce gelir
  if (state.level && !f.level.length) {
    list = list.map((t, i) => ({ t, i }))
      .sort((x, y) => (Number(y.t.level === state.level) - Number(x.t.level === state.level)) || x.i - y.i)
      .map(x => x.t);
  }
  return list;
}

function drawTasks() {
  const listEl = $("#list"), pagesEl = $("#pages"), countEl = $("#count");
  if (!listEl || !pagesEl) return;
  const list = filteredTasks();
  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  f.page = Math.min(Math.max(1, f.page), pages);
  const shown = list.slice((f.page - 1) * PAGE_SIZE, f.page * PAGE_SIZE);
  listEl.innerHTML = shown.length
    ? shown.map(taskCard).join("")
    : `<p class="empty">Bu filtrelere uyan görev yok. Bir filtreyi kaldır ya da "Filtreleri Temizle" düğmesine bas.</p>`;
  if (countEl) countEl.textContent = list.length ? `${list.length} görevden ${shown.length} tanesi gösteriliyor.` : "Sonuç bulunamadı.";
  if (pages <= 1) { pagesEl.innerHTML = ""; return; }
  pagesEl.innerHTML = `<button type="button" data-page="${f.page - 1}" aria-label="Önceki sayfa" ${f.page === 1 ? "disabled" : ""}>‹</button>`
    + Array.from({ length: pages }, (_, i) => `<button type="button" data-page="${i + 1}" aria-label="${i + 1}. sayfa" ${i + 1 === f.page ? 'aria-current="page"' : ""}>${i + 1}</button>`).join("")
    + `<button type="button" data-page="${f.page + 1}" aria-label="Sonraki sayfa" ${f.page === pages ? "disabled" : ""}>›</button>`;
}

/* ---------- Paylaşım bağlantısı (sıkıştırılmış, eski bağlantılarla uyumlu) ---------- */
function encodeProfile() {
  const payload = {
    v: 2, n: state.name, a: state.about,
    c: state.cards.map(c => [c.title || "", c.tech || "", isUrl(c.link) ? clean(c.link) : "", c.problem || "", c.solution || "", c.learned || ""])
  };
  const bytes = new TextEncoder().encode(JSON.stringify(payload));
  let bin = "";
  bytes.forEach(b => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
const shareUrl = () => location.href.split("#")[0] + "#profil/" + encodeProfile();

function decodeProfile(data) {
  let obj;
  if (data.startsWith("{") || /^%7B/i.test(data)) {
    obj = JSON.parse(decodeURIComponent(data));
  } else {
    if (!/^[A-Za-z0-9_-]+$/.test(data)) throw new Error("bad");
    const b64 = data.replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(b64 + "=".repeat((4 - b64.length % 4) % 4));
    obj = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(bin, ch => ch.charCodeAt(0))));
  }
  if (!obj || typeof obj !== "object") throw new Error("bad");
  const str = v => typeof v === "string" ? v : v == null ? "" : String(v);
  const cards = Array.isArray(obj.c)
    ? obj.c.filter(Array.isArray).map(([title, tech, link, problem, solution, learned]) => ({ title: str(title), tech: str(tech), link: str(link), problem: str(problem), solution: str(solution), learned: str(learned) }))
    : Array.isArray(obj.cards)
      ? obj.cards.filter(c => c && typeof c === "object").map(c => ({ title: str(c.title), tech: str(c.tech), link: str(c.link), problem: str(c.problem), solution: str(c.solution), learned: str(c.learned) }))
      : [];
  return { name: str(obj.n ?? obj.name), about: str(obj.a ?? obj.about), cards };
}

/* ---------- Rozetler ve öneriler ---------- */
const BADGES = [
  { need: 1, name: "İlk Görev", desc: "İlk görevini tamamla." },
  { need: 3, name: "Üç Görev", desc: "Üç görevi tamamla." },
  { need: 5, name: "Beş Görev", desc: "Beş görevi tamamla." },
  { need: 9, name: "Dokuz Görev", desc: "Tüm görevleri tamamla." }
];
const doneCount = () => new Set(state.cards.filter(c => Number.isInteger(c.task)).map(c => c.task)).size;
function nextTask() {
  const open = TASKS.filter(t => !state.cards.some(c => c.task === t.id));
  if (!open.length) return null;
  return (state.level && open.find(t => t.level === state.level)) || open[0];
}
const initials = name => {
  const parts = clean(name).split(/\s+/).filter(Boolean);
  if (!parts.length) return "MF";
  return parts.slice(0, 2).map(p => p[0].toLocaleUpperCase("tr")).join("");
};

/* ---------- Görünümler ---------- */
function profilePanel(tab) {
  if (tab === "hakkimda") {
    return `<section class="card prose" aria-label="Hakkımda">
      <h2>Hakkımda</h2>
      <p>${clean(state.about) ? esc(state.about) : "Henüz kısa bir tanıtım yazmadın. Profili Düzenle düğmesiyle kendini tanıtabilirsin."}</p>
      <ul class="stats">
        <li><b>${doneCount()}</b> / ${TASKS.length} görev tamamlandı</li>
        <li><b>${state.cards.length}</b> proje kartı</li>
        <li>Seviye: <b>${esc(state.level || "Belirtilmedi")}</b></li>
      </ul>
      <h3>Beceriler</h3>
      ${skills(state.cards)}
    </section>`;
  }
  if (tab === "rozetler") {
    const done = doneCount();
    return `<section aria-label="Rozetler">
      <h2 class="sr-only">Rozetler</h2>
      <p class="count">Tamamlanan görev sayısına göre rozet kazanırsın. Şu an ${done} / ${TASKS.length} görev tamamlandı.</p>
      <ul class="badges">${BADGES.map(b => {
        const earned = done >= b.need;
        return `<li class="badge ${earned ? "earned" : ""}">${badgeIcon(earned)}<div><strong>${b.name}</strong><span>${earned ? "Kazanıldı" : "Kilitli: " + b.desc}</span></div></li>`;
      }).join("")}</ul>
    </section>`;
  }
  const cards = state.cards;
  return `<div class="panel-projeler">
    <h2 class="sr-only">Projeler</h2>
    <form id="github" class="import" novalidate>
      <label>GitHub kullanıcı adın <span class="hint">Son güncellenen 6 depo proje kartı olarak eklenir.</span>
        <input name="user" maxlength="39" placeholder="ör. latifbuyukbayrak863-max" autocomplete="off" required>
      </label>
      <button type="submit" class="primary">Depoları getir</button>
      <p class="msg" role="status"></p>
    </form>
    <details class="manual">
      <summary>Depolar gelmezse elle proje kartı ekle</summary>
      <form id="manual" novalidate>
        <div class="cols">
          <label>Proje adı<input name="title" maxlength="80" required></label>
          <label>Teknolojiler <span class="hint">Virgülle ayır: HTML, CSS</span><input name="tech" maxlength="60" required></label>
        </div>
        <label>Proje bağlantısı (isteğe bağlı)<input name="link" type="url" inputmode="url" placeholder="https://" maxlength="300"></label>
        <label>Kısa açıklama<textarea name="desc" maxlength="300" required></textarea></label>
        <p class="msg error" role="alert"></p>
        <button type="submit">Kartı ekle</button>
      </form>
    </details>
    <div class="grid-projects">${cards.length
      ? cards.map((c, i) => projectCard(c, i, true)).join("")
      : `<p class="empty">Henüz kart yok. <a href="#gorevler">Bir görev seç</a> ya da yukarıdan GitHub depolarını getir.</p>`}</div>
  </div>`;
}

const views = {
  ana() {
    app.innerHTML = `
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-copy">
          <p class="eyebrow">Ücretsiz mikro portfolyo</p>
          <h1 id="hero-title">Görevleri tamamla, portfolyon kendiliğinden oluşsun</h1>
          <p class="lead">Boş sayfayla uğraşma. Bir görev seç, yap, kısaca anlat. Çözümün portfolyo kartına dönüşsün; paylaşım bağlantınla herkes görsün.</p>
          <div class="actions"><a class="btn primary" href="#giris/kayit">Ücretsiz Başla</a> <a class="btn" href="#gorevler">Görevlere Göz At</a></div>
        </div>
        ${heroArt()}
      </section>
      <section aria-labelledby="nasil-title">
        <h2 id="nasil-title">Nasıl çalışır?</h2>
        <ol class="grid grid-3 steps">
          <li class="card step"><span class="step-num" aria-hidden="true">1</span><span class="step-icon">${ICONS.target}</span><h3>Seviyene uygun görevi seç</h3><p>Başlangıç, orta veya ileri seviyeden sana uygun bir görevle başla.</p></li>
          <li class="card step"><span class="step-num" aria-hidden="true">2</span><span class="step-icon">${ICONS.code}</span><h3>Çözümünü linkle ve anlat</h3><p>Çalışan bağlantını ekle; problemi, çözümünü ve öğrendiklerini kısaca yaz.</p></li>
          <li class="card step"><span class="step-num" aria-hidden="true">3</span><span class="step-icon">${ICONS.card}</span><h3>Kartın portfolyona eklensin</h3><p>Anlatımın portfolyo kartına dönüşür; bağlantıyı paylaşarak herkese göster.</p></li>
        </ol>
      </section>
      <section aria-labelledby="one-cikan-title">
        <h2 id="one-cikan-title">Öne çıkan görevler</h2>
        <div class="grid grid-3">${[0, 3, 7].map(i => taskCard(TASKS[i])).join("")}</div>
      </section>`;
  },

  gorevler(_, notice = "") {
    const lvl = LEVELS.map(l => `<label class="check"><input type="checkbox" name="level" value="${l}" ${f.level.includes(l) ? "checked" : ""}><span>${l}</span></label>`).join("");
    const area = AREAS.map(a => `<label class="check"><input type="checkbox" name="area" value="${a}" ${f.area.includes(a) ? "checked" : ""}><span>${a}</span></label>`).join("");
    const time = TIME_OPTIONS.map(([v, l]) => `<label class="check"><input type="radio" name="time" value="${v}" ${f.time === v ? "checked" : ""}><span>${l}</span></label>`).join("");
    app.innerHTML = `
      ${notice ? `<p class="notice" role="status">${esc(notice)}</p>` : ""}
      <div class="page-head">
        <div><h1>Görevler</h1><p class="lead">Seviyene, alanına ve sürene göre bir görev seç.</p></div>
        <label class="search"><span class="sr-only">Görev ara</span><input type="search" name="q" form="filters" placeholder="Görev ara..." value="${esc(f.q)}" autocomplete="off"></label>
      </div>
      <div class="split">
        <aside class="card filters" aria-label="Görev filtreleri">
          <form id="filters">
            <fieldset><legend>Seviye</legend>${lvl}</fieldset>
            <fieldset><legend>Alan</legend>${area}</fieldset>
            <fieldset><legend>Süre</legend>${time}</fieldset>
            <button type="reset">Filtreleri Temizle</button>
          </form>
        </aside>
        <section aria-labelledby="liste-title">
          <h2 class="sr-only" id="liste-title">Görev listesi</h2>
          <p class="count" id="count" role="status"></p>
          <div class="grid-tasks" id="list"></div>
          <nav class="pages" id="pages" aria-label="Görev sayfaları"></nav>
        </section>
      </div>`;
    drawTasks();
  },

  gorev(id, notice) {
    const idx = /^\d+$/.test(String(id)) ? Number(id) : -1;
    const t = idx >= 0 && idx < TASKS.length ? TASKS[idx] : null;
    if (!t) {
      app.innerHTML = `<section class="card empty-state"><h1>Görev bulunamadı</h1><p>Aradığın görev kaldırılmış ya da bağlantı hatalı olabilir.</p><a class="btn primary" href="#gorevler">Tüm görevlere dön</a></section>`;
      return;
    }
    const existing = state.cards.find(c => c.task === t.id);
    const v = k => esc(existing?.[k] || "");
    const areaTip = AREA_TIPS[t.area] ? `<li><b>${t.area} ipucu:</b> ${AREA_TIPS[t.area]}</li>` : "";
    app.innerHTML = `<article class="task-detail">
      ${notice ? `<p class="notice" role="status">${esc(notice)}</p>` : ""}
      <a class="back" href="#gorevler">← Tüm görevler</a>
      <div class="task-head">
        <p class="tags"><span class="tag tag-level" data-level="${t.level}">${t.level}</span><span class="tag tag-area">${t.area}</span><span class="tag">${t.hours} saat</span></p>
        <h1>${t.title}</h1>
        <p class="task-goal">${t.goal}</p>
      </div>
      ${existing ? `<p class="notice" role="status">Bu görev için zaten bir kartın var. Bilgilerini güncelleyip yeniden kaydedebilirsin.</p>` : ""}
      <div class="task-layout">
        <form class="card task-form" data-task="${t.id}" novalidate>
          <fieldset>
            <legend>Çalışan bağlantın</legend>
            <label>Çözüm linki <span class="hint">Yayınlanmış sayfa ya da depo bağlantısı (http:// veya https:// ile başlamalı)</span>
              <input name="link" type="url" inputmode="url" placeholder="https://" maxlength="300" value="${v("link")}" required>
            </label>
          </fieldset>
          <fieldset>
            <legend>Projeni anlat</legend>
            <p class="hint">Kriter: üç anlatım alanının her birinde en az 15 karakter.</p>
            <label>Problem <span class="hint">Bu projede hangi ihtiyacı ya da sorunu ele aldın?</span><textarea name="problem" maxlength="400" required>${v("problem")}</textarea></label>
            <label>Çözüm <span class="hint">Nasıl bir çözüm geliştirdin?</span><textarea name="solution" maxlength="400" required>${v("solution")}</textarea></label>
            <label>Öğrendiğim <span class="hint">Bu görevde öğrendiğin en önemli şey ne oldu?</span><textarea name="learned" maxlength="400" required>${v("learned")}</textarea></label>
            <label>Kullanılan teknoloji<input name="tech" maxlength="60" placeholder="Örn. HTML, CSS" value="${v("tech") || t.area}" required></label>
          </fieldset>
          <p class="msg error" role="alert"></p>
          <div class="actions">
            <button type="submit" class="primary">${existing ? "Değişiklikleri Kaydet" : "Çözümü Gönder"}</button>
            ${existing ? `<a class="btn" href="#portfolyom">Vazgeç</a>` : ""}
          </div>
        </form>
        <aside class="card tips" aria-labelledby="tips-title">
          <h2 id="tips-title">İpuçları</h2>
          <ul>
            ${areaTip}
            <li>Bağlantının tarayıcıda açıldığından emin ol; kırık bir bağlantı kartını göstermez.</li>
            <li>Problem, çözüm ve öğrendiğim alanlarını kısa ama anlaşılır cümlelerle doldur.</li>
            <li>Aynı görevi tekrar gönderirsen önceki kartın yenilenir.</li>
          </ul>
        </aside>
      </div>
    </article>`;
  },

  portfolyom(_, notice = "") {
    const done = doneCount();
    const next = nextTask();
    const name = clean(state.name) || "Adsız portfolyo";
    const about = clean(state.about);
    const tabs = [["projeler", "Projeler"], ["hakkimda", "Hakkımda"], ["rozetler", "Rozetler"]];
    const tabBtns = tabs.map(([id, label]) => `<button type="button" role="tab" id="pf-tab-${id}" data-tab="${id}" aria-controls="pf-panel" aria-selected="${pfTab === id}" tabindex="${pfTab === id ? 0 : -1}">${label}</button>`).join("");
    app.innerHTML = `
      ${notice ? `<p class="notice" role="status">${esc(notice)}</p>` : ""}
      <section class="card profile-band" aria-label="Profil özeti">
        <div class="avatar" aria-hidden="true">${esc(initials(state.name))}</div>
        <div class="profile-main">
          <h1>${esc(name)}</h1>
          <p class="role">Junior Web Geliştirici</p>
          <p class="bio">${about ? esc(about) : "Henüz kısa bir tanıtım eklemedin. Profili Düzenle ile kendini birkaç cümleyle anlat."}</p>
        </div>
        <div class="share-wrap">
          <div>
            <p class="progress-label">İlerleme: <b>${done} / ${TASKS.length}</b> görev</p>
            <progress max="${TASKS.length}" value="${done}" aria-label="Tamamlanan görev ilerlemesi">${done} / ${TASKS.length}</progress>
          </div>
          <div class="share-box">
            <label for="shareUrl">Paylaşım bağlantısı</label>
            <div class="share-row">
              <input id="shareUrl" type="text" readonly value="${esc(shareUrl())}" aria-label="Paylaşım bağlantısı" title="Bağlantıyı seçmek için tıkla">
              <button type="button" id="share" class="primary">Kopyala</button>
            </div>
            <p class="msg info" id="shareMsg" role="status"></p>
          </div>
        </div>
      </section>
      <div class="profile-split">
        <section class="profile-col" aria-label="Portfolyo içeriği">
          <div class="tabs" role="tablist" aria-label="Portfolyo bölümleri">${tabBtns}</div>
          <div id="pf-panel" role="tabpanel" aria-labelledby="pf-tab-${pfTab}">${profilePanel(pfTab)}</div>
        </section>
        <aside class="side" aria-label="Profil bilgileri ve sıradaki görev">
          <section class="card">
            <h2>Hakkımda</h2>
            <p>${about ? esc(about) : "Kısa tanıtımın burada görünecek."}</p>
            <h3>Beceriler</h3>
            ${skills(state.cards)}
            <p class="side-action"><a class="btn" href="#giris/duzenle">Profili Düzenle</a></p>
          </section>
          <section class="card">
            ${next ? `<h2>Sıradaki Görev</h2>
              <p class="tags"><span class="tag tag-level" data-level="${next.level}">${next.level}</span><span class="tag tag-area">${next.area}</span><span class="tag">${next.hours} saat</span></p>
              <h3>${next.title}</h3>
              <p class="muted">${next.goal}</p>
              <a class="btn primary" href="#gorev/${next.id}">Göreve Başla</a>`
            : `<h2>Tebrikler!</h2><p>Tüm görevleri tamamladın. GitHub'dan ya da elle yeni projeler ekleyerek portfolyonu büyütebilirsin.</p>`}
          </section>
        </aside>
      </div>`;
  },

  profil(data) {
    const own = !data; // veri yoksa kullanıcının kendi profili önizlenir
    let p;
    try { p = own ? { name: state.name, about: state.about, cards: state.cards } : decodeProfile(data); }
    catch {
      app.innerHTML = `<section class="card empty-state"><h1>Profil açılamadı</h1><p>Bağlantı eksik ya da bozuk kopyalanmış olabilir. Bağlantıyı paylaşan kişiden yeniden kopyalamasını isteyebilirsin.</p><a class="btn primary" href="#ana">Ana sayfaya dön</a></section>`;
      return;
    }
    if (own && !clean(p.name) && !p.cards.length) {
      app.innerHTML = `<section class="card empty-state"><h1>Henüz profilin yok</h1><p>Kayıt olup ilk görevini tamamladığında herkese açık profilini burada önizleyebilirsin.</p><div class="actions"><a class="btn primary" href="#giris/kayit">Kayıt Ol</a><a class="btn" href="#gorevler">Görevlere Göz At</a></div></section>`;
      return;
    }
    const name = clean(p.name) || "Adsız portfolyo";
    const about = clean(p.about);
    app.innerHTML = `
      ${own ? `<p class="notice" role="status">Bu, profilinin herkese görünen hali. Paylaşmak için <a href="#portfolyom">Portfolyom</a> sayfasındaki bağlantıyı kopyala.</p>` : ""}
      <section class="card profile-band" aria-label="Profil özeti">
        <div class="avatar" aria-hidden="true">${esc(initials(p.name))}</div>
        <div class="profile-main">
          <h1>${esc(name)}</h1>
          <p class="role">Junior Web Geliştirici</p>
          <p class="bio">${about ? esc(about) : "Bu kişi henüz kısa bir tanıtım eklememiş."}</p>
        </div>
      </section>
      <section aria-labelledby="public-projeler">
        <h2 id="public-projeler">Projeler</h2>
        ${p.cards.length
          ? `<div class="grid-projects">${p.cards.map(c => projectCard(c, null, false)).join("")}</div>`
          : `<p class="empty">Bu profilde henüz proje kartı yok.</p>`}
      </section>`;
  },

  giris(data) {
    const mode = data === "kayit" ? "kayit" : data === "duzenle" ? "duzenle" : "giris";
    const titles = { kayit: "Kayıt Ol", giris: "Giriş Yap", duzenle: "Profili Düzenle" };
    const first = clean(state.name).split(/\s+/)[0];
    const leads = {
      kayit: "Adını, kısa tanıtımını ve seviyeni yaz; profilin bu tarayıcıda oluşsun.",
      giris: state.name ? `Tekrar hoş geldin, ${first}. Bilgilerini güncelleyip devam edebilirsin.` : "Adını, kısa tanıtımını ve seviyeni yaz; profilin bu tarayıcıda oluşsun.",
      duzenle: "Adını, tanıtımını ya da seviyeni güncelle."
    };
    const levelOptions = `<option value="" disabled ${state.level ? "" : "selected"}>Seviyeni seç</option>` + LEVELS.map(l => `<option value="${l}" ${state.level === l ? "selected" : ""}>${l}</option>`).join("");
    app.innerHTML = `<section class="prose">
      <h1>${titles[mode]}</h1>
      <p class="lead">${esc(leads[mode])}</p>
      <form id="login" class="card" data-mode="${mode}" novalidate>
        <label>Ad soyad<input name="name" maxlength="60" autocomplete="name" value="${esc(state.name)}" required></label>
        <label>Hakkımda <span class="hint">Kısa bir tanıtım (isteğe bağlı, en fazla 400 karakter)</span><textarea name="about" maxlength="400">${esc(state.about)}</textarea></label>
        <label>Seviye <span class="hint">Sana uygun görevler bu seviyeye göre önerilir.</span><select name="level" required>${levelOptions}</select></label>
        <p class="msg error" role="alert"></p>
        <button type="submit" class="primary">${mode === "duzenle" ? "Değişiklikleri Kaydet" : mode === "kayit" ? "Kaydı Tamamla" : "Giriş Yap"}</button>
      </form>
      <p class="muted">Veriler yalnızca bu tarayıcıda saklanır; sunucuya gönderilmez.</p>
    </section>`;
  },

  hakkinda() {
    app.innerHTML = `<article class="prose">
      <h1>Hakkında</h1>
      <p>MikroFolyo, web geliştirmeye yeni başlayanlar için ücretsiz bir mikro portfolyo platformudur. Kısa görevleri tamamlar, çözümünü bağlantısıyla birlikte anlatırsın; her görev portfolyonda bir proje kartına dönüşür.</p>
      <p>Kayıt için sunucu gerekmez: adını, seviyeni ve projelerini bu tarayıcı saklar. Portfolyonu tek bir bağlantıyla paylaşabilir, GitHub depolarını içe aktarabilirsin.</p>
      <h2>Nasıl çalışır?</h2>
      <ol>
        <li>Görevler sayfasından seviyene ve sürene uygun bir görev seç.</li>
        <li>Çalışan bağlantını ekle; problemi, çözümünü ve öğrendiklerini yaz.</li>
        <li>Kartın Portfolyom sayfasına eklensin; paylaşım bağlantısını kopyalayıp istediğin kişiye gönder.</li>
      </ol>
      <h2 id="sss">Sık sorulan sorular</h2>
      <details class="faq"><summary>MikroFolyo ücretli mi?</summary><p>Hayır. Tüm görevler ve portfolyo özellikleri ücretsizdir.</p></details>
      <details class="faq"><summary>Verilerim nerede saklanıyor?</summary><p>Adın, tanıtımın ve proje kartların yalnızca kullandığın tarayıcının yerel depolama alanında (localStorage) tutulur. Sunucuya gönderilmez.</p></details>
      <details class="faq"><summary>Portfolyomu nasıl paylaşırım?</summary><p>Portfolyom sayfasındaki "Kopyala" düğmesiyle paylaşım bağlantını alabilirsin. Bağlantı profil bilgilerini ve proje kartlarını içerir; bağlantıyı açan kişi bunları görebilir.</p></details>
      <details class="faq"><summary>GitHub projelerimi ekleyebilir miyim?</summary><p>Evet. Portfolyom sayfasında GitHub kullanıcı adını yazıp "Depoları getir" düğmesine bas; son güncellenen altı depo kart olarak eklenir. Depolar gelmezse elle proje kartı ekleyebilirsin.</p></details>
      <details class="faq"><summary>Seviyemi sonradan değiştirebilir miyim?</summary><p>Evet. Profili Düzenle sayfasından seviyeni güncelleyebilirsin; sıradaki görev önerisi ve görev filtresi yeni seviyene göre güncellenir.</p></details>
      <p><a class="btn" href="#iletisim">Bize yaz</a></p>
    </article>`;
  },

  iletisim() {
    app.innerHTML = `<article>
      <h1>İletişim</h1>
      <p class="lead">Soru, öneri ya da hata bildirimi için formu doldur; e-posta uygulamanda hazır bir taslak açılsın.</p>
      <div class="contact-grid">
        <form id="contact" class="card contact-form" novalidate>
          <label>Adın<input name="name" maxlength="60" autocomplete="name" required></label>
          <label>E-posta<input name="email" type="email" maxlength="120" autocomplete="email" required></label>
          <label>Mesajın<textarea name="message" maxlength="1000" required></textarea></label>
          <p class="msg error" role="alert"></p>
          <button type="submit" class="primary">E-postayı hazırla</button>
        </form>
        <aside class="card contact-aside">
          <h2>Doğrudan yaz</h2>
          <p>Form, e-posta uygulamanda bir taslak açar; göndermek için orada onaylaman gerekir. İstersen doğrudan şu adrese yazabilirsin:</p>
          <p><a class="mail-link" href="mailto:${ILETISIM_EPOSTA}">${ILETISIM_EPOSTA}</a></p>
          <p class="muted">Form bilgileri yalnızca e-posta taslağına eklenir; başka bir yere gönderilmez.</p>
        </aside>
      </div>
    </article>`;
  }
};

/* ---------- Yönlendirme ---------- */
const NAV_OF = { ana: "ana", gorevler: "gorevler", gorev: "gorevler", portfolyom: "portfolyom", profil: "profil" };

function syncHeader() {
  const gh = document.querySelector('footer a[href^="https://github.com/"]');
  if (gh) gh.href = GITHUB_PROFIL;
  const g = document.querySelector('header [data-nav="giris"]');
  const k = document.querySelector('header [data-nav="kayit"]');
  if (!g || !k) return;
  if (state.name) {
    g.textContent = "Merhaba, " + clean(state.name).split(/\s+/)[0];
    g.href = "#portfolyom";
    k.textContent = "Profili Düzenle";
    k.href = "#giris/duzenle";
  } else {
    g.textContent = "Giriş Yap";
    g.href = "#giris";
    k.textContent = "Kayıt Ol";
    k.href = "#giris/kayit";
  }
}

function pageTitle(view, arg) {
  if (view === "ana") return "MikroFolyo: görevleri tamamla, portfolyon oluşsun";
  if (view === "gorev") {
    const idx = /^\d+$/.test(arg) ? Number(arg) : -1;
    const t = TASKS[idx];
    return `${t ? t.title : "Görev bulunamadı"} | MikroFolyo`;
  }
  if (view === "giris") return `${arg === "kayit" ? "Kayıt Ol" : arg === "duzenle" ? "Profili Düzenle" : "Giriş Yap"} | MikroFolyo`;
  if (view === "profil") return `${arg ? "Paylaşılan Profil" : "Profilim"} | MikroFolyo`;
  const names = { gorevler: "Görevler", portfolyom: "Portfolyom", hakkinda: "Hakkında", iletisim: "İletişim" };
  return `${names[view] || "MikroFolyo"} | MikroFolyo`;
}

let lastView = "";
function route() {
  const raw = location.hash.slice(1);
  const [page, ...rest] = raw.split("/");
  const arg = rest.join("/");
  const known = page === "sss" || Object.hasOwn(views, page);
  const view = page === "sss" ? "hakkinda" : known ? page : "ana";
  const notice = flash;
  flash = "";
  // Portfolyoya başka bir sayfadan dönüldüğünde Projeler sekmesi açılır
  if (view !== "portfolyom" || lastView !== "portfolyom") pfTab = "projeler";
  lastView = view;
  syncHeader();
  views[view](arg, notice);
  document.title = pageTitle(view, arg);

  // Üst menü: detay sayfaları da bağlı oldukları ana bölümü işaretler
  let navKey = NAV_OF[view] || "";
  if (view === "giris") navKey = arg === "kayit" ? "kayit" : arg === "duzenle" ? "portfolyom" : "giris";
  if (state.name && (navKey === "giris" || navKey === "kayit")) navKey = arg === "duzenle" ? "portfolyom" : "";
  document.querySelectorAll("header [data-nav]").forEach(a => {
    if (a.dataset.nav === navKey) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  // Alt menü aktif bağlantısı
  const footKey = page === "sss" ? "sss" : view === "hakkinda" ? "hakkinda" : view === "iletisim" ? "iletisim" : "";
  document.querySelectorAll("footer nav a").forEach(a => {
    if (a.getAttribute("href") === "#" + footKey) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });

  app.focus({ preventScroll: true });
  if (page === "sss") {
    const el = document.getElementById("sss");
    if (el) { el.scrollIntoView({ block: "start" }); return; }
  }
  scrollTo(0, 0);
}

function go(hash, message = "") {
  flash = message;
  if (location.hash === hash) route(); else location.hash = hash;
}

function setProfileTab(tab, focus = false) {
  if (!["projeler", "hakkimda", "rozetler"].includes(tab)) return;
  pfTab = tab;
  $$('[role="tab"]').forEach(t => {
    const on = t.dataset.tab === tab;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    if (on && focus) t.focus();
  });
  const panel = $("#pf-panel");
  if (panel) {
    panel.innerHTML = profilePanel(tab);
    panel.setAttribute("aria-labelledby", "pf-tab-" + tab);
  }
}

/* ---------- Form yardımcıları ---------- */
function formData(form) {
  const d = {};
  for (const [k, v] of new FormData(form)) d[k] = typeof v === "string" ? v.trim() : v;
  return d;
}
function clearInvalid(form) {
  form.querySelectorAll("[aria-invalid]").forEach(el => el.removeAttribute("aria-invalid"));
}
function fail(form, message, fields = []) {
  clearInvalid(form);
  const msg = form.querySelector(".msg");
  if (msg) { msg.className = "msg error"; msg.textContent = message; }
  fields.forEach(n => form.querySelectorAll(`[name="${n}"]`).forEach(el => el.setAttribute("aria-invalid", "true")));
  if (fields.length) {
    const first = form.querySelector(`[name="${fields[0]}"]`);
    if (first) first.focus();
  }
}

/* ---------- Olaylar ---------- */
addEventListener("hashchange", route);

app.addEventListener("focusin", e => { if (e.target.id === "shareUrl") e.target.select(); });

// Filtreler: arama kutusu form="filters" ile forma bağlı olduğundan burada birlikte okunur
app.addEventListener("input", e => {
  const el = e.target;
  if (!el.form || el.form.id !== "filters") return;
  const fd = new FormData(el.form);
  Object.assign(f, {
    q: String(fd.get("q") || "").trim(),
    level: fd.getAll("level").map(String),
    area: fd.getAll("area").map(String),
    time: String(fd.get("time") || ""),
    page: 1
  });
  drawTasks();
});

app.addEventListener("reset", e => {
  if (e.target.id !== "filters") return;
  e.preventDefault();
  Object.assign(f, { q: "", level: [], area: [], time: "", page: 1 });
  views.gorevler();
  const btn = $("#filters button[type=reset]");
  if (btn) btn.focus({ preventScroll: true });
});

app.addEventListener("click", async e => {
  if (e.target.id === "shareUrl") { e.target.select(); return; }
  const b = e.target.closest("button");
  if (!b) return;

  if (b.dataset.page !== undefined) {
    const p = Number(b.dataset.page);
    if (!Number.isFinite(p) || p < 1 || p === f.page) return;
    f.page = p;
    drawTasks();
    $("#list").scrollIntoView({ block: "start" });
    const cur = $("#pages [aria-current='page']");
    if (cur) cur.focus({ preventScroll: true });
    return;
  }
  if (b.dataset.tab) { setProfileTab(b.dataset.tab); return; }
  if (b.dataset.edit !== undefined) {
    openCardEditor(b.closest("article"), Number(b.dataset.edit));
    return;
  }
  if (b.dataset.cancel !== undefined) { route(); return; }

  if (b.dataset.del !== undefined) {
    const i = Number(b.dataset.del);
    if (!Number.isInteger(i) || i < 0 || i >= state.cards.length) return;
    const title = state.cards[i].title || "Bu";
    if (!confirm(`"${title}" kartı silinsin mi?`)) return;
    state.cards.splice(i, 1);
    save();
    go("#portfolyom", "Kart silindi.");
    return;
  }
  if (b.id === "share") {
    const input = $("#shareUrl"), msg = $("#shareMsg");
    const url = input ? input.value : "";
    try {
      await navigator.clipboard.writeText(url);
      msg.className = "msg ok";
      msg.textContent = "Bağlantı kopyalandı.";
    } catch {
      prompt("Bağlantıyı kopyala:", url);
      msg.className = "msg info";
      msg.textContent = "Bağlantı panoya kopyalanamadı; açılan pencereden kopyalayabilirsin.";
    }
  }
});

// Sekmelerde ok tuşlarıyla gezinme
app.addEventListener("keydown", e => {
  const tab = e.target.closest('[role="tab"]');
  if (!tab) return;
  const tabs = $$('[role="tab"]');
  const i = tabs.indexOf(tab);
  let n = -1;
  if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
  else if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
  else if (e.key === "Home") n = 0;
  else if (e.key === "End") n = tabs.length - 1;
  if (n >= 0) { e.preventDefault(); setProfileTab(tabs[n].dataset.tab, true); }
});

app.addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.target;
  const d = formData(form);
  if (form.id === "edit") {
    const card = state.cards[Number(form.dataset.index)];
    if (!card) return;
    if (!d.title) return fail(form, "Başlık boş olamaz.", ["title"]);
    if (d.link && !isUrl(d.link)) return fail(form, "Geçerli bir bağlantı yaz ya da alanı boş bırak.", ["link"]);
    Object.assign(card, { title: d.title, tech: d.tech, link: d.link, problem: d.problem, solution: d.solution, learned: d.learned });
    save();
    go("#portfolyom", "Kart güncellendi.");
    return;
  }
  clearInvalid(form);

  if (form.id === "login") {
    const name = d.name || "", about = d.about || "", level = d.level || "";
    if (name.length < 2) return fail(form, "Adını en az 2 karakter yaz.", ["name"]);
    if (!LEVELS.includes(level)) return fail(form, "Seviyeni seç.", ["level"]);
    state.name = name;
    state.about = about;
    state.level = level;
    save();
    f.level = [level];
    f.page = 1; // görev filtresi kullanıcının seviyesiyle başlar
    const mode = form.dataset.mode || "giris";
    if (mode === "duzenle") go("#portfolyom", "Profilin güncellendi.");
    else go("#gorevler", mode === "kayit" ? "Kaydın tamamlandı. Seviyene uygun görevlerden başlayabilirsin." : "Profilin kaydedildi. İyi çalışmalar!");
    return;
  }

  if (form.id === "contact") {
    const name = d.name || "", email = d.email || "", message = d.message || "";
    if (name.length < 2) return fail(form, "Adını en az 2 karakter yaz.", ["name"]);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(form, "Geçerli bir e-posta adresi yaz.", ["email"]);
    if (message.length < 10) return fail(form, "Mesajın en az 10 karakter olmalı.", ["message"]);
    const msg = form.querySelector(".msg");
    location.href = `mailto:${ILETISIM_EPOSTA}?subject=${encodeURIComponent("MikroFolyo: " + name)}&body=${encodeURIComponent(message + "\n\n" + email)}`;
    msg.className = "msg ok";
    msg.setAttribute("role", "status");
    msg.textContent = `E-posta uygulaman taslakla açılıyor. Açılmazsa doğrudan ${ILETISIM_EPOSTA} adresine yazabilirsin.`;
    return;
  }

  if (form.dataset.task !== undefined) {
    const id = Number(form.dataset.task);
    const task = TASKS[id];
    if (!Number.isInteger(id) || !task) return fail(form, "Bu göreve ait bilgi bulunamadı. Görevler sayfasına dönüp tekrar dene.");
    const link = d.link || "", problem = d.problem || "", solution = d.solution || "", learned = d.learned || "", tech = d.tech || "";
    if (!isUrl(link)) return fail(form, "http:// veya https:// ile başlayan geçerli bir bağlantı yaz.", ["link"]);
    const short = [["problem", problem], ["solution", solution], ["learned", learned]].filter(([, v]) => v.length < 15).map(([k]) => k);
    if (short.length) return fail(form, "Problem, çözüm ve öğrendiğim alanlarının her birine en az 15 karakter yaz.", short);
    if (!tech) return fail(form, "Kullandığın teknolojiyi belirt.", ["tech"]);
    state.cards = state.cards.filter(c => c.task !== id).concat({ task: id, title: task.title, link, problem, solution, learned, tech });
    save();
    pfTab = "projeler";
    go("#portfolyom", `"${task.title}" kartın portfolyona eklendi.`);
    return;
  }

  if (form.id === "github") {
    const msg = form.querySelector(".msg");
    const user = (d.user || "").replace(/^@/, "");
    if (!/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/.test(user)) {
      msg.className = "msg error";
      msg.textContent = "Geçerli bir GitHub kullanıcı adı yaz (harf, rakam ve tire).";
      form.elements.user.focus();
      return;
    }
    msg.className = "msg info";
    msg.textContent = "Depolar getiriliyor…";
    try {
      const r = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?sort=updated&per_page=6`);
      if (!r.ok) throw new Error(String(r.status));
      const repos = await r.json();
      if (!Array.isArray(repos)) throw new Error("bad");
      const fresh = repos.filter(x => x && x.html_url && !state.cards.some(c => c.link === x.html_url)).map(x => ({
        title: x.name, tech: x.language || "", link: x.html_url, problem: "", solution: x.description || "", learned: ""
      }));
      state.cards.push(...fresh);
      save();
      pfTab = "projeler";
      go("#portfolyom", fresh.length ? `${fresh.length} depo portfolyona eklendi.` : "Yeni depo bulunamadı; bu depolar zaten portfolyonda.");
    } catch {
      msg.className = "msg error";
      msg.textContent = "Depolar alınamadı. Kullanıcı adını kontrol et ya da aşağıdan elle proje kartı ekle.";
    }
    return;
  }

  if (form.id === "manual") {
    const title = d.title || "", tech = d.tech || "", link = d.link || "", desc = d.desc || "";
    if (title.length < 2) return fail(form, "Proje adını yaz.", ["title"]);
    if (!tech) return fail(form, "En az bir teknoloji yaz (ör. HTML, CSS).", ["tech"]);
    if (link && !isUrl(link)) return fail(form, "Bağlantı http:// veya https:// ile başlamalı ya da boş bırakılmalı.", ["link"]);
    if (desc.length < 15) return fail(form, "Kısa açıklamaya en az 15 karakter yaz.", ["desc"]);
    state.cards.push({ title, tech, link, problem: "", solution: desc, learned: "" });
    save();
    pfTab = "projeler";
    go("#portfolyom", `"${title}" proje kartı eklendi.`);
  }
});

route();
