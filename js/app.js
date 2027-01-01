const LANG_KEY = "kudrya-lang";
const HERO_FLICKER_KEY = "kudrya-hero-flicker";
const ANIM_OPT_OUT_KEY = "kudrya-anim-off";
const ANIM_TEST_KEY = "kudrya-anim-test";
const ANIMATIONS = {
  reveal: false,
  cardHover: true,
  pageTransition: false,
  filterAnim: false,
  heroFlicker: false,
  bgDrift: false,
  micro: true,
};
const FILTERS = [
  { id: "all", ru: "Все", en: "All" },
  { id: "games", ru: "Видеоигры", en: "Video games" },
  { id: "rpg", ru: "НРИ", en: "Tabletop RPGs" },
  { id: "larp", ru: "LARP", en: "LARP" },
  { id: "team", ru: "Командные игры", en: "Team games" },
  { id: "prototypes", ru: "Прототипы", en: "Prototypes" },
  { id: "awards", ru: "Достижения", en: "Achievements" },
];

const TAG_EN = {
  "Видеоигра": "Video game",
  "Прототип": "Prototype",
  "Unity": "Unity",
  "2D": "2D",
  "ПК": "PC",
  "Android": "Android",
  "LARP": "LARP",
  "Достижения": "Achievement",
  "Настольная ролевая игра": "Tabletop RPG",
  "Fate Core": "Fate Core",
  "Курс": "Course",
  "Геймдизайн": "Game design",
  "Документ": "Document",
  "Командная игра": "Team game",
  "Pathfinder 2": "Pathfinder 2",
  "FoundryVTT": "Foundry VTT",
  "Мышиная стража": "Mouse Guard",
  "Мастер-класс": "Master class",
  "Dungeon World": "Dungeon World",
  "Книга": "Book",
  "Нарратив": "Narrative",
};

const MAIN_CONTACTS = [
  { href: "https://vk.ru/dmutaliev", icon: "vk", label: "VK", value: "vk.ru/dmutaliev" },
  { href: "https://t.me/dmutaliev", icon: "telegram", label: "Telegram", value: "t.me/dmutaliev" },
  { href: "mailto:mutalievdaniil@gmail.com", icon: "mail", label: "Email", value: "mutalievdaniil@gmail.com" },
];

const SIDE_CONTACTS = [
  { href: "https://t.me/kudryagm", icon: "telegram", label: { ru: "Блог в Telegram", en: "Telegram blog" }, value: "t.me/kudryagm" },
  { href: "https://vk.com/kudryagm", icon: "vk", label: { ru: "Блог во VK", en: "VK blog" }, value: "vk.com/kudryagm" },
];

const ICONS = {
  vk: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.9 17.5h1.4s.4 0 .6-.3c.2-.2.2-.6.2-.6s0-1.8.8-2.1c.8-.3 1.9 1.7 3 2.5.9.6 1.5.5 1.5.5l3-.1s1.6-.1.8-1.3c-.1-.1-.5-1-2.5-2.8-2.1-1.9-1.8-1.6.7-4.9 1.6-2.1 2.2-3.4 2-3.9-.2-.5-1.3-.4-1.3-.4h-3.4s-.3 0-.4.2c-.2.2-.3.6-.3.6s-.5 1.4-1.2 2.6c-1.5 2.5-2.1 2.6-2.3 2.5-.6-.4-.4-1.5-.4-2.3 0-2.5.4-3.5-.7-3.8-.4-.1-.6-.1-1.6-.1-1.2 0-2.2 0-2.8.3-.4.2-.7.6-.5.7.2 0 .8.1 1 .6.4.6.3 2 .3 2s.2 3.1-.5 3.5c-.5.3-1.1-.3-2.5-2.6-.7-1.2-1.2-2.5-1.2-2.5s-.1-.3-.3-.4c-.2-.2-.6-.2-.6-.2H5.4s-.5 0-.7.2c-.2.2 0 .6 0 .6s2.5 5.8 5.3 8.7c2.6 2.7 5.5 2.5 5.5 2.5z"/></svg>',
  telegram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.5 4.4 18.7 19c-.2 1-.8 1.2-1.6.8l-4.5-3.3-2.2 2.1c-.2.2-.5.5-.9.5l.3-4.6 8.4-7.6c.4-.3-.1-.5-.6-.2L7.2 13.1 2.7 11.7c-1-.3-1-1 .2-1.4L20.2 3.6c.8-.3 1.5.2 1.3.8z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm0 2v.3l8 5 8-5V7H4zm16 10V9.8l-7.4 4.6a1 1 0 0 1-1.2 0L4 9.8V17h16z"/></svg>',
  pdf: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 2h7l5 5v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm7 1.5V8h4.5L14 3.5zM8 13h2.2c1.2 0 2 .7 2 1.8S11.4 16.6 10.2 16.6H9.3V18H8v-5zm1.3 1.1v1.4h.8c.5 0 .8-.3.8-.7s-.3-.7-.8-.7h-.8zM13 13h1.6c1.5 0 2.5 1 2.5 2.5S16.1 18 14.6 18H13v-5zm1.3 1.1v2.8h.3c.8 0 1.3-.5 1.3-1.4s-.5-1.4-1.3-1.4h-.3z"/></svg>',
};

const state = {
  lang: "ru",
  projects: [],
  en: {},
  copy: { ru: null, en: null },
  filter: "all",
  toastTimer: 0,
  resumeRu: "files/resume-ru.pdf?v=c7cc09ba",
  resumeEn: "files/resume-en.pdf?v=357472c2",
  enReady: false,
};

const main = document.getElementById("main");
const nav = document.getElementById("nav");
const burger = document.getElementById("burger");
const toast = document.getElementById("toast");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

function copy() {
  return state.copy[state.lang] || {};
}

function t(key) {
  return displayText(copy()[key] ?? "");
}

function displayText(value) {
  return normalizeQuotes(String(value ?? ""), state.lang);
}

function normalizeQuotes(text, lang) {
  const parts = String(text).split(/(https?:\/\/[^\s)]+)/g);
  return parts.map((part) => (part.startsWith("http") ? part : pairQuotes(part, lang))).join("");
}

function pairQuotes(text, lang) {
  const flat = String(text).replace(/[«»„“”‟"]/g, '"');
  const openOuter = lang === "en" ? "“" : "«";
  const closeOuter = lang === "en" ? "”" : "»";
  const openInner = lang === "en" ? "‘" : "„";
  const closeInner = lang === "en" ? "’" : "“";
  let out = "";
  let depth = 0;
  for (let i = 0; i < flat.length; i += 1) {
    const ch = flat[i];
    if (ch !== '"') {
      out += ch;
      continue;
    }
    const prev = i === 0 ? "" : flat[i - 1];
    const next = flat[i + 1] || "";
    const opensNested = depth > 0 && next !== "" && !/\s/.test(next) && (prev === "" || /[\s([{«„“‘:—–-]/.test(prev));
    if ((depth === 0 || opensNested) && depth < 2) {
      out += depth === 0 ? openOuter : openInner;
      depth += 1;
    } else if (depth > 0) {
      depth -= 1;
      out += depth === 0 ? closeOuter : closeInner;
    } else {
      out += lang === "en" ? "”" : "»";
    }
  }
  while (depth > 0) {
    depth -= 1;
    out += depth === 0 ? closeOuter : closeInner;
  }
  return out;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function safeUrl(url) {
  try {
    const parsed = new URL(url, location.href);
    if (parsed.protocol === "http:" || parsed.protocol === "https:" || parsed.protocol === "mailto:") {
      return parsed.href;
    }
  } catch (e) {}
  return "";
}

function localFile(path) {
  const value = String(path || "");
  if (!value || value.includes("..") || value.startsWith("/") || value.includes("\\")) return "";
  return value;
}

function inlineMd(text) {
  let html = escapeHtml(text);
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
    const href = safeUrl(url.replaceAll("&amp;", "&"));
    if (!href) return label;
    return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  });
  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  return html;
}

function renderMarkdown(src) {
  const lines = String(src || "").replaceAll("\r\n", "\n").split("\n");
  const out = [];
  let list = [];
  const flushList = () => {
    if (!list.length) return;
    out.push(`<ul>${list.map((item) => `<li>${inlineMd(item)}</li>`).join("")}</ul>`);
    list = [];
  };
  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) {
      flushList();
      continue;
    }
    if (line.startsWith("### ")) {
      flushList();
      out.push(`<h3>${inlineMd(line.slice(4))}</h3>`);
      continue;
    }
    if (line.startsWith("- ")) {
      list.push(line.slice(2));
      continue;
    }
    flushList();
    out.push(`<p>${inlineMd(line)}</p>`);
  }
  flushList();
  return out.join("");
}

function projectBySlug(slug) {
  return state.projects.find((p) => p.slug === slug);
}

function localized(project) {
  if (state.lang === "en" && state.en[project.slug]) {
    return { ...project, ...state.en[project.slug] };
  }
  return project;
}

function tagLabel(tag) {
  return state.lang === "en" ? TAG_EN[tag] || tag : tag;
}

function formatDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  if (state.lang === "en") {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${d} ${months[m - 1]} ${y}`;
  }
  return `${String(d).padStart(2, "0")}.${String(m).padStart(2, "0")}.${y}`;
}

function matchesFilter(project, filter) {
  const tags = project.tags || [];
  if (filter === "all") return true;
  if (filter === "games") return tags.includes("Видеоигра");
  if (filter === "rpg") return tags.includes("Настольная ролевая игра");
  if (filter === "larp") return tags.includes("LARP");
  if (filter === "team") return tags.includes("Командная игра");
  if (filter === "prototypes") return isPrototype({ tags });
  if (filter === "awards") return tags.includes("Достижения");
  return true;
}

function card(project, extra = "") {
  const p = localized(project);
  const tags = (project.tags || []).slice(0, 3).map((tag) => `<span class="tag">${escapeHtml(tagLabel(tag))}</span>`).join("");
  return `<a class="card" href="#/project/${encodeURIComponent(project.slug)}" data-nav>
    <span class="card-cover"><img src="${escapeHtml(project.cover)}" alt="" width="640" height="400"></span>
    <div class="body">
      <h3>${escapeHtml(displayText(p.title))}</h3>
      <p>${escapeHtml(displayText(p.short_description))}</p>
      ${extra}
      <div class="tags">${tags}</div>
    </div>
  </a>`;
}

let termTipSeq = 0;

function termTip(kind, word) {
  const id = `term-tip-${kind}-${++termTipSeq}`;
  const label = kind === "larp" ? t("larpInfoLabel") : t("nriInfoLabel");
  const info = kind === "larp" ? t("larpInfo") : t("nriInfo");
  return `<span class="term-tip"><button type="button" class="term-trigger" data-term-tip="${escapeHtml(kind)}" aria-expanded="false" aria-controls="${id}" aria-label="${escapeHtml(label)}"><span class="term-word">${escapeHtml(word)}</span><sup class="term-mark" aria-hidden="true">ⓘ</sup></button><span class="term-pop" id="${id}" role="tooltip" hidden>${escapeHtml(info)}</span></span>`;
}

function keepTermCompound(tip, hyphen, word) {
  if (!hyphen) return tip;
  return `<span class="term-keep">${tip}${hyphen}${word || ""}</span>`;
}

function markTerms(text) {
  const source = escapeHtml(displayText(text));
  const nriWord = state.lang === "en" ? "Tabletop RPG" : "НРИ";
  return source
    .replace(/LARP(?:-([\p{L}\p{N}]+))?/gu, (_, word) => (word ? keepTermCompound(termTip("larp", "LARP"), "-", word) : termTip("larp", "LARP")))
    .replace(new RegExp(`${nriWord}(?:-([\\p{L}\\p{N}]+))?`, "gu"), (_, word) => (word ? keepTermCompound(termTip("nri", nriWord), "-", word) : termTip("nri", nriWord)));
}

function hobbyTags(tags) {
  return `<div class="tags">${tags.map((tag) => `<span class="tag">${markTerms(tag)}</span>`).join("")}</div>`;
}

function isPrototype(project) {
  const tags = project.tags || [];
  return tags.includes("Unity") && tags.includes("Прототип");
}

function projectsHash(filter = "all") {
  return !filter || filter === "all" ? "#/projects" : `#/projects?filter=${encodeURIComponent(filter)}`;
}

function hobbyCover(cover, alt) {
  if (!cover) return "";
  return `<span class="card-cover"><img src="${escapeHtml(cover)}" alt="${escapeHtml(alt || "")}" width="640" height="400" loading="lazy"></span>`;
}

function hobbyLinkCard({ href, cover, alt, title, text, tags, filter }) {
  const filterAttr = filter ? ` data-open-filter="${escapeHtml(filter)}"` : "";
  return `<article class="card hobby-card">
    <a class="hobby-hit" href="${escapeHtml(href)}" data-nav${filterAttr} aria-label="${escapeHtml(displayText(title))}"></a>
    ${hobbyCover(cover, alt)}
    <div class="body">
      <h3>${markTerms(title)}</h3>
      <p>${markTerms(text)}</p>
      ${hobbyTags(tags)}
    </div>
  </article>`;
}

function hobbyPlayText() {
  return t("hobbyPlayText")
    .replace("{game}", copy().hobbyPlayGame || "")
    .replace("{detail}", copy().hobbyPlayDetail || "");
}

function hobbyPlayCard() {
  const cover = "covers/hobby-rogue-trader.jpg";
  const media = cover
    ? hobbyCover(cover, t("hobbyPlayAlt"))
    : `<span class="card-cover icon-cover" aria-hidden="true">
      <svg viewBox="0 0 64 64" width="72" height="72">
        <path fill="none" stroke="#e4c48a" stroke-width="3" stroke-linejoin="round" d="M18 26h28c6 0 10 5 10 11v3c0 5-3 8-7 8-3 0-5-2-7-5H22c-2 3-4 5-7 5-4 0-7-3-7-8v-3c0-6 4-11 10-11z"/>
        <path fill="none" stroke="#e4c48a" stroke-width="3" stroke-linecap="round" d="M24 34v8M20 38h8"/>
        <circle cx="42" cy="36" r="1.8" fill="#e4c48a"/>
        <circle cx="47" cy="40" r="1.8" fill="#e4c48a"/>
      </svg>
    </span>`;
  return `<article class="card hobby-card static">
    ${media}
    <div class="body">
      <h3>${escapeHtml(t("hobbyPlayTitle"))}</h3>
      <p>${escapeHtml(displayText(hobbyPlayText()))}</p>
      ${hobbyTags([t("hobbyPlayTag")])}
    </div>
  </article>`;
}

function resumeHref() {
  if (state.lang === "en") return state.resumeEn || state.resumeRu;
  return state.resumeRu;
}

function resumeDownloadName() {
  if (state.lang === "en" && state.resumeEn) return "Resume_Mutaliev_GameDesigner_EN.pdf";
  return "Rezume_Mutaliev_Gamedesigner_RU.pdf";
}

function resumeButton() {
  const href = resumeHref();
  if (!href) return "";
  return `<a class="btn ghost" href="${escapeHtml(href)}" download="${resumeDownloadName()}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("resume"))}</a>`;
}

function aboutBlock() {
  const paragraphs = copy().aboutParagraphs || [t("aboutText")];
  return `<div class="panel about-panel">${paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}</div>`;
}

function skillPills(items, kind) {
  return `<ul class="skill-list">${(items || []).map((item) => `<li class="skill-pill ${kind}">${escapeHtml(displayText(item))}</li>`).join("")}</ul>`;
}

function skillsBlock() {
  const groups = copy().skillGroups || [];
  const cards = groups.map((group) => `<div class="skill-card${group.id === "languages" ? " skill-card-lang" : ""}">
      <h3>${escapeHtml(group.title)}</h3>
      ${skillPills(group.items, "hard")}
    </div>`).join("");
  return `<section class="sec" id="skills">
    <h2>${escapeHtml(t("skillsTitle"))}</h2>
    <div class="skill-board">
      ${cards}
      <div class="skill-card skill-card-soft">
        <h3>${escapeHtml(t("skillsSoft"))}</h3>
        ${skillPills(copy().softSkills, "soft")}
      </div>
    </div>
  </section>`;
}

function mediaCaption(project, index, item) {
  const en = state.en[project.slug];
  if (state.lang === "en" && en && Array.isArray(en.mediaCaptions) && en.mediaCaptions[index]) {
    return displayText(en.mediaCaptions[index]);
  }
  return displayText(item.caption || item.title || "");
}

function renderGallery(project, items) {
  const buttons = items.map(({ index, item }) => {
    const src = localFile(item.file);
    if (!src) return "";
    const caption = mediaCaption(project, index, item);
    const title = displayText(localized(project).title);
    const shown = plainCaseText(caption) === plainCaseText(title) ? "" : caption;
    const captionHtml = shown ? `<span class="gallery-caption">${escapeHtml(shown)}</span>` : "";
    const landscape = Number(item.width) > Number(item.height);
    const wide = landscape ? " is-landscape" : "";
    return `<button type="button" class="gallery-item${wide}" data-lightbox="${escapeHtml(src)}" data-caption="${escapeHtml(shown)}">
      <img src="${escapeHtml(src)}" alt="${escapeHtml(caption || title)}" loading="lazy">
      ${captionHtml}
    </button>`;
  }).join("");
  return `<div class="gallery">${buttons}</div>`;
}

function renderPdf(project, index, item) {
  const src = localFile(item.file);
  if (!src) return "";
  const name = mediaCaption(project, index, item) || item.original_name || src.split("/").pop();
  const preview = src.replace(/\.pdf$/i, ".preview.jpg");
  return `<article class="pdf-card">
    <div class="pdf-head">
      <span class="pdf-icon">${ICONS.pdf}</span>
      <strong>${escapeHtml(name)}</strong>
      <a class="btn ghost" href="${escapeHtml(src)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("openPdf"))}</a>
    </div>
    <a class="pdf-preview" href="${escapeHtml(src)}" target="_blank" rel="noopener noreferrer">
      <img src="${escapeHtml(preview)}" alt="${escapeHtml(name)}">
    </a>
  </article>`;
}

function plainCaseText(value) {
  return displayText(String(value || "").replace(/\{\{media:\d+\}\}/g, " "))
    .replace(/\s+/g, " ")
    .replace(/^(i|я)\s+/i, "")
    .replace(/[.。]+$/g, "")
    .trim()
    .toLowerCase();
}

function caseBodySource(project, localizedProject) {
  const body = localizedProject.body_markdown || "";
  if (plainCaseText(body) !== plainCaseText(localizedProject.short_description)) return body;
  return (body.match(/\{\{media:\d+\}\}/g) || []).join("\n\n");
}

function renderCaseBody(project, body) {
  const media = project.media || [];
  const source = String(body || "");
  const tokens = [];
  const used = new Set();
  const re = /\{\{media:(\d+)\}\}/g;
  let last = 0;
  let match;
  while ((match = re.exec(source))) {
    if (match.index > last) tokens.push({ type: "text", value: source.slice(last, match.index) });
    tokens.push({ type: "media", index: Number(match[1]) });
    used.add(Number(match[1]));
    last = match.index + match[0].length;
  }
  if (last < source.length) tokens.push({ type: "text", value: source.slice(last) });
  media.forEach((_, index) => {
    if (!used.has(index)) tokens.push({ type: "media", index });
  });

  const out = [];
  let gallery = [];
  const flushGallery = () => {
    if (!gallery.length) return;
    out.push(renderGallery(project, gallery));
    gallery = [];
  };
  for (const token of tokens) {
    if (token.type === "text") {
      const html = renderMarkdown(displayText(token.value));
      if (html) {
        flushGallery();
        out.push(html);
      }
      continue;
    }
    const item = media[token.index];
    if (!item) continue;
    if (item.type === "image") gallery.push({ index: token.index, item });
    else {
      flushGallery();
      if (item.type === "pdf") out.push(renderPdf(project, token.index, item));
    }
  }
  flushGallery();
  return out.join("");
}

function caseLinks(project) {
  const links = (project.links || []).filter((link) => link.kind === "product" || link.kind === "resource");
  if (!links.length) return "";
  const labels = copy().linkLabels || {};
  return `<div class="link-row">${links.map((link) => {
    const href = safeUrl(link.url);
    if (!href) return "";
    const label = displayText(labels[link.label] || link.label || href);
    return `<a class="btn ghost" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`;
  }).join("")}</div>`;
}

function sergeantEvents() {
  const order = new Map(state.projects.map((project, index) => [project.slug, index]));
  return state.projects
    .filter((project) => (project.tags || []).includes("LARP") && project.date >= "2026-01-01" && project.date < "2026-09-11")
    .sort((a, b) => {
      const byDate = a.date.localeCompare(b.date);
      if (byDate) return byDate;
      const aAward = (a.tags || []).includes("Достижения") ? 1 : 0;
      const bAward = (b.tags || []).includes("Достижения") ? 1 : 0;
      if (aAward !== bAward) return aAward - bAward;
      return order.get(b.slug) - order.get(a.slug);
    });
}

function sergeantBackstory() {
  const items = sergeantEvents().map((project) => {
    const title = displayText(localized(project).title);
    return `<li><span class="case-date">${escapeHtml(formatDate(project.date))}</span><span class="event-title">${escapeHtml(title)}</span></li>`;
  }).join("");
  return `<div class="prose sergeant-story">
    <p>${escapeHtml(t("sergeantJoin"))}</p>
    <p>${escapeHtml(t("sergeantBefore"))}</p>
    <ul>${items}</ul>
    <p>${escapeHtml(t("sergeantAppointed"))}</p>
  </div>`;
}

function setMenu(open) {
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? t("menuClose") : t("menuOpen"));
  nav.classList.toggle("open", open);
  syncHeaderOffset();
}

function syncHeaderOffset() {
  const header = document.querySelector(".hdr");
  const height = header ? Math.ceil(header.getBoundingClientRect().height) : 68;
  const offset = height + 12;
  document.documentElement.style.setProperty("--header-offset", `${offset}px`);
  return offset;
}

function showToast(text) {
  clearTimeout(state.toastTimer);
  toast.innerHTML = `<div class="toast-inner">${escapeHtml(text)}</div>`;
  state.toastTimer = setTimeout(() => {
    toast.innerHTML = "";
  }, 3200);
}

function applyChrome() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === state.lang));
  });
  syncResumeLinks();
  if (!state.copy[state.lang]) return;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.getElementById("skip").textContent = t("skip");
  burger.setAttribute("aria-label", nav.classList.contains("open") ? t("menuClose") : t("menuOpen"));
  if (t("closeLightbox")) lightboxClose.setAttribute("aria-label", t("closeLightbox"));
}

function syncResumeLinks() {
  document.querySelectorAll("[data-resume-link]").forEach((el) => {
    const href = resumeHref();
    if (href) {
      el.hidden = false;
      el.setAttribute("href", href);
      el.setAttribute("download", resumeDownloadName());
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    } else {
      el.hidden = true;
    }
  });
}

function setActiveNav(hash) {
  document.querySelectorAll(".nav a").forEach((a) => {
    const href = a.getAttribute("href");
    const path = (hash || "").split("?")[0];
    const on = href === path || (path.startsWith("#/project/") && href === "#/projects");
    if (on) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

function contactLabel(contact) {
  return typeof contact.label === "string" ? contact.label : contact.label[state.lang];
}

function contactsBlock() {
  const mainCards = MAIN_CONTACTS.map((contact) => {
    const external = contact.href.startsWith("http");
    return `<a class="contact-card" href="${escapeHtml(contact.href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>
      <span class="contact-icon">${ICONS[contact.icon]}</span>
      <span class="contact-text"><strong>${escapeHtml(contactLabel(contact))}</strong><span>${escapeHtml(contact.value)}</span></span>
    </a>`;
  }).join("");
  const side = SIDE_CONTACTS.map((contact) => `<a class="side-link" href="${escapeHtml(contact.href)}" target="_blank" rel="noopener noreferrer">
      <span class="contact-icon small">${ICONS[contact.icon]}</span>
      <span>${escapeHtml(contactLabel(contact))}</span>
    </a>`).join("");
  const resume = resumeHref()
    ? `<a class="side-link" href="${escapeHtml(resumeHref())}" download="${resumeDownloadName()}" target="_blank" rel="noopener noreferrer">
      <span class="contact-icon small">${ICONS.pdf}</span>
      <span>${escapeHtml(t("resume"))}</span>
    </a>`
    : "";
  return `<div class="contact-grid main-contacts">${mainCards}</div>
    <p class="side-label">${escapeHtml(t("contactsMore"))}</p>
    <div class="side-contacts">${side}${resume}</div>`;
}

function homePage() {
  const post = projectBySlug("vanshot-post-naveki");
  const watch = projectBySlug("kontsept-dokument-igry-posledniy-karaul");
  const legion = projectBySlug("mladshiy-serzhant-pekhotnogo-otryada-rzhavogo-legiona");
  const prototypes = state.projects.filter(isPrototype);
  const unity = prototypes.slice(0, 3);
  const nriCover = (post && post.cover) || "covers/vanshot-post-naveki.jpg";
  return `<div class="wrap">
    <section class="hero">
      <div class="avatar-wrap">
        <img class="avatar" src="photo-400.jpg?v=40dcd07e" srcset="photo-400.jpg?v=40dcd07e 400w, photo-800.jpg?v=f93c9b8e 800w" sizes="(max-width: 360px) 128px, (max-width: 760px) 148px, 196px" alt="${escapeHtml(t("photoAlt"))}" width="196" height="196" decoding="async">
      </div>
      <div>
        <p class="eyebrow">${escapeHtml(t("heroEyebrow"))}</p>
        <h1 class="hero-name">${escapeHtml(t("heroName"))}<br><span class="aka">${escapeHtml(t("heroAka"))}</span></h1>
        <p class="lead">${escapeHtml(t("heroLead"))}</p>
        <div class="cta">
          <a class="btn primary" href="https://t.me/dmutaliev" target="_blank" rel="noopener noreferrer">${escapeHtml(t("ctaContacts"))}</a>
          ${resumeButton()}
        </div>
      </div>
    </section>
    <section class="sec" id="about">
      <h2>${escapeHtml(t("aboutTitle"))}</h2>
      ${aboutBlock()}
    </section>
    ${skillsBlock()}
    <section class="sec" id="key-projects">
      <div class="sec-head"><h2>${escapeHtml(t("keyTitle"))}</h2></div>
      <div class="grid two">
        ${card(watch, `<p class="note">${escapeHtml(t("watchKicker"))}. ${escapeHtml(t("watchText"))}</p>`)}
        ${card(post, `<p class="note">${escapeHtml(t("postKicker"))}. ${escapeHtml(t("postText"))}</p>`)}
      </div>
      <a class="btn primary wide" href="#/projects" data-nav>${escapeHtml(t("seeAllProjects").replace("{count}", String(state.projects.length)))}</a>
    </section>
    <section class="sec" id="prototypes">
      <div class="sec-head"><h2>${escapeHtml(t("unityTitle"))}</h2></div>
      <p class="muted">${escapeHtml(t("unityLead"))}</p>
      <div class="grid">${unity.map((p) => card(p)).join("")}</div>
      <a class="btn primary wide" href="${projectsHash("prototypes")}" data-nav>${escapeHtml(t("seeAllPrototypes").replace("{count}", String(prototypes.length)))}</a>
    </section>
    <section class="sec" id="hobbies">
      <div class="sec-head"><h2>${escapeHtml(t("hobbyTitle"))}</h2></div>
      <div class="grid hobbies">
        ${hobbyLinkCard({
          href: "#/project/mladshiy-serzhant-pekhotnogo-otryada-rzhavogo-legiona",
          cover: "covers/hobby-sergeant.jpg",
          alt: t("hobbySergeantAlt"),
          title: localized(legion).title,
          text: t("hobbySergeantText"),
          tags: (legion.tags || []).map(tagLabel),
        })}
        ${hobbyLinkCard({
          href: projectsHash("rpg"),
          cover: nriCover,
          alt: t("hobbyNriAlt"),
          title: t("hobbyNriTitle"),
          text: t("hobbyNriText"),
          tags: [t("hobbyNriTag")],
          filter: "rpg",
        })}
        ${hobbyPlayCard()}
      </div>
    </section>
    <section class="sec" id="contacts">
      <h2>${escapeHtml(t("contactsTitle"))}</h2>
      ${contactsBlock()}
    </section>
  </div>`;
}

function projectsPage() {
  const list = state.projects.filter((p) => matchesFilter(p, state.filter));
  const chips = FILTERS.map((f) => {
    const label = state.lang === "en" ? f.en : f.ru;
    return `<button type="button" class="chip" data-filter="${f.id}" aria-pressed="${f.id === state.filter}">${escapeHtml(label)}</button>`;
  }).join("");
  const status = state.filter === "all"
    ? `${t("shownAll")} ${list.length}`
    : `${t("shownFilter")} ${list.length}`;
  return `<div class="wrap">
    <h1>${escapeHtml(t("projectsTitle"))}</h1>
    <p class="lead">${escapeHtml(t("projectsLead"))}</p>
    <div class="filters" role="toolbar" aria-label="${escapeHtml(t("projectsTitle"))}">${chips}</div>
    <p class="status">${escapeHtml(status)}</p>
    ${list.length ? `<div class="grid" id="project-grid">${list.map((p) => card(p)).join("")}</div>` : `<p class="empty">${escapeHtml(t("empty"))}</p>`}
  </div>`;
}

function casePage(project) {
  const p = localized(project);
  const tags = (project.tags || []).map((tag) => `<span class="tag">${escapeHtml(tagLabel(tag))}</span>`).join("");
  const notes = copy().caseNotes || {};
  const note = notes[project.slug] ? `<p class="note">${escapeHtml(displayText(notes[project.slug]))}</p>` : "";
  const body = project.slug === "mladshiy-serzhant-pekhotnogo-otryada-rzhavogo-legiona"
    ? sergeantBackstory()
    : `<div class="prose">${renderCaseBody(project, caseBodySource(project, p))}</div>`;
  return `<div class="wrap">
    <nav class="case-nav"><button type="button" class="back-link" data-back>${escapeHtml(t("back"))}</button></nav>
    <div class="cover"><img src="${escapeHtml(project.cover)}" alt="${escapeHtml(displayText(p.title))}" width="1000" height="625"></div>
    <p class="case-date">${escapeHtml(formatDate(project.date))}</p>
    <h1>${escapeHtml(displayText(p.title))}</h1>
    <p class="lead">${escapeHtml(displayText(p.short_description))}</p>
    <div class="tags">${tags}</div>
    ${caseLinks(project)}
    ${note}
    ${body}
  </div>`;
}

function missingPage() {
  return `<div class="wrap"><h1>${escapeHtml(t("missing"))}</h1>
    <p class="lead">${escapeHtml(t("missingLead"))}</p>
    <div class="cta"><a class="btn primary" href="#/projects" data-nav>${escapeHtml(t("ctaProjects"))}</a></div></div>`;
}

function decodeHashPart(value) {
  try {
    return decodeURIComponent(value);
  } catch (e) {
    return null;
  }
}

function currentRoute() {
  const hash = location.hash || "#/";
  if (hash === "#" || hash === "#/" || hash === "#/about" || hash === "#/contacts" || hash === "#/skills") {
    const name = hash === "#/about" ? "about" : hash === "#/contacts" ? "contacts" : hash === "#/skills" ? "skills" : "home";
    const section = name === "home" ? "" : name;
    return { name, hash: hash === "#" ? "#/" : hash, section };
  }
  if (hash === "#/projects" || hash.startsWith("#/projects?")) {
    const query = hash.includes("?") ? hash.slice(hash.indexOf("?") + 1) : "";
    const requested = new URLSearchParams(query).get("filter") || "all";
    const filter = FILTERS.some((item) => item.id === requested) ? requested : "all";
    return { name: "projects", hash, filter };
  }
  if (hash.startsWith("#/project/")) {
    const slug = decodeHashPart(hash.slice(10));
    if (slug == null) return { name: "projects", hash: "#/projects", filter: "all" };
    return { name: "project", hash, slug };
  }
  return { name: "missing", hash };
}

function closeLightbox() {
  if (!lightbox.open) return;
  lightbox.close();
  lightboxImg.removeAttribute("src");
}

function openLightbox(src, caption) {
  lightboxImg.src = src;
  lightboxImg.alt = caption;
  lightboxCaption.textContent = caption;
  if (!lightbox.open) lightbox.showModal();
}

const scrollMemory = {};
let lastHash = null;
let fromHistory = false;
let restoreAfterTransition = null;
let scrollFrozen = false;

function rememberScroll(hash = lastHash || currentHash()) {
  if (!hash || scrollFrozen) return;
  if ((location.hash || "#/") !== hash) return;
  scrollMemory[hash] = window.scrollY;
}

function freezeScroll() {
  const hash = currentHash();
  scrollFrozen = false;
  rememberScroll(hash);
  scrollFrozen = true;
  window.setTimeout(() => {
    scrollFrozen = false;
  }, 2000);
}

function currentHash() {
  return location.hash || "#/";
}

function canGoBackInSite() {
  return Boolean(history.state && history.state.kudryaFrom);
}

function goBack() {
  if (canGoBackInSite()) {
    history.back();
    return;
  }
  location.hash = "#/";
}

function stampHistory() {
  const hash = currentHash();
  if (history.state && history.state.kudrya) return;
  const from = lastHash && lastHash !== hash ? lastHash : "";
  history.replaceState({ kudrya: true, kudryaFrom: from }, "", location.href);
}

let scrollRestoreToken = 0;
let scrollRestoreAbort = null;
let sectionScrollToken = 0;
let sectionScrollActive = false;
let sectionScrollAbort = null;

function cancelScrollRestore() {
  if (scrollRestoreAbort) scrollRestoreAbort.abort();
  scrollRestoreAbort = null;
  scrollRestoreToken += 1;
}

function restoreScroll(y) {
  if (scrollRestoreAbort) scrollRestoreAbort.abort();
  const token = ++scrollRestoreToken;
  const abort = new AbortController();
  scrollRestoreAbort = abort;
  const apply = () => {
    if (token !== scrollRestoreToken) return;
    window.scrollTo({ top: y, left: 0, behavior: "instant" });
  };
  const cancel = () => {
    if (token === scrollRestoreToken) scrollRestoreToken += 1;
    abort.abort();
  };
  window.addEventListener("wheel", cancel, { once: true, passive: true, signal: abort.signal });
  window.addEventListener("touchmove", cancel, { once: true, passive: true, signal: abort.signal });
  apply();
  requestAnimationFrame(apply);
  const images = [...main.querySelectorAll("img")].filter((img) => !img.complete);
  const finish = () => {
    apply();
    abort.abort();
  };
  if (!images.length) {
    setTimeout(finish, 50);
    return;
  }
  let left = images.length;
  const done = () => {
    left -= 1;
    if (left <= 0) apply();
  };
  images.forEach((img) => {
    img.addEventListener("load", done, { once: true, signal: abort.signal });
    img.addEventListener("error", done, { once: true, signal: abort.signal });
  });
  setTimeout(finish, 400);
}

function scrollBehavior() {
  return motionOk() ? "smooth" : "instant";
}

function sectionScrollTop(id) {
  const section = document.getElementById(id);
  if (!section) return 0;
  const offset = syncHeaderOffset();
  return Math.max(0, Math.round(window.scrollY + section.getBoundingClientRect().top - offset));
}

function cancelSectionScroll() {
  sectionScrollToken += 1;
  sectionScrollActive = false;
  if (sectionScrollAbort) sectionScrollAbort.abort();
  sectionScrollAbort = null;
}

function scrollToHomeSection(id, instant) {
  cancelScrollRestore();
  cancelSectionScroll();
  const token = sectionScrollToken;
  const abort = new AbortController();
  sectionScrollAbort = abort;
  sectionScrollActive = true;
  setMenu(false);
  const jump = (behavior) => {
    if (token !== sectionScrollToken) return;
    window.scrollTo({ top: sectionScrollTop(id), left: 0, behavior });
    revealReachedInstant();
  };
  const stop = () => {
    if (token === sectionScrollToken) {
      sectionScrollActive = false;
      finishSectionReveal(token);
    }
    abort.abort();
  };
  window.addEventListener("wheel", stop, { once: true, passive: true, signal: abort.signal });
  window.addEventListener("touchmove", stop, { once: true, passive: true, signal: abort.signal });
  jump(instant || !motionOk() ? "instant" : scrollBehavior());

  let readjusted = false;
  const readjust = () => {
    if (readjusted || token !== sectionScrollToken) return;
    readjusted = true;
    jump("instant");
    sectionScrollActive = false;
    finishSectionReveal(token);
  };
  const images = [...main.querySelectorAll("img")].filter((img) => !img.complete);
  if (!images.length) {
    window.setTimeout(readjust, 60);
  } else {
    let left = images.length;
    const done = () => {
      left -= 1;
      if (left <= 0) readjust();
    };
    images.forEach((img) => {
      img.addEventListener("load", done, { once: true, signal: abort.signal });
      img.addEventListener("error", done, { once: true, signal: abort.signal });
    });
    window.setTimeout(readjust, 700);
  }
  window.setTimeout(() => {
    if (token !== sectionScrollToken) return;
    sectionScrollActive = false;
    finishSectionReveal(token);
  }, 900);
}

const ANIM_CLASS = {
  reveal: "anim-reveal",
  cardHover: "anim-card-hover",
  pageTransition: "anim-page-transition",
  filterAnim: "anim-filter",
  heroFlicker: "anim-hero-flicker",
  bgDrift: "anim-bg-drift",
  micro: "anim-micro",
};

let revealObserver = null;
let revealRescue = null;
let revealFallbackTimer = 0;
let revealScrollBound = false;
let revealScrollY = 0;
let revealScrollT = 0;
let revealVelocity = 0;
let revealTestOn = true;
let termOpenedByFocus = null;
let pageTransitionToken = 0;
let filterAnimToken = 0;
let deferReveal = false;
let pendingRevealSkip = false;
let revealArmToken = 0;
let revealHoldForSection = false;
const revealEndTimers = new WeakMap();

function motionOk() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function syncRevealTestFlag() {
  let next = true;
  try {
    sessionStorage.removeItem(ANIM_TEST_KEY);
  } catch (e) {}
  try {
    const params = new URLSearchParams(window.location.search);
    const anim = params.get("anim");
    if (anim === "0") {
      next = false;
      try { sessionStorage.setItem(ANIM_OPT_OUT_KEY, "1"); } catch (e) {}
    } else if (anim === "1") {
      next = true;
      try { sessionStorage.removeItem(ANIM_OPT_OUT_KEY); } catch (e) {}
    } else {
      try { next = sessionStorage.getItem(ANIM_OPT_OUT_KEY) !== "1"; } catch (e) { next = true; }
    }
  } catch (e) {
    next = true;
  }
  revealTestOn = next;
  return next;
}

function revealFeatureReady() {
  return revealTestOn && motionOk() && typeof IntersectionObserver === "function";
}

function animOn(name) {
  if (name === "reveal") return revealFeatureReady();
  return Boolean(ANIMATIONS[name]) && motionOk();
}

function applyAnimClasses() {
  const root = document.documentElement;
  Object.keys(ANIM_CLASS).forEach((name) => {
    root.classList.toggle(ANIM_CLASS[name], animOn(name));
  });
  if (!animOn("bgDrift")) root.classList.remove("bg-drift-paused");
}

function watchMotionPreference() {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const hover = window.matchMedia("(hover: none)");
  const onChange = () => {
    applyAnimClasses();
    setupReveal(false);
  };
  if (motion.addEventListener) motion.addEventListener("change", onChange);
  else motion.addListener(onChange);
  if (hover.addEventListener) hover.addEventListener("change", onChange);
  else hover.addListener(onChange);
}

function watchTabVisibility() {
  const sync = () => {
    document.documentElement.classList.toggle("bg-drift-paused", document.hidden || !animOn("bgDrift"));
  };
  document.addEventListener("visibilitychange", sync);
  sync();
}

function clearCoverNames() {
  document.querySelectorAll("[data-vt-cover]").forEach((el) => {
    el.style.viewTransitionName = "";
    el.removeAttribute("data-vt-cover");
  });
}

function coverSlug(fromHash, toHash) {
  if (toHash && toHash.startsWith("#/project/")) return decodeHashPart(toHash.slice(10)) || "";
  if (fromHash && fromHash.startsWith("#/project/")) return decodeHashPart(fromHash.slice(10)) || "";
  return "";
}

function markCover(slug) {
  clearCoverNames();
  if (!slug) return;
  const caseImg = main.querySelector(".cover img");
  const cardImg = main.querySelector(`a.card[href="#/project/${CSS.escape(slug)}"] img`);
  const target = caseImg || cardImg;
  if (!target) return;
  target.setAttribute("data-vt-cover", "");
  target.style.viewTransitionName = "case-cover";
}

function finishPageTransition(token, skipReveal) {
  if (token !== pageTransitionToken) return;
  deferReveal = false;
  clearCoverNames();
  main.classList.remove("page-fade");
  setupReveal(skipReveal);
  if (restoreAfterTransition != null) {
    restoreScroll(restoreAfterTransition);
    restoreAfterTransition = null;
  }
}

function runPageTransition(update) {
  const token = ++pageTransitionToken;
  if (!animOn("pageTransition")) {
    update();
    return;
  }
  const slug = coverSlug(lastHash, currentHash());
  const skipReveal = Boolean(history.state && history.state.kudrya);
  deferReveal = true;
  pendingRevealSkip = skipReveal;
  if (typeof document.startViewTransition === "function") {
    markCover(slug);
    const transition = document.startViewTransition(() => {
      update();
      markCover(slug);
    });
    const done = () => finishPageTransition(token, pendingRevealSkip);
    transition.finished.then(done).catch(done);
    transition.ready.catch(() => {});
    transition.updateCallbackDone.catch(() => {});
    return;
  }
  main.classList.add("page-fade");
  window.setTimeout(() => {
    if (token !== pageTransitionToken) return;
    update();
    requestAnimationFrame(() => finishPageTransition(token, pendingRevealSkip));
  }, 140);
}

function revealItems() {
  return [...main.querySelectorAll(".sec h2, .sec > p, .panel, .card, .btn.wide, .prose p, .prose li, .cover, .case-nav, .gallery, .pdf-card, .contact-card, .skill-card")];
}

function clearRevealEnd(el) {
  const timer = revealEndTimers.get(el);
  if (timer) window.clearTimeout(timer);
  revealEndTimers.delete(el);
}

function revealNow(el) {
  clearRevealEnd(el);
  el.classList.remove("reveal-pending", "reveal-in", "reveal-scroll", "reveal-settled", "is-in", "is-instant");
  el.style.transitionDelay = "";
  el.style.willChange = "";
  el.style.opacity = "";
  el.style.transform = "";
}

function finishReveal(el) {
  if (!el.classList.contains("is-in") && !el.classList.contains("reveal-pending")) return;
  revealNow(el);
}

function armRevealEnd(el) {
  clearRevealEnd(el);
  let left = 2;
  const onEnd = (event) => {
    if (event.target !== el) return;
    if (event.propertyName !== "opacity" && event.propertyName !== "transform") return;
    left -= 1;
    if (left > 0) return;
    el.removeEventListener("transitionend", onEnd);
    finishReveal(el);
  };
  el.addEventListener("transitionend", onEnd);
  const timer = window.setTimeout(() => {
    el.removeEventListener("transitionend", onEnd);
    finishReveal(el);
  }, 700);
  revealEndTimers.set(el, timer);
}

function viewportBox() {
  const view = window.visualViewport;
  if (view && view.height > 0 && view.width > 0) {
    return {
      top: view.offsetTop,
      left: view.offsetLeft,
      bottom: view.offsetTop + view.height,
      right: view.offsetLeft + view.width,
      height: view.height,
    };
  }
  const height = window.innerHeight || document.documentElement.clientHeight || 0;
  const width = window.innerWidth || document.documentElement.clientWidth || 0;
  return { top: 0, left: 0, bottom: height, right: width, height };
}

function layoutMeasured(el) {
  const rect = el.getBoundingClientRect();
  const view = viewportBox();
  if (!view.height || !view.right) return false;
  if (rect.width === 0 && rect.height === 0) return false;
  return true;
}

function alreadyInViewport(el) {
  if (!layoutMeasured(el)) return false;
  const rect = el.getBoundingClientRect();
  const view = viewportBox();
  return rect.bottom > view.top && rect.top < view.bottom && rect.right > view.left && rect.left < view.right;
}

function confirmedBelowViewport(el) {
  if (!layoutMeasured(el)) return false;
  return el.getBoundingClientRect().top >= viewportBox().bottom;
}

function revealInViewNow() {
  if (!document.documentElement.classList.contains("anim-reveal")) return;
  revealItems().forEach((el) => {
    if (!el.classList.contains("reveal-pending") || el.classList.contains("is-in")) return;
    if (!confirmedBelowViewport(el)) revealNow(el);
  });
}

function onRevealScroll() {
  const now = performance.now();
  const y = window.scrollY;
  const dy = Math.abs(y - revealScrollY);
  const dt = Math.max(1, now - revealScrollT);
  revealVelocity = dy / dt;
  if (dy > window.innerHeight * 0.8) revealVelocity = Math.max(revealVelocity, 3);
  revealScrollY = y;
  revealScrollT = now;
}

function bindRevealScroll() {
  if (revealScrollBound) return;
  revealScrollBound = true;
  revealScrollY = window.scrollY;
  revealScrollT = performance.now();
  window.addEventListener("scroll", onRevealScroll, { passive: true });
}

function scrollingFast() {
  if (performance.now() - revealScrollT > 90) return false;
  return revealVelocity > 1.25;
}

function showRevealed(el, instant) {
  if (!el.classList.contains("reveal-pending") || el.classList.contains("is-in")) return;
  if (revealObserver) revealObserver.unobserve(el);
  if (instant || scrollingFast()) {
    el.classList.add("is-in", "is-instant");
    revealNow(el);
    return;
  }
  el.style.willChange = "opacity, transform";
  el.classList.add("is-in");
  armRevealEnd(el);
}

function staggerReveal(els, instant) {
  const rows = new Map();
  els.forEach((el) => {
    const key = Math.round(el.getBoundingClientRect().top / 16);
    if (!rows.has(key)) rows.set(key, []);
    rows.get(key).push(el);
  });
  rows.forEach((row) => {
    row.sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
    row.forEach((el, index) => {
      if (!instant) {
        const delay = Math.min(index, 2) * 60;
        el.style.transitionDelay = delay ? `${delay}ms` : "";
      }
      showRevealed(el, instant);
    });
  });
}

function revealVisiblePending(instant) {
  const visible = revealItems().filter((el) => {
    if (!el.classList.contains("reveal-pending") || el.classList.contains("is-in")) return false;
    const rect = el.getBoundingClientRect();
    return alreadyInViewport(el) || rect.bottom <= 0;
  });
  if (visible.length) staggerReveal(visible, instant);
}

function revealReachedInstant() {
  if (!document.documentElement.classList.contains("anim-reveal")) return;
  revealItems().forEach((el) => {
    if (!el.classList.contains("reveal-pending") || el.classList.contains("is-in")) return;
    if (!confirmedBelowViewport(el)) revealNow(el);
  });
}

function stopRevealWatch() {
  if (revealObserver) {
    revealObserver.disconnect();
    revealObserver = null;
  }
  if (revealRescue) {
    window.removeEventListener("scroll", revealRescue);
    window.removeEventListener("touchmove", revealRescue);
    revealRescue = null;
  }
  if (revealFallbackTimer) {
    window.clearTimeout(revealFallbackTimer);
    revealFallbackTimer = 0;
  }
}

function setupReveal(skipReveal) {
  stopRevealWatch();
  const root = document.documentElement;
  root.classList.remove("reveal-armed");
  const token = ++revealArmToken;
  const items = revealItems();
  items.forEach((el) => revealNow(el));
  if (!animOn("reveal") || skipReveal) {
    root.classList.remove("anim-reveal");
    return;
  }
  root.classList.add("anim-reveal");
  const arm = () => {
    if (token !== revealArmToken) return;
    try {
      armReveal(root, revealItems());
    } catch (e) {
      stopRevealWatch();
      root.classList.remove("anim-reveal");
      revealItems().forEach((el) => revealNow(el));
    }
  };
  requestAnimationFrame(() => {
    requestAnimationFrame(arm);
  });
}

function armReveal(root, items) {
  root.classList.add("anim-reveal");
  bindRevealScroll();
  void root.offsetHeight;
  const pending = [];
  items.forEach((el) => {
    if (!confirmedBelowViewport(el)) return;
    el.classList.add("reveal-pending");
    pending.push(el);
  });
  pending.forEach((el) => {
    if (!confirmedBelowViewport(el)) revealNow(el);
  });
  const stillPending = pending.filter((el) => el.classList.contains("reveal-pending"));
  pending.length = 0;
  stillPending.forEach((el) => pending.push(el));
  if (!pending.length) return;

  revealObserver = new IntersectionObserver((entries) => {
    const incoming = [];
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      if (!entry.target.classList.contains("reveal-pending") || entry.target.classList.contains("is-in")) return;
      incoming.push(entry.target);
    });
    if (incoming.length) staggerReveal(incoming, scrollingFast());
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  pending.forEach((el) => revealObserver.observe(el));

  revealRescue = () => {
    if (sectionScrollActive) revealReachedInstant();
    else revealVisiblePending(scrollingFast());
  };
  window.addEventListener("scroll", revealRescue, { passive: true });
  window.addEventListener("touchmove", revealRescue, { passive: true });
  revealFallbackTimer = window.setTimeout(() => {
    revealFallbackTimer = 0;
    revealInViewNow();
    revealVisiblePending(true);
  }, 1200);
  const images = [...main.querySelectorAll("img")].filter((img) => !img.complete);
  images.forEach((img) => {
    img.addEventListener("load", revealInViewNow, { once: true });
    img.addEventListener("error", revealInViewNow, { once: true });
  });
}

function setupHeroFlicker() {
  if (!animOn("heroFlicker")) return;
  const name = main.querySelector(".hero-name");
  if (!name) return;
  try {
    if (sessionStorage.getItem(HERO_FLICKER_KEY)) return;
    sessionStorage.setItem(HERO_FLICKER_KEY, "1");
  } catch (e) {}
  name.classList.add("flicker");
}

function afterRender(skipReveal) {
  if (deferReveal) {
    pendingRevealSkip = skipReveal;
    setupHeroFlicker();
    return;
  }
  if (revealHoldForSection) {
    pendingRevealSkip = skipReveal;
    stopRevealWatch();
    revealArmToken += 1;
    revealItems().forEach((el) => revealNow(el));
    setupHeroFlicker();
    return;
  }
  setupReveal(skipReveal);
  setupHeroFlicker();
}

function finishSectionReveal(token) {
  if (token !== sectionScrollToken) return;
  if (!revealHoldForSection) {
    revealReachedInstant();
    return;
  }
  revealHoldForSection = false;
  setupReveal(pendingRevealSkip);
}

function syncFilterChrome() {
  document.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.filter === state.filter));
  });
  const list = state.projects.filter((project) => matchesFilter(project, state.filter));
  const status = document.querySelector(".status");
  if (status) {
    status.textContent = state.filter === "all"
      ? `${t("shownAll")} ${list.length}`
      : `${t("shownFilter")} ${list.length}`;
  }
  return list;
}

function paintProjectGrid(list) {
  const wrap = document.querySelector("#project-grid")?.parentElement || main.querySelector(".wrap");
  const grid = document.getElementById("project-grid");
  const empty = main.querySelector(".empty");
  if (!list.length) {
    if (grid) grid.remove();
    if (!empty && wrap) {
      const note = document.createElement("p");
      note.className = "empty";
      note.textContent = t("empty");
      wrap.appendChild(note);
    }
    return;
  }
  if (empty) empty.remove();
  const html = list.map((project) => card(project)).join("");
  if (grid) grid.innerHTML = html;
  else if (wrap) wrap.insertAdjacentHTML("beforeend", `<div class="grid" id="project-grid">${html}</div>`);
}

function syncProjectsHash() {
  if (currentRoute().name !== "projects") return;
  const hash = projectsHash(state.filter);
  if (currentHash() === hash) return;
  const stateNow = history.state && history.state.kudrya ? history.state : { kudrya: true, kudryaFrom: lastHash || "" };
  history.replaceState(stateNow, "", hash);
  lastHash = hash;
}

function applyFilter(next) {
  if (!next || next === state.filter) return;
  if (!animOn("filterAnim") || !document.getElementById("project-grid")) {
    state.filter = next;
    syncProjectsHash();
    const y = window.scrollY;
    if (document.getElementById("project-grid") || document.querySelector(".empty")) {
      const list = syncFilterChrome();
      paintProjectGrid(list);
      window.scrollTo({ top: y, left: 0, behavior: "instant" });
      if (animOn("reveal")) setupReveal(false);
      return;
    }
    render();
    return;
  }
  const token = ++filterAnimToken;
  const grid = document.getElementById("project-grid");
  const cards = [...grid.querySelectorAll(".card")];
  const first = new Map(cards.map((cardEl) => [cardEl.getAttribute("href"), cardEl.getBoundingClientRect()]));
  const outgoing = cards.filter((cardEl) => {
    const slug = decodeURIComponent((cardEl.getAttribute("href") || "").slice(10));
    const project = projectBySlug(slug);
    return !project || !matchesFilter(project, next);
  });
  outgoing.forEach((cardEl) => {
    cardEl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: "ease", fill: "forwards" });
  });
  const finish = () => {
    if (token !== filterAnimToken) return;
    const y = window.scrollY;
    state.filter = next;
    syncProjectsHash();
    const list = syncFilterChrome();
    paintProjectGrid(list);
    const incoming = [...document.querySelectorAll("#project-grid .card")];
    requestAnimationFrame(() => {
      if (token !== filterAnimToken) return;
      incoming.forEach((cardEl) => {
        const prev = first.get(cardEl.getAttribute("href"));
        if (!prev) {
          cardEl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: "ease" });
          return;
        }
        const last = cardEl.getBoundingClientRect();
        const dx = prev.left - last.left;
        const dy = prev.top - last.top;
        if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
        const anim = cardEl.animate(
          [
            { transform: `translate(${dx}px, ${dy}px)` },
            { transform: "translate(0px, 0px)" },
          ],
          { duration: 320, easing: "ease" }
        );
        anim.finished.then(() => anim.cancel()).catch(() => {});
      });
    });
    window.setTimeout(() => {
      if (token !== filterAnimToken) return;
      incoming.forEach((cardEl) => {
        cardEl.getAnimations().forEach((anim) => anim.cancel());
        cardEl.style.transform = "";
        cardEl.style.opacity = "";
      });
    }, 560);
    window.scrollTo({ top: y, left: 0, behavior: "instant" });
  };
  if (outgoing.length) window.setTimeout(finish, 180);
  else finish();
}

function termPop(btn) {
  const id = btn && btn.getAttribute("aria-controls");
  return id ? document.getElementById(id) : null;
}

function restoreTermTip(pop) {
  if (!pop) return;
  const home = pop.dataset.termHome ? document.getElementById(pop.dataset.termHome) : null;
  pop.classList.remove("term-pop-portal", "term-pop-above");
  pop.style.left = "";
  pop.style.top = "";
  pop.style.right = "";
  pop.style.bottom = "";
  if (home && pop.parentElement !== home) home.appendChild(pop);
}

function placeTermTip(btn) {
  const pop = termPop(btn);
  if (!btn || !pop || pop.hidden) return;
  const margin = 12;
  const anchor = btn.getBoundingClientRect();
  pop.classList.add("term-pop-portal");
  pop.style.right = "auto";
  pop.style.bottom = "auto";
  const width = Math.min(280, window.innerWidth - margin * 2);
  pop.style.width = `${width}px`;
  let left = anchor.left;
  if (left + width > window.innerWidth - margin) left = window.innerWidth - margin - width;
  if (left < margin) left = margin;
  pop.style.left = `${left}px`;
  const height = pop.offsetHeight;
  let top = anchor.bottom + 8;
  if (top + height > window.innerHeight - margin && anchor.top - height - 8 >= margin) {
    top = anchor.top - height - 8;
  }
  pop.style.top = `${Math.max(margin, top)}px`;
}

function closeTermTips(except) {
  document.querySelectorAll("[data-term-tip]").forEach((btn) => {
    if (except && btn === except) return;
    const pop = termPop(btn);
    if (pop) {
      pop.hidden = true;
      restoreTermTip(pop);
    }
    btn.setAttribute("aria-expanded", "false");
    btn.dataset.hoverOpen = "false";
  });
}

function openTermTip(btn) {
  const pop = termPop(btn);
  if (!btn || !pop) return;
  closeTermTips(btn);
  if (!btn.parentElement.id) btn.parentElement.id = `term-home-${btn.getAttribute("aria-controls")}`;
  pop.dataset.termHome = btn.parentElement.id;
  document.body.appendChild(pop);
  pop.hidden = false;
  btn.setAttribute("aria-expanded", "true");
  placeTermTip(btn);
}

function closeLarpTip() {
  closeTermTips();
}

function homeLikeRoute(route = currentRoute()) {
  return route.name === "home" || route.name === "about" || route.name === "skills" || route.name === "contacts";
}

function canKeepPrerenderedHome() {
  return state.lang === "ru" && homeLikeRoute() && main.dataset.prerender === "ru" && Boolean(main.querySelector(".hero") && main.querySelector("#about"));
}

function dataReadyForRoute(route = currentRoute()) {
  if (!state.projects.length) return false;
  if (state.lang === "en") return Boolean(state.copy.en) && state.enReady;
  return Boolean(state.copy.ru);
}

function render(options = {}) {
  closeLightbox();
  closeLarpTip();
  applyChrome();
  setMenu(false);
  const route = currentRoute();
  const hash = currentHash();
  const homeLike = homeLikeRoute(route);
  const restore = fromHistory && (homeLike || route.name === "projects");
  const y = restore ? (scrollMemory[hash] || 0) : 0;
  const skipReveal = fromHistory;
  fromHistory = false;
  lastHash = hash;
  setActiveNav(route.name === "project" ? "#/projects" : route.hash);
  const keepHome = options.hydrate && canKeepPrerenderedHome();
  if (!keepHome && !dataReadyForRoute(route)) {
    if (!main.querySelector(".hero, .card, .cover, h1")) {
      main.innerHTML = `<div class="wrap"><p>${escapeHtml(t("loadError") || "Не получилось загрузить проекты. Обновите страницу.")}</p></div>`;
    }
    return;
  }
  if (keepHome) {
    if (state.copy.ru) {
      document.title = route.name === "skills" ? t("titleSkills")
        : route.name === "about" ? t("titleAbout")
        : route.name === "contacts" ? t("titleContacts")
        : t("titleHome");
    }
  } else if (homeLike) {
    main.removeAttribute("data-prerender");
    main.innerHTML = homePage();
    document.title = route.name === "skills" ? t("titleSkills")
      : route.name === "about" ? t("titleAbout")
      : route.name === "contacts" ? t("titleContacts")
      : t("titleHome");
  } else if (route.name === "projects") {
    main.removeAttribute("data-prerender");
    state.filter = route.filter || "all";
    main.innerHTML = projectsPage();
    document.title = t("titleProjects");
  } else if (route.name === "project") {
    const project = projectBySlug(route.slug);
    main.removeAttribute("data-prerender");
    if (!project) {
      main.innerHTML = missingPage();
      document.title = t("missing");
    } else {
      main.innerHTML = casePage(project);
      document.title = `${displayText(localized(project).title)} — ${t("titleSuffix")}`;
    }
  } else {
    main.removeAttribute("data-prerender");
    main.innerHTML = missingPage();
    document.title = t("missing");
  }
  restoreAfterTransition = deferReveal && restore ? y : null;
  if (restore || !route.section) {
    cancelSectionScroll();
    restoreScroll(y);
    afterRender(skipReveal);
  } else {
    cancelScrollRestore();
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    revealHoldForSection = true;
    afterRender(skipReveal);
    scrollToHomeSection(route.section, false);
  }
}

async function setLang(lang) {
  if (lang !== "ru" && lang !== "en") return;
  if (lang === state.lang) return;
  const previous = state.lang;
  state.lang = lang;
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  try {
    await ensureRouteData();
  } catch (e) {
    state.lang = previous;
    try { localStorage.setItem(LANG_KEY, previous); } catch (err) {}
    applyChrome();
    return;
  }
  render();
}

document.addEventListener("click", (event) => {
  const langBtn = event.target.closest("[data-lang]");
  if (langBtn) {
    setLang(langBtn.dataset.lang);
    return;
  }
  const termBtn = event.target.closest("[data-term-tip]");
  if (termBtn) {
    event.preventDefault();
    event.stopPropagation();
    const open = termBtn.getAttribute("aria-expanded") === "true";
    if (open && termBtn.dataset.hoverOpen === "true") {
      termBtn.dataset.hoverOpen = "false";
      termOpenedByFocus = null;
      return;
    }
    if (open && termOpenedByFocus === termBtn) {
      termOpenedByFocus = null;
      return;
    }
    termOpenedByFocus = null;
    if (open) closeTermTips();
    else openTermTip(termBtn);
    return;
  }
  if (!event.target.closest(".term-pop")) {
    termOpenedByFocus = null;
    closeTermTips();
  }
  const filterLink = event.target.closest("[data-open-filter]");
  if (filterLink) state.filter = filterLink.dataset.openFilter;
  const filterBtn = event.target.closest("[data-filter]");
  if (filterBtn) {
    applyFilter(filterBtn.dataset.filter);
    return;
  }
  const galleryBtn = event.target.closest("[data-lightbox]");
  if (galleryBtn) {
    openLightbox(galleryBtn.dataset.lightbox, galleryBtn.dataset.caption || "");
    return;
  }
  if (event.target === lightbox || event.target.closest("#lightbox-close")) {
    closeLightbox();
    return;
  }
  if (event.target.closest("[data-back]")) {
    startInPageBack();
    goBack();
    return;
  }
  const skip = event.target.closest("#skip");
  if (skip) {
    event.preventDefault();
    main.focus();
    return;
  }
  const link = event.target.closest("a[data-nav]");
  if (link) {
    setMenu(false);
    const href = link.getAttribute("href") || "";
    if (href === currentHash()) {
      event.preventDefault();
      const route = currentRoute();
      if (route.section) scrollToHomeSection(route.section, false);
      else {
        cancelSectionScroll();
        window.scrollTo({ top: 0, left: 0, behavior: scrollBehavior() });
      }
    }
  }
});

burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenu(false);
    closeLightbox();
    closeLarpTip();
  }
});
document.addEventListener("mouseover", (event) => {
  if (!window.matchMedia("(hover: hover)").matches) return;
  const tip = event.target.closest(".term-tip");
  if (!tip) return;
  const btn = tip.querySelector("[data-term-tip]");
  if (!btn) return;
  btn.dataset.hoverOpen = "true";
  openTermTip(btn);
});
document.addEventListener("mouseout", (event) => {
  if (!window.matchMedia("(hover: hover)").matches) return;
  const from = event.target.closest(".term-tip");
  const to = event.relatedTarget && event.relatedTarget.closest && event.relatedTarget.closest(".term-tip");
  if (!from || from === to) return;
  const btn = from.querySelector("[data-term-tip]");
  if (btn && btn.dataset.hoverOpen === "true") closeTermTips();
});
document.addEventListener("focusin", (event) => {
  const btn = event.target.closest("[data-term-tip]");
  if (!btn) return;
  openTermTip(btn);
  termOpenedByFocus = btn;
});
document.addEventListener("focusout", (event) => {
  const btn = event.target.closest("[data-term-tip]");
  if (btn && !(event.relatedTarget && event.relatedTarget.closest && event.relatedTarget.closest(".term-tip"))) {
    closeTermTips();
  }
});
document.addEventListener("pointerdown", (event) => {
  if (event.target.closest("[data-term-tip]")) event.stopPropagation();
}, true);
lightbox.addEventListener("close", () => {
  lightboxImg.removeAttribute("src");
});
window.addEventListener("scroll", () => rememberScroll(), { passive: true });
document.addEventListener("touchstart", freezeScroll, { capture: true, passive: true });
document.addEventListener("pointerdown", freezeScroll, true);
document.addEventListener("mousedown", freezeScroll, true);
window.addEventListener("resize", () => {
  syncHeaderOffset();
  revealInViewNow();
  const openBtn = document.querySelector("[data-term-tip][aria-expanded='true']");
  if (openBtn) placeTermTip(openBtn);
});
if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", revealInViewNow);
}
window.addEventListener("scroll", () => {
  const openBtn = document.querySelector("[data-term-tip][aria-expanded='true']");
  if (openBtn) placeTermTip(openBtn);
}, { passive: true });
let routeLoadToken = 0;

function historyRevisit() {
  return Boolean(history.state && history.state.kudrya);
}

window.addEventListener("hashchange", () => {
  const hash = currentHash();
  if (lastHash && lastHash !== hash && scrollMemory[lastHash] == null) {
    scrollMemory[lastHash] = window.scrollY;
  }
  scrollFrozen = false;
  const from = lastHash || "";
  const cardMove = from.startsWith("#/project/") || hash.startsWith("#/project/");
  // Back, forward, and the history commit after an iOS swipe already restored
  // a stamped entry. Running the card fade on top of that blanks the page.
  const revisit = historyRevisit();
  const animateBack = inPageBackPending && motionOk();
  inPageBackPending = false;
  const token = ++routeLoadToken;
  ensureRouteData().then(() => {
    if (token !== routeLoadToken) return;
    const update = () => {
      stampHistory();
      fromHistory = revisit;
      render();
      if (animateBack) playCardBackLayer();
      else clearCardBackLayer();
    };
    if (cardMove && !revisit) runCardTransition(update);
    else {
      if (cardMove) finishCardTransition();
      update();
    }
  }).catch(() => {
    if (token !== routeLoadToken) return;
    render();
    if (animateBack) playCardBackLayer();
    else clearCardBackLayer();
  });
});
window.matchMedia("(min-width: 761px)").addEventListener("change", (event) => {
  if (event.matches) setMenu(false);
});

async function loadJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(url);
  return res.json();
}

let projectsLoad = null;
let ruCopyLoad = null;
let enCopyLoad = null;
let enProjectsLoad = null;

function loadProjects() {
  if (state.projects.length) return Promise.resolve(state.projects);
  if (!projectsLoad) {
    projectsLoad = loadJson("data/projects.json").then((data) => {
      state.projects = data;
      return data;
    }).catch((error) => {
      projectsLoad = null;
      throw error;
    });
  }
  return projectsLoad;
}

function loadRuCopy() {
  if (state.copy.ru) return Promise.resolve(state.copy.ru);
  if (!ruCopyLoad) {
    ruCopyLoad = loadJson("content/ru.json").then((data) => {
      state.copy.ru = data;
      return data;
    }).catch((error) => {
      ruCopyLoad = null;
      throw error;
    });
  }
  return ruCopyLoad;
}

function loadEnCopy() {
  if (state.copy.en) return Promise.resolve(state.copy.en);
  if (!enCopyLoad) {
    enCopyLoad = loadJson("content/en.json").then((data) => {
      state.copy.en = data;
      return data;
    }).catch((error) => {
      enCopyLoad = null;
      throw error;
    });
  }
  return enCopyLoad;
}

function loadEnProjects() {
  if (state.enReady) return Promise.resolve(state.en);
  if (!enProjectsLoad) {
    enProjectsLoad = loadJson("data/projects.en.json").then((data) => {
      state.en = data;
      state.enReady = true;
      return data;
    }).catch(() => {
      state.en = {};
      state.enReady = true;
      return state.en;
    });
  }
  return enProjectsLoad;
}

async function ensureRouteData() {
  const route = currentRoute();
  const tasks = [];
  const needsProjects = route.name === "projects" || route.name === "project" || !canKeepPrerenderedHome();
  if (needsProjects || state.lang === "en") tasks.push(loadProjects());
  if (state.lang === "en") {
    tasks.push(loadEnCopy(), loadEnProjects());
  } else if (!canKeepPrerenderedHome()) {
    tasks.push(loadRuCopy());
  }
  await Promise.all(tasks);
}

function prefetchHomeData() {
  loadProjects().catch(() => {});
  if (state.lang === "ru") loadRuCopy().catch(() => {});
}

let cardTransitionToken = 0;
let activeCardTransition = null;
let inPageBackPending = false;
let cardBackLayer = null;
let cardBackTimer = 0;

function clearCardBackLayer() {
  if (cardBackTimer) {
    window.clearTimeout(cardBackTimer);
    cardBackTimer = 0;
  }
  if (cardBackLayer) {
    cardBackLayer.remove();
    cardBackLayer = null;
  }
  inPageBackPending = false;
  document.documentElement.classList.remove("card-back-active");
}

function startInPageBack() {
  clearCardBackLayer();
  if (!motionOk() || !currentHash().startsWith("#/project/")) return;
  const layer = document.createElement("div");
  layer.className = "card-back-layer";
  layer.setAttribute("aria-hidden", "true");
  const shift = document.createElement("div");
  shift.className = "card-back-shift";
  const header = document.querySelector(".hdr");
  const spacer = document.createElement("div");
  spacer.className = "card-back-spacer";
  spacer.style.height = `${header ? header.getBoundingClientRect().height : 68}px`;
  const mainClone = main.cloneNode(true);
  mainClone.removeAttribute("id");
  mainClone.removeAttribute("tabindex");
  mainClone.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
  shift.append(spacer, mainClone);
  const footer = document.querySelector(".ftr");
  if (footer) {
    const footerClone = footer.cloneNode(true);
    footerClone.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
    shift.append(footerClone);
  }
  shift.style.transform = `translateY(${-window.scrollY}px)`;
  layer.append(shift);
  document.body.append(layer);
  cardBackLayer = layer;
  inPageBackPending = true;
  document.documentElement.classList.add("card-back-active");
}

function playCardBackLayer() {
  const layer = cardBackLayer;
  if (!layer) return;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (cardBackLayer !== layer) return;
      layer.classList.add("is-out");
      cardBackTimer = window.setTimeout(() => {
        if (cardBackLayer === layer) clearCardBackLayer();
      }, 320);
    });
  });
}

function cardMotionTargets() {
  const footer = document.querySelector(".ftr");
  return footer ? [main, footer] : [main];
}

function clearCardMotion() {
  cardMotionTargets().forEach((el) => el.classList.remove("card-leave", "card-enter"));
}

function finishCardTransition() {
  cardTransitionToken += 1;
  if (activeCardTransition && typeof activeCardTransition.skipTransition === "function") {
    try { activeCardTransition.skipTransition(); } catch (e) {}
  }
  activeCardTransition = null;
  clearCardMotion();
  document.documentElement.classList.remove("card-vt");
}

function runCardTransition(update) {
  if (!motionOk()) {
    finishCardTransition();
    update();
    return;
  }
  const token = ++cardTransitionToken;
  const root = document.documentElement;
  if (typeof document.startViewTransition === "function") {
    root.classList.add("card-vt");
    const transition = document.startViewTransition(() => {
      update();
    });
    activeCardTransition = transition;
    const done = () => {
      if (token === cardTransitionToken) {
        root.classList.remove("card-vt");
        if (activeCardTransition === transition) activeCardTransition = null;
      }
    };
    transition.finished.then(done).catch(done);
    transition.ready.catch(() => {});
    transition.updateCallbackDone.catch(() => {});
    return;
  }
  clearCardMotion();
  cardMotionTargets().forEach((el) => el.classList.add("card-leave"));
  window.setTimeout(() => {
    if (token !== cardTransitionToken) return;
    update();
    clearCardMotion();
    cardMotionTargets().forEach((el) => el.classList.add("card-enter"));
    window.setTimeout(() => {
      if (token !== cardTransitionToken) return;
      clearCardMotion();
    }, 220);
  }, 110);
}

async function boot() {
  syncRevealTestFlag();
  applyAnimClasses();
  syncHeaderOffset();
  watchMotionPreference();
  watchTabVisibility();
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  history.replaceState({ kudrya: true, kudryaFrom: "" }, "", location.href);
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "en" || saved === "ru") state.lang = saved;
  } catch (e) {}
  applyChrome();
  if (canKeepPrerenderedHome()) {
    render({ hydrate: true });
    prefetchHomeData();
    return;
  }
  try {
    await ensureRouteData();
  } catch (e) {}
  render();
  prefetchHomeData();
}

boot();
