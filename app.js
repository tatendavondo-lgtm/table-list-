/**
 * Wedding Seating Chart — Tawanda Mutyebere & Eunice Makura
 * Sunday, 06 December 2026 • 2PM • Wildcard Farm, Beatrice
 * 40 Tables displayed in 8 groups of 5 tables
 */

const TABLES = [
  { id: "tbl-1", name: "Table 1", shortLabel: "1", isVip: false, guests: ["Gogo Mutyebere", "Mr & Mrs Mutyebere Pinto", "Mr & Mrs Kwanga Jaison", "Gogo Mutyebere friend", "Sis Prisica", "Mr & Mrs Musungwa William", "Mrs Kwangwa (mai Edwin)"] },
  { id: "tbl-2", name: "Table 2", shortLabel: "2", isVip: false, guests: ["Sifelani Mabhachi +1", "Tambudzai Mabhachi +1", "Nyarai Mabhachi +1", "Mr Nyamanhindi +1", "Baba Gire & Mai Gire"] },
  { id: "tbl-3", name: "Table 3", shortLabel: "3", isVip: false, guests: ["Mr Nyaruwanga +1", "Mr Malunguza +1", "Mr Makura +1", "Mrs Maureen Moses +1", "Sally Chigudu"] },
  { id: "tbl-4", name: "Table 4", shortLabel: "4", isVip: false, guests: ["Mr & Mrs Kasuso", "Mr & Mrs Mungofa", "Tinashe Mungofa", "Tadiwa Mungofa", "Chido Makura +1", "Delight Ncube", "Nyaradzo Chiwawa"] },
  { id: "tbl-5", name: "Table 5", shortLabel: "5", isVip: false, guests: ["Mr & Mrs Watura", "Mr & Mrs Watura Jnr", "Tafadzwa Kasuso", "Makanaka Kasuso", "Farai Makura", "Ngoni Watura", "Isheanopa Watura", "Vongai Watura"] },
  { id: "tbl-6", name: "Table 6", shortLabel: "6", isVip: false, guests: ["Gogo Mlambo", "Sekuru & Gogo Mlambo", "Praise Mlambo", "Hazel Mlambo", "Precious Mlambo", "Bishop Dube and Mai", "Talent Mlambo"] },
  { id: "tbl-7", name: "Table 7", shortLabel: "7", isVip: false, guests: ["Mr & Mrs Chenjerai Obert", "Mr & Mrs Chenjerai Tawanda", "Alice Chenjerai", "Mr & Mrs NASILILE", "Joy Makura", "Mr & Mrs Simbarashe Makura"] },
  { id: "tbl-8", name: "Table 8", shortLabel: "8", isVip: false, guests: ["Mr & Mrs Makore", "Mr & Mrs Chiondegwa Benard", "Mr & Mrs Mandinyenya", "Mr & Mrs Chiondegwa Bothwell", "Mr & Mrs Makore Milton"] },
  { id: "tbl-9", name: "Table 9", shortLabel: "9", isVip: false, guests: ["Mr & Mrs Kwangwa Talent", "Mr & Mrs Kwangwa Thomas", "Mr & Mrs Kwangwa Tobias", "Ropafadzo Kwangwa & Husband", "Kingstone Ndonde", "Henry Ndonde"] },
  { id: "tbl-10", name: "Table 10", shortLabel: "10", isVip: false, guests: ["Shumirai Gondo & Husband", "Pepe Kumbula & Husband", "Mr & Mrs Kumbula Kim", "Mr & Mrs Chingware Stan", "Mrs Mungofa"] },
  { id: "tbl-11", name: "Table 11", shortLabel: "11", isVip: false, guests: ["Tsitsi Kwangwa & Husband", "Mr & Mrs Kwangwa Tawanda", "Mr & Mrs Kwangwa Kris", "Mr & Mrs Kwangwa Simon", "Wadzanai Kwangwa & Husband"] },
  { id: "tbl-12", name: "Table 12", shortLabel: "12", isVip: false, guests: ["Mr & Mrs Kwangwa Oliver", "Adrian Kwangwa & Husband", "Tenda Kwangwa & Husband", "Kupakwashe Munzvenga & Wife", "Winnet Kwangwa & Husband"] },
  { id: "tbl-13", name: "Table 13", shortLabel: "13", isVip: false, guests: ["Cynthia Kwangwa", "Edwin Kwangwa", "Mrs Munzvenga", "Rumbidzai Kwangwa & Husband", "Caroline Kwangwa & Husband", "Mr & Mrs Chingware Botha"] },
  { id: "tbl-14", name: "Table 14", shortLabel: "14", isVip: false, guests: ["Mr & Mrs Kwangw Snr", "Mr & Mrs Kwangwa Tapison", "Mr & Mrs Kwangwa Elias", "Mr & Mrs Kwangwa Pio", "Makomborere Kwangwa", "Makanaka Kwangwa"] },
  { id: "tbl-15", name: "Table 15", shortLabel: "15", isVip: false, guests: ["Mr & Mrs Matuzula", "Mr & Mrs Mazango", "Mr & Mrs Nyatsime", "Mr & Mrs Matsinde", "Mr & Mrs Nyakurwa"] },
  { id: "tbl-16", name: "Table 16", shortLabel: "16", isVip: false, guests: ["Mr & Mrs Charles Mutendi", "Mr & Mrs Hebert Mutendi", "Mr & Mrs Sasa", "Bishop & Amai Madawo", "Dr, Bishop & Amai Madziyire"] },
  { id: "tbl-17", name: "Table 17", shortLabel: "17", isVip: false, guests: ["Mr & Mrs Nyamayevhu", "Mr & Mrs Devera", "Mr & Mrs Chimedza", "Mr & Mrs Deredzai", "Mr & Mrs Gomba"] },
  { id: "tbl-18", name: "Table 18", shortLabel: "18", isVip: false, guests: ["Lilian Gasva & Husband", "Linah Gasva & Husband", "Tinotenda Mutyebere & Husband", "Patience Kumbula and Husband", "Maria Mutyebere & Husband"] },
  { id: "tbl-19", name: "Table 19", shortLabel: "19", isVip: false, guests: ["Mr & Mrs Madziyire Joseph", "Mr & Mrs Madziyire Josphate", "Mr & Mrs Mugovo", "Mrs Sekiwa", "Mr & Mrs Homera"] },
  { id: "tbl-20", name: "Table 20", shortLabel: "20", isVip: false, guests: ["Mr & Mrs Musungwa Tinashe", "Mr & Mrs Mupandare", "Mr & Mrs Chirovamhangu", "Mr & Mrs Benard", "Vongai Musungwa"] },
  { id: "tbl-21", name: "Table 21", shortLabel: "21", isVip: false, guests: ["Dr Mr & Mrs Tagwirei Kudakwashe", "Mr & Mrs Kondongwe Stanley", "Mr & Mrs Matiyenga Victor", "Mr & Mrs Guvamatanga", "Mr & Mrs Obey Chimuka", "Hon Machakaire +1"] },
  { id: "tbl-22", name: "Table 22", shortLabel: "22", isVip: false, guests: ["Mr &Mrs C Chisenya", "Mrs & Mrs F Matsika", "Dr Nguwaya & Mrs Nguwaya", "Mr & Mrs Kurasha", "Mr & Mrs Mugwisi"] },
  { id: "tbl-23", name: "Table 23", shortLabel: "23", isVip: false, guests: ["Mercy Ganyani", "Shingirirai Chigaduro", "Mr & Mrs Chiropa Clemence", "Mr & Mrs Nyangari Jetro", "Mr & Mrs Chigudu"] },
  { id: "tbl-24", name: "Table 24", shortLabel: "24", isVip: false, guests: ["Mr & Mrs Blessing", "Mr & Mrs Mutsa Shonhiwa", "Vongai chidaushe", "PROF Tagwirei", "Dean Matiyenga"] },
  { id: "tbl-25", name: "Table 25", shortLabel: "25", isVip: false, guests: ["Mr & Mrs Darare Brenda", "Mr & Mrs Tobaiwa Taurai", "Mr & Mrs Gwena", "Mr & Mrs Mungate Paddington", "Mr & Mrs Dzumbira Tatenda"] },
  { id: "tbl-26", name: "Table 26", shortLabel: "26", isVip: false, guests: ["Mr & Mrs Chasowa Abena", "Mr & Mrs Moyana", "Mr & Mrs Mazara", "Mr & Mrs Mudhadhadha", "Scholastic Chikunya +1"] },
  { id: "tbl-27", name: "Table 27", shortLabel: "27", isVip: false, guests: ["Mr & Mrs Chandiwana", "Mr & Mrs Mufudze", "Mr & Mrs Takawira", "Mr & Mrs Dr Chimhini", "Mr & Mrs Madhombiro"] },
  { id: "tbl-28", name: "Table 28", shortLabel: "28", isVip: false, guests: ["Mr & Mrs Makore Master", "Mr & Mrs Mashingaidze Norman", "Mr & Mrs Kumbula Lazarous", "Mr & Mrs Kumbula Pardon", "Ms Eustina Tabvanei", "Monica Muchinehama"] },
  { id: "tbl-29", name: "Table 29", shortLabel: "29", isVip: false, guests: ["Eng Bara +2", "Eng Mike +1", "Mr & Mrs Hwenga", "Mr & Mrs Chidhakwa"] },
  { id: "tbl-30", name: "Table 30", shortLabel: "30", isVip: false, guests: ["Mr & Mrs Gumbochuma Justine", "Mr & Mrs Chenjerai Paul +4", "Mr & Mrs Chiwaya"] },
  { id: "tbl-31", name: "Table 31", shortLabel: "31", isVip: false, guests: ["CBZ BANK", "CBZ BANK", "NMB", "NMB", "Stanbic Bank", "Stanbic Bank", "ECO BANK", "ECO BANK"] },
  { id: "tbl-32", name: "Table 32", shortLabel: "32", isVip: false, guests: ["Total Energies", "Total Energies", "Gumbo Bethel +1", "Mr Gumbo +1"] },
  { id: "tbl-33", name: "Table 33", shortLabel: "33", isVip: false, guests: ["Mr & Mrs Chenjerai Benson", "Mr & Mrs Chiondegwa Charles", "Mr & Mrs Chenjerai Paul", "Brenda Musisinyani & Husband"] },
  { id: "tbl-34", name: "Table 34", shortLabel: "34", isVip: false, guests: ["Tatenda Musisinyani", "Bethel Musisinyani", "Sergious Musisinyani", "Batsirai Makore", "Makanaka Makore", "Mutsawashe Makore", "Mufaro Makore", "Dean Mutyebere", "Rosie Sanyangore", "Rosie Sanyangore"] },
  { id: "tbl-35", name: "Table 35", shortLabel: "35", isVip: false, guests: ["Alice Mutyebere", "Susan Mutyebere", "Mr & Mrs Musisinyani", "Mr & Mrs Kumbula", "Mr & Mrs Mutyebere John", "Mr & Mrs Mutyebere Relax"] },
  { id: "tbl-36", name: "Table 36", shortLabel: "36", isVip: false, guests: ["Thelma Zimbiti", "Colin Jeche +2", "Aldof Gwanzura", "Alvin Mparutsa", "Tanaka Zimbiti", "Ruvimbo Nakhozwe", "Thelma Kapondoro", "Thandiwe Manyanga"] },
  { id: "tbl-37", name: "Table 37", shortLabel: "37", isVip: false, guests: ["Advisor Tungwarara +1", "Hon Mavetera +1", "Mr G6 & Mrs G6", "Mr Kandishaya", "Mr Paradza"] },
  { id: "tbl-38", name: "Table 38", shortLabel: "38", isVip: false, guests: ["Mr Moses Nkomo +1", "Pastor Lovemore & Joyce", "Mr Muyanbo +1", "Alfa Simba + 1", "Mr Goredema +1"] },
  { id: "tbl-39", name: "Table 39", shortLabel: "39", isVip: false, guests: ["Mr Masocha +1", "Mr Mandeya +1", "Mr Gumbo +1", "Mr Peter +1", "Mr Utete +1", "Mr Madzvimbo", "Mr Joseph (Sakunda)"] },
  { id: "tbl-40", name: "Table 40", shortLabel: "40", isVip: false, guests: ["Mr Charles +1", "Mr Johnson +1", "Mr Muyambo +1", "Mr Gonye +1", "Mr Muza", "Mr Joseph Nyashanu +1"] }
];

const GROUP_SIZE = 5;
const AUTO_ROTATE_MS = 15000;
const PAUSE_AFTER_TAP_MS = 45000;

const tablesGrid = document.getElementById("tablesGrid");
const groupTabs = document.getElementById("groupTabs");
const groupProgress = document.getElementById("groupProgress");

let currentGroup = 0;
let rotateTimer = null;
let resumeTimer = null;

function getGroups() {
  const groups = [];
  for (let i = 0; i < TABLES.length; i += GROUP_SIZE) groups.push(TABLES.slice(i, i + GROUP_SIZE));
  return groups;
}

function groupLabel(group) {
  const first = group[0].shortLabel;
  const last = group[group.length - 1].shortLabel;
  if (first === "VIP") return `VIP & Tables ${group[1].shortLabel} – ${last}`;
  return `Tables ${first} – ${last}`;
}

function buildTableCard(table) {
  const card = document.createElement("article");
  card.className = "table-card";
  card.id = table.id;
  if (table.isVip) card.classList.add("vip-card");
  if (table.guests.length >= 13) card.classList.add("dense-xl");
  else if (table.guests.length >= 11) card.classList.add("dense-lg");
  const header = document.createElement("div");
  header.className = "table-card-header";
  const title = document.createElement("h3");
  title.className = "table-title";
  title.textContent = table.name;
  header.appendChild(title);
  const list = document.createElement("ul");
  list.className = "guest-list";
  table.guests.forEach(name => {
    const li = document.createElement("li");
    li.className = "guest-item";
    li.textContent = name;
    list.appendChild(li);
  });
  card.appendChild(header);
  card.appendChild(list);
  return card;
}

function renderGroupTabs() {
  if (!groupTabs) return;
  groupTabs.innerHTML = "";
  getGroups().forEach((group, gi) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "group-tab" + (gi === currentGroup ? " active" : "");
    btn.textContent = groupLabel(group);
    btn.addEventListener("click", () => { showGroup(gi); pauseAutoRotate(); });
    groupTabs.appendChild(btn);
  });
}

function showGroup(gi, animate = true) {
  const groups = getGroups();
  currentGroup = ((gi % groups.length) + groups.length) % groups.length;
  const draw = () => {
    tablesGrid.innerHTML = "";
    groups[currentGroup].forEach(table => tablesGrid.appendChild(buildTableCard(table)));
    tablesGrid.scrollTop = 0;
    tablesGrid.classList.remove("is-fading");
    renderGroupTabs();
    restartProgressBar();
  };
  if (animate && tablesGrid.children.length) {
    tablesGrid.classList.add("is-fading");
    setTimeout(draw, 220);
  } else draw();
}

function restartProgressBar() {
  if (!groupProgress) return;
  groupProgress.classList.remove("running");
  void groupProgress.offsetWidth;
  if (rotateTimer) {
    groupProgress.style.animationDuration = `${AUTO_ROTATE_MS}ms`;
    groupProgress.classList.add("running");
  }
}

function startAutoRotate() {
  stopAutoRotate();
  rotateTimer = setInterval(() => showGroup(currentGroup + 1), AUTO_ROTATE_MS);
  restartProgressBar();
}

function stopAutoRotate() {
  if (rotateTimer) clearInterval(rotateTimer);
  rotateTimer = null;
}

function pauseAutoRotate() {
  stopAutoRotate();
  restartProgressBar();
  clearTimeout(resumeTimer);
  resumeTimer = setTimeout(startAutoRotate, PAUSE_AFTER_TAP_MS);
}

window.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") { showGroup(currentGroup + 1); pauseAutoRotate(); }
  else if (e.key === "ArrowLeft") { showGroup(currentGroup - 1); pauseAutoRotate(); }
});

let touchStartX = null;
let touchStartY = null;
tablesGrid.addEventListener("touchstart", e => {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });
tablesGrid.addEventListener("touchend", e => {
  if (touchStartX === null || touchStartY === null) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  touchStartX = null;
  touchStartY = null;
  if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    showGroup(currentGroup + (dx < 0 ? 1 : -1));
    pauseAutoRotate();
  }
}, { passive: true });

function tryEnterFullscreen() {
  if (document.fullscreenElement || document.webkitFullscreenElement) return;
  const el = document.documentElement;
  const req = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
  if (req) {
    try {
      const p = req.call(el, { navigationUI: "hide" });
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch (e) {}
  }
}

document.addEventListener("click", tryEnterFullscreen);
document.addEventListener("touchstart", tryEnterFullscreen, { passive: true });
window.addEventListener("load", () => {
  showGroup(0, false);
  startAutoRotate();
  tryEnterFullscreen();
});