const domainInput = document.getElementById("domain");
const minutesInput = document.getElementById("minutes");
const addBtn = document.getElementById("addBtn");
const siteList = document.getElementById("siteList");

const today = () => new Date().toDateString();

function cleanDomain(raw) {
  let d = raw.trim().toLowerCase();
  // Strip protocol and path
  d = d.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "");
  return d;
}

async function getSites() {
  const { sites = {} } = await chrome.storage.local.get("sites");
  return sites;
}

async function saveSites(sites) {
  await chrome.storage.local.set({ sites });
  chrome.runtime.sendMessage({ type: "sites-changed" });
}

async function getUsage(domain) {
  const key = `usage_${domain}`;
  const saved = await chrome.storage.local.get({ [key]: { date: "", used: 0 } });
  const data = saved[key];
  if (data.date !== today()) return 0;
  return data.used;
}

function formatMs(ms) {
  const totalSec = Math.floor(ms / 1000);
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}m ${s}s`;
}

async function render() {
  const sites = await getSites();
  const domains = Object.keys(sites);

  if (domains.length === 0) {
    siteList.innerHTML = '<div class="empty">No sites tracked yet.</div>';
    return;
  }

  siteList.innerHTML = "";

  for (const domain of domains) {
    const limitMin = sites[domain];
    const limitMs = limitMin * 60 * 1000;
    const usedMs = await getUsage(domain);
    const pct = Math.min((usedMs / limitMs) * 100, 100);

    const card = document.createElement("div");
    card.className = "site-card";

    let barClass = "bar-fill";
    if (pct >= 100) barClass += " full";
    else if (pct >= 75) barClass += " warn";

    card.innerHTML = `
      <div class="site-top">
        <div>
          <span class="site-domain">${domain}</span>
          <span class="site-limit">${limitMin} min/day</span>
        </div>
        <button class="site-remove" data-domain="${domain}" title="Remove">✕</button>
      </div>
      <div class="bar-bg"><div class="${barClass}" style="width:${pct}%"></div></div>
      <div class="usage-text">${formatMs(usedMs)} / ${limitMin}m used today</div>
    `;

    siteList.appendChild(card);
  }

  // Attach remove handlers
  document.querySelectorAll(".site-remove").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const domain = btn.dataset.domain;
      const sites = await getSites();
      delete sites[domain];
      await saveSites(sites);
      render();
    });
  });
}

addBtn.addEventListener("click", async () => {
  const domain = cleanDomain(domainInput.value);
  const minutes = parseInt(minutesInput.value, 10);

  if (!domain || !domain.includes(".")) return;
  if (!minutes || minutes < 1) return;

  const sites = await getSites();
  sites[domain] = minutes;
  await saveSites(sites);

  domainInput.value = "";
  minutesInput.value = "";
  render();
});

// Allow Enter key to add
domainInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addBtn.click();
});
minutesInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addBtn.click();
});

// Initial render
render();
