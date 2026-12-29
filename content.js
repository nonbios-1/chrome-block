let overlay = null;
let timer = null;
let siteDomain = null;
let limitMs = 0;

const today = () => new Date().toDateString();

function getSiteKey(domain) {
  return `usage_${domain}`;
}

function inUse() {
  const playing = [...document.querySelectorAll("video")].some((v) => !v.paused);
  return document.visibilityState === "visible" || playing;
}

function block() {
  document.querySelectorAll("video").forEach((v) => v.pause());
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  if (overlay && overlay.isConnected) return;
  const mins = Math.round(limitMs / 60000);
  overlay = document.createElement("div");
  overlay.textContent = `You've used your ${mins} minutes on ${siteDomain} for today. Back after midnight.`;
  overlay.style.cssText =
    "position:fixed;inset:0;z-index:2147483647;background:#111;color:#fff;" +
    "display:flex;align-items:center;justify-content:center;text-align:center;" +
    "padding:24px;font:24px sans-serif";
  document.documentElement.append(overlay);
}

function unblock() {
  if (overlay) overlay.remove();
  overlay = null;
}

async function tick() {
  const key = getSiteKey(siteDomain);
  const saved = await chrome.storage.local.get({
    [key]: { date: "", used: 0, last: 0 },
  });
  const data = saved[key];
  const now = Date.now();
  let used = data.date === today() ? data.used : 0;

  if (used < limitMs && inUse()) {
    const gap = now - data.last;
    used += gap >= 0 && gap < 2000 ? gap : 1000;
    await chrome.storage.local.set({
      [key]: { date: today(), used, last: now },
    });
  }

  if (used >= limitMs) block();
  else unblock();
}

async function init() {
  // Find which configured domain matches the current hostname
  const hostname = location.hostname.replace(/^www\./, "");
  const { sites = {} } = await chrome.storage.local.get("sites");

  for (const domain of Object.keys(sites)) {
    if (hostname === domain || hostname.endsWith(`.${domain}`)) {
      siteDomain = domain;
      limitMs = sites[domain] * 60 * 1000;
      break;
    }
  }

  if (!siteDomain) return; // Not a tracked site

  const run = () => tick().catch(() => clearInterval(timer));
  timer = setInterval(run, 1000);
  run();
}

init();
